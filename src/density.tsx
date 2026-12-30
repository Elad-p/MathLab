import React,{useState} from 'react'
import {Lab,Slider,Reset,Modal} from './shared'
import {Block} from './scenes'

const liquids=[
 {name:'שמן',rho:0.8,light:'#fff0ad',deep:'#efac22',edge:'#ac6708'},
 {name:'מים',rho:1,light:'#bceaff',deep:'#209ee6',edge:'#1260ad'},
 {name:'מי מלח',rho:1.2,light:'#a6f3e7',deep:'#08b79c',edge:'#006e66'}
]
export function floatInfo(m:number,v:number,rho:number){
 const capacity=v*rho
 const displaced=Math.min(m/rho,v)
 return {density:m/v,displaced,ratio:displaced/v, state:m<capacity?'צפה':m===capacity?'מרחפת':'שוקעת'}
}
const fmt=(x:number)=>String(+x.toFixed(3))
const relation=(x:number)=>Number.isInteger(x*1000)?'=':'≈'

function Tank({mass,volume,liquid}){
 const {state,ratio,displaced}=floatInfo(mass,volume,liquid.rho)
 // Cube side is proportional to the cube root of the volume. Tank area 500 cm².
 const side=12*Math.cbrt(volume),surface=135-12*displaced/500
 const top=state==='צפה'?surface-side*(1-ratio):state==='מרחפת'?(surface+353-side)/2:353-side
 return <svg viewBox="0 0 500 384" className="tank" role="img" aria-label={'התיבה '+state+' ב'+liquid.name+', '+Math.round(100*ratio)+' אחוזים מהנפח שקועים'}>
   <ellipse cx="250" cy="363" rx="219" ry="10" fill="#c2cce7" opacity=".5"/>
   <rect x="30" y="6" width="440" height="350" rx="16" fill="#f4fbff"/>
   <path d="M32 135H468" stroke="#8794b7" strokeWidth="2" strokeDasharray="6 5"/>
   <g className="waterMove" style={{transform:'translateY('+surface+'px)'}}>
     <rect x="32" width="436" height={353-surface} fill={liquid.light}/>
     <path d="M32 0H468" stroke={liquid.edge} strokeWidth="3"/>
   </g>
   <g stroke={liquid.edge} opacity=".62" strokeWidth="2">
    {Array.from({length:23},(_,i)=><path key={i} d={'M463 '+(338-i*13)+'h-'+(i%5===0?25:12)}/>)}
   </g>
   <g className="waterMove" style={{transform:'translate('+(250-side/2)+'px,'+top+'px)'}}><Block size={side}/></g>
   <g className="waterMove" style={{transform:'translateY('+surface+'px)'}}>
     <rect x="32" width="436" height={353-surface} fill={liquid.deep} opacity=".28"/>
     <path d="M33 0H467" stroke={liquid.edge} strokeWidth="2.5"/>
     <path d="M37 4H463" stroke="#fff" opacity=".65" strokeWidth="2"/>
     {[[94,60,6],[75,83,10],[107,123,5],[401,139,7],[390,112,4],[374,53,9]].map(([x,y,r])=><circle key={x} cx={x} cy={y} r={r} stroke="white" strokeWidth="2" opacity=".9" fill="none"/>)}
   </g>
   <path d="M30 6V337Q30 356 48 356H452Q470 356 470 337V6" fill="none" stroke="#355782" strokeWidth="6" strokeLinecap="round"/>
   <path d="M45 20V330Q45 341 56 341" fill="none" stroke="white" opacity=".88" strokeWidth="6" strokeLinecap="round"/>
 </svg>
}

