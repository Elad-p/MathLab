import React,{useState} from 'react'
import {Question} from './shared'
export const seq=(n:number)=>Array.from({length:n},(_,i)=>i)
export const num=(n:number)=>+(n.toFixed(2))
export function Q(title:string,options:string[],correct:number,hint:string,why:string):Question{return {title,options,correct,hint,why}}
export function Choices({items,value,on,label='בחירה'}){
 return <div className="pick13" role="group" aria-label={label}>{items.map((s,i)=><button key={i} aria-pressed={value===i} onClick={()=>on(i)}>{s}</button>)}</div>
}
export function ExplainSteps({steps,draw}){
 const [s,set]=useState(0)
 return <div className="split panel science newLab">
 <div className="controls"><b className="sub13">שלב {s+1} מתוך {steps.length}</b><h2>{steps[s][0]}</h2><p>{steps[s][1]}</p><div className="note">{steps[s][2]}</div>
 <div className="gActions"><button className="soft" disabled={!s} onClick={()=>set(s-1)}>הקודם</button><button className="primary" onClick={()=>set((s+1)%steps.length)}>{s===steps.length-1?'מהתחלה':'הבא'}</button></div></div>
 <div className="board" key={s}>{draw(s)}</div></div>
}
export function Die({n,x=0,y=0,size=74,blue=false}){
 const dots=[[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][n-1]
 return <g transform={'translate('+x+' '+y+') scale('+size/80+')'} strokeWidth="2.5" stroke={blue?'#1455aa':'#b43d49'}>
 <rect y="6" width="80" height="80" rx="17" fill={blue?'#419aff':'#ff8576'}/>
 <rect width="80" height="80" rx="17" fill={blue?'#ebf7ff':'#fff5eb'}/>
 <path d="M6 23Q6 6 23 6H60" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round"/>
 {dots.map(i=><circle key={i} cx={19+21*(i%3)} cy={19+21*Math.floor(i/3)} r="7.2" stroke="none" fill={blue?'#206cd4':'#ef4654'}/>)}</g>
}
export function Cube({n=3,size=140,depth=n}){
 const d=size/n
 return <g strokeWidth="1.65" strokeLinejoin="round">
 {seq(n).flatMap(i=>seq(n).map(j=><rect key={i+'f'+j} x={i*d} y={-j*d-d} width={d} height={d} fill="#90ccff" stroke="#2664b7"/>))}
 <g transform={'translate(0 '+(-size)+') matrix(1 0 .56 -.32 0 0)'}>{seq(n).flatMap(i=>seq(depth).map(j=><rect key={i+'u'+j} x={i*d} y={j*d} width={d} height={d} fill="#a4f1d7" stroke="#207e7b"/>))}</g>
 <g transform={'translate('+size+' 0) matrix(.56 -.32 0 1 0 0)'}>{seq(depth).flatMap(i=>seq(n).map(j=><rect key={i+'s'+j} x={i*d} y={-j*d-d} width={d} height={d} fill="#a991f9" stroke="#6546b0"/>))}</g></g>
}
export function NewArt({id}){
 if(id==='dimensions')return <g transform="translate(78 183)"><ellipse cx="92" cy="-12" rx="123" ry="23" fill="#b1d6eb"/><g className="lift13"><Cube size={117}/></g><path d="M-25 -92V15H80m-110 -100 5 -9 5 9M70 10l10 5 -10 5" stroke="#365583" strokeWidth="3" fill="none"/><circle cx="-25" cy="15" r="7" fill="#ef6152"/></g>
 if(id==='chance')return <g><ellipse cx="169" cy="182" rx="112" ry="16" fill="#f4cc9b"/><g className="lift13"><g transform="translate(52 84) rotate(-16)"><Die n={5} size={104}/></g><g transform="translate(182 56) rotate(16)"><Die n={2} size={102} blue/></g></g><path d="M73 48L61 31M60 60L42 54M280 145l15 5" fill="none" stroke="#ee9536" strokeWidth="6" strokeLinecap="round"/></g>
 if(id==='loop')return <g strokeLinecap="round"><path d="M43 193V57M66 194V98M90 194V139M166 195l23 -85 30 85" fill="none" stroke="#7795b0" strokeWidth="6"/><path d="M28 195H313" stroke="#77c5a8" strokeWidth="9"/>
 {[11,5].map(w=><path key={w} d="M29 44 C70 44 80 181 171 181 A65 65 0 1 0 170.9 181 H310" fill="none" stroke={w===11?'#34396f':'#ffae39'} strokeWidth={w}/>)}
 <g className="lift13" transform="translate(65 74) rotate(55)"><Cart/></g></g>
 return <g transform="translate(0 3)"><path d="M52 71L174 38 284 74 160 111Z" fill="#fafdff" stroke="#436e88" strokeWidth="3"/><path d="M52 71L160 111 284 74V172L160 212 52 170Z" fill="#c4f1ff" stroke="#436e88" strokeWidth="3"/><path d="M52 106L174 71 284 107 160 146Z" fill="#47ccde"/><g className="lift13" transform="translate(125 136)"><Cube n={1} size={60}/></g><path d="M52 106L160 146 284 107V172L160 212 52 170Z" fill="#208ebd" opacity=".47"/><path d="M160 111V212M65 116v43M78 126v20" stroke="white" strokeWidth="4"/></g>
}
export function Cart(){return <g stroke="#482a53" strokeWidth="2.4" strokeLinejoin="round">
 <path d="M-15 -17V-29Q-6 -31 -5 -16M4 -17V-29Q13 -31 14 -16" fill="#ffcb43"/>
 <path d="M-23 -19H24L19 -5H-18Z" fill="#ff665c"/><path d="M-16 -14H16" stroke="#ffdf9c" strokeWidth="3"/>
 {[-12,12].map(x=><circle key={x} cx={x} cy="-4" r="4" fill="white"/>)}</g>}
