import React,{useState} from 'react'
import {Lab,Reset} from './shared'
import {Q,seq,Die,num,ExplainSteps,Choices} from './workshop'
type Trial={counts:number[],a:number,b:number,history:number[]}
const empty=():Trial=>({counts:Array(13).fill(0),a:0,b:0,history:[]})
const faces=['עץ','פלי']
export const ways=(mode:number,t:number)=>mode===2?6-Math.abs(7-t):1
export function toss(mode:number,k:number,old:Trial,rng=Math.random){
 let {a,b}=old
 const counts=[...old.counts],history=[...old.history]
 for(let i=0;i<k;i++){
 a=1+Math.floor(rng()*(mode?6:2));b=mode===2?1+Math.floor(rng()*6):0
 counts[a+b]++
 if(i>=k-10)history.push(a+b)
 }
 return {a,b,counts,history:history.slice(-10)}
}
function Matrix({target,on,last=[0,0]}){
 return <div className="matrix13" dir="ltr">{seq(7).flatMap(i=>seq(7).map(j=>i*j===0?<b key={i+'-'+j} style={{color:i?'#c7364a':'#1a65b2'}}>{i||j||'+'}</b>:<button key={i+'-'+j} aria-label={i+' + '+j+' = '+(i+j)} className={(target===i+j?'hot ':'')+(last[0]===i&&last[1]===j?'last':'')} onClick={()=>on(i+j)}>{i+j}</button>))}</div>
}
const count=[2,6,36],modes=['מטבע','קובייה','שתי קוביות']
function Explore(){
 const [mode,M]=useState(2),[target,T]=useState(7),[data,set]=useState(empty),[view,V]=useState(0)
 const {a,b,counts,history}=data,total=counts.reduce((a,b)=>a+b,0),wins=counts[target]
 const values=mode===0?[1,2]:mode===1?seq(6).map(i=>i+1):seq(11).map(i=>i+2)
 const val=i=>mode?i:faces[i-1],p=i=>ways(mode,i)/count[mode],rate=i=>total?counts[i]/total:0
 const ceiling=Math.max(...values.map(i=>Math.max(rate(i),p(i))))*1.18
 const change=i=>{M(i);T([1,6,7][i]);set(empty());V(0)}
 return <div className="panel split science newLab">
 <div className="controls">
 <Choices label="סוג ניסוי" items={modes} value={mode} on={change}/>
 <div><h3>{mode===2?'איזה סכום ננסה לקבל?':'לאיזו תוצאה נקווה?'}</h3><div dir="ltr" className="goals13">{values.map(i=><button key={i} aria-pressed={target===i} onClick={()=>T(i)}>{val(i)}</button>)}</div></div>
 <div className="dice13" key={total}>
 <svg viewBox="0 0 210 100" aria-hidden="true">{mode?<><Die n={a||5} x={mode===2?14:68} y={9}/>{mode===2&&<Die n={b||2} x={119} y={9} blue/>}</>:<g transform="translate(105 49)"><circle cy="4" r="42" stroke="#ac6718" fill="#e9a215" strokeWidth="3"/><circle r="42" stroke="#995511" fill="#ffda59" strokeWidth="3"/><circle r="34" fill="none" stroke="#cc8817" strokeWidth="2" strokeDasharray="4 3"/><text fontSize="26" fill="#8e4a0d">{val(a||1)}</text></g>}</svg>
 <strong role="status">{total?'בהטלה האחרונה':'מוכנים להטלה?'}<b dir="ltr">{total?(b?a+' + '+b+' = '+(a+b):val(a)):'?'}</b></strong></div>
 <div className="roll13">{[1,10,100,1000].map(k=><button key={k} className={k===1?'primary':'soft'} onClick={()=>set(toss(mode,k,data))}>{k===1?'הטלה':k.toLocaleString('en-US')+'×'}</button>)}</div>
 <div className="between"><strong>הטלות עד עכשיו · {total.toLocaleString('en-US')}</strong><Reset run={()=>set(empty())}/></div>
 <div className="trail13" dir="ltr">{history.map((n,i)=><span key={i} className={n===target?'hit':''}>{val(n)}</span>)}</div>
 </div>
 <div className="board">
 {mode===2&&<Choices label="תצוגה" items={['תוצאות הניסוי','36 הצירופים']} value={view} on={V}/>}
 {view?<Matrix target={target} on={T} last={[a,b]}/>:<>
 <div className="keys13"><span>מה יצא בפועל</span><span>הסיכוי המחושב</span></div>
 <div className="hist13" dir="ltr">{values.map(i=><button aria-pressed={i===target} onClick={()=>T(i)} key={i} aria-label={val(i)+' · '+counts[i]+' פעמים'}><span><i style={{height:100*rate(i)/ceiling+'%'}}/><em style={{bottom:100*p(i)/ceiling+'%'}}/></span><b>{val(i)}</b></button>)}</div></>}
 <div className="meterRow"><div>סיכוי ל{mode?'־':''}{val(target)}<b dir="ltr">{ways(mode,target)} / {count[mode]} ≈ {num(100*p(target))}%</b></div><div>יצא {wins.toLocaleString('en-US')} פעמים<b dir="ltr">{total?num(100*wins/total)+'%':'—'}</b></div></div>
 <p>{view?'הקובייה האדומה קובעת את השורה והכחולה את העמודה. לחצו על סכום וגלו כמה דרכים יש לקבל אותו.':!total?'האם אחרי עשר הטלות העמודות יגיעו בדיוק לקווים הכתומים? נסו ובדקו.':'בחרו עמודה כדי לבדוק את התוצאה. ככל שמטילים יותר פעמים, האחוזים בדרך כלל מתקרבים לסיכוי המחושב.'}</p>
 </div></div>
}
function Explain(){
 const [target,T]=useState(7)
 return <ExplainSteps steps={[
 ['לכל צד אותו סיכוי','בקובייה הוגנת יש שש תוצאות אפשריות. רק פאה אחת מראה 6.','גם אם קיבלנו 6 שלוש פעמים ברצף, הסיכוי לקבל 6 בהטלה הבאה נשאר שישית.'],
 ['שתי קוביות, כמה אפשרויות?','לכל אחת משש התוצאות של האדומה יש שש אפשרויות בכחולה. יחד יש 36 זוגות שווי סיכוי.','שימו לב ש־2 באדומה ו־5 בכחולה הוא זוג שונה מ־5 באדומה ו־2 בכחולה.'],
 ['למה דווקא 7?','לחצו בטבלה על 12 ואז על 7. ספרו את התאים הצבועים בכל בחירה.','רק זוג אחד נותן 12. שישה זוגות נותנים 7, ולכן הסיכוי לקבל 7 גדול פי שישה.'],
 ['מה יקרה ב־36 הטלות?','בממוצע נצפה לקבל את הסכום 7 שש פעמים, אבל בכל ניסוי התוצאה יכולה להשתנות.','חזרו לחוקרים. הטילו 10 פעמים ואז עוד 1,000. האם הפער באחוזים הצטמצם?']
 ]} draw={s=>s===0?<><svg className="view13" viewBox="0 0 340 220">{seq(6).map(i=><Die key={i} x={26+100*(i%3)} y={10+100*Math.floor(i/3)} n={i+1} blue={i===5}/>)}</svg><div className="math" dir="ltr">1 / 6 ≈ 16.67%</div></>:<><Matrix target={target} on={T}/><div className="read13">סכום {target}<b>{ways(2,target)} מתוך 36</b></div></>}/>
}
export const chance:Lab={id:'chance',title:'מעבדת ההסתברות',category:'סטטיסטיקה',hook:'בשתי קוביות, למה קל יותר לקבל 7 מאשר 12?',intro:'בחרו תוצאה והטילו מטבע או קוביות. האם הסיכוי שחישבנו מתאים למה שיצא?',Explore,Explain,
 terms:[['הסתברות','הסיכוי שמאורע יקרה, בין 0% ל־100%.'],['שכיחות יחסית','מספר הפעמים שקיבלנו תוצאה חלקי מספר הניסיונות.'],['הטלות בלתי תלויות','התוצאה בהטלה אחת אינה משנה את הסיכוי בהטלה הבאה.']],
 questions:[
 Q('מטילים מטבע הוגן. מה הסיכוי לקבל עץ?',['0%','25%','50%','100%'],2,'יש שתי תוצאות שוות סיכוי.','אחת מתוך שתיים היא חצי.'),
 Q('מה הסיכוי לקבל 7 בקובייה רגילה אחת?',['0%','שישית','חצי','100%'],0,'מה המספר הגדול ביותר על הקובייה?','על הקובייה יש רק מספרים מ־1 עד 6.'),
 Q('כמה זוגות שונים נותנים 5 בשתי קוביות צבעוניות?',['2','4','5','6'],1,'נסו להתחיל מ־1 באדומה, ואז מ־2, וכך הלאה.','הזוגות הם 1 ו־4, 2 ו־3, 3 ו־2, 4 ו־1.'),
 Q('מה הסיכוי לקבל 12 בשתי קוביות הוגנות?',['1 מתוך 6','2 מתוך 12','6 מתוך 36','1 מתוך 36'],3,'כמה זוגות נותנים 12?','רק 6 ו־6 מתוך 36 זוגות.'),
 Q('יצא פלי ארבע פעמים ברצף. מה הסיכוי לעץ עכשיו במטבע הוגן?',['100%','80%','50%','0%'],2,'האם המטבע זוכר את מה שקרה קודם?','כל הטלה עצמאית.'),
 Q('קיבלנו 7 בדיוק 15 פעמים מתוך 100. מה השכיחות היחסית בניסוי?',['15%','7%','50%','85%'],0,'כמה מתוך מאה הצליחו?','15 מתוך 100 הם 15 אחוזים.')]}
