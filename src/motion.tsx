import React,{useState,useEffect} from 'react'
import {Lab,Slider,Reset} from './shared'
import {Road} from './scenes'

const names=['דרך','מהירות','זמן'],units=['ק״מ','קמ״ש','שעות']
const rules=['דרך = מהירות × זמן','מהירות = דרך ÷ זמן','זמן = דרך ÷ מהירות']
const defaults=[120,60,2],mins=[5,10,.5],maxs=[300,120,6],steps=[5,5,.5]
const fmt=(n:number)=>String(+n.toFixed(2))
function clock(hours:number){
 const min=Math.round(hours*60)
 return Math.floor(min/60)+':'+String(min%60).padStart(2,'0')
}
export function solve(mode:number,[d,v,t]:number[]){
 return mode===0?[v*t,v,t]:mode===1?[d,d/t,t]:[d,v,d/v]
}
function Explore(){
 const [mode,choose]=useState(0),[inputs,set]=useState(defaults)
 const [resetTrip,notify]=useState(false)
 const [p,move]=useState(0),[playing,play]=useState(false)
 const trip=solve(mode,inputs),[d,v,t]=trip
 const duration=Math.max(1500,Math.min(18000,t*3000))
 const stop=()=>{play(false);move(0)}
 function switchMode(i:number){
  if(i===mode)return
  stop()
  const n=trip[mode]
  const fits=n>=mins[mode]&&n<=maxs[mode]&&Number.isInteger(n/steps[mode])
  notify(!fits)
  set(fits?trip:defaults)
  choose(i)
 }
 useEffect(()=>{
  if(!playing)return
  let frame:number,start:number
  const pause=()=>play(false)
  function tick(now:number){
   if(start===undefined)start=now-p*duration
   const next=Math.min(1,(now-start)/duration)
   move(next)
   if(next<1)frame=requestAnimationFrame(tick)
   else pause()
  }
  frame=requestAnimationFrame(tick)
  window.addEventListener('hashchange',pause)
  document.addEventListener('visibilitychange',pause)
  return ()=>{cancelAnimationFrame(frame);window.removeEventListener('hashchange',pause);document.removeEventListener('visibilitychange',pause)}
 },[playing,duration])
 const result=trip[mode],sign=+fmt(result)===result?'=':'≈'
 return <div className="panel split science">
 <div className="controls">
  <div className="between"><h2>מה נחשב?</h2><Reset run={()=>{stop();notify(false);set(defaults);choose(0)}}/></div>
  <div className="presets">{names.map((name,i)=><button key={i} aria-pressed={mode===i} onClick={()=>switchMode(i)}>{name}</button>)}</div>
  {resetTrip&&<p className="fine" role="status">התוצאה הקודמת לא מתאימה לערכי המחוון החדש, אז חזרנו לנסיעה לדוגמה.</p>}
  {names.map((name,i)=>i!==mode&&<Slider key={i} name={name} unit={i===2&&trip[i]===1?'שעה':units[i]} min={mins[i]} max={maxs[i]} step={steps[i]} color={['blue','coral','green'][i]} v={trip[i]} set={val=>{stop();notify(false);set(inputs.map((x,j)=>i===j?val:x))}}/>)}
  <div className="gResult" aria-live="polite">
   <div>{rules[mode]}</div>
   <div dir="ltr">{mode===0?v+' × '+t:d+' ÷ '+(mode===1?t:v)} {sign} <b>{fmt(result)}</b> <bdi dir="rtl">{mode===2&&result===1?'שעה':units[mode]}</bdi></div>
  </div>
  <p>{['בכל שעה עוברים '+v+' ק״מ. מה יקרה לדרך אם נכפיל את זמן הנסיעה?','מחלקים את הדרך שווה בשווה בין שעות הנסיעה. מה יקרה למהירות הדרושה אם נקצר את הזמן?','כמה פעמים נכנסת הדרך שעוברים בשעה אחת בתוך הדרך כולה? נסו להכפיל את המהירות.'][mode]}</p>
 </div>
 <div className="board">
  <h2>{p===1?'הגענו ליעד!':'נסיעה במהירות קבועה'}</h2>
  <svg viewBox="-6 0 552 285" dir="ltr" role="img" aria-label={'עברנו '+fmt(d*p)+' מתוך '+d+' קילומטרים'}><Road progress={p} distance={d}/></svg>
  <div className="meterRow"><div><b>{fmt(d*p)} ק״מ</b>דרך שעברנו</div><div><b dir="ltr">{clock(t*p)}</b>זמן שעבר (שעות ודקות)</div></div>
  <input type="range" dir="ltr" aria-label="התקדמות הנסיעה" min={0} max={100} step={1} value={Math.round(p*100)} style={{'--p':p*100+'%','--tone':'#7541db'} as React.CSSProperties} onChange={e=>{play(false);move(+e.target.value/100)}}/>
  <div className="gActions"><button className="primary" onClick={()=>{if(p===1)move(0);play(!playing)}}>{playing?'עצירה':p===1?'נסיעה חוזרת':p?'המשך נסיעה':'צאו לדרך'}</button><button className="soft" onClick={stop}>חזרה לזינוק</button></div>
  <p className="fine">הנסיעה מוצגת בהילוך מהיר. גררו את המחוון כדי לבדוק כל נקודה בדרך. השעון מעוגל לדקה הקרובה.</p>
 </div></div>
}

