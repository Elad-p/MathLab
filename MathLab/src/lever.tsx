import React,{useState} from 'react'
import {Weight} from './art'
import {Lab,Slider,Reset} from './shared'
function Beam({values:[m,d,n,e],update}:{values:number[],update?:(i:number,v:number)=>void}){
 const diff=m*d-n*e,angle=diff===0?0:diff>0?-11:11
 const ref=React.useRef<SVGSVGElement>(null),drag=React.useRef(-1)
 function onMove(ev:React.PointerEvent<SVGSVGElement>){
 if(!update||drag.current===-1)return
 const p=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(ref.current!.getScreenCTM()!.inverse())
 const x=(p.x-300)*(drag.current===1?-1:1)
 update(drag.current,Math.min(5,Math.max(1,Math.round(x/50))))
 }
 return <svg className="beam" viewBox="0 0 600 350" ref={ref} onPointerMove={onMove} onPointerCancel={()=>drag.current=-1} onPointerUp={()=>drag.current=-1} role="img" aria-label={'מנוף, '+(diff===0?'מאוזן':diff>0?'צד שמאל למטה':'צד ימין למטה')}>
 <ellipse cx="300" cy="299" rx="219" ry="11" fill="#ebe5ef"/>
 <g transform="translate(300 207)"><path d="M-48 93Q-54 93 -50 85L-9 0Q0 -19 9 0L50 85Q54 93 48 93Z" fill="#ffca27" stroke="#9c5a09" strokeWidth="3"/>
 <path d="M-37 82L-4 12" stroke="#fff09a" strokeWidth="6" strokeLinecap="round"/>
 <g className="tilt" style={{transform:'rotate('+angle+'deg)'}}>
 <rect x="-284" y="-12" width="568" height="24" rx="7" fill="#24bec2" stroke="#11677a" strokeWidth="3"/>
 <path d="M-278 -7H278" stroke="#9cf4ed" strokeWidth="3"/>
 {[-5,-4,-3,-2,-1,1,2,3,4,5].map(i=><g key={i} transform={'translate('+i*50+' 0)'}><path d="M0 1V11" stroke="#13576a" strokeWidth="3"/><text y="31" fontSize="19">{Math.abs(i)}</text></g>)}
 {[-1,1].map((side,j)=>{let mass=j?n:m,pos=j?e:d;return <g key={j} transform={'translate('+side*pos*50+' -13)'} style={{cursor:update?'grab':'default',touchAction:'none'}} onPointerDown={ev=>{if(update){drag.current=j?3:1;ev.currentTarget.setPointerCapture(ev.pointerId)}}}><Weight scale={.62+.048*mass} blue={!!j} label={String(mass)}/><rect x="-43" y="-96" width="86" height="96" fill="transparent"/></g>})}
 </g><circle r="9" fill="#fff" stroke="#155171" strokeWidth="4"/></g></svg>
}
function Explore(){
 const initial=[6,2,3,4], [v,set]=useState(initial),[m,d,n,e]=v,L=m*d,R=n*e
 function change(i:number,x:number){set(old=>old.map((a,j)=>i===j?x:a))}
 return <div className="panel split"><div className="controls">
 <div className="between"><h2>מאזנים את המנוף</h2><Reset run={()=>set(initial)}/></div>
 <Slider name="מסה משמאל" unit="ק״ג" v={m} color="coral" set={x=>change(0,x)}/>
 <Slider name="מרחק משמאל" max={5} unit="מ׳" color="coral" v={d} set={x=>change(1,x)}/>
 <Slider name="מסה מימין" unit="ק״ג" v={n} set={x=>change(2,x)}/>
 <Slider name="מרחק מימין" max={5} unit="מ׳" v={e} set={x=>change(3,x)}/>
 <div className="math"><div><strong className="coral">{m} × {d}</strong> {L===R?'=':L>R?'>':'<'} <strong className="blue">{n} × {e}</strong></div></div>
 </div><div className="board"><h2 aria-live="polite">{L===R?'המנוף מאוזן!':L>R?'צד שמאל יורד':'צד ימין יורד'}</h2>
 <Beam values={v} update={change}/><div className="readings" dir="ltr"><strong className="coral">{L}</strong><span dir="rtl">מסה × מרחק</span><strong className="blue">{R}</strong></div>
 <p>גררו את המשקולות לאורך הקורה. המספר שעל המשקולת הוא המסה בק״ג, והסימונים מציינים מרחק במטרים מהמרכז.</p>
 </div></div>
}
function Explain(){
 const [far,set]=useState(false)
 return <div className="panel split"><div className="controls"><h2>גם המרחק קובע</h2>
 <p>ככל שדוחפים רחוק יותר מנקודת המשען, קל יותר לסובב את הקורה. נסו לדמיין פתיחת דלת ליד הצירים ואז בעזרת הידית.</p>
 <p>בצד שמאל יש 6 ק״ג במרחק 2 מטרים. בצד ימין יש חצי מהמסה. מה יקרה אם נכפיל את המרחק שלה?</p>
 <div className="math">6 × 2 {far?'=':'>'} 3 × {far?4:2}</div>
 <button className="primary" onClick={()=>set(!far)}>{far?'קרבו את המשקולת הכחולה':'הכפילו את המרחק מימין'}</button></div>
 <div className="board"><Beam values={[6,2,3,far?4:2]}/><p>{far?'חצי מהמסה במרחק כפול מאזנת את המנוף.':'במרחקים שווים הצד הכבד יותר יורד.'}</p>
 <p className="fine">בקורה סימטרית שנתמכת במרכז, כוח הכובד פועל על שתי המסות באותו יחס. לכן מספיק להשוות מסה כפול מרחק. ההטיה ממחישה את כיוון הסיבוב בלבד.</p></div></div>
}
export const lever:Lab={id:'lever',title:'חוק המנוף',category:'פיזיקה',hook:'איך מרימים משקל כבד בכוח קטן?',intro:'הזיזו את המשקולות וגלו איך לאזן את הנדנדה גם כשהמסות שונות.',Explore,Explain,
 terms:[['נקודת משען','הנקודה שסביבה המנוף מסתובב.'],['זרוע המנוף','כאן זהו המרחק לאורך הקורה מנקודת המשען עד המשקולת.'],['מומנט כוח','השפעת כוח על סיבוב. כשהכוח ניצב לקורה, מכפילים את הכוח באורך הזרוע.'],['איזון','שני הצדדים מנסים לסובב את המנוף בכיוונים הפוכים באותה מידה.']],
 questions:[
 {title:'שתי משקולות נמצאות במרחק שווה מהמרכז. איזה צד יירד?',picture:<p>משמאל 7 ק״ג ומימין 4 ק״ג.</p>,options:['צד ימין','צד שמאל','המנוף יישאר מאוזן','אי אפשר לדעת'],correct:1,hint:'כשהמרחקים שווים, השוו בין המסות.',why:'במרחק שווה, הצד הכבד יותר יורד.'},
 {title:'איך אפשר להגביר את השפעת המשקולת הימנית בלי להחליף אותה?',options:['לקרב אותה למרכז','להרחיק אותה מהמרכז','לצבוע אותה','להניח אותה במרכז'],correct:1,hint:'חשבו איפה ממוקמת הידית בדלת.',why:'במרחק גדול יותר אותה משקולת מפעילה מומנט גדול יותר.'},
 {title:'משמאל 6 ק״ג במרחק 2 מ׳. באיזה מרחק נניח 3 ק״ג מימין כדי לאזן?',options:['1 מ׳','2 מ׳','3 מ׳','4 מ׳'],correct:3,hint:'המכפלה משמאל היא 12. כמה כפול 3 שווה 12?',why:'3 כפול 4 שווה 12, בדיוק כמו 6 כפול 2.'},
 {title:'משמאל 5 ק״ג במרחק 3 מ׳. מימין 4 ק״ג במרחק 4 מ׳. מה יקרה?',options:['צד ימין יירד','צד שמאל יירד','המנוף יתאזן','שני הצדדים יעלו'],correct:0,hint:'השוו את המכפלות של המסה והמרחק בשני הצדדים.',why:'המכפלה מימין היא 16 ומשמאל רק 15.'},
 {title:'במנוף מאוזן הכפלנו את המסה משמאל. מה יאזן אותו שוב?',options:['נכפיל את המרחק משמאל','נקטין את המסה מימין','נקטין בחצי את המרחק משמאל','נשאיר הכול במקום'],correct:2,hint:'איזו פעולה תבטל את השפעת הכפלת המסה?',why:'מסה כפולה במרחק חצי נותנת את אותה מכפלה.'}
 ]}
