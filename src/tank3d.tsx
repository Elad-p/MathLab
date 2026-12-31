import React,{useState,useEffect,useRef} from 'react'
import {seq,num} from './workshop'
import {floatInfo} from './density'

export const fluids=[
 {name:'שמן',rho:.8,c:'#edaa20',ink:'#aa6912'},
 {name:'מים',rho:1,c:'#39b9e7',ink:'#176691'},
 {name:'מי מלח',rho:1.2,c:'#22c5bc',ink:'#087d77'}]
export const samples=[
 {name:'עץ אורן',m:270,v:600,skin:['#ffde91','#e7a550','#bc7334']},
 {name:'שעם',m:120,v:600,skin:['#efb77f','#c58754','#a0643c']},
 {name:'קרח',m:460,v:500,skin:['#f0feff','#b4e9ff','#78bfdc']},
 {name:'גומי',m:550,v:500,skin:['#fe9782','#e66553','#b74643']},
 {name:'אבן',m:1100,v:400,skin:['#abb7c6','#8997ac','#5b6d82']},
 {name:'תיבה אישית',m:540,v:600,skin:['#ffcc74','#f59443','#e16d2c']}]
export function Sample({skin}){
 return <svg width="50" viewBox="0 0 60 55" aria-hidden="true"><g stroke="#333648" strokeWidth="1.7" strokeLinejoin="round">
 <path d="M5 14 34 5 55 16 27 26Z" fill={skin[0]}/><path d="M5 14 27 26V50L5 38Z" fill={skin[2]}/><path d="M27 26 55 16V40L27 50Z" fill={skin[1]}/><path d="M30 29 52 21" stroke="white" opacity=".6"/></g></svg>
}
type V=[number,number]
const line=(a:V,b:V)=>'M'+a+'L'+b
function plane(a:V,b:V,d:V){return 'matrix('+[(b[0]-a[0])/100,(b[1]-a[1])/100,(d[0]-a[0])/100,(d[1]-a[1])/100,...a].join(' ')+')'}
function Call({x,y,to,title,value,go}){
 const right=x>360
 return <g onClick={go} className="call13" transform={'translate('+x+' '+y+')'}>
 <path d={'M'+(right?0:162)+' 33L'+(right?-15:177)+' 33L'+(to[0]-x)+' '+(to[1]-y)} fill="none" stroke="#26334b" strokeDasharray="4 4" strokeWidth="1.6"/>
 <circle cx={to[0]-x} cy={to[1]-y} r="5" strokeWidth="3" stroke="#0b999a" fill="white"/>
 <rect width="162" height="65" rx="7" fill="#fffaf1" stroke="#ccc2ad"/>
 <text x="81" y="20" fontSize="17" fill="#243044">{title}</text><text x="81" y="44" fontSize="16" style={{direction:"rtl"}} fill="#336265">{value}</text></g>
}
export function Bench({m,v,f,s,angle,rotate,zoom,select,labels,forces,drop,side}){
 const fluid=fluids[f],info=floatInfo(m,v,fluid.rho)
 const [fall,set]=useState(1)
 useEffect(()=>{
 if(!drop||matchMedia('(prefers-reduced-motion: reduce)').matches){set(1);return}
 const start=performance.now()
 let id=0
 function tick(now:number){const t=Math.max(0,Math.min(1,(now-start)/1150));set(t===1?1:1-(1+7*t)*Math.exp(-7*t));if(t<1)id=requestAnimationFrame(tick)}
 set(0);id=requestAnimationFrame(tick)
 return ()=>cancelAnimationFrame(id)
 },[drop])
 const drag=useRef<{x:number,base:number}|null>(null),moved=useRef(false)
 const t=(side?0:angle)*Math.PI/180,C=Math.cos(t),S=Math.sin(t),pitch=side?0:.34,up=Math.sqrt(1-pitch*pitch)
 const project=(x:number,y:number,z:number):V=>[370+(x*C-z*S)*zoom,276+((x*S+z*C)*pitch-(y-111)*up)*zoom]
 const edge=11*Math.cbrt(v),level=164+info.displaced*11**3/(332*242)
 const goal=info.state==='צפה'?level-edge*info.ratio:info.state==='מרחפת'?(level-edge)/2:0
 const bottom=goal+(1-fall)*(Math.min(248,305-edge)-goal)
 function quad(w:number,l:number,y:number):V[]{return [[-w,-l],[w,-l],[w,l],[-w,l]].map(([x,z])=>project(x,y,z))}
 const front=(i:number)=>[ -C,S,C,-S ][i]>1e-6
 function walls(w,l,y,height,fill,edgeColor,visible=true,opacity=1,sw=1.6){
 const top=quad(w,l,y+height),base=quad(w,l,y)
 return seq(4).map(i=>{const j=(i+1)%4
 return visible===front(i)?<polygon key={i} points={[top[i],top[j],base[j],base[i]].join(' ')} fill={typeof fill==='string'?fill:fill[i%2]} fillOpacity={opacity} stroke={edgeColor} strokeWidth={sw} strokeLinejoin="round"/>:null})
 }
 const board=(y,fill:string,w=180,l=135)=><polygon points={quad(w,l,y).join(' ')} fill={fill} stroke="#273650" strokeWidth="2"/>
 const top=quad(edge/2,edge/2,bottom+edge),low=quad(edge/2,edge/2,bottom)
 const skin=samples[s].skin,high=project(0,bottom+edge,0),mid=project(0,bottom+edge/2,0)
 const partial=Math.min(1,Math.max(0,(level-bottom)/edge))
 const massForce=m*9.81/1000,liftForce=v*fluid.rho*partial*9.81/1000
 const unit=86/Math.max(liftForce,massForce)
 function arrow(x,y,h,c,txt){
 const dy=h>0?1:-1
 return <g transform={'translate('+x+' '+y+')'}><path d={'M0 0V'+h} stroke={c} strokeWidth="6"/><path d={'M0 '+(h+dy*9)+'l-9 '+(-15*dy)+'h18Z'} fill={c}/>
 <rect x="-46" width="92" y={h+dy*27-14} height="28" fill="white" rx="6"/><text y={h+dy*27} fontSize="16" fill={c}>{txt}</text></g>
 }
 const selectPart=i=>{if(!moved.current)select(i)}
 return <svg viewBox="0 0 740 528" className="tank13" role="img" aria-label="דגם מסתובב של תיבה במכל נוזל" onPointerDown={e=>{moved.current=false;drag.current={x:e.clientX,base:angle}}} onPointerMove={e=>{if(!drag.current||side)return
 const dx=e.clientX-drag.current.x
 if(Math.abs(dx)>4){moved.current=true;e.currentTarget.setPointerCapture(e.pointerId);rotate(drag.current.base+dx*.45)}}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null} onPointerLeave={()=>drag.current=null}>
 <defs><pattern id="paper13" width="60" height="34" patternUnits="userSpaceOnUse"><path d="M0 0L60 34M0 34L60 0" stroke="#b0a893" strokeWidth=".65" opacity=".4"/></pattern>
 <linearGradient id="fluid13" x2="0" y2="1"><stop stopColor={fluid.c} stopOpacity=".24"/><stop offset="1" stopColor={fluid.ink} stopOpacity=".55"/></linearGradient>
 <pattern id="grain13" width="110" height="38" patternUnits="userSpaceOnUse"><path d="M-10 5Q35 0 63 8T112 9M0 18C22 15 57 30 111 16M0 28Q45 35 110 27" stroke="#765237" opacity=".5" fill="none" strokeWidth="1.6"/><ellipse cx="42" cy="14" rx="12" ry="3" fill="none" stroke="#875126"/></pattern></defs>
 <rect width="740" height="528" fill="url(#paper13)"/>
 <polygon points={quad(188,142,-34).join(' ')} fill="#776644" opacity=".23"/>
 {walls(180,135,-25,19,['#47576b','#233449'],'#1a2535',true,1,2.5)}
 {board(-6,'#f5dfb8')}{walls(173,128,-6,6,'#b69167','#253348')}{board(0,'#fff4d7',173,128)}
 {seq(4).map(i=><circle key={i} cx={quad(169,124,1)[i][0]} cy={quad(169,124,1)[i][1]} r="3" fill="#405067"/>)}
 <g onClick={()=>selectPart(1)} style={{cursor:'pointer'}}>
 {walls(166,121,0,245,'#ceeff6','#4f7183',false,.18)}
 {walls(166,121,0,level,fluid.c,fluid.ink,false,.48)}
 <polygon points={quad(166,121,level).join(' ')} stroke={fluid.ink} strokeWidth="2" fill={fluid.c} fillOpacity=".51"/>
 {seq(3).map(i=><path key={i} d={line(project(-140+i*11,level,72+i*9),project(-78,level,72+i*9))} stroke="white" strokeWidth="2.5" opacity=".8"/>)}
 </g>
 <g onClick={()=>selectPart(0)} style={{cursor:'pointer'}}>
 {walls(edge/2,edge/2,bottom,edge,[skin[1],skin[2]],'#343242',true,1,2.4)}
 {seq(4).map(i=>front(i)&&<g key={i} transform={plane(top[(i+1)%4],top[i],low[(i+1)%4])}>
 {s<2&&<rect width="100" height="100" fill="url(#grain13)"/>}
 <path d="M4 4H96V96H4Z" fill="none" stroke="#fff" strokeWidth="2" opacity=".5"/>
 <rect x="21" y="37" width="58" height="26" rx="4" fill="#fff8df" stroke="#3c3743" strokeWidth="1.5"/>
 <text x="50" y="50" fill="#263650" fontSize="15">{m} g</text></g>)}
 <polygon points={top.join(' ')} stroke="#343242" strokeWidth="2.5" fill={skin[0]}/>
 {s<2&&<polygon points={top.join(' ')} fill="url(#grain13)"/>}
 {partial>0&&walls(edge/2,edge/2,bottom,edge*partial,fluid.c,fluid.ink,true,.35,1)}
 </g>
 <g pointerEvents="none">
 {walls(166,121,0,level,'url(#fluid13)',fluid.ink,true,.78,1.6)}
 {walls(166,121,0,245,'#ebffff','#395970',true,.07,2.4)}
 <polygon points={quad(166,121,245).join(' ')} stroke="#395970" strokeWidth="2.7" fill="none"/>
 <polygon points={quad(161,116,241).join(' ')} stroke="#78949b" strokeWidth="1.2" fill="none"/>
 {seq(4).map(i=>front(i)&&<g key={i} transform={plane(quad(166,121,245)[i],quad(166,121,245)[(i+1)%4],quad(166,121,0)[i])}>
 <path stroke="white" fill="none" strokeWidth="1.5" opacity=".86" d="M3 3H97V96M5 7V91M7 9V47"/>
 {seq(20).map(j=><path key={j} d={'M94 '+(91-j*4.25)+'h'+(j%5===0?-9:-4)} fill="none" stroke="#1e4d62" strokeWidth=".7"/>)}
 <path d="M1 98H99" stroke="white" strokeWidth="1.1"/></g>)}</g>
 {labels&&!forces&&fall===1&&<>
 <Call x={26} y={44} to={high} title={samples[s].name} value={m+' גרם'} go={()=>selectPart(0)}/>
 <Call x={548} y={74} to={project(110*C,level,-110*S)} title={fluid.name} value={fluid.rho+' גרם למ״ל'} go={()=>selectPart(1)}/>
 <Call x={24} y={385} to={project(-95*C,0,95*S)} title="נפח נוזל שנדחק" value={num(info.displaced)+' מ״ל'} go={()=>selectPart(2)}/>
 <Call x={551} y={369} to={project(edge*.43*C,bottom+edge*partial,edge*-.43*S)} title="חלק שקוע" value={num(info.ratio*100)+'%'} go={()=>selectPart(2)}/></>}
 {forces&&fall===1&&<g pointerEvents="none">{arrow(mid[0]-30,mid[1],unit*massForce,'#bc4333',num(massForce)+' N ↓')}{arrow(mid[0]+30,mid[1],-unit*liftForce,'#00766c',num(liftForce)+' N ↑')}
 {info.state==='שוקעת'&&fall===1&&arrow(mid[0]+123,project(0,0,0)[1],-unit*(massForce-liftForce),'#605198',num(massForce-liftForce)+' N ↑')}</g>}
 </svg>
}
