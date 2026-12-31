import React,{useState} from 'react'
import {Lab,Slider,Reset} from './shared'
import {seq,num,Cube,Q,Choices,ExplainSteps} from './workshop'
const names=['נקודה','קטע','ריבוע','קובייה','קובייה ארבע־ממדית']
const round=['נקודה','קוטר','עיגול','כדור','כדור ארבע־ממדי']
const units=['','ס״מ','סמ״ר','סמ״ק','ס״מ בחזקת 4']
const measures=['מיקום','אורך','שטח','נפח','נפח ארבע־ממדי']
export function measure(d:number,n:number,b:boolean){
 return b?[0,2*n,Math.PI*n*n,4*Math.PI*n**3/3,Math.PI**2*n**4/2][d]:n**d
}
function Hyper({angle}){
 const t=angle*Math.PI/180
 const points=seq(16).map(i=>{
 const [x,y,z,w]=seq(4).map(j=>(i>>j&1)*2-1)
 const X=x*Math.cos(t)-w*Math.sin(t),W=w*Math.cos(t)+x*Math.sin(t)
 const scale=184/(3.6-W)
 return [260+scale*(X+.49*z),150+scale*(y-.27*z+.1*X)]})
 return <g>{points.map(([x,y],i)=>seq(4).map(j=>{
 const k=i^(1<<j)
 return k<i?null:<line key={j} x1={x} y1={y} x2={points[k][0]} y2={points[k][1]} stroke={j===3?'#ef9950':i<8?'#117f82':'#643cc9'} strokeWidth={j===3?2.7:3.3} strokeDasharray={j===3?'7 4':undefined}/>
 }))}{points.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5.5" fill="#282966" stroke="white" strokeWidth="1.5"/>)}</g>
}
function Shape({d,n,b=false,a=0,depth=n,uid='dim'}){
 const size=n*29
 const r=n*18*(d===4?Math.sqrt(Math.max(0,1-(a/100)**2)):1)
 return <svg viewBox="0 0 520 305" className="view13" aria-label={(b?round:names)[d]} role="img">
 <defs><radialGradient id={uid} cx=".3" cy=".24" r=".78"><stop stopColor="#cafff6"/><stop offset=".5" stopColor="#41cbca"/><stop offset="1" stopColor="#1363a8"/></radialGradient></defs>
 {d<=1?<g><path d="M40 160H480" stroke="#b2b6d5" strokeWidth="3"/>{seq(13).map(i=><g key={i} transform={'translate('+(50+35*i)+' 160)'}><path d="M0 -9V10" stroke="#7380a2" strokeWidth="2"/><text y="32" fill="#4a5376" fontSize="17">{b?i-6:i}</text></g>)}
 {d===1&&<path d={'M'+(b?260-35*n:50)+' 160H'+(b?260+35*n:50+35*n)} stroke="#7643dc" strokeWidth="9" strokeLinecap="round"/>}
 {d===1&&<circle cx={b?260-n*35:50} cy="160" r="9" fill="#ef725a"/>}
 <circle cx={(b?260:50)+n*35} cy="160" r="10" fill="#f25c55" stroke="#ac2a41" strokeWidth="2"/>
 <text x={d===0?(b?260:50)+n*35:b?260:50+17.5*n} y="112" fontSize="26" fill="#49299d">{d===0?'x = '+n:(b?2*n:n)+' cm'}</text></g>
 :b?<g transform="translate(260 150)">{d===4&&<circle r={n*18} fill="none" stroke="#537d95" strokeDasharray="6 5" strokeWidth="2"/>}
 <circle r={Math.max(r,4)} fill={d===2?'#96e8d9':'url(#'+uid+')'} stroke="#155692" strokeWidth="2.7"/>
 {d>2&&<ellipse rx={r} ry={r*.29} fill="none" stroke="#135e87" strokeDasharray="6 5" strokeWidth="2"/>}
 {d<4&&<><path d={'M0 0H'+r} stroke="#20357c" strokeWidth="3"/><circle r="4" fill="#20357c"/><text x={r/2} y="-20" fontSize="20" fill="#192d65">r = {n}</text></>}</g>
 :d===4?<Hyper angle={a}/>:<g transform={'translate('+(260-size*(d===2?.5:.5+.28*depth/n))+' '+(155+size*(d===2?.5:.5+.16*depth/n))+')'}>
 {d===2?seq(n*n).map(i=><rect key={i} width="29" height="29" x={(i%n)*29} y={-29*(1+Math.floor(i/n))} fill={i<n?'#a5efdb':'#a5d8ff'} stroke="#2765ad" strokeWidth="1.7"/>):<Cube n={n} size={size} depth={depth}/>}
 <text x={size/2} y="19" fontSize="19" fill="#175da5">{n} cm</text><text y={-size/2} x="-34" fontSize="19" fill="#175da5">{n} cm</text></g>}
 </svg>
}
function Explore(){
 const [layers,cut]=useState(6)
 const [d,D]=useState(0),[n,N]=useState(3),[type,T]=useState(0),[a,A]=useState(0)
 const b=!!type,choose=i=>{D(i);A(0);cut(6)}
 const isCube=d===3&&!b,depth=Math.min(n,layers),sliced=isCube&&depth<n
 const formula=b?['','2 × '+n,'π × '+n+'²','4/3 × π × '+n+'³','π² × '+n+'⁴ / 2'][d]:Array(d).fill(n).join(' × ')
 const comments=['לנקודה אין גודל. המספר מסמן איפה היא נמצאת על הסרגל.',b?'הקטע עובר דרך המרכז. אורכו שווה לשני רדיוסים.':'אם נזיז את הקטע בכיוון חדש, נוכל לצייר ריבוע.',b?'כל הנקודות שמרחקן מהמרכז קטן מהרדיוס או שווה לו ממלאות את העיגול.':'ספרו כמה משבצות יש בשורה אחת, ואז כמה שורות.',b?'דמיינו שחותכים תפוז לפרוסות דקות. במרכז מתקבל העיגול הכי גדול.':'בכל שכבה יש '+n*n+' קוביות קטנות. כמה יש ב־'+n+' שכבות?',b?'אנחנו רואים חתך תלת־ממדי. הזיזו את החתך מהמרכז לקצה. הנפח הארבע־ממדי של הגוף כולו נשאר קבוע.':'זהו היטל של טסרקט. הקווים הכתומים מחברים שתי קוביות בכיוון רביעי. סובבו אותו וחפשו את כל 16 הקודקודים.']
 return <div className="panel newLab">
 <div className="dimSteps"><Choices label="ממד" items={['0 · נקודה','1 · אורך','2 · שטח','3 · נפח','4 · בונוס']} value={d} on={choose}/></div>
 <div className="split science"><div className="controls">
 <Choices label="משפחת צורות" items={['מריבוע לקובייה','מעיגול לכדור']} value={type} on={v=>{T(v);A(0);cut(6)}}/>
 <Slider name={!d?'מיקום הנקודה':b?'רדיוס':isCube?'צלע הבסיס':d===1?'אורך הקטע':'אורך הצלע'} v={n} set={x=>{N(x);cut(6)}} max={6} unit="ס״מ"/>
 {isCube&&n>1&&<Slider name="מספר שכבות" min={1} max={n} v={depth} set={cut} color="coral"/>}
 {d===4&&<Slider name={b?'מיקום החתך':'סיבוב בהיטל'} min={b?-100:0} max={b?100:180} v={a} unit={b?'%':'°'} set={A} color="coral"/>}
 <p>{isCube&&n>1?'בכל שכבה יש '+n*n+' קוביות קטנות. הורידו שכבות והחזירו אותן. איך הנפח משתנה?':comments[d]}</p>
 <div className="gActions"><Reset run={()=>{T(0);N(3);choose(0)}}/><button className="primary" onClick={()=>choose((d+1)%5)}>{d===4?'חזרה לנקודה':'לממד הבא'}</button></div></div>
 <div className="board"><h2>{sliced?'תיבה':(b?round:names)[d]}</h2><Shape d={d} n={n} b={b} a={a} depth={depth}/>
 <div className="read13"><span>{measures[d]}</span><b dir="ltr">{sliced?[n,n,depth].join(' × ')+' = '+(n*n*depth):d?formula+(b&&d>1?' ≈ ':' = ')+num(measure(d,n,b)):'x = '+n}</b><span>{d?units[d]:'ס״מ מימין לאפס'}</span></div>
 </div></div></div>
}
function Explain(){return <ExplainSteps steps={[
 ['כמה כיוונים יש?','נקודה מסמנת מקום. גם אם מציירים אותה גדולה כדי לראות אותה, אין לה אורך. אם גוררים אותה בקו ישר היא משאירה קטע.','הקטע כאן באורך 3 ס״מ. אפשר לנוע עליו רק לאורך כיוון אחד, קדימה או אחורה.'],
 ['מה נוסף לריבוע?','מזיזים את הקטע 3 ס״מ בכיוון ניצב לו. עכשיו אפשר לנוע גם למעלה ולמטה.','בכל שורה 3 משבצות ובסך הכול 3 שורות. השטח הוא 9 סמ״ר.'],
 ['מוסיפים עומק','נסדר שלוש שכבות זו מאחורי זו. חלק מהקוביות מסתתרות, אבל הן עדיין תופסות מקום.','3 שכבות של 9 קוביות נותנות נפח של 27 סמ״ק.'],
 ['איך נראית קובייה בממד הרביעי?','משכפלים קובייה ומחברים קודקודים מתאימים בכיוון חדש. קשה לדמיין את הכיוון הזה, אז מציירים היטל, כמו צל של גוף על דף.','כאן מדובר בכיוון מרחבי נוסף. לטסרקט עם צלע 3 יש נפח ארבע־ממדי של 81 יחידות בחזקת 4.']
 ]} draw={s=><><Shape d={s+1} n={3} uid="dexp"/><div className="math" dir="ltr">{['3','3 × 3 = 9','3 × 3 × 3 = 27','3 × 3 × 3 × 3 = 81'][s]}</div></>}/>}
export const dimensions:Lab={id:'dimensions',title:'מסע בין ממדים',category:'מתמטיקה',hook:'איך מנקודה אחת מגיעים לקובייה, ומה יש מעבר לה?',intro:'בחרו צורה, שנו את הגודל וגלו מה אפשר למדוד כשמוסיפים עוד כיוון.',Explore,Explain,
 terms:[['ממד','כיוון עצמאי שבו אפשר לנוע בתוך צורה.'],['שטח','כמה ריבועי יחידה מכסים משטח.'],['נפח','כמה מקום תופס גוף במרחב.'],['רדיוס','המרחק ממרכז העיגול או הכדור לשפה שלו.'],['π (פאי)','היחס בין היקף המעגל לקוטר שלו, בערך 3.14.'],['היטל','תמונה של גוף במרחב עם פחות ממדים.'],['חתך','הצורה שמתקבלת כשפורסים גוף במקום מסוים.']],
 questions:[
 Q('נקודה עברה מסימון 2 לסימון 5. מה השתנה?',['השטח שלה','המיקום שלה','הנפח שלה','האורך שלה'],1,'אילו מידות יש לנקודה עצמה?','נקודה מציינת מקום, ואין לה גודל.'),
 Q('מה אורך הקטע בין 2 ל־7 על סרגל בס״מ?',['2 ס״מ','7 ס״מ','9 ס״מ','5 ס״מ'],3,'ספרו את הרווחים בין הסימונים.','מחסרים 2 מ־7 ומקבלים 5.'),
 Q('כמה משבצות יחידה יש בריבוע שצלעו 4 יחידות?',['16','8','12','4'],0,'בכל שורה 4 משבצות. כמה שורות יש?','ארבע שורות של ארבע משבצות הן 16 משבצות.'),
 Q('לקובייה צלע באורך 3 ס״מ. מה נפחה?',['9 סמ״ק','18 סמ״ק','27 סמ״ק','12 סמ״ק'],2,'בכל שכבה 9 קוביות.','יש 3 שכבות, ולכן הנפח 27 סמ״ק.'),
 Q('מה הקוטר של עיגול שהרדיוס שלו 5 ס״מ?',['5 ס״מ','10 ס״מ','15 ס״מ','25 ס״מ'],1,'עברו מהשפה למרכז ומשם לצד השני.','הקוטר מורכב משני רדיוסים.'),
 Q('מכפילים את אורך הצלע של קובייה. פי כמה גדל הנפח?',['פי 2','פי 4','פי 6','פי 8'],3,'כל אחד משלושת הממדים מוכפל.','מכפילים 2 בשלושה כיוונים ומקבלים 8.')]}