function Explore(){
 const [m,mass]=useState(300),[v,volume]=useState(600),[l,liquid]=useState(1),[info,show]=useState(false)
 const fluid=liquids[l],{density,displaced,ratio,state}=floatInfo(m,v,fluid.rho)
 const percent=ratio*100, pct= +percent.toFixed(1)
 const compare=state==='צפה'?'<':state==='שוקעת'?'>':'='
 const sample=(x,y,k)=>{mass(x);volume(y);liquid(k)}
 return <div className="panel split science">
 <div className="controls">
   <div className="between"><h2>ניסוי במכל</h2><Reset run={()=>sample(300,600,1)}/></div>
   <div><h3>במה נמלא את המכל?</h3><div className="presets">{liquids.map((f,i)=><button key={f.name} aria-pressed={i===l} onClick={()=>liquid(i)}>{f.name}</button>)}</div></div>
   <Slider name="מסת התיבה" v={m} set={mass} min={100} max={1200} step={10} unit="גרם" color="coral"/>
   <Slider name="נפח התיבה" v={v} set={volume} min={100} max={1000} step={50} unit="מ״ל"/>
   <div className="gResult">
    <div>צפיפות התיבה <small>גרם למ״ל</small></div>
    <div dir="ltr">{m} ÷ {v} {relation(density)} {fmt(density)}</div>
    <div className="between fluidInfo"><span>צפיפות הנוזל</span><b>{fluid.rho} גרם למ״ל</b></div>
   </div>
   <button className="primary" onClick={()=>show(true)}>למה התיבה {state}?</button>
   <button className="soft" onClick={()=>sample(540,600,0)}>ניסוי השוואה בין נוזלים</button>
 </div>
 <div className="board">
   <h2 aria-live="polite">התיבה {state} ב{fluid.name}</h2>
   <Tank mass={m} volume={v} liquid={fluid}/>
   <div className="meterRow"><div><b>{pct}%</b>מהנפח בתוך הנוזל</div><div><b>{+displaced.toFixed(1)} מ״ל</b>נפח הנוזל שנדחק</div></div>
   <p>{m===540&&v===600?'בלי לשנות את התיבה, עברו בין שלושת הנוזלים. באיזה מהם התיבה שוקעת?':'מה יקרה אם תגדילו את המסה בלי לשנות את הנפח? נסו להגיע למצב של ריחוף.'}</p>
 </div>
 {info&&<Modal title="מה מחזיק את התיבה?" close={()=>show(false)}>
   <p>כוח הכובד מושך את התיבה למטה. הנוזל דוחף אותה למעלה. לפי עקרון ארכימדס, כוח הציפה שווה למשקל הנוזל שהתיבה דוחקת.</p>
   <h3>נשווה צפיפויות בגרם למ״ל</h3>
   <div className="math">{fmt(density)} {compare} {fluid.rho}</div>
   <p>{state==='צפה'?'התיבה פחות צפופה מהנוזל. רק חלק ממנה צריך לשקוע כדי לדחוק נוזל שמסתו שווה למסת התיבה.':state==='מרחפת'?'הצפיפויות שוות. כשהתיבה כולה טבולה הכוחות מאזנים זה את זה. היא יכולה לרחף בכל עומק, ובציור בחרנו להציג אותה באמצע.':'התיבה צפופה יותר מהנוזל. גם כשהיא כולה בפנים, כוח הציפה קטן ממשקלה. היא שוקעת עד שהתחתית תומכת בה.'}</p>
   <p>מסת הנוזל שנדחק היא {fmt(Math.min(m,v*fluid.rho))} גרם, ומסת התיבה היא {m} גרם.</p>
   <p className="note">הניסוי מציג תיבה אטומה במצב מנוחה. צפיפויות הנוזלים הן ערכים לדוגמה. הסימן ≈ מציין תוצאה מעוגלת.</p>
 </Modal>}
 </div>
}

