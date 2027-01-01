import React,{useEffect,useLayoutEffect,useRef,useState} from 'react'
import {Train,layout,initial,ratio,tasks,nextSize,turnLabel} from './gearMath'
import {scene,overview,Position,View} from './gearScene'
import {Gi,Piece,Planet} from './gearArt'

const fmt=(v:number)=>Number(v.toFixed(2)).toString()
const titles={input:'גלגל מניע',output:'גלגל מונע',middle:'גלגל ביניים'}
const presets=[
 {id:'motor',name:'מנוע'}, {id:'small',name:'12 שיניים',n:12}, {id:'medium',name:'24 שיניים',n:24},
 {id:'large',name:'36 שיניים',n:36}, {id:'middle',name:'גלגל ביניים'}, {id:'wheel',name:'צמיג'}
]
const tabNames=['חוקרים','איך זה עובד?','אתגרים']
const nav=['explore','explain','challenges']
const gearNames=['input','middle','output']
const speech=['התחילו מהשן המסומנת. כל שן שעוברת בגלגל אחד מזיזה שן בגלגל שנוגע בו. שני הגלגלים מסתובבים בכיוונים מנוגדים.',
 '',
 'הגלגל שבאמצע הופך את הכיוון שוב. נסו לשנות את מספר השיניים שלו. הביטו במהירות של הגלגל הכחול.',
 'ברכב שטח, הילוך איטי מאפשר לציר הגלגל להפעיל מומנט גדול יותר. מומנט הוא היכולת של כוח לסובב גוף. כאן אנחנו מניחים שאין איבוד אנרגיה.']
