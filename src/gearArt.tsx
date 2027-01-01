import React from 'react'
import {TAU,swatches,teethPath,windows} from './gearMath'
const glyphs={
 sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
 mute:'M3 9H7L12 5V19L7 15H3ZM16 9l6 6M16 15l6-6',
 home:'M2 11 12 2 22 11M5 9V21H10V14H14V21H19V9',
 reset:'M4 11a8 8 0 1 0 3-5L4 9M4 3V9H10',
 swap:'M3 7H21L17 3M21 17H3L7 21',
 play:'M6 3 21 12 6 21Z',pause:'M6 4H10V20H6ZM15 4H19V20H15Z',
 one:'M20 8a9 9 0 1 0 1 7M21 3V9H15M10 10L12 8V16',
 plus:'M12 5V19M5 12H19',minus:'M5 12H19',
 focus:'M8 3H3V8M16 3H21V8M3 16V21H8M16 21H21V16M16 12A4 4 0 1 0 8 12A4 4 0 1 0 16 12',
 label:'M3 3H13L22 12L12 22L3 13ZM7 8h1',mark:'M3 20V4Q8 1 13 4T21 4V14Q17 17 13 14T3 14',
 turn:'M6 7Q12 3 18 7T19 16Q13 21 5 16L2 13M2 19V13H8',
 flip:'M6 7Q12 3 18 7T19 16Q13 21 5 16L2 13M2 19V13H8',
 slow:'M2 12L11 5V19ZM12 12L21 5V19Z',
 zoom:'M9 3A7 7 0 1 0 9 17A7 7 0 1 0 9 3M15 16L21 22M6 10H12M9 7V13',
 info:'M12 22A10 10 0 1 0 12 2A10 10 0 1 0 12 22M12 11V17M12 7V7.3',
}
export function Gi({i,size=22}){
 return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{transform:i==='flip'?'scaleX(-1)':''}}><path d={glyphs[i]} fill={['play','pause'].includes(i)?'currentColor':'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
const outlines=new Map<number,string>()
function path(n){
 if(!outlines.has(n))outlines.set(n,[teethPath(n),...windows(n)].map(line=>'M'+line.map(pt=>pt.map(x=>x.toFixed(2)).join(',')).join('L')+'Z').join(''))
 return outlines.get(n)
}
export function Cog({n=12,kind='input',diam=66,x=0,y=0,tilt=.78,spin=''}){
 const [color,shadow,light]=swatches[kind],s=diam/(n+2)
 return <g transform={'translate('+x+' '+y+') scale('+s+' '+s*tilt+')'}>
 <g className={spin}>{[.11,.08,.045,0].map(k=><path key={k} transform={'translate(0 '+(n*k)+')'} d={path(n)} fillRule="evenodd" fill={k?shadow:color} stroke={k?shadow:light} strokeWidth={n*.013} strokeLinejoin="round"/>)}
 <circle r={n*.137} fill={shadow}/><circle r={n*.12} cy={-n*.024} fill="#ffc620" stroke="#ffea88" strokeWidth={n*.015}/></g></g>
}
export function Planet(){return <svg className="planet20" viewBox="0 0 78 58" width="62" aria-hidden="true">
 <g transform="rotate(-29 32 28)" stroke="#18264a" strokeWidth="2"><ellipse cx="32" cy="28" rx="35" ry="8" fill="#ffca22"/><circle cx="32" cy="28" r="22" fill="#6245c9"/><path d="M15 20A19 19 0 0 1 38 11" fill="none" stroke="#ab96ff" strokeWidth="4" strokeLinecap="round"/><path d="M-2 27Q0 40 66 27Q66 36 31 37Q-1 36 -2 27" fill="#ffca22"/><circle cx="28" cy="16" r="3" fill="white" stroke="none"/></g>
 <g transform="translate(59 40) scale(2)"><path d={path(12).split('Z')[0]+'Z'} fill="#ffcc23" stroke="#16294d" strokeWidth="1" strokeLinejoin="round"/><circle r="2.1" fill="white" stroke="#19264c"/></g></svg>}
export function Piece({id,n=0,kind='input',size=95,small=false}){
 return <svg width={size} viewBox="0 0 108 76" aria-hidden="true">
 {n?<Cog x={54} y={34} diam={small?68:Math.min(84,n+48)} n={n} kind={kind} tilt={small?1:.7}/>:id==='motor'?<g transform="rotate(-12 56 40)">
 <path d="M13 47L4 56 26 69 99 63V46" fill="#ac2f3c"/><path d="M14 42L4 52 26 64 99 58V43" fill="#ff6357"/>
 <rect x="20" y="12" width="72" height="45" rx="15" fill="#e93e42"/><path d="M38 14H76Q88 16 89 25H38" fill="#ff8174"/><ellipse cx="32" cy="35" rx="17" ry="22" fill="#ff6558"/><ellipse cx="30" cy="35" rx="10" ry="14" fill="#952c38"/>
 <path d="M6 32H33V39H6" fill="#8799b2"/><path d="M6 32H32" stroke="#ccdcef" strokeWidth="3"/>
 {[30,37,44].map(y=><rect key={y} x="63" y={y} rx="2" width="20" height="3.5" fill="#452938"/>)}</g>:
 <g transform="rotate(-17 54 38)">{[69,58,47].map(x=><g key={x}><ellipse cx={x} cy="38" rx="27" ry="34" fill="#17223a" stroke="#455068" strokeWidth="3" strokeDasharray="5 2"/></g>)}<ellipse cx="47" cy="38" rx="19" ry="24" fill="#ffbf04" stroke="#b77c0c" strokeWidth="3"/>{Array.from({length:6},(_,i)=><ellipse key={i} cx={47+12*Math.cos(TAU*i/6)} cy={38+15*Math.sin(TAU*i/6)} rx="3.4" ry="5" fill="#764826"/>)}<ellipse cx="47" cy="38" rx="5" ry="7" fill="#e6edfa"/></g>}
 </svg>
}
export function GearCard(){return <svg viewBox="0 0 340 238" className="art" aria-hidden="true">
 <g transform="translate(4 0)"><path d="M33 169L57 85H285L314 168Q317 189 298 189H52Q28 190 33 169" fill="#bc9872"/><path d="M33 162L57 81H285L314 162Q317 179 298 179H52Q28 180 33 162" fill="#fff1cd" stroke="#9d815d" strokeWidth="2"/>
 {[54,291].map(x=><ellipse key={x} cx={x} cy="166" rx="8" ry="6" fill="#15b9b6"/>)}
 <rect x="216" y="109" width="65" height="47" fill="#ef4943" rx="11"/><path d="M239 140h19m-19 8h19" stroke="#783643" strokeWidth="4" strokeLinecap="round"/>
 <Cog n={36} x={136} y={98} diam={178} kind="output" spin="ccw20"/><Cog n={12} x={249} y={98} diam={65} spin="cw20"/></g></svg>}
