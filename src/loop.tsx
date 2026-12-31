import React,{useState,useMemo,useEffect} from 'react'
import {Lab,Slider,Reset} from './shared'
import {Q,seq,Cart,num,ExplainSteps} from './workshop'
const g=9.81
// Height is measured from the bottom. The normal force per kg on the inside
// of the loop is v²/R + g cos(theta). End the simulation at first loss of contact.
export function ride(h:number,r:number){
 const ok=h>=2.5*r,stall=h<=r
 const end=ok?2*Math.PI:Math.acos(stall?1-h/r:(2-2*h/r)/3)
 const loop=(t:number)=>({x:24+r*Math.sin(t),y:r*(1-Math.cos(t))})
 const points:{x:number,y:number,v:number,t:number,angle:number,normal:number}[]=[]
 function append({x,y},angle:number,normal=-1){
 const v=Math.sqrt(Math.max(0,2*g*(h-y))),last=points.at(-1)
 const t=last?last.t+2*Math.hypot(x-last.x,y-last.y)/(v+last.v):0
 points.push({x,y,v,t,angle,normal})
 }
 // A horizontal tangent at rest would take infinite time. Use a sloping
 // launch ramp with horizontal tangent at its foot.
 const ramp=(u:number)=>({x:3+21*u,y:h*(1-u)**2})
 for(let i=0;i<=160;i++){
 const u=i/160
 append(ramp(u),Math.atan(2*h*(1-u)/21))
 }
 for(let i=1;i<=360;i++){
 const theta=end*i/360,p=loop(theta)
 append(p,-theta,Math.max(0,2*(h-p.y)/r+Math.cos(theta)))
 }
 if(ok)for(let i=1;i<=70;i++)append({x:24+12*i/70,y:0},0)
 return {points,ok,stall,duration:points.at(-1)!.t,ramp,loop}
}
function Track({h,r,p,tag=true}){
 const scale=14.4,X=x=>22+x*scale,Y=y=>294-y*scale,L=24,R=r*scale
 const path='M'+X(3)+' '+Y(h)+' Q'+X(13.5)+' 294 '+X(L)+' 294 H'+X(37)
 return <svg viewBox="0 0 592 342" className="view13" role="img" aria-label="מסלול בירידה, לולאה ומסלול יציאה">
 <rect width="592" height="342" rx="22" fill="#def3ff"/>
 <g fill="white"><path d="M213 54a19 19 0 0 1 35 -10a25 25 0 0 1 47 10Z"/><path d="M465 100a19 19 0 0 1 37 -6a16 16 0 0 1 29 6Z"/></g><circle cx="527" cy="48" r="25" fill="#ffce44"/>
 <path d="M0 245Q96 146 220 251T440 243Q520 168 592 213V324H0" fill="#b0e6cd"/><path d="M0 259Q155 213 303 277T592 234V317H0" fill="#76c9ae"/>
 <path d="M0 310H592V320Q592 342 570 342H22Q0 342 0 320Z" fill="#529e87"/>
 <g stroke="#70839e" strokeWidth="5">{seq(7).map(i=><path key={i} d={'M'+X(3+i*2.6)+' 310V'+Y(h*(1-i*2.6/21)**2)}/>)}<path d={'M'+(X(L)-R)+' 310L'+X(L)+' '+Y(2*r)+' '+(X(L)+R)+' 310'} fill="none"/></g>
 <g stroke="#294368" strokeWidth="2" strokeDasharray="6 5"><path d={'M'+X(3)+' '+Y(h)+'H'+X(19)}/><path d={'M'+X(L)+' '+Y(2*r)+'H'+X(34)}/></g>
 {[12,5].map(w=><g key={w} fill="none" stroke={w===12?'#31385f':'#ffad34'} strokeLinecap="round" strokeWidth={w}><circle cx={X(L)} cy={Y(r)} r={R}/><path d={path}/></g>)}
 <g fill="#253962" fontSize="18"><text x={X(9)} y={Y(h)-17}>{h} m</text><text x={X(31)} y={Y(2*r)-15}>{2*r} m</text></g>
 <path d="M548 289V224" stroke="#384572" strokeWidth="4"/><path d="M550 224h33l-9 11 9 11h-33Z" fill="#eb5765"/>
 {tag&&<g transform={'translate('+X(p.x)+' '+Y(p.y)+') rotate('+(p.angle*180/Math.PI)+') scale(.85)'}><Cart/></g>}</svg>
}
function Explore(){
 const [h,H]=useState(8),[r,R]=useState(4),[t,T]=useState(0),[run,play]=useState(false),[slow,S]=useState(false)
 const trip=useMemo(()=>ride(h,r),[h,r]),{points,ok,stall,duration}=trip
 const done=t>=duration
 useEffect(()=>{
 if(!run)return
 let frame=0,prev=performance.now(),time=t
 function step(now:number){
 if(location.hash!=='#loop/explore'){play(false);return}
 time+=Math.max(0,Math.min(.08,(now-prev)/1000))*(slow?.25:1);prev=now
 T(Math.min(duration,time))
 if(time<duration)frame=requestAnimationFrame(step);else play(false)
 }
 frame=requestAnimationFrame(step)
 return ()=>cancelAnimationFrame(frame)
 },[run,slow,duration])
 function stop(){T(0);play(false)}
 const i=Math.max(1,points.findIndex(k=>k.t>=t)),a=points[i-1],b=points[i],u=(t-a.t)/(b.t-a.t)
 const p={x:a.x+u*(b.x-a.x),y:a.y+u*(b.y-a.y),angle:a.angle+u*(b.angle-a.angle),v:a.v+u*(b.v-a.v)}
 const speed=Math.sqrt(2*g*Math.max(0,h-p.y)),pct=Math.round(100*p.y/h)
 return <div className="panel split science newLab">
 <div className="controls">
 <Slider name="גובה השחרור" unit="מ׳" v={h} set={v=>{stop();H(v)}} min={2} max={17} step={.5}/>
 <Slider name="רדיוס הלולאה" unit="מ׳" v={r} set={v=>{stop();R(v)}} min={2} max={6}/>
 <div className="gActions"><button className="primary" onClick={()=>{if(done)T(0);play(!run)}}>{run?'השהיה':done?'שוב':t?'המשך':'שחרור הקרונית'}</button><Reset run={()=>{stop();H(8);R(4);S(false)}}/></div>
 <label className="check13"><input type="checkbox" checked={slow} onChange={()=>S(!slow)}/>הילוך איטי ×¼</label>
 <div className="note" role="status">{done?ok?'הצלחתם! הקרונית עברה את הפסגה ונשארה על המסילה. נסו למצוא את הגובה הקטן ביותר שמספיק.':stall?'המהירות ירדה לאפס בדרך למעלה. עצרנו לפני שהקרונית תחזור לאחור.':'אין מספיק מהירות כדי להישאר על המסילה. עצרנו ברגע שבו הקרונית מתחילה להתנתק. נסו לשחרר מגבוה יותר.':t?'הסתכלו על המהירות בדרך למעלה. מה קורה לאנרגיית התנועה?':'האתגר שלכם הוא להשלים לולאה מגובה נמוך ככל האפשר. האם גובה הלולאה יספיק?'}</div>
 <small>במודל שלנו אין חיכוך, התנגדות אוויר או גלגלי אחיזה מתחת למסילה. הקרונית מתחילה ממנוחה.</small></div>
 <div className="board">
 <Track h={h} r={r} p={p}/>
 <input dir="ltr" type="range" min={0} max={duration} step="any" style={{'--p':(100*t/duration)+'%'} as React.CSSProperties} value={t} aria-label="מיקום בנסיעה" onChange={e=>{play(false);T(+e.target.value)}}/>
 <div className="meterRow"><div>גובה<b>{num(p.y)} מ׳</b></div><div>מהירות<b>{num(speed)} מ׳ לשנייה</b></div></div>
 <div className="energy13"><div className="between"><b>אנרגיית גובה {pct}%</b><b>אנרגיית תנועה {100-pct}%</b></div><div><i style={{width:pct+'%'}}/></div></div></div></div>
}
function Explain(){return <ExplainSteps steps={[
 ['מה נותן את הדחיפה?','מעלים את הקרונית לגובה ומשחררים אותה. כוח הכבידה מושך כלפי מטה. בירידה הוא גורם לקרונית להאיץ.','כשהקרונית יורדת, אנרגיית גובה הופכת לאנרגיית תנועה.'],
 ['בתחתית הכי מהר','כאן כמעט כל מה שאגרנו בגובה הפך לתנועה. כשנטפס שוב, הקרונית תאט.','ללא חיכוך סכום האנרגיות קבוע. אם נתחיל בגובה הפסגה בדיוק, לא תישאר לנו שם מהירות.'],
 ['למה צריך מהירות בפסגה?','בפסגה הקרונית צריכה להתעקל מטה עם המסילה. אם היא איטית מדי, הכבידה מושכת אותה מטה מהר יותר ממה שנדרש לסיבוב והיא נפרדת מהמסילה.','במהירות הגבולית הכבידה לבדה מספיקה לסיבוב. נדרש עוד חצי רדיוס של גובה מעבר לראש הלולאה.'],
 ['מגלים את כלל האצבע','גובה הלולאה הוא שני רדיוסים. מוסיפים חצי רדיוס ומקבלים גובה שחרור מזערי של פי 2.5 מהרדיוס.','בלולאה ברדיוס 4 מטרים נסו 9.5 ואז 10 מטרים. האם זה עובד גם ברדיוס אחר?']
 ]} draw={i=><><Track h={10} r={4} p={[{x:3,y:10,angle:.76},{x:24,y:0,angle:0},{x:24,y:8,angle:-Math.PI},{x:36,y:0,angle:0}][i]}/><div dir="ltr" className="math">{['h = 10 m','v ≈ 14 m/s','v ≈ 6.26 m/s','2.5 × 4 = 10 m'][i]}</div></>}/>}