function Explain(){
 const [i,go]=useState(0)
 return <div className="panel split science">
 <div className="controls">
  <h2>נסיעה אחת, שלוש שאלות</h2>
  <div className="presets">{names.map((name,j)=><button key={j} aria-pressed={i===j} onClick={()=>go(j)}>{name}</button>)}</div>
  <h3>{['כמה קילומטרים עברנו בשעתיים?','כמה קילומטרים עברנו בכל שעה?','כמה שעות נמשכה הנסיעה?'][i]}</h3>
  <p>{['במהירות קבועה של 60 קמ״ש עוברים 60 ק״מ בשעה הראשונה ועוד 60 בשעה השנייה. במקום לחבר פעמיים, אפשר לכפול בשתיים.','עברנו 120 ק״מ בשעתיים במהירות קבועה. מחלקים את הדרך לשני חלקים שווים. כל חלק מראה כמה עברנו בשעה אחת.','בכל שעה עוברים 60 ק״מ. כדי לעבור 120 ק״מ צריך שני קטעים של 60 ק״מ, כלומר שעתיים.'][i]}</p>
  <div className="gResult"><div>{rules[i]}</div><div dir="ltr">{['60 × 2 = 120','120 ÷ 2 = 60','120 ÷ 60 = 2'][i]} <bdi dir="rtl">{units[i]}</bdi></div></div>
  <button className="primary" onClick={()=>go((i+1)%3)}>{i===2?'בחזרה לדרך':'לשאלה הבאה'}</button>
 </div>
 <div className="board"><h2>120 ק״מ בשעתיים</h2>
 <svg viewBox="-6 0 552 285" dir="ltr" role="img" aria-label="המכונית באמצע הדרך אחרי שעה"><Road progress={.5} distance={120}/></svg>
 <div className={'segments focus'+i} dir="ltr">{[1,2].map(j=><div key={j} dir="rtl"><b>60 ק״מ</b><span>שעה אחת</span></div>)}</div>
 <p>אחרי חצי שעה עברנו חצי מהקטע הראשון, כלומר 30 ק״מ. חצי שעה כותבים 0.5 שעות, ובשעון רואים <bdi>0:30</bdi>.</p></div></div>
}
export const motion:Lab={
 id:'motion',category:'פיזיקה',title:'דרך, מהירות וזמן',hook:'אם נוסעים פי שניים מהר יותר, מתי מגיעים?',intro:'בחרו מה חסר, שנו את שני הנתונים האחרים וצאו לדרך במהירות קבועה.',Explore,Explain,
 terms:[['דרך','אורך המסלול שעברנו. כאן מודדים אותה בקילומטרים (ק״מ).'],['מהירות קבועה','בפרקי זמן שווים עוברים מרחקים שווים. מהירות של 60 קמ״ש פירושה 60 קילומטרים בכל שעה.'],['זמן','משך הנסיעה. כדי להמיר דקות לשעות מחלקים ב־60.'],['תוצאה מעוגלת','הסימן ≈ אומר שהמספר קרוב לתוצאה המדויקת. בחישוב עצמו משתמשים בערך המלא.']],
 questions:[
 {title:'רכבת נוסעת במהירות קבועה של 80 קמ״ש במשך 3 שעות. איזו דרך עברה?',options:['83 ק״מ','160 ק״מ','240 ק״מ','320 ק״מ'],correct:2,hint:'בכל שעה מוסיפים עוד 80 ק״מ.',why:'שלושה קטעים של 80 ק״מ הם 240 ק״מ.'},
 {title:'רוכבת עברה 36 ק״מ ב־3 שעות במהירות קבועה. מה הייתה מהירותה?',options:['12 קמ״ש','33 קמ״ש','39 קמ״ש','108 קמ״ש'],correct:0,hint:'חלקו את הדרך בין שלוש שעות.',why:'36 חלקי 3 הם 12 קילומטרים בכל שעה.'},
 {title:'כמה זמן ייקח לעבור 150 ק״מ במהירות של 50 קמ״ש?',options:['שעה','שעתיים','חמש שעות','שלוש שעות'],correct:3,hint:'כמה קטעים של 50 יש ב־150?',why:'150 חלקי 50 הם 3. כל קטע נמשך שעה.'},
 {title:'מה הדרך שנעבור בחצי שעה במהירות של 70 קמ״ש?',options:['70 ק״מ','35 ק״מ','140 ק״מ','7 ק״מ'],correct:1,hint:'בחצי מהזמן נעבור חצי מהדרך שעוברים בשעה.',why:'70 כפול חצי הם 35 ק״מ.'},
 {title:'הנסיעה נמשכה שעה וחצי. איך נכתוב את הזמן בשעות בנוסחה?',options:['1.3','1.05','1.5','90'],correct:2,hint:'כמה הן 30 דקות מתוך 60?',why:'30 חלקי 60 הם 0.5. מוסיפים שעה שלמה ומקבלים 1.5 שעות.'},
 {title:'באותו מסלול, בלי עצירות, הכפלנו את המהירות. מה יקרה לזמן הנסיעה?',options:['יתקצר בחצי','יוכפל','יישאר זהה','יתארך בשעה'],correct:0,hint:'נסו 120 ק״מ במהירות 60 ואז במהירות 120.',why:'את אותה דרך נעבור בשעה אחת במקום בשעתיים.'}
 ]}
