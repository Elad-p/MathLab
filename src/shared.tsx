import React from 'react'
export type Question={title:string, options:string[], correct:number, hint:string, why:string, picture?:React.ReactNode}
export type Lab={id:string,category:string,title:string,hook:string,intro:string,Explore:React.ComponentType<{legs:number[],setLegs:(v:number[])=>void}>,Explain:React.ComponentType<{legs:number[],setLegs:(v:number[])=>void}>,questions:Question[],terms:string[][]}
export function Icon({n}:{n:string}){
 const icons:Record<string,string>={
 book:'M12 6Q7 2 2 4V19Q7 17 12 21Q17 17 22 19V4Q17 2 12 6V21',
 home:'M3 10L12 3L21 10V21H15V14H9V21H3Z',
 lab:'M9 3H15M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M8 14H16',
 why:'M9 17C9 14 5 13 5 8A7 7 0 0 1 19 8C19 13 15 14 15 17ZM9 20H15M11 23H13M10 9L12 11L14 9M12 11V17',
 quiz:'M20 9A9 9 0 1 1 15 4M16 12A4 4 0 1 1 12 8M12 12L17 7H21L23 4H20V1L17 4V7',
 reset:'M3 5V11H9M3 11A9 9 0 1 1 5 18',x:'M5 5L19 19M5 19L19 5'
 }
 return <svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={icons[n]}/></svg>
}
export function Slider({name,min=1,max=10,step=1,v,set,color='blue',unit=''}:{name:string,min?:number,max?:number,step?:number,v:number,set:(n:number)=>void,color?:string,unit?:string}){
 return <label className={'slider '+color}><b>{name}</b><output>{v} {unit}</output><input type="range" dir="ltr" aria-label={name} min={min} max={max} step={step} value={v} onChange={e=>set(+e.target.value)} style={{'--p':100*(v-min)/(max-min)+'%'} as React.CSSProperties}/></label>
}
export function Reset({run}){return <button className="soft small" onClick={run}><Icon n="reset"/>איפוס</button>}
export function Modal({title,close,children}){
 const ref=React.useRef<HTMLDialogElement>(null)
 React.useEffect(()=>{const d=ref.current;d.showModal();return ()=>d.close()},[])
 return <dialog ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}><div className="modal"><div className="between"><h2>{title}</h2><button className="soft small" aria-label="סגירה" onClick={close}><Icon n="x"/></button></div>{children}</div></dialog>
}
export function Quiz({lab,home}:{lab:Lab,home:()=>void}){
 const [i,index]=React.useState(0),[tries,set]=React.useState<number[]>([]),[hint,toggle]=React.useState(false)
 const q=lab.questions[i],ok=q&&tries.includes(q.correct)
 function jump(n:number){index(n);set([]);toggle(false)}
 if(!q)return <div className="panel quiz"><h2>כל הכבוד! כל השאלות נפתרו.</h2><p>אפשר לנסות להסביר למישהו אחר את מה שגיליתם.</p><div className="row"><button className="primary" onClick={()=>jump(0)}>תרגול חוזר</button><button className="soft" onClick={home}>לכל המעבדות</button></div></div>
 return <div className="panel quiz">
 <div className="between"><strong>שאלה {i+1} מתוך {lab.questions.length}</strong><div className="progress">{lab.questions.map((_,j)=><i key={j} className={j<i||j===i&&ok?'done':j===i?'now':''}/>)}</div></div>
 <h2 aria-live="polite">{q.title}</h2>{q.picture}
 <div className="answers">{q.options.map((s,j)=><button key={i+'-'+j} disabled={ok||tries.includes(j)} className={'soft '+(tries.includes(j)?j===q.correct?'yes':'no':'')} onClick={()=>set([...tries,j])}>{s}</button>)}</div>
 <div role="status">{(tries.length>0||hint)&&<p className={'note '+(ok?'yes':'')}>{ok?'נכון! '+q.why:(tries.length?'ננסה שוב. ':'')+q.hint}</p>}</div>
 {ok?<button className="primary" onClick={()=>jump(i+1)}>{i===lab.questions.length-1?'לסיום':'לשאלה הבאה'}</button>:<button className="soft" disabled={hint} onClick={()=>toggle(true)}><Icon n="why"/>אפשר רמז?</button>}
 </div>
}