export const loop:Lab={id:'loop',category:'פיזיקה',title:'רכבת הרים',hook:'מאיזה גובה נצליח לעבור לולאה שלמה בלי מנוע?',intro:'שחררו את הקרונית ונסו להשלים סיבוב. גררו את המחוון שמתחת למסילה כדי לחקור כל רגע בנסיעה.',Explore,Explain,
 terms:[['רדיוס','המרחק ממרכז הלולאה למסילה.'],['תאוצה','שינוי במהירות או בכיוון התנועה לאורך זמן.'],['אנרגיית גובה','האנרגיה שיש לגוף בגלל הגובה שלו ביחס לנקודת ייחוס.'],['אנרגיית תנועה','אנרגיה שיש לגוף בזכות תנועתו.']],
 questions:[
 Q('איפה הקרונית נעה הכי מהר?',['בתחתית','בפסגה','בתחילת הירידה','בכל מקום באותה מהירות'],0,'איפה יש לה הכי מעט אנרגיית גובה?','בתחתית כל אנרגיית הגובה ההתחלתית הפכה לתנועה.'),
 Q('מה קורה בעלייה?',['המהירות גדלה','המהירות קטנה','הגובה קטן','הכבידה נעלמת'],1,'מה קורה לכדור שנזרק למעלה?','חלק מאנרגיית התנועה הופך לאנרגיית גובה.'),
 Q('רדיוס הלולאה 3 מטרים. מה גובהה?',['3 מטרים','9 מטרים','6 מטרים','12 מטרים'],2,'כמה רדיוסים יש בין התחתית לפסגה?','גובה הלולאה הוא הקוטר, פעמיים הרדיוס.'),
 Q('האם שחרור מגובה הפסגה מספיק במודל שלנו?',['כן, תמיד','כן, בלולאה קטנה','כן, בקרונית כבדה','לא, דרושה גם מהירות בפסגה'],3,'כמה אנרגיית תנועה תישאר בגובה ההתחלתי?','כדי להישאר על המסילה צריך לעבור את הפסגה בתנועה.'),
 Q('מה גובה השחרור המזערי לרדיוס 2 מטרים במודל?',['5 מטרים','4 מטרים','3 מטרים','2 מטרים'],0,'הוסיפו חצי רדיוס לגובה הלולאה.','גובה הלולאה 4 מטרים ומוסיפים עוד מטר.'),
 Q('מה יקרה אם נוסיף חיכוך שמבזבז אנרגיה בדרך?',['נצטרך פחות גובה','נצטרך יותר גובה','לא יהיה שינוי','הכבידה תיעלם'],1,'חלק מהאנרגיה הופך לחום.','צריך להתחיל גבוה יותר כדי לפצות על האנרגיה שאבדה לחיכוך.')]}