function CrownTest({crown,inside}){
 const rise=inside?(crown?90:60):0
 return <g>
  <rect x="14" y="107" width="194" height="182" rx="8" fill="#eaf6ff"/>
  <rect x="17" y={234-rise} width="188" height={52+rise} fill="#8cdbff" className="rise"/>
  <g className="waterMove" style={{transform:'translate(110px,'+(inside?240:55)+'px)'}}>
  {crown?<g stroke="#99540c" strokeWidth="3" strokeLinejoin="round">
    <path d="M-42 23L-53 -28L-23 -8L0 -38L23 -8L53 -28L42 23Z" fill="#ffca38"/>
    <rect x="-44" y="14" width="88" height="14" rx="5" fill="#ffa321"/>
    <path d="M-9 -2L0 -14L9 -2L0 9Z" fill="#f64454"/>
    {[-52,0,52].map(x=><circle key={x} cx={x} cy={x?-28:-38} r="5" fill="#ffdc46"/>)}
  </g>:<path d="M-43 21L-34 -25H34L43 21Z" fill="#ffce37" stroke="#b06e11" strokeWidth="3"/>}
  </g>
  <path d="M14 107V279Q14 290 26 290H196Q208 290 208 279V107" fill="none" stroke="#344d80" strokeWidth="5" strokeLinecap="round"/>
  <path d="M16 234H206" stroke="#396793" strokeDasharray="6 4" strokeWidth="2"/>
  <path d={'M17 '+(234-rise)+'H205'} stroke="#1e92c8" strokeWidth="3"/>
  <text x="111" y="317" fontSize="21" fill="#25375e">{inside?(crown?'+15 mL':'+10 mL'):'193 g'}</text>
 </g>
}
function Explain(){
 const [step,go]=useState(0)
 return <div className="panel split science">
 <div className="controls">
   <h2>{['תעלומת הכתר','אאוריקה! מצאתי!','אותה מסה, נפח אחר','ומה הקשר לציפה?'][step]}</h2>
   <p>{[
    'לפי האגדה, מלך סירקוזה ביקש מארכימדס לבדוק אם הכתר שלו עשוי מזהב טהור בלי לפגוע בו. בניסוי שלנו נשווה כתר וגוש זהב טהור, כל אחד במסה של 193 גרם.',
    'לפי הסיפור, כשארכימדס נכנס לאמבטיה הוא הבחין שהמים עולים. הטבלנו את שני החפצים לגמרי בשני כלים זהים. מי דחק יותר מים?',
    'גוש הזהב דחק 10 מ״ל והכתר דחק 15 מ״ל. לכתר יש יותר נפח באותה מסה, ולכן הצפיפות שלו נמוכה יותר. בדוגמה שלנו הכתר המלא אינו עשוי מזהב טהור.',
    'שני החפצים שוקעים. הכתר דוחק יותר מים ולכן כוח הציפה עליו גדול יותר, אבל גם הוא קטן ממשקל הכתר. כדי לצוף, החפץ צריך לדחוק מספיק מים כדי לאזן את משקלו.'
   ][step]}</p>
   {step===2&&<div className="gResult"><div>צפיפות בגרם למ״ל</div><p className="between">זהב <b dir="ltr">193 ÷ 10 = 19.3</b></p><p className="between">כתר <b dir="ltr">193 ÷ 15 ≈ 12.87</b></p></div>}
   {step===3&&<p className="note">חזרו ל״חוקרים״ ובחרו מסה של 300 גרם ונפח של 600 מ״ל במים. האם מספיק שחצי מהתיבה יהיה בתוך המים?</p>}
   <div className="gActions">{step>0&&<button className="soft" onClick={()=>go(step-1)}>הקודם</button>}<button className="primary" onClick={()=>go((step+1)%4)}>{['הטבילו את החפצים','פענחו את התעלומה','ומה עם כוח הציפה?','בחזרה להתחלה'][step]}</button></div>
 </div>
 <div className="board">
   <div className="objectNames" dir="ltr"><strong>זהב טהור</strong><strong>כתר המלך</strong></div>
   <svg viewBox="0 0 470 344" role="img" aria-label="בדיקת הנפח של גוש זהב וכתר במכלי מים"><CrownTest crown={false} inside={step>0}/><g transform="translate(248 0)"><CrownTest crown inside={step>0}/></g></svg>
   <p>{step?'הקו המקווקו מסמן את מפלס המים לפני ההטבלה.':'שני הכלים מתחילים עם אותה כמות מים.'}</p>
   <p className="fine">המספרים להמחשה. החפצים מלאים, ללא חללי אוויר. האיור אינו בקנה מידה.</p>
 </div></div>
}
export const density:Lab={
 id:'density',category:'פיזיקה',title:'צפיפות וציפה',hook:'איך ארכימדס היה בודק את כתר המלך?',
 intro:'אותה תיבה יכולה לצוף בנוזל אחד ולשקוע באחר. נסו לגלות למה.',Explore,Explain,
 terms:[['מסה','כמה חומר יש בגוף. כאן מודדים בגרמים.'],['נפח','כמה מקום הגוף תופס. מיליליטר אחד שווה לסנטימטר מעוקב אחד.'],['צפיפות','המסה חלקי הנפח. כאן היא מתארת כמה גרמים יש בכל מ״ל.'],['דחיקת נוזל','החלק הטבול של הגוף תופס את המקום שבו היה הנוזל.'],['כוח הציפה','כוח כלפי מעלה שהנוזל מפעיל על גוף טבול. הוא שווה למשקל הנוזל שנדחק.']],
 questions:[
 {title:'תיבה במסה של 300 גרם תופסת 600 מ״ל. מה הצפיפות שלה בגרם למ״ל?',options:['2','0.5','300','900'],correct:1,hint:'חלקו את המסה בנפח.',why:'300 חלקי 600 הם חצי גרם למ״ל.'},
 {title:'צפיפות התיבה 0.5 וצפיפות המים 1 גרם למ״ל. כמה מנפח התיבה יהיה במים כשהיא צפה?',options:['הכול','רבע','חצי','שום חלק'],correct:2,hint:'חלקו את צפיפות התיבה בצפיפות המים.',why:'חצי מהנפח מספיק כדי לדחוק מים שמסתם שווה למסת התיבה.'},
 {title:'המסה נשארת קבועה והנפח מוכפל. מה יקרה לצפיפות?',options:['תקטן בחצי','תגדל פי שניים','לא תשתנה','תהיה אפס'],correct:0,hint:'אותה כמות חומר מתפרסת על נפח כפול.',why:'כשמחלקים אותה מסה בנפח כפול מקבלים חצי מהצפיפות.'},
 {title:'צפיפות התיבה 0.9, של השמן 0.8 ושל המים 1. מה יקרה?',options:['תשקע בשניהם','תצוף בשניהם','תצוף רק בשמן','תצוף רק במים'],correct:3,hint:'התיבה צפה כשצפיפות הנוזל גדולה משלה.',why:'התיבה צפופה יותר מהשמן ופחות צפופה מהמים.'},
 {title:'גוף טבול כולו דחק 40 מ״ל מים. מה נפחו?',options:['20 מ״ל','40 מ״ל','80 מ״ל','תלוי במסה'],correct:1,hint:'כל הגוף נמצא בתוך המים.',why:'נפח המים שנדחקו שווה לנפח החלק הטבול, ובמקרה הזה לכל הגוף.'},
 {title:'כתר וגוש זהב בעלי אותה מסה טבולים לגמרי. הכתר דחק יותר מים. מה אפשר להסיק?',options:['הכתר צפוף יותר','לשניהם אותה צפיפות','הכתר צפוף פחות','הכתר קל יותר'],correct:2,hint:'מי תופס יותר מקום באותה מסה?',why:'לכתר נפח גדול יותר. אותה מסה חלקי נפח גדול יותר נותנת צפיפות נמוכה יותר.'}
 ]}

