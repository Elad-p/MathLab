import React,{useState} from 'react'
import {Lab,Slider,Reset,Modal} from './shared'
import {GridSquare} from './art'
import {pyQuestions} from './pyQuestions'
const fmt=(c:number)=>Number.isInteger(c)?String(c):'≈ '+c.toFixed(2)
function Triangle({a,b,grid}){
 const c=Math.sqrt(a*a+b*b),u=Math.min(466/(2*a+b),400/(a+2*b)),A=a*u,B=b*u,C=c*u
 const small=Math.min(A,B)<100
 return <svg className="figure" viewBox="0 0 510 440" role="img" aria-label={'ניצבים '+a+' ו־'+b+' ויתר '+fmt(c)}>
 <g transform={'translate('+(255-B/2)+' '+(220+A/2)+')'}>
 <GridSquare x={-A} y={-A} size={A} n={a} idx={0} grid={grid}/><GridSquare x={0} y={0} size={B} n={b} idx={1} grid={grid}/><GridSquare x={A} y={-A-B} size={C} n={c} idx={2} angle={Math.atan2(A,B)*180/Math.PI} grid={grid}/>
 <path d={'M0 0V-'+A+'L'+B+' 0Z'} stroke="#1e2546" strokeWidth="3" fill="#fff3bc"/><path d="M0 -12H12V0" stroke="#1e2546" strokeWidth="2" fill="#ffcf30"/>
 {[[ -A/2,-A/2,a*a,A],[B/2,B/2,b*b,B],[(A+B)/2,-(A+B)/2,a*a+b*b,C]].map(([x,y,s,size],i)=><text key={i} x={x} y={y} fill={['#144fa6','#056451','#6024ab'][i]} stroke={['#acd6ff','#9bf0d8','#d2b9ff'][i]} strokeWidth="7" paintOrder="stroke" fontSize={Math.min(34,size*.39)}>{s}</text>)}
 {[[0,-A/2],[B/2,0],[B/2+(small?18*A/C:0),-A/2-(small?18*B/C:0)]].map(([x,y],i)=>{
 const col=['#165cbe','#007b62','#6d32ca'][i],w=i===2&&!Number.isInteger(c)?78:30
 return <g key={i} transform={'translate('+x+' '+y+')'}><rect x={-w/2} y="-14" width={w} height="28" rx="14" fill="white" stroke={col} strokeWidth="2"/><text fill={col} fontSize={17}>{fmt([a,b,c][i])}</text></g>})}
 <path d="M-54 38Q-22 38 -6 8M-17 12L-6 8L-5 20" stroke="#515978" fill="none" strokeWidth="2"/><text x="-71" y="40" fontSize="18">90°</text></g></svg>
}
function Equation({a,b}){return <div className="math"><div><i>a²</i> + <i>b²</i> = <i>c²</i></div><div><i>{a*a}</i> + <i>{b*b}</i> = <i>{a*a+b*b}</i></div></div>}
function Explore({legs:[a,b],setLegs}){
 const [grid,toggle]=useState(true),[info,show]=useState(false),c=Math.sqrt(a*a+b*b),s=a*a+b*b
 return <div className="panel split"><div className="controls"><div className="between"><h2>משנים את המשולש</h2><Reset run={()=>{setLegs([3,4]);toggle(true)}}/></div>
 <Slider min={2} max={9} name="ניצב a" v={a} set={x=>setLegs([x,b])}/>
 <Slider min={2} max={9} name="ניצב b" color="green" v={b} set={x=>setLegs([a,x])}/>
 <div className="between result"><b>אורך היתר c</b><output dir="ltr">{fmt(c)}</output></div>
 <Equation a={a} b={b}/><button className="primary" onClick={()=>show(true)}>איך מחשבים את היתר?</button></div>
 <div className="board"><button className="soft small gridToggle" aria-pressed={grid} onClick={()=>toggle(!grid)}><span/>משבצות</button>
 <Triangle a={a} b={b} grid={grid}/><p>{Number.isInteger(c)?'המספר בתוך כל ריבוע מציין את השטח שלו.':'שטח הריבוע הסגול מדויק. הסימן ≈ מציין אורך מעוגל.'}</p></div>
 {info&&<Modal title="איך מחשבים את היתר?" close={()=>show(false)}><p>שני הניצבים נפגשים בזווית ישרה. מולם נמצא היתר.</p><h3>1. מחשבים את שטחי הריבועים</h3><div className="math">{a} × {a} = {a*a}<br/>{b} × {b} = {b*b}</div>
 <h3>2. מחברים את השטחים</h3><Equation a={a} b={b}/><h3>3. מוצאים את אורך היתר</h3><p>איזה מספר חיובי כפול עצמו נותן {s}? כדי לברר, מוציאים שורש ריבועי.</p><div className="math">c = √{s} {Number.isInteger(c)?'=':''} {fmt(c)}</div></Modal>}</div>
}
function Explain({legs:[a,b]}){
 const [moved,move]=useState(false),A=360*a/(a+b),B=360-A
 return <div className="panel split"><div className="controls"><h2>אותה מסגרת, סידור אחר</h2>
 <p>ארבעת המשולשים הצהובים זהים. נחלק את המקום שנשאר ביניהם בשתי דרכים.</p>
 <p className="note" aria-live="polite">{moved?'כל צלע של הריבוע הסגול היא יתר של משולש צהוב. שתי הזוויות החדות של כל משולש משלימות ל־90°, ולכן גם פינות הריבוע ישרות. השטח שנשאר לא השתנה!':'נשארו שני ריבועים. הכחול בשטח '+a*a+' והירוק בשטח '+b*b+'. מה יישאר אם נזיז את המשולשים?'}</p>
 {moved?<Equation a={a} b={b}/>:<div className="math">{a*a} + {b*b} = ?</div>}
 <button className="primary" onClick={()=>move(!moved)}>{moved?'בחזרה לשני הריבועים':'הזיזו את המשולשים'}</button></div>
 <div className="board"><svg viewBox="-10 -10 380 380" className="proof" aria-label="סידור ארבעה משולשים בתוך ריבוע" role="img">
 <g className="fade" opacity={moved?0:1}><rect width={A} height={A} fill="#acd6ff"/><rect x={A} y={A} width={B} height={B} fill="#9bf0d8"/><text x={A/2} y={A/2} fontSize="29">{a*a}</text><text x={A+B/2} y={A+B/2} fontSize="29">{b*b}</text></g>
 <g className="fade" opacity={moved?1:0}><polygon points={B+',0 360,'+B+' '+A+',360 0,'+A} fill="#d2b9ff"/><text x="180" y="180" fontSize="38">{a*a+b*b}</text></g>
 {[[moved?0:A,0,0],[360,moved?360:A,180],[0,360,-90],[moved?360:A,moved?0:A,90]].map(([x,y,r],i)=><g key={i} className="moving" style={{transform:'translate('+x+'px,'+y+'px) rotate('+r+'deg)'}}><path d={'M0 0H'+B+'L0 '+A+'ZM0 13H13V0'} stroke="#282449" strokeWidth="2" fill="#ffdf76"/></g>)}
 <rect width="360" height="360" fill="none" stroke="#272641" strokeWidth="3"/></svg><p>אורכי הניצבים נקבעים בלשונית ״חוקרים״.</p></div></div>
}
export const pythagoras:Lab={id:'pythagoras',category:'מתמטיקה',title:'משפט פיתגורס',hook:'איך מוצאים את אורך היתר?',intro:'במשולש ישר־זווית, סכום שטחי הריבועים שעל הניצבים שווה לשטח הריבוע שעל היתר.',Explore,Explain,
 terms:[['ניצבים','שתי הצלעות שנפגשות בזווית של 90°.'],['יתר','הצלע שמול הזווית הישרה. זו הצלע הארוכה במשולש ישר־זווית.'],['מספר בריבוע','מכפלה של מספר בעצמו. למשל 4 בריבוע הם 16.'],['שורש ריבועי','המספר הלא שלילי שכאשר מכפילים אותו בעצמו מתקבל המספר הנתון. למשל, השורש של 25 הוא 5.']],
 questions:pyQuestions.map(([title,x,y,l,options,correct,hint,why],i)=>{
 const u=Math.min(120/x,180/y),A=x*u,B=y*u
 return {title,options,correct,hint,why,picture:<svg className="scene" viewBox="0 0 320 184" role="img" aria-label={'צלע אנכית '+l[0]+', אופקית '+l[1]+', אלכסונית '+l[2]}><g transform={'translate('+(160-B/2+(i===1?A/2:0))+' '+(82+A/2)+')'}>
 {i===1&&<GridSquare x={-A} y={-A} n={x} idx={0} size={A}/>}
 <path d={'M0 0V-'+A+'L'+B+' 0Z'} fill="#fff3bc"/>
 <g strokeWidth="4" fill="none"><path d={'M0 0V-'+A} stroke="#3779d9"/><path d={'M0 0H'+B} stroke="#09b08a"/>
 {i===5?<g transform="translate(0 -120) rotate(53.13)" stroke="#8251d9"><path d="M0 -5H150M0 5H150"/>{Array.from({length:9},(_,i)=><path key={i} d={'M'+(i*16+8)+' -5v10'}/>)}</g>:<path d={'M0 -'+A+'L'+B+' 0'} stroke="#8251d9"/>}</g>
 <path d="M0 -12H12V0" fill="none" stroke="#202542" strokeWidth="2"/><text x={i===1?15:-18} y={-A/2}>{l[0]}</text><text x={B/2} y={22}>{l[1]}</text><text x={B/2+20} y={-A/2-17}>{l[2]}</text></g></svg>}
 })}

