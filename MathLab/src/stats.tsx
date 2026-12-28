import React,{useState} from 'react'
import {Lab,Slider,Reset} from './shared'
import {Stack} from './art'
const sorted=(v:number[])=>v.slice().sort((x,y)=>x-y)
const total=(v:number[])=>v.reduce((s,x)=>s+x,0)
function Chart({v,order=false,flat=false,select}:{v:number[],order?:boolean,flat?:boolean,select?:(i:number)=>void}){
 const avg=total(v)/5,med=sorted(v)[2],items=v.map((n,i)=>({n,i}))
 if(order)items.sort((a,b)=>a.n-b.n)
 return <svg className="chart" viewBox="0 0 465 355" role="img" aria-label={'גבהים '+v.join(', ')+'. ממוצע '+avg+' חציון '+med}>
 <g transform="translate(0 302)">
 {Array.from({length:13},(_,i)=><g key={i}><text x="20" y={-i*22} fontSize="14">{i}</text><path d={'M38 '+(-i*22)+'H451'} stroke={i?'#dcddec':'#8083a1'} strokeWidth={i?1:2}/></g>)}
 {items.map(({n,i},j)=><g key={i} className="moving" style={{transform:'translateX('+(83+80*j)+'px)',cursor:select?'pointer':'default'}} onClick={()=>select?.(i)}>
 {order&&j===2&&<rect x="-36" y="-296" width="72" height="343" fill="#ffdf6f" opacity=".39" rx="10"/>}
 <Stack x={0} n={flat?avg:n} i={i} h={22} w={49}/>
 
 <text y="28" fontSize="17">{'אבגדה'[i]}</text></g>)}

  <path className="moving" style={{transform:'translateY('+(-avg*22)+'px)'}} d="M38 0H451" stroke="#682cce" strokeWidth="3.5" strokeDasharray="9 6" pointerEvents="none"/>
 {items.map(({n,i},j)=><g key={i} className="moving" style={{transform:'translateX('+(83+80*j)+'px)'}} pointerEvents="none"><text y={-n*22-20} fontSize="18" stroke="#fcfcff" strokeWidth="5" paintOrder="stroke">{n}</text></g>)}
 </g></svg>
}
function Numbers({v}){
 const list=sorted(v)
 return <div className="statsbox"><div className="between"><strong>ממוצע</strong><b dir="ltr">{total(v)} ÷ 5 = {total(v)/5}</b></div><div className="between"><strong>חציון</strong><div dir="ltr" className="ordered">{list.map((x,i)=><span key={i} className={i===2?'mid':''}>{x}</span>)}</div></div></div>
}
function Explore(){
 const start=[2,4,1,6,2], [v,set]=useState(start),[order,sort]=useState(false)
 return <div className="panel split"><div className="controls"><div className="between"><h2>בונים מגדלים</h2><Reset run={()=>{set(start);sort(false)}}/></div>
 {v.map((n,i)=><Slider key={i} name={'מגדל '+'אבגדה'[i]} max={12} v={n} color={['blue','gold','green','blue','green'][i]} set={x=>set(v.map((a,j)=>j===i?x:a))}/>)}
 <Numbers v={v}/></div>
 <div className="board"><button className="soft small" onClick={()=>sort(!order)}>{order?'בחזרה לסדר המקורי':'סדרו מהנמוך לגבוה'}</button>
 <Chart v={v} order={order} select={i=>set(v.map((n,j)=>i===j?1+n%12:n))}/>
 <p><b className="purple">הקו הסגול מסמן את הממוצע.</b> {order?'המגדל האמצעי מסומן בצהוב. הגובה שלו הוא החציון.':'נסו להגביה את מגדל ד׳ עד 12. מה משתנה ומה נשאר קבוע?'}</p></div></div>
}
function Explain(){
 const [step,set]=useState(0),v=step===1?[3,3,3,3,3]:step===3?[2,4,1,11,2]:[2,4,1,6,2]
 return <div className="panel split"><div className="controls"><h2>{['מהו ממוצע?','גובה שווה לכולם','ומהו חציון?','מגדל אחד גבוה במיוחד'][step]}</h2>
 <p>{['יש כאן 15 קוביות בחמישה מגדלים. כמה קוביות יהיו בכל מגדל אם נחלק אותן שווה בשווה?','בכל מגדל יש עכשיו 3 קוביות. זהו הגובה הממוצע גם של המגדלים המקוריים.','החזרנו את המגדלים המקוריים וסידרנו אותם לפי גובה. באמצע יש מגדל של 2 קוביות. זה החציון.','הוספנו חמש קוביות למגדל הגבוה. הממוצע עלה מ־3 ל־4, אבל האמצע נשאר באותו גובה ולכן החציון עדיין 2.'][step]}</p>
 <Numbers v={v}/><button className="primary" onClick={()=>set((step+1)%4)}>{['חלקו את הקוביות שווה בשווה','מצאו את האמצע בסידור המקורי','הוסיפו 5 קוביות למגדל הגבוה','בחזרה להתחלה'][step]}</button></div>
 <div className="board"><Chart v={v} order={step>=2}/><p>כשיש מספר זוגי של מגדלים, החציון הוא הממוצע של שני הגבהים האמצעיים לאחר המיון.</p></div></div>
}
export const stats:Lab={id:'stats',category:'סטטיסטיקה',title:'ממוצע וחציון',hook:'מה קורה כשערך אחד גדל מאוד?',intro:'שנו את גובה המגדלים וגלו שתי דרכים שונות לתאר את מרכז הקבוצה.',Explore,Explain,
 terms:[['ממוצע','סכום הערכים חלקי מספר הערכים. אפשר לדמיין חלוקה שווה של הקוביות.'],['חציון','מסדרים את הערכים מהקטן לגדול ולוקחים את האמצעי. אם יש שניים באמצע, מחשבים את הממוצע שלהם.'],['ערך חריג','ערך רחוק במיוחד משאר הערכים בקבוצה.']],
 questions:[
 {title:'יש 20 קוביות בחמישה מגדלים. מה הגובה הממוצע?',options:['5','4','10','20'],correct:1,hint:'חלקו 20 קוביות שווה בשווה בין חמישה מגדלים.',why:'20 חלקי 5 שווה 4.'},
 {title:'מה החציון של המספרים הבאים?',picture:<div className="math">8, 2, 6, 4, 1</div>,options:['6','8','4','2'],correct:2,hint:'סדרו את המספרים מהקטן לגדול לפני שתבחרו את האמצעי.',why:'בסדר עולה מקבלים 1, 2, 4, 6, 8. באמצע נמצא 4.'},
 {title:'בכל אחד מחמישה מגדלים יש 3 קוביות. מוסיפים למגדל אחד 5 קוביות. מה הממוצע החדש?',options:['4','5','8','3'],correct:0,hint:'היו 15 קוביות בסך הכול. כמה יש עכשיו?',why:'כעת יש 20 קוביות. בחלוקה לחמישה מגדלים נקבל 4.'},
 {title:'מה החציון של ארבעת המספרים?',picture:<div className="math">2, 4, 8, 10</div>,options:['4','8','5','6'],correct:3,hint:'יש שני מספרים באמצע. חשבו את הממוצע שלהם.',why:'הממוצע של 4 ושל 8 הוא 6.'},
 {title:'החלפנו את הערך הגדול ביותר, 5, ב־100. מה השתנה?',picture:<div className="math">1, 2, 3, 4, 5<br/>1, 2, 3, 4, 100</div>,options:['רק החציון עלה','רק הממוצע עלה','שניהם עלו','שניהם נשארו קבועים'],correct:1,hint:'בדקו מי נמצא באמצע בשתי השורות, ואז השוו את הסכומים.',why:'הסכום גדל ולכן הממוצע עלה, אבל המספר האמצעי נשאר 3.'}
 ]}
