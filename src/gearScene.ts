import {Train,Wheel,TAU,Pt,layout,trainBox,teethPath,windows,swatches} from './gearMath'
import {flatScene} from './gearSketch'

export type View={az:number,el:number,zoom:number}
export const overview:View={az:-.10,el:.78,zoom:1}
export type Paint={turn:number,dir:number,mark:boolean,view:View,focus:string,labels:boolean}
export type Position={x:number,y:number,r:number,top:number}
export type Place=(p:Position[])=>void
export function scene(canvas:HTMLCanvasElement,train:Train,tire:boolean,place:Place){
 const T=(window as any).THREE
 let gl:any
 try{if(T)gl=canvas.getContext('webgl2',{alpha:true,antialias:true})||canvas.getContext('webgl',{alpha:true,antialias:true})}catch{}
 if(!gl)return flatScene(canvas,train,tire,place)
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true})
 renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.65))
 renderer.shadowMap.enabled=true
 renderer.shadowMap.type=T.PCFSoftShadowMap
 renderer.shadowMap.autoUpdate=false
 const world=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,1,700)
 const wheels=layout(train),{w,d}=trainBox(train),extent=Math.max(w,d)
 const mats=new Map<string,any>()
 function mat(color:string,metalness=0,roughness=.42){
  const key=color+metalness+','+roughness
  if(!mats.has(key))mats.set(key,new T.MeshStandardMaterial({color,roughness,metalness}))
  return mats.get(key)
 }
 function put(parent,geo,material,x=0,y=0,z=0){
  const o=new T.Mesh(geo,material)
  o.position.set(x,y,z);parent.add(o);o.castShadow=true;o.receiveShadow=true
  return o
 }
 const group=(parent,x=0,y=0,z=0)=>{const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
 function cyl(parent,r,h,x,y,z,color,seg=48){
  return put(parent,new T.CylinderGeometry(r,r,h,seg),typeof color==='string'?mat(color):color,x,y,z)
 }
 function ring(parent,r,thick,x,y,z,material){
  const mesh=put(parent,new T.TorusGeometry(r,thick,8,72),material,x,y,z)
  mesh.rotation.x=-Math.PI/2;return mesh
 }
 function extrude(parent,path,height,bevel,material,x,y,z){
  const geo=new T.ExtrudeGeometry(path,{depth:height-2*bevel,steps:1,bevelEnabled:true,bevelSegments:3,bevelThickness:bevel,bevelSize:bevel,curveSegments:6})
  const mesh=put(parent,geo,material,x,y+bevel,z)
  mesh.rotation.x=-Math.PI/2
  return mesh
 }
 function box(parent,x,y,z,width,length,height,r,material,b=.16){
  const a=width/2,c=length/2,p=new T.Shape()
  p.moveTo(-a+r,-c);p.lineTo(a-r,-c);p.quadraticCurveTo(a,-c,a,-c+r);p.lineTo(a,c-r);p.quadraticCurveTo(a,c,a-r,c);p.lineTo(-a+r,c);p.quadraticCurveTo(-a,c,-a,c-r);p.lineTo(-a,-c+r);p.quadraticCurveTo(-a,-c,-a+r,-c)
  return extrude(parent,p,height,b,material,x,y,z)
 }
 function texture(size,paint){
  const c=document.createElement('canvas');c.width=c.height=size;paint(c.getContext('2d'),size)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
 }
 const shadow=texture(128,(ctx,s)=>{const grad=ctx.createRadialGradient(64,64,0,64,64,64);for(const [k,a] of [[0,.52],[.58,.35],[.8,.16],[1,0]])grad.addColorStop(k,'rgba(55,28,12,'+a+')');ctx.fillStyle=grad;ctx.fillRect(0,0,s,s)})
 function shade(parent,x,y,z,a,b,opacity){
  const o=put(parent,new T.PlaneGeometry(a,b),new T.MeshBasicMaterial({map:shadow,transparent:true,opacity,depthWrite:false}),x,y,z);o.rotation.x=-Math.PI/2;o.castShadow=false;o.receiveShadow=false
 }
 const ivory=mat('#ffebc6'),teal=mat('#00bfb7'),red=mat('#ef4446'),black=mat('#212636'),steel=mat('#b5c5d1',.64,.32),yellow=mat('#ffbe09')
 const sun=new T.DirectionalLight(0xfff5df,2.15)
 sun.position.set(-37,72,28);sun.castShadow=true
 const sc=sun.shadow.camera
 sc.left=sc.bottom=-extent*.76;sc.right=sc.top=extent*.76;sc.near=1;sc.far=215;sc.updateProjectionMatrix()
 sun.shadow.mapSize.set(1536,1536);sun.shadow.bias=-.00035;sun.shadow.normalBias=.045;sun.shadow.radius=3
 const rim=new T.DirectionalLight(0xe2f5ff,1.42);rim.position.set(12,24,-45)
 const fill=new T.DirectionalLight(0xffedd8,.6);fill.position.set(45,14,9)
 world.add(new T.HemisphereLight(0xffffff,0xffdfdb,1.67),sun,rim,fill)
 const base=group(world)
 shade(base,1,-4,1,w*1.53,d*1.47,.8)
 box(base,0,-2.6,0,w-.5,d-.5,2.5,2.2,ivory,.34)
 const boardMap=texture(1024,(ctx,size)=>{
  ctx.fillStyle='#fff0d3';ctx.fillRect(0,0,size,size);ctx.scale(size/w,size/d)
  for(let i=-Math.floor((w/2-2.6)/4);i<=Math.floor((w/2-2.6)/4);i++)
   for(let j=-Math.floor((d/2-2.6)/4);j<=Math.floor((d/2-2.6)/4);j++){
    const x=w/2+i*4,y=d/2+j*4
    if(Math.abs(i*4)>w/2-6&&Math.abs(j*4)>d/2-6)continue
    const grad=ctx.createLinearGradient(x,y-.62,x,y+.62)
    grad.addColorStop(0,'#624532');grad.addColorStop(.65,'#c8a17d');grad.addColorStop(1,'#e6c299')
    ctx.beginPath();ctx.arc(x,y,.63,0,TAU);ctx.fillStyle=grad;ctx.fill();ctx.strokeStyle='#fffaf2';ctx.lineWidth=.12;ctx.stroke()
   }
 })
 const sheet=put(base,new T.PlaneGeometry(w-2,d-2),new T.MeshStandardMaterial({map:boardMap,roughness:.62}),0,-.085,0)
 sheet.rotation.x=-Math.PI/2;sheet.castShadow=false
 for(const x of [-w/2+3,w/2-3])for(const z of [-d/2+3,d/2-3]){
  cyl(base,2.1,1.5,x,-3.25,z,teal);shade(base,x,-3.96,z,8,8,.8)
  cyl(base,1.14,.58,x,.18,z,teal)
  ring(base,1.04,.095,x,.46,z,teal)
  for(let k=0;k<2;k++)put(base,new T.BoxGeometry(1.32,.05,.24),mat('#136568'),x,.49,z).rotation.y=k*Math.PI/2
 }
 const motor=group(base,wheels[0].cx,0,0)
 const length=Math.min(d/2-3,wheels[0].r+6)
 shade(motor,0,.01,length*.45,21,length*2.6,.91)
 box(motor,0,.06,length/2-1,11,length+4,.88,.75,red)
 box(motor,0,.8,length/2-1,9,length+3,4.6,1.55,red,.48)
 cyl(motor,3.3,1,0,5.46,0,black)
 for(let i=0;i<3;i++)box(motor,0,1.52+i*1.11,length+.94,4.4,.15,.39,.07,black,.045)
 for(const x of [-4.7,4.7])cyl(motor,.55,.5,x,1,length+.6,teal)
 for(const k of [0,1]){
 const pts=[[3.8,3,length-1-k],[6.5,2.4,length-1-k],[6.7,1,length-4-k],[5,.36,length-8-k]].map(a=>new T.Vector3(...a))
 put(motor,new T.TubeGeometry(new T.CatmullRomCurve3(pts),20,.21,10,false),k?red:black)
 }
 const parts=wheels.map((wheel,index)=>{
  const {teeth,role,cx,r}=wheel
  const paint=role==='input'?mat('#ffbb05',.03,.31):role==='output'?mat('#1253db',.04,.34):teal
  const mount=group(base,cx,0,0),rot=group(mount)
  shade(mount,0,.035,0,r*2.65,r*2.65,.66)
  if(index){cyl(mount,3.5,.9,0,.45,0,teal);cyl(mount,2.6,.65,0,1,0,black)}
  cyl(mount,1.5,7,0,3.5,0,steel)
  const profile=new T.Shape(teethPath(teeth).map(a=>new T.Vector2(...a)))
  for(const hole of windows(teeth))profile.holes.push(new T.Path(hole.map(a=>new T.Vector2(...a))))
  const gear=extrude(rot,profile,2.8,.017,paint,0,6.5,0)
  gear.receiveShadow=false
  ring(rot,r-1.73,.145,0,9.28,0,paint)
  const hub=Math.min(r*.3,3.7)
  cyl(rot,hub,.55,0,9.48,0,paint);ring(rot,hub-.08,.115,0,9.71,0,paint)
  const pin=Math.min(hub*.82,2.6)
  cyl(rot,pin,1.43,0,10.29,0,yellow);ring(rot,pin-.12,.14,0,11,0,yellow)
  cyl(rot,pin*.82,.08,0,11.03,0,mat('#ffd337'))
  if(tire&&role==='output'){
   const radius=Math.min(6,r*.76)
   cyl(rot,radius,2.3,0,11.1,0,black)
   for(let j=0;j<26;j++){
    const a=j*TAU/26;const block=put(rot,new T.BoxGeometry(radius*.2,2.35,.54),mat('#303748'),Math.sin(a)*radius,11.1,Math.cos(a)*radius)
    block.rotation.y=a
   }
   cyl(rot,radius*.63,.26,0,12.35,0,yellow);cyl(rot,.91,.35,0,12.65,0,steel)
   for(let j=0;j<6;j++){const a=j*TAU/6;cyl(rot,.44,.18,Math.sin(a)*radius*.389,12.46,Math.cos(a)*radius*.389,black)}
  }
  const dot=cyl(rot,.55,.16,r-.17,9.4,0,mat('#ff3553'),24)
  const edge=ring(rot,.57,.098,r-.17,9.49,0,mat('#ffffff'))
  const selection=ring(mount,r+1.55,.09,0,1.3,0,mat('#02a6a1'))
  const arrow=group(mount,0,9.92,0)
  const rad=r*.715
  const curve=new T.Shape()
  const arc=.56,thick=Math.min(.51,r*.06)
  curve.absarc(0,0,rad+thick,Math.PI/2-arc,Math.PI/2+arc,false)
  const vx=-rad*Math.sin(arc),vy=rad*Math.cos(arc)
  curve.lineTo(vx-thick*1.4,vy+thick*2.6)
  curve.lineTo(vx-thick*4.2,vy-thick*2.35)
  curve.lineTo(vx+thick*1.4,vy-thick*2.6)
  curve.absarc(0,0,rad-thick,Math.PI/2+arc,Math.PI/2-arc,true)
  curve.closePath()
  const pointer=put(arrow,new T.ShapeGeometry(curve),new T.MeshBasicMaterial({color:index?0xffffff:0x482a12,side:T.DoubleSide}))
  pointer.rotation.x=-Math.PI/2;pointer.castShadow=false
  const outline=put(arrow,new T.ExtrudeGeometry(curve,{depth:.025,bevelSize:.13,bevelThickness:.01,bevelSegments:1}),new T.MeshBasicMaterial({color:index?0x13336b:0xffed64}),0,-.055,0)
  outline.rotation.x=-Math.PI/2;outline.castShadow=false
  return {rot,arrow,dot,edge,selection,wheel}
 })
 let oldView='',W=0,H=0,shadowKey=''
 function paint(p:Paint){
  const {az,el,zoom}=p.view
  const key=[az,el,zoom,W,H,p.labels].join('/')
  if(oldView!==key){
   oldView=key
   const X=Math.abs(Math.cos(az)),Z=Math.abs(Math.sin(az))
   const needWidth=w*X+d*Z+5,needHeight=(d*X+w*Z)*Math.sin(el)+16*Math.cos(el)+5
   const scale=Math.min(W*.97/needWidth,H*(p.labels?(W<550?.81:.88):.96)/needHeight)*zoom
   const shift=(p.labels?.052:-.005)*H/scale
   camera.left=-W/scale/2;camera.right=-camera.left;camera.top=H/scale/2+shift;camera.bottom=-H/scale/2+shift
   camera.position.set(210*Math.sin(az)*Math.cos(el),4+210*Math.sin(el),210*Math.cos(az)*Math.cos(el))
   camera.lookAt(0,4,0);camera.updateProjectionMatrix();camera.updateMatrixWorld()
   place(wheels.map(({cx,r})=>{
    const q=new T.Vector3(cx,10,0).project(camera)
    return {x:(q.x+1)*W/2,y:(1-q.y)*H/2,r:r*scale,top:(1-q.y)*H/2-r*scale*Math.sin(el)}
   }))
  }
  for(const {rot,wheel,arrow,dot,edge,selection} of parts){
   rot.rotation.y=wheel.phase+wheel.factor*p.turn*TAU
   arrow.rotation.y=az+Math.PI
   arrow.scale.x=Math.sign(wheel.factor)*p.dir
   arrow.visible=p.labels&&!(tire&&wheel.role==='output'&&wheel.r<10)
   dot.visible=edge.visible=p.mark;selection.visible=p.focus===wheel.role
  }
  const sk=Math.round(p.turn*36)
  if(String(sk)!==shadowKey){renderer.shadowMap.needsUpdate=true;shadowKey=String(sk)}
  renderer.render(world,camera)
 }
 return {paint,resize(){W=Math.max(canvas.clientWidth,1);H=Math.max(canvas.clientHeight,1);renderer.setSize(W,H,false);oldView=''},dispose(){
  const resources=new Set<any>();world.traverse(o=>{if(o.geometry){resources.add(o.geometry);resources.add(o.material);if(o.material.map)resources.add(o.material.map)}})
  resources.forEach(o=>o.dispose());sun.shadow.dispose();renderer.dispose()
 }}
}
