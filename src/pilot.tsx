import React,{useState} from 'react'
import {Bench,samples,Sample,fluids} from './tank3d'
import {floatInfo} from './density'
import {num,Choices} from './workshop'
import {Slider,Icon} from './shared'
const challenges=[
 ['חצי בפנים','השאירו את הנפח על 600 מ״ל ובחרו במים. שנו את המסה עד שבדיוק חצי מהתיבה ישקע.','חצי מ־600 מ״ל מים שוקלים 300 גרם.'],
 ['אותה תיבה, ים אחר','בחרו גומי בנפח 500 מ״ל. במים הוא שוקע. החליפו נוזל כדי שיצוף.','חפשו נוזל שצפיפותו גדולה מ־1.1 גרם למ״ל.'],
 ['לרחף בשמן','תיבה בנפח 600 מ״ל נמצאת בשמן. מצאו את המסה שבה היא תרחף כולה מתחת לפני הנוזל.','כמה גרמים שוקלים 600 מ״ל שמן אם כל מ״ל שוקל 0.8 גרם?']]
function Tool({name,d,go,active=false}){return <button aria-label={name} title={name} aria-pressed={active} onClick={go}><svg width="21" viewBox="0 0 24 24"><path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg></button>}
export function Pilot(){
 const [s,S]=useState(0),[m,M]=useState(270),[v,V]=useState(600),[f,F]=useState(1),[mode,P]=useState(0)
 const [angle,A]=useState(31),[zoom,Z]=useState(1),[side,B]=useState(false),[labels,L]=useState(true),[drop,D]=useState(0),[task,K]=useState(0),[hint,H]=useState(false)
 const fluid=fluids[f],info=floatInfo(m,v,fluid.rho),floating=info.state==='צפה',sunk=info.state==='שוקעת'
 const wins=[f===1&&v===600&&m===300,s===3&&f===2,f===0&&v===600&&m===480]
 function sample(i){S(i);M(samples[i].m);V(samples[i].v);D(k=>k+1)}
 function challenge(i){K(i);H(false);sample(i===1?3:5);F(i===2?0:1)}
 function reset(){sample(0);F(1);A(31);Z(1);B(false);L(true);P(0);H(false);K(0)}
 function choose(i){if(mode!==3)P(i)}
 const masses=<><Slider name="מסה" v={m} set={x=>{M(x);S(5)}} min={50} max={1200} step={10} unit="גרם"/><Slider name="נפח" v={v} set={x=>{V(x);S(5)}} min={100} max={1000} step={50} unit="מ״ל"/></>
 const liquids=<Choices label="בחירת נוזל" items={fluids.map(x=>x.name)} value={f} on={i=>{F(i);D(k=>k+1)}}/>
 return <div className="pilot13">
 <div className="ptHead"><button aria-label="כל המעבדות" className="pBack" onClick={()=>location.hash='home'}><Icon n="home"/> כל המעבדות</button><div><strong>מעבדת ארכימדס</strong><small>צפיפות וציפה · ניסוי תלת־ממדי</small></div><span>ניסיוני</span><button aria-label="איפוס" className="pReset" onClick={reset}><Icon n="reset"/> איפוס</button></div>
 <div className="ptLayout">
 <div className="ptScene">
 <div className="ptStamp" dir="ltr">01 / HYDROSTATICS</div>
 <Bench {...{m,v,f,s,angle,rotate:A,zoom,select:choose,labels,forces:mode===2,drop,side}}/>
 <div className="ptFoot"><small>{side?'מבט מהצד · גובה השקיעה':mode===3?'גררו לסיבוב · עקבו אחרי ההנחיות באתגר':'גררו לסיבוב · לחצו על התיבה או על תווית'}</small>
 <div className="ptTools" dir="ltr">
 <Tool name="סיבוב שמאלה" d="M3 10a9 9 0 1 1 2 8M3 4v6h6" go={()=>{B(false);A(angle-20)}}/>
 <Tool name="סיבוב ימינה" d="M21 10a9 9 0 1 0-2 8M21 4v6h-6" go={()=>{B(false);A(angle+20)}}/>
 <Tool name="התרחקות" d="M5 12h14" go={()=>Z(Math.max(.7,zoom-.1))}/>
 <Tool name="התקרבות" d="M5 12h14M12 5v14" go={()=>Z(Math.min(1.15,zoom+.1))}/>
 <Tool name="מבט מהצד" d="M3 4h18v16H3ZM3 12h18" active={side} go={()=>B(!side)}/>
 <Tool name="תוויות" d="M3 3h9l10 10-9 9L3 12ZM7 7h1" active={labels&&mode!==2} go={()=>{if(mode===2){P(0);L(true)}else L(!labels)}}/>
 </div></div></div>
 <div className="ptSide">
 <div className="ptBox"><Choices label="כלים" items={['תיבה','נוזל','כוחות','אתגרים']} value={mode} on={i=>{if(i===3&&mode!==3)challenge(task);P(i)}}/>
 {mode===0?<><h2>{samples[s].name}</h2><p>נסו לשנות רק את המסה. מתי התיבה מתחילה לשקוע?</p>{masses}{liquids}</>:mode===1?<><h2>שלושה נוזלים</h2><p>בכל נוזל בודקים את אותה תיבה. איזה מהם יכול להחזיק מסה גדולה יותר באותו נפח?</p>
 {fluids.map((x,i)=><button className="fluid13" key={i} aria-pressed={f===i} onClick={()=>{F(i);D(k=>k+1)}}><i style={{background:x.c}}/>{x.name}<span>{x.rho} גרם למ״ל</span><b>{floatInfo(m,v,x.rho).state}</b></button>)}</>:mode===2?<><h2>מה דוחף כלפי מעלה?</h2><p>כוח הציפה שווה למשקל הנוזל שהתיבה דוחקת. מודדים כוח בניוטון (N).</p><b style={{color:'#bc4333'}}>↓ משקל התיבה · {num(m*.00981)} N</b><b style={{color:'#00766c'}}>↑ כוח הציפה · {num(info.displaced*fluid.rho*.00981)} N</b>{sunk&&<b style={{color:'#605198'}}>↑ תמיכת הקרקעית · {num((m-v*fluid.rho)*.00981)} N</b>}<p>{sunk?'כוח הציפה קטן מהמשקל. אחרי השקיעה הקרקעית משלימה את הכוח החסר.':'במנוחה שני הכוחות שווים בגודלם ומנוגדים בכיוונם.'}</p>{liquids}</>:<>
 <div className="between"><h2>{challenges[task][0]}</h2><small>{task+1} / 3</small></div><p>{challenges[task][1]}</p>
 {task===1?liquids:<Slider name="מסה" min={50} max={1200} step={10} v={m} unit="גרם" set={x=>{M(x);S(5)}}/>}
 {wins[task]?<button className="ptRun" onClick={()=>task===2?reset():challenge(task+1)}>{task===2?'פתרתם הכול! חזרה לניסוי':'הצלחתם! לאתגר הבא'}</button>:<div className="between"><button className="ptPlain" onClick={()=>H(!hint)}>רמז</button><button className="ptPlain" onClick={()=>challenge(task)}>התחלה מחדש</button></div>}
 {hint&&!wins[task]&&<p>{challenges[task][2]}</p>}</>}
 </div>
 <div className="ptBox ptRead"><div className="between"><h3>תוצאת הניסוי</h3><b className="ptStatus" role="status">{info.state}</b></div>
 <div className="ptCalc">צפיפות (גרם למ״ל) <b dir="ltr">{m} ÷ {v} {m/v===num(m/v)?'=':'≈'} {num(m/v)}</b></div>
 <div className="ptCalc">צפיפות הנוזל <b>{fluid.rho} גרם למ״ל</b></div>
 <div className="ptScale"><i style={{width:info.ratio*100+'%',background:fluid.c}}/></div>
 <p>{sunk?'התיבה מונחת על הקרקעית.':floating?'התיבה צפה וחלק ממנה בולט החוצה.':'הצפיפויות שוות. התיבה יכולה לרחף בכל עומק כשהיא שקועה כולה.'} {num(info.ratio*100)}% מהנפח בתוך הנוזל.</p>
 <button className="ptRun" onClick={()=>D(k=>k+1)}>▶ שחרור מחדש</button>
 </div></div></div>
 <div className="ptShelf"><h3>{mode===3?'בחירת אתגר':'תיבות לניסוי'}</h3><div>{mode===3?challenges.map((c,i)=><button key={i} aria-pressed={task===i} onClick={()=>challenge(i)}>{i+1} · {c[0]}</button>):samples.map((o,i)=><button key={i} aria-pressed={s===i} onClick={()=>{sample(i);P(0)}}><Sample skin={o.skin}/><span>{o.name}<small>{s===i?m:o.m} גרם</small></span></button>)}</div></div>
 </div>
}
