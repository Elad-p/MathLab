import React, {useState} from 'react'
import {Lab, Slider, Reset, Modal} from './shared'

export function seriesInfo(first:number, step:number, count:number) {
  const last = first + (count - 1) * step
  const pair = first + last
  const pairs = Math.floor(count / 2)
  const middle = count % 2 ? pair / 2 : 0
  return {last, pair, pairs, middle, sum:count * pair / 2}
}

const presets = [[1,1,100],[1,1,10],[2,3,7]]
const number = (n:number) => n.toLocaleString('en-US')

function Explore() {
  const [[first,step,count], update] = useState(presets[0])
  const [selected, select] = useState(0)
  const [help, show] = useState(false)
  const {last,pair,pairs,middle,sum} = seriesInfo(first,step,count)
  const other = count - 1 - selected
  const value = (i:number) => first + step*i
  const change = (v:number[]) => {update(v);select(0)}
  const cols = count <= 5 ? count : count <= 20 ? Math.ceil(count/2) : Math.ceil(Math.sqrt(count))
  const classic = first===1 && step===1 && count===100
  return <div className="panel split gaussLab">
    <div className="controls">
      <div className="between"><h2>בונים סדרה</h2><Reset run={()=>change(presets[0])}/></div>
      <div className="presets">{['גאוס עד 100','עד 10','7 בקפיצות'].map((label,i)=>
        <button key={label} aria-pressed={presets[i].join() === [first,step,count].join()} onClick={()=>change(presets[i])}>{label}</button>)}</div>
      <Slider name="המספר הראשון" v={first} set={v=>change([v,step,count])}/>
      <Slider name="גודל הקפיצה" v={step} color="green" max={9} set={v=>change([first,v,count])}/>
      <Slider name="כמה מספרים יש?" min={2} max={100} v={count} color="gold" set={v=>change([first,step,v])}/>
      <div className="gResult" aria-live="polite">
        <div>סכום הסדרה <b dir="ltr">{number(sum)}</b></div>
        <div dir="ltr">({first} + {last}) × {count} ÷ 2 = {number(sum)}</div>
      </div>
      <button className="primary" onClick={()=>show(true)}>איך הגענו ל־{number(sum)}?</button>
    </div>
    <div className="board pairsBoard">
      <div className="pairLine" dir="ltr" aria-live="polite">{selected===other?
        <span className="single">{value(selected)}</span>:
        <><span>{value(selected)}</span> + <span>{value(other)}</span> = <strong>{pair}</strong></>}</div>
      <p>{selected===other?'זה האיבר האמצעי. מוסיפים אותו פעם אחת.':'בחרו מספר וגלו עם מי הוא מתחבר מהקצה השני.'}</p>
      <div className={'numGrid '+(count<=20?'few':'')} dir="ltr" style={{gridTemplateColumns:'repeat('+cols+', minmax(0, 1fr))'}}>
        {Array.from({length:count},(_,i)=><button key={i}
          className={i===selected&&i===other?'single':i===selected?'chosen':i===other?'partner':''}
          aria-label={String(value(i))} aria-pressed={selected===i} onClick={()=>select(i)}>{value(i)}</button>)}
      </div>
      <div className="pairFoot"><b>{pairs===1?'זוג אחד':pairs+' זוגות'}{middle?' ועוד '+middle+' באמצע':''}</b>
        <button className="soft small" onClick={()=>select((Math.min(other,selected)+1)%Math.ceil(count/2))} disabled={count===2}>
        {Math.min(selected,other)===Math.ceil(count/2)-1?'חזרה לקצוות':middle&&Math.min(selected,other)===pairs-1?'מה נשאר?':'הזוג הבא'}</button></div>
    </div>
    {help&&<Modal title="הטריק של גאוס" close={()=>show(false)}>
      <p>{classic?'בגרסה המפורסמת של הסיפור, המורה ביקש מגאוס הקטן לחבר את כל המספרים מ־1 עד 100. גאוס מצא קיצור דרך!':'נשתמש בשיטה של גאוס עם המספרים שבחרתם.'}</p>
      <h3>מחברים מהקצוות פנימה</h3>
      <div dir="ltr" className="math">{first} + {last} = {pair}{pairs>1&&<><br/>{first+step} + {last-step} = {pair}</>}</div>
      <p>בכל צעד המספר הראשון גדל ב־{step} והאחרון קטן ב־{step}. הסכום נשאר {pair}.</p>
      <h3>סופרים את הזוגות</h3>
      <p>מתוך {count} מספרים קיבלנו {pairs===1?'זוג אחד':pairs+' זוגות'}.{middle?' נשאר המספר '+middle+' באמצע. נוסיף אותו פעם אחת.':''}</p>
      <div className="math" dir="ltr">{pairs} × {pair}{middle?' + '+middle:''} = {number(sum)}</div>
      <p>בלשונית ״למה זה עובד?״ אפשר לגלות איך לחשב גם בלי לספור זוגות.</p>
    </Modal>}
  </div>
}

