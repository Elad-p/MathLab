import React from 'react'
import {createRoot} from 'react-dom/client'
import {Lab,Icon,Quiz,Modal} from './shared'
import {Art,Heading} from './art'
import {pythagoras} from './pythagoras'
import {lever} from './lever'
import {stats} from './stats'
import {gauss} from './gauss'
import {density} from './density'
import {motion} from './motion'
import {chance} from './chance'
import {dimensions} from './dimensions'
import {loop} from './loop'
import {Pilot} from './pilot'
import {GearLab} from './gears'
import {Planet,GearCard} from './gearArt'
import './style.css'
import './gear.css'
const pilot:Lab={...density,id:'archimedes',title:'ארכימדס בתלת־ממד',hook:'מה יצוף ומה ישקע? גלו בשולחן ניסוי שאפשר לסובב.',terms:[]}
const gears:Lab={...density,id:'gears',category:'הנדסה',title:'גלגלי שיניים',hook:'האם גלגל קטן יכול לסובב גלגל גדול פי שלושה?',terms:[['יחס העברה','מספר השיניים בגלגל המונע חלקי מספר השיניים בגלגל המניע.'],['סל״ד','מספר הסיבובים בדקה.']]}
const releases=[['pythagoras','lever','stats'],['gauss'],['density','motion'],['dimensions','chance','loop','archimedes'],['gears']]
const fresh=new Set(releases.slice(-3).flat())
const labs:Lab[]=[gears,dimensions,chance,loop,pythagoras,lever,stats,gauss,density,motion,pilot]
const tabs=['חוקרים','למה זה עובד?','מתרגלים'], paths=['explore','explain','practice']
function App(){
 const [legs,setLegs]=React.useState([3,4])
 const [hash,route]=React.useState(location.hash),[category,filter]=React.useState('הכול'),[dictionary,open]=React.useState(false)
 const [id,step]=hash.slice(1).split('/'),lab=labs.find(x=>x.id===id),active=Math.max(0,paths.indexOf(step))
 React.useEffect(()=>{function change(){route(location.hash);open(false);window.scrollTo(0,0)}window.addEventListener('hashchange',change);return ()=>window.removeEventListener('hashchange',change)},[])
 React.useEffect(()=>{document.title=lab?lab.title+' | מעבדת הסקרנות':'מעבדת הסקרנות'},[lab])
 const home=()=>location.hash='home'
 if(lab===gears)return <GearLab route={step}/>
 if(lab===pilot)return <Pilot/>
 return <>
 <header><div className="wrap bar">
 <button className="brand" onClick={home} aria-label="מעבדת הסקרנות, דף הבית"><Planet/>מעבדת הסקרנות</button>
 {lab&&<nav>{tabs.map((name,i)=><button key={name} aria-current={i===active?'page':undefined} onClick={()=>location.hash=lab.id+'/'+paths[i]}><Icon n={['lab','why','quiz'][i]}/>{name}</button>)}</nav>}
 <div className="row">{lab&&<button className="soft home" onClick={home} aria-label="דף הבית"><Icon n="home"/></button>}<button className="soft book" aria-label="מילון מושגים" onClick={()=>open(true)}><Icon n="book"/><span>מילון מושגים</span></button></div>
 </div></header>
 <main className={'wrap '+(lab?'lesson':'catalog')}>
 {!lab?<><Heading>מה נחקור היום?</Heading>
 <div className="filters" role="group" aria-label="סינון לפי תחום">{['הכול',...new Set(labs.map(l=>l.category))].map(c=><button key={c} aria-pressed={category===c} onClick={()=>filter(c)}>{c}</button>)}</div>
 <div className="cards">{labs.filter(l=>category==='הכול'||category===l.category).map(l=><a href={'#'+l.id+'/explore'} key={l.id} className={'panel card '+l.id}>
 <div className="thumb"><span className="tag">{l.category}</span>{l===pilot?<span className="beta13">ניסיוני</span>:fresh.has(l.id)?<span className="beta13">חדש</span>:null}{l===gears?<GearCard/>:<Art id={l.id}/>}</div>
 <div className="body"><h2>{l.title}</h2><p>{l.hook}</p><div className="primary">למעבדה</div></div>
 </a>)}</div></>:<>
 <Heading>{lab.title}</Heading>
 <p className="lead">{active===0?lab.intro:active===1?lab.hook:'בחרו תשובה לכל שאלה. אפשר לקבל רמז ולנסות שוב.'}</p>
 {labs.map(l=>l===lab?<div key={l.id}><div hidden={active!==0}><l.Explore legs={legs} setLegs={setLegs}/></div><div hidden={active!==1}><l.Explain legs={legs} setLegs={setLegs}/></div><div hidden={active!==2}><Quiz lab={l} home={home}/></div></div>:null)}
 </>}
 </main>
 {dictionary&&<Modal title="מילון מושגים" close={()=>open(false)}>{(lab?[lab]:labs).map(l=><section key={l.id}><h3>{l.title}</h3>{l.terms.map(([t,d])=><p key={t}><b>{t}</b> · {d}</p>)}</section>)}</Modal>}
 </>
}
createRoot(document.getElementById('root')!).render(<App/>)