const explainTitles=['שן מול שן','סיבוב אחד או שלושה?','הסוד של גלגל הביניים','איך רכב שטח מטפס?']
const defaults:Train[]=[{input:24,output:24,middle:0},initial,{...initial,middle:16},{input:12,output:48,middle:0}]
export function GearLab({route}:{route:string}){
 const tab=Math.max(0,nav.indexOf(route))
 const [train,setTrain]=useState<Train>(initial),[rpm,speed]=useState(60),[tire,attach]=useState(false)
 const [focus,choose]=useState('output'),[run,setRun]=useState(false),[dir,direction]=useState(1),[slow,slower]=useState(false)
 const [mark,markTooth]=useState(false),[labels,label]=useState(true),[sound,audio]=useState(false)
 const [view,camera]=useState<View>(overview),[step,advance]=useState(0),[task,ask]=useState(0),[hint,reveal]=useState(false)
 const [success,solved]=useState(false),[message,say]=useState(''),[over,hover]=useState(''),[done,finish]=useState(false)
 const frame=useRef(0),running=useRef(false),stopAt=useRef<number|null>(null),turn=useRef(0),distance=useRef(0),prev=useRef(0),motorSound=useRef<any>(null)
 const canvas=useRef<HTMLCanvasElement>(null),engine=useRef<ReturnType<typeof scene>|null>(null),pos=useRef<Position[]>([]),lastTick=useRef(0)
 const counters=useRef<any[]>([]),tags=useRef<any[]>([]),drag=useRef<any>(null),msgTime=useRef(0),moving=useRef(0)
 const wheels=layout(train),selected=wheels.find(w=>w.role===focus)||wheels.at(-1)!
 const current=useRef<any>({});current.current={view,dir,mark,labels,focus,slow,rpm,wheels,sound}
 const out=rpm*train.input/train.output
 function notice(s){say(s);clearTimeout(msgTime.current);msgTime.current=window.setTimeout(()=>say(''),3100)}
 function beep(freq=560){
  try{
   const C=(window as any).AudioContext||(window as any).webkitAudioContext
   const ac=motorSound.current||(motorSound.current=new C())
   if(ac.state==='suspended')ac.resume()
   const osc=ac.createOscillator(),g=ac.createGain()
   osc.frequency.value=freq;g.gain.setValueAtTime(.065,ac.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+.09)
   osc.connect(g);g.connect(ac.destination);osc.start();osc.stop(ac.currentTime+.1)
  }catch{}
 }
 function place(points:Position[]){
  pos.current=points
  const W=canvas.current!.clientWidth,H=canvas.current!.clientHeight
  const tight=W<550
  const width=tight?84:117
  const ids=points.map((p,i)=>i).sort((i,j)=>points[i].x-points[j].x)
  const centers=ids.map(i=>Math.min(W-width/2-7,Math.max(width/2+7,points[i].x)))
  const spacing=Math.min(width+6,(W-width-14)/(points.length-1))
  for(let j=1;j<centers.length;j++)centers[j]=Math.max(centers[j],centers[j-1]+spacing)
  centers[centers.length-1]=Math.min(centers[centers.length-1],W-width/2-7)
  for(let j=centers.length-2;j>=0;j--)centers[j]=Math.min(centers[j],centers[j+1]-spacing)
  ids.forEach((i,idx)=>{
   const p=points[i],el=tags.current[i];if(!el)return
   const x=centers[idx]
   const y=Math.max(9,Math.min(H*.21,p.top-(tight?50:75)))
   el.style.left=x+'px';el.style.top=y+'px'
   const line=el.querySelector('i'),dx=p.x-x,dy=p.y-y-(tight?36:46)-p.r*.24
   line.style.height=Math.max(0,Math.hypot(dx,dy))+'px'
   line.style.transform='rotate('+Math.atan2(-dx,dy)+'rad)'
  })
 }
 function render(){
  const s=current.current
  engine.current?.paint({...s,turn:turn.current})
  s.wheels.forEach((w,i)=>{
   const el=counters.current[i];if(!el)return
   const text=turnLabel(distance.current,s.wheels[0].teeth,w.teeth,!running.current)
   if(el.textContent!==text)el.textContent=text
  })
 }
 function halt(){
  running.current=false;cancelAnimationFrame(frame.current);setRun(false);prev.current=0;stopAt.current=null
 }
 function tick(now:number){
  if(!running.current)return
  const s=current.current
  const dt=prev.current?Math.max(0,Math.min(.12,(now-prev.current)/1000)):0
  prev.current=now
  let delta=dt*s.rpm/60*(s.slow?.25:1)
  const target=stopAt.current
  if(target!==null)delta=Math.min(delta,Math.max(0,target-distance.current))
  turn.current+=delta*s.dir;distance.current+=delta
  if(s.sound&&Math.floor(distance.current)!==lastTick.current)beep(410)
  lastTick.current=Math.floor(distance.current)
  if(target!==null&&distance.current>=target-1e-8){halt();render();return}
  render()
  frame.current=requestAnimationFrame(tick)
 }
 function start(single=false){
  if(run&&!single){halt();render();return}
  cancelAnimationFrame(frame.current);prev.current=0;running.current=true;setRun(true)
  stopAt.current=single?distance.current+1:null
  if(sound)beep(650)
  frame.current=requestAnimationFrame(tick)
 }
 function clear(){halt();turn.current=distance.current=lastTick.current=0;render()}
 function configure(next:Train){
  if((Object.keys(next) as (keyof Train)[]).some(k=>train[k]!==next[k])){
   clear();setTrain(next);solved(false);say('')
  }
 }
 function select(role:string){choose(role);if(sound)beep(510)}
 function setSize(role:string,n:number){
  configure({...train,[role]:n});select(role)
 }
 function restore(t:Train=initial){
  clear();setTrain(t);speed(60);direction(1);slower(false);attach(false);choose('output')
  camera(overview);markTooth(false);label(true);solved(false);reveal(false);say('');finish(false)
 }
 function explain(i:number){
  restore(defaults[i]);advance(i);markTooth(true);slower(i<2);attach(i===3)
 }
 function challenge(i:number){
  restore(tasks[i].start);ask(i)
 }
 function reset(){if(tab===1)explain(step);else if(tab===2)challenge(task);else restore()}
 useLayoutEffect(()=>{
  if(tab===1)explain(0)
  else if(tab===2)challenge(0)
  else {halt();say('');finish(false)}
 },[tab])
 useLayoutEffect(()=>{
  const el=canvas.current!,e=scene(el,train,tire,place);engine.current=e
  function resize(){e.resize();render()}
  resize();const obs=new ResizeObserver(resize);obs.observe(el)
  return ()=>{obs.disconnect();e.dispose();engine.current=null}
 },[train.input,train.output,train.middle,tire])
 useLayoutEffect(()=>{render();if(labels&&pos.current.length===wheels.length)place(pos.current)},[view,dir,focus,mark,labels,tab,train])
 useEffect(()=>{
  function vis(){if(document.hidden)halt()}
  document.addEventListener('visibilitychange',vis)
  return ()=>{document.removeEventListener('visibilitychange',vis);running.current=false;cancelAnimationFrame(frame.current);clearTimeout(msgTime.current);motorSound.current?.close()}
 },[])
 function hit(x:number,y:number){
  const rect=canvas.current!.getBoundingClientRect()
  const ranked=pos.current.map((p,i)=>({i,d:Math.hypot(p.x-x+rect.left,(p.y-y+rect.top)/Math.sin(view.el))/Math.max(19,p.r)})).sort((a,b)=>a.d-b.d)
  return ranked[0]?.d<1.4?wheels[ranked[0].i]?.role:''
 }
 function pointerDown(e){
  if(e.button!==0)return
  e.currentTarget.setPointerCapture(e.pointerId)
  drag.current={x:e.clientX,y:e.clientY,view,id:e.pointerId};moving.current=0
 }
 function pointerMove(e){
  const d=drag.current
  if(!d||d.id!==e.pointerId)return
  const dx=e.clientX-d.x,dy=e.clientY-d.y
  moving.current=Math.max(moving.current,Math.hypot(dx,dy))
  if(moving.current>5)camera({...view,az:d.view.az-dx*.009,el:Math.max(.3,Math.min(1.53,d.view.el+dy*.008))})
 }
 function pointerUp(e){
  if(drag.current?.id!==e.pointerId)return
  if(moving.current<=5){const role=hit(e.clientX,e.clientY);if(role)select(role)}
  drag.current=null
 }
 function part(id:string,target=''){
  const item=presets.find(p=>p.id===id);if(!item)return
  if(item.n){
   const name=target||selected.role
   setSize(name,item.n)
   notice(titles[name]+' · '+item.n+' שיניים')
  }else if(id==='middle'){
   configure({...train,middle:train.middle?0:16})
   choose(train.middle?'output':'middle')
   notice(train.middle?'גלגל הביניים הוסר':'גלגל הביניים נוסף. מה קרה לכיוון?')
  }else if(id==='motor'){start();notice(run?'המנוע נעצר':'המנוע פועל')}
  else {attach(!tire);choose('output');solved(false);notice(tire?'הצמיג הוסר':'הצמיג מחובר לציר הכחול')}
 }
 function check(){
  if(tasks[task].ok(train,tire)){
   solved(true);reveal(false);if(!run)start();if(sound)beep(880)
  }else{
   reveal(true);if(!run)start(true)
  }
 }
 const action=(name,icon,go,active=false,disabled=false)=><button className="gTool" title={name} aria-label={name} onClick={go} aria-pressed={active} disabled={disabled}><Gi i={icon}/></button>
 const moveZoom=(k:number)=>camera({...view,zoom:Math.min(1.8,Math.max(.7,view.zoom+k))})
 return <div className="gearLab">
 <div className="gearTop"><button className="gearBrand" onClick={()=>location.hash='home'}><Planet/>מעבדת הסקרנות</button>
 <nav aria-label="מצבי המעבדה">{tabNames.map((s,i)=><button key={s} aria-current={tab===i?'page':undefined} onClick={()=>location.hash='gears/'+nav[i]}>{s}</button>)}</nav>
 <div className="gearUtilities">{action('דף הבית','home',()=>location.hash='home')}{action('צלילי סיבוב',sound?'sound':'mute',()=>{if(!sound)beep();audio(!sound)},sound)}</div></div>
 <div className="gearMain">
 <div className="gearStage">
 <div className="gCross"/><div className="gRuler"/>
 <canvas ref={canvas} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={()=>drag.current=null}
 onDragOver={e=>{e.preventDefault();hover(hit(e.clientX,e.clientY))}} onDragLeave={()=>hover('')} onDrop={e=>{e.preventDefault();hover('');part(e.dataTransfer.getData('text/plain'),hit(e.clientX,e.clientY))}}
 aria-label="דגם גלגלי שיניים. גררו לסיבוב התצוגה או בחרו גלגל כדי להחליפו."/>
 {wheels.map(({role,factor},i)=><button key={role} ref={el=>{tags.current[i]=el}} className={'gearTag '+role+(over===role?' dropping':'')} aria-label={'בחירת '+titles[role]} aria-pressed={role===focus} hidden={!labels} onClick={()=>select(role)}>
 <b dir="ltr">{fmt(Math.abs(rpm*factor))} <small>סל״ד</small></b>
 <span ref={el=>{counters.current[i]=el}}>0 סיבובים</span><i/></button>)}
 <div className="gearCam" dir="ltr">{action('סיבוב שמאלה','turn',()=>camera({...view,az:view.az-.39}))}{action('סיבוב ימינה','flip',()=>camera({...view,az:view.az+.39}))}<s/>{action('התרחקות','minus',()=>moveZoom(-.15),false,view.zoom<=.7)}{action('התקרבות','plus',()=>moveZoom(.15),false,view.zoom>=1.8)}{action('מבט התחלתי','focus',()=>camera(overview))}<s/>{action('הצגת תוויות','label',()=>label(!labels),labels)}{action('סימון שן','mark',()=>markTooth(!mark),mark)}</div>
 {message&&<span className="gearNotice" role="status">{message}</span>}
 </div>
 <aside className="gearSide">
 {tab===0?<div className="gearIntro"><h1>גלגלי שיניים</h1><p>איזה גלגל מהיר יותר?</p></div>:tab===1?<div className="gearGuide">
 <div className="gStep">ניסוי {step+1} מתוך 4</div><h2>{explainTitles[step]}</h2><p>{step===1?'לחצו על ״סיבוב אחד״. בכל סיבוב של הצהוב עוברות '+train.input+' שיניים. בכחול יש '+train.output+' שיניים. כמה סיבובים של הצהוב דרושים לסיבוב אחד של הכחול?':speech[step]}</p>
 <div className="gPager"><button disabled={!step} onClick={()=>explain(step-1)}>הקודם</button><button onClick={()=>step===3?location.hash='gears/challenges':explain(step+1)}>{step===3?'לאתגרים':'הבא'}</button></div>
 </div>:<div className="gearGuide">
 <div className="gStep">אתגר {task+1} מתוך 4</div><h2>{done?'פתרתם את כל האתגרים!':tasks[task].title}</h2>
 <p role="status">{done?'עכשיו נסו להמציא מנגנון משלכם.':success?'הצלחתם! '+tasks[task].why:tasks[task].text}</p>
 {hint&&!success&&<p className="gHint">{tasks[task].hint}</p>}
 <div className="gPager">{done?<button onClick={()=>location.hash='gears/explore'}>לחקר חופשי</button>:success?<button onClick={()=>{if(task===3){finish(true);halt()}else challenge(task+1)}}>{task===3?'סיום':'לאתגר הבא'}</button>:<><button onClick={()=>reveal(!hint)}>{hint?'סגירת רמז':'רמז'}</button><button onClick={check}>בדיקה</button></>}</div></div>}
 <div className="gearRows">
 {wheels.map(({role,teeth})=><div key={role} className={'gearRow '+role} data-selected={role===focus}>
 <button className="gWhich" aria-pressed={role===focus} onClick={()=>select(role)}><Piece id={role} kind={role} n={teeth} size={50} small/>{titles[role]}</button>
 <div dir="ltr" className="gStepper"><button disabled={teeth<=12} onClick={()=>setSize(role,nextSize(teeth,-1))} aria-label={'הפחתת שיניים '+titles[role]}>−</button><b>{teeth}</b><button disabled={teeth>=48} onClick={()=>setSize(role,nextSize(teeth,1))} aria-label={'הוספת שיניים '+titles[role]}>+</button></div>
 </div>)}</div>
 {tab!==2?<label className="gSpeed">מהירות המנוע <small>סיבובים בדקה</small><span><input aria-label="מהירות המנוע" dir="ltr" min="10" max="120" step="5" type="range" value={rpm} style={{'--p':(rpm-10)/1.1+'%'} as React.CSSProperties} onChange={e=>speed(+e.target.value)}/><output>{rpm}</output></span></label>:<div className="gFixed">מהירות המנוע · 60 סל״ד</div>}
 <div className="gRatio"><strong>יחס העברה</strong><b dir="ltr">{ratio(train)}</b>
 {(tire||tab===1)&&<small>מומנט ביציאה ×{fmt(train.output/train.input)} · {fmt(out)} סל״ד</small>}</div>
 <div className="gOps">
 <button aria-pressed={dir===-1} onClick={()=>direction(-dir)}><Gi i="swap" size={18}/>היפוך</button>
 <button aria-pressed={slow} onClick={()=>slower(!slow)}><Gi i="slow" size={18}/>הילוך איטי</button>
 <button onClick={()=>start(true)}><Gi i="one" size={18}/>סיבוב אחד</button>
 </div>
 <div className="gRun"><button className="gPrimary" onClick={()=>start()}><Gi i={run?'pause':'play'} size={23}/>{run?'עצירה':distance.current?'המשך':'הפעלה'}</button>{action('איפוס','reset',reset)}</div>
 </aside></div>
 <div className="gearShelf">
 <div><h3>מגש חלקים</h3><p>בחרו גלגל והחליפו אותו, או גררו חלק לדגם.</p></div>
 {presets.map(item=>{
 const mid=item.id==='middle',active=mid?!!train.middle:item.id==='motor'?run:item.id==='wheel'?tire:item.n===selected.teeth
 const title=mid?(train.middle?'הסרת ביניים':'הוספת ביניים'):item.id==='wheel'&&tire?'הסרת צמיג':item.name
 return <button key={item.id} className="gearPart" aria-pressed={active} onClick={()=>part(item.id)} draggable onDragStart={e=>e.dataTransfer.setData('text/plain',item.id)}>
 <Piece id={item.id} n={mid?train.middle||16:item.n} kind={mid?'middle':item.n===36?'output':'input'}/><span>{title}</span></button>
 })}
 </div></div>
}