function Explain(){
  const [phase,go]=useState(0)
  const row=[1,2,3,4,5,6,7]
  const titles=['החידה של גאוס','רושמים פעמיים','מחברים מלמעלה למטה','מחלקים בשתיים']
  const explanation=[
    'לפי הסיפור, המורה ביקש לחבר את המספרים מ־1 עד 100. גאוס הבחין שהראשון והאחרון נותנים 101, וכך גם השני והלפני אחרון. יש 50 זוגות כאלה!',
    'אבל מה אם יש מספר באמצע בלי בן זוג? ניקח סדרה של שבעה מספרים ונכתוב אותה שוב בסדר הפוך. הסכום של כל שורה זהה.',
    'בכל עמודה קיבלנו 8. אפילו המספר 4 שבאמצע קיבל בן זוג בשורה השנייה. יש 7 עמודות ולכן הסכום של שתי השורות הוא 56.',
    'ספרנו כל מספר פעמיים, ולכן נחלק את התוצאה בשתיים. זה עובד בכל סדרה עם קפיצה קבועה, גם כשהקפיצה גדולה מ־1.'
  ]
  return <div className="panel split gaussLab">
    <div className="controls"><h2>{titles[phase]}</h2>
      <p aria-live="polite">{explanation[phase]}</p>
      <div className="math">{['50 × 101 = 5,050','1 + 2 + 3 + 4 + 5 + 6 + 7','7 × 8 = 56','56 ÷ 2 = 28'][phase]}</div>
      <div className="gActions">{phase>0&&<button className="soft" onClick={()=>go(phase-1)}>הקודם</button>}
      <button className="primary" onClick={()=>go((phase+1)%4)}>{['ומה אם יש 7 מספרים?','חברו את העמודות','מצאו סכום של שורה אחת','בחזרה לסיפור'][phase]}</button></div>
    </div>
    <div className="board gDemo">
    {phase===0?<><h2>מה הסכום מ־1 עד 100?</h2>
      <div className="gExamples" dir="ltr">{[1,2,3,0,50].map((v,i)=>v?<div key={i} className="pairLine"><span>{v}</span> + <span>{101-v}</span> = <strong>101</strong></div>:<b key={i}>⋮</b>)}</div>
      <p>כשהזוג האחרון הוא 50 ו־51, כל המספרים כבר השתתפו.</p></>:
      <><h2>שתי שורות, אותו סכום</h2>
        <div className="gRows" dir="ltr">
          {row.map(x=><div key={x}><span>{x}</span><b>+</b><span className="back">{8-x}</span>{phase>=2&&<strong style={{animationDelay:x*.06+'s'}}>8</strong>}</div>)}
        </div>
        {phase===3?<div className="gRule"><b>הנוסחה לסכום סדרה חשבונית</b><div dir="ltr">Sₙ = n × (a₁ + aₙ) ÷ 2</div><p>מחברים את האיבר הראשון והאחרון, מכפילים במספר האיברים ומחלקים בשתיים.</p></div>:<p>{phase===1?'נסו לנחש מה יהיה הסכום בכל עמודה.':'גם באמצע מתקבל אותו סכום!'}</p>}</>}
    </div>
  </div>
}

export const gauss:Lab={
  id:'gauss',title:'סכום סדרה חשבונית',category:'מתמטיקה',hook:'איך גאוס חיבר את כל המספרים עד 100?',
  intro:'בסדרה חשבונית הקפיצה בין כל שני מספרים סמוכים קבועה. מה מגלים כשמחברים מהקצוות?',
  Explore,Explain,
  terms:[['סדרה חשבונית','רשימת מספרים שבה ההפרש בין כל איבר לאיבר שלפניו קבוע.'],['איבר','מספר אחד בסדרה. האיבר הראשון מסומן ב־a₁ והאחרון ב־aₙ.'],['הפרש','הקפיצה הקבועה מאיבר לאיבר. למשל, מ־2 ל־5 ומ־5 ל־8 הקפיצה היא 3.'],['מספר האיברים','כמה מספרים יש בסדרה. מסמנים אותו באות n.'],['סכום הסדרה','התוצאה כשמחברים את כל האיברים. הסימון הוא Sₙ.']],
  questions:[
    {title:'מה גודל הקפיצה בסדרה?',picture:<div className="math">3, 7, 11, 15, 19</div>,options:['3','4','5','7'],correct:1,hint:'חשבו כמה מוסיפים ל־3 כדי לקבל 7.',why:'מוסיפים 4 בכל צעד.'},
    {title:'בחידה של גאוס, מי בן הזוג של 17 בסדרה מ־1 עד 100?',options:['83','84','85','93'],correct:1,hint:'כל זוג צריך להגיע ל־101. כמה חסר ל־17?',why:'17 ועוד 84 הם 101.'},
    {title:'כמה זוגות יש כשמחברים מהקצוות את המספרים מ־1 עד 100?',options:['100','101','50','49'],correct:2,hint:'בכל זוג שני מספרים שונים.',why:'100 מספרים מתחלקים ל־50 זוגות.'},
    {title:'מה הסכום של כל המספרים מ־1 עד 100?',options:['5,000','10,100','100','5,050'],correct:3,hint:'הכפילו את מספר הזוגות בסכום של זוג אחד.',why:'50 פעמים 101 הם 5,050.'},
    {title:'מה הסכום של הסדרה הזאת?',picture:<div className="math">2, 5, 8, 11, 14</div>,options:['32','40','48','80'],correct:1,hint:'שני הזוגות נותנים 16 כל אחד. אל תשכחו את המספר שבאמצע.',why:'16 ועוד 16 ועוד 8 הם 40.'},
    {title:'המספר הראשון הוא 4, האחרון הוא 22 ויש 7 איברים בסדרה חשבונית. מה הסכום?',options:['91','182','78','26'],correct:0,hint:'חברו 4 ו־22, הכפילו ב־7 וחלקו בשתיים.',why:'סכום הקצוות הוא 26. מכפילים ב־7 ומחלקים בשתיים כדי לקבל 91.'}
  ]
}
