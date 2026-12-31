import {NewArt} from './workshop'
import {FloatArt,RideArt} from './scenes'
import React from 'react'
export function Logo(){return <svg width="51" viewBox="0 0 56 54" aria-hidden="true"><g transform="rotate(-10 27 26)" stroke="#9b5c03" strokeWidth="2.5" strokeLinejoin="round"><path d="M7 6Q7 1 11 5L49 44Q52 48 46 48H10Q7 48 7 45Z" fill="#ffcf33"/><path fill="white" d="M18 26V38H30Z"/><path d="M14 48v-5m6 5v-3m6 3v-5m6 5v-3m6 3v-5"/></g><path d="M35 12l2-8m5 13 7-6m-3 13 8-1" fill="none" stroke="#7740ef" strokeWidth="4" strokeLinecap="round"/></svg>}
export function Heading({children}){
 return <h1>{[0,1].map(i=><svg key={i} viewBox="0 0 48 54" aria-hidden="true" className={'rays ray'+i}><path strokeLinecap="round" fill="none" strokeWidth="6" stroke="#7140e9" d="M35 18L18 4M28 29L4 24M33 40L16 49"/></svg>)}{children}<svg className="line" viewBox="0 0 160 15" aria-hidden="true"><path stroke="#ffca20" strokeWidth="9" fill="none" strokeLinecap="round" d="M6 10Q80 0 153 9"/></svg></h1>
}
export function GridSquare({x,y,n,size,angle=0,idx,grid=true}){
 const stroke=['#306fce','#0a997d','#7945cf'][idx],fill=['#acd6ff','#9bf0d8','#d2b9ff'][idx]
 return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}><rect width={size} height={size} fill={fill} stroke={stroke} strokeWidth="2.2" rx="1"/>
 {grid&&Array.from({length:Math.ceil(n)-1},(_,k)=>{const v=(k+1)*size/n;return <path key={k} d={'M'+v+' 0V'+size+'M0 '+v+'H'+size} stroke={stroke} opacity=".65" strokeWidth="1.3"/>})}</g>
}
export function Weight({x=0,scale=1,blue=false,label=''}){
 const color=blue?'#398efa':'#ff7660',edge=blue?'#134ea6':'#ad352d'
 return <g transform={'translate('+x+' 0) scale('+scale+')'} stroke={edge} strokeWidth="2.5">
 <circle cy="-72" r="14" strokeWidth="12" fill="none"/><circle cy="-72" r="14" stroke={color} strokeWidth="8" fill="none"/>
 <path d="M-42 -1Q-48 -1 -46 -9L-32 -54Q-31 -61 -23 -61H23Q31 -61 32 -54L46 -9Q48 -1 42 -1Z" fill={color}/>
 <path d="M-38 -10L-25 -51Q-24 -54 -18 -54H21" fill="none" stroke="#fff" strokeWidth="4" opacity=".48" strokeLinecap="round"/>
 <path d="M-44 -9H44" stroke="#151339" opacity=".16" strokeWidth="7"/>
 {label&&<text y="-21" fontSize="29" fill="white" fontWeight="900" stroke="none">{label}</text>}</g>
}
export function Stack({x,n,i,h=23,w=41}){
 const [fill,edge]=[['#4199ff','#1663c4'],['#ffcc36','#bf7211'],['#66dfbb','#17856d'],['#4199ff','#1663c4'],['#66dfbb','#17856d']][i]
 return <g transform={'translate('+x+' 0)'}>
 <rect x={-w*.22} y={-n*h-7} rx="3" width={w*.44} height="10" fill={fill} stroke={edge} strokeWidth="1.6"/>
 {Array.from({length:n},(_,j)=><g key={j} transform={'translate(0 '+(-(j+1)*h)+')'}>
 <rect x={-w/2} width={w} height={h} rx="4" fill={fill} stroke={edge} strokeWidth="1.7"/>
 <rect x={-w/2+3} y="2" width={w-6} height="3.4" fill="white" rx="2" opacity=".46"/>
 <rect x={w/2-6} width="5" height={h} fill={edge} rx="2" opacity=".4"/>
 <circle cy={h/2+1} r={h*.22} fill={edge} opacity=".48"/></g>)}</g>
}
export function Art({id}){return <svg viewBox="0 0 340 238" aria-hidden="true" className="art">
 {['dimensions','chance','loop','archimedes'].includes(id)?<NewArt id={id}/>:id==='density'?<FloatArt/>:id==='motion'?<RideArt/>:id==='gauss'?<g transform="translate(47 55)">
 <ellipse cx="123" cy="156" rx="137" ry="9" fill="#bed4fa" opacity=".5"/>
 {Array.from({length:6},(_,i)=><g key={i} transform={'translate('+i*41+' 0)'}>
 {Array.from({length:7},(_,j)=>{
   const top=j<6-i
   return <g key={j} transform={'translate(0 '+(2+j*22)+')'}><g className={top?'goldStep':''}>
    <rect width="40" height="21" rx="4" fill={top?'#ffce43':'#569ffa'} stroke={top?'#b87309':'#155bb6'} strokeWidth="1.6"/>
    <path d="M4 4H35" stroke="white" strokeWidth="3" opacity=".45" strokeLinecap="round"/>
   </g></g>
 })}
 </g>)}</g>:
 id==='pythagoras'?<g transform="translate(140 148)"><g className="grow">
 <GridSquare x={-54} y={-54} n={3} size={54} idx={0}/><GridSquare x={0} y={0} n={4} size={72} idx={2}/><GridSquare x={54} y={-126} n={5} size={90} idx={1} angle={36.8699}/>
 <path fill="#ffea60" stroke="#1c2544" strokeWidth="2.4" d="M0 0V-54L72 0ZM0 -10H10V0"/></g></g>:
 id==='lever'?<g transform="translate(170 148)"><ellipse cy="62" rx="131" ry="8" fill="#bc7141" opacity=".17"/><path d="M-34 63Q-39 63 -36 56L-5 4Q0 -4 5 4L36 56Q39 63 34 63Z" stroke="#aa6100" strokeWidth="2.5" fill="#ffcc21"/><path d="M-27 54L-1 10" stroke="#fff396" strokeWidth="5" strokeLinecap="round"/><g className="rock"><rect x="-151" y="-7" width="302" height="14" rx="5" fill="#19bfc3" stroke="#096879" strokeWidth="2.5"/><path d="M-147 -3H147" stroke="#82efef" strokeWidth="3"/><g transform="translate(0 -7)"><Weight x={-76}/><Weight x={116} scale={.67} blue/></g></g></g>:
 <g transform="translate(0 212)"><ellipse rx="145" ry="8" cx="170" fill="#18846b" opacity=".14"/>{[2,4,1,6,2].map((n,i)=><g className={'bounce s'+i} key={i} style={{animationDelay:i*.065+'s'}}><Stack i={i} x={50+i*60} h={25} n={n}/></g>)}<path d="M19 -75H321" stroke="#7326d2" strokeWidth="3.5" strokeDasharray="9 9" strokeLinecap="round"/></g>}
 </svg>}
