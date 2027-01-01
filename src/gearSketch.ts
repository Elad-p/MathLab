import {Train,layout,trainBox,TAU,teethPath,windows,swatches} from './gearMath'
import type {Paint,Place} from './gearScene'
// Orthographic canvas renderer for devices without WebGL.
export function flatScene(canvas:HTMLCanvasElement,train:Train,tire:boolean,place:Place){
 const c=canvas.getContext('2d')!,wheels=layout(train),{w,d}=trainBox(train)
 const paths=wheels.map(({teeth})=>{
  const p=new Path2D()
  for(const pts of [teethPath(teeth),...windows(teeth)]){
   pts.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));p.closePath()
  }
  return p
 })
 let W=0,H=0,key='',dpi=Math.min(2,window.devicePixelRatio||1)
 function paint({turn,dir,view,labels,mark,focus}:Paint){
  const {az,el,zoom}=view,X=Math.cos(az),Z=Math.sin(az),S=Math.sin(el),C=Math.cos(el)
  const a=Math.min(W*.94/(Math.abs(X)*w+Math.abs(Z)*d+5),H*(labels?.79:.92)/((Math.abs(X)*d+Math.abs(Z)*w)*S+16*C+5))*zoom
  const cy=H*(labels?.552:.495)
  const point=(x,y,z)=>[W/2+a*(x*X-z*Z),cy+a*((x*Z+z*X)*S+(4-y)*C)]
  function at(x,y,z,t=0){const [u,v]=point(x,y,z)
   c.setTransform(a*dpi,0,0,a*S*dpi,u*dpi,v*dpi);c.rotate(az-t)}
  function rect(x,y,width,height,color,r=.5){
   c.beginPath();c.roundRect(x-width/2,y-height/2,width,height,r);c.fillStyle=color;c.fill()
  }
  function disc(x,z,r,color){c.beginPath();c.arc(x,z,r,0,TAU);c.fillStyle=color;c.fill()}
  function post(x,y,z,r,h,color,top){
   at(x,y,z);disc(0,0,r,color);c.rotate(-az);rect(0,-h*C/S/2,2*r,h*C/S,color,0);disc(0,-h*C/S,r,top)
  }
  c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height)
  at(0,-3.7,0);c.shadowColor='#84654277';c.shadowBlur=16;c.shadowOffsetY=6;rect(0,0,w,d,'#c1ae90',2);c.shadowBlur=0;c.shadowOffsetY=0
  for(let i=0;i<=6;i++){at(0,-2.8+i*.45,0);rect(0,0,w,d,i===6?'#ffedcf':'#cbab89',2)}
  for(let i=-Math.floor((w/2-3)/4);i<=Math.floor((w/2-3)/4);i++)for(let j=-Math.floor((d/2-3)/4);j<=Math.floor((d/2-3)/4);j++){
   disc(i*4,j*4,.66,'#997051');disc(i*4,j*4+.2,.58,'#dabc92')
  }
  for(let x of [-w/2+3,w/2-3])for(let z of [-d/2+3,d/2-3]){post(x,0,z,1.2,.68,'#047971','#18cfbb');at(x,.72,z);rect(0,0,1.5,.28,'#176060');rect(0,0,.28,1.5,'#176060')}
  const drive=wheels[0],length=Math.min(d/2-3,drive.r+6)
  for(const {r,cx} of wheels){at(cx,0,0);disc(0,0,r+1,'#62462633');post(cx,0,0,1.6,7,'#728092','#dae1ec')}
  for(let i=0;i<18;i++){at(drive.cx,i*.3,length/2-1);rect(0,0,10,length+3,i===17?'#fd6b59':'#d83a36',1.3)}
  for(let i=0;i<3;i++){at(drive.cx,1+i*1.4,length+.5);rect(0,0,5,.8,'#542b33')}
  const pos=wheels.map(({cx,r})=>{const [x,y]=point(cx,10,0);return {x,y,r:r*a,top:y-r*a*S}})
  const k=[W,H,az,el,zoom,labels].join()
  if(key!==k){place(pos);key=k}
  for(let j=0;j<=5;j++)wheels.forEach(({cx,r,role,factor,phase},i)=>{
   const [top,edge]=swatches[role]
   at(cx,6.5+.56*j,0,phase+factor*turn*TAU)
   c.fillStyle=j===5?top:edge;c.fill(paths[i],'evenodd')
   if(j===5){
    c.lineWidth=.105;c.strokeStyle='#192446aa';c.stroke(paths[i])
    if(mark){disc(r,0,.74,'white');disc(r,0,.55,'#ff3548')}
    if(tire&&role==='output'){disc(0,0,Math.min(6,r*.76),'#212a37');disc(0,0,Math.min(4,r*.52),'#ffc728')}
    if(labels&&!(tire&&role==='output'&&r<10)){
     c.rotate(-az+phase+factor*turn*TAU);c.scale(-Math.sign(factor)*dir,1)
     const R=r*.7;c.beginPath();c.arc(0,0,R,-2.08,-1.1);c.lineWidth=Math.min(.75,r*.09);c.strokeStyle='#fff';c.stroke()
     c.translate(R*Math.cos(-1.1),R*Math.sin(-1.1));c.rotate(.47);c.fillStyle='white';c.beginPath();c.moveTo(1.4,0);c.lineTo(-.45,1);c.lineTo(-.45,-1);c.fill()
    }
    post(cx,9.35,0,Math.min(2.75,r*.26),1.6,'#d59218','#ffdc46')
   }
  })
 }
 return {paint,resize(){W=canvas.clientWidth;H=canvas.clientHeight;canvas.width=W*dpi;canvas.height=H*dpi;key=''},dispose(){}}
}
