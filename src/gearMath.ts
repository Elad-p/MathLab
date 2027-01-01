export const TAU=2*Math.PI
export const sizes=[12,16,20,24,28,32,36,40,44,48]
export type Train={input:number,output:number,middle:number}
export const initial:Train={input:12,output:36,middle:0}
export const gcd=(a:number,b:number):number=>b?gcd(b,a%b):a
// Preserve exact fractions at whole motor turns, even after repeated steps.
export function turnLabel(distance:number,input:number,teeth:number,paused:boolean){
 const n=Math.round(distance),steps=n*input
 const whole=Math.floor(distance*input/teeth+1e-8)
 if(paused&&Math.abs(distance-n)<1e-8&&steps%teeth){
  const rem=steps%teeth,d=gcd(rem,teeth)
  return '\u2066'+(whole?whole+' ':'')+(rem/d)+'/'+(teeth/d)+'\u2069 סיבוב'+(whole?'ים':'')
 }
 const count=paused?Number((distance*input/teeth).toFixed(2)):whole
 return count+(count===1?' סיבוב':' סיבובים')
}
export function ratio({input,output}:Train){
 const d=gcd(input,output)
 return output/d+' : '+input/d
}
export function layout({input,output,middle}:Train) {
 const list=middle?[input,middle,output]:[input,output]
 let x=list.reduce((a,n)=>a+n,0)/2
 return list.map((teeth,i)=>{
  const role=i===0?'input':i===list.length-1?'output':'middle'
  const cx=x-teeth/2
  x-=teeth
  return {teeth,role,cx,r:teeth/2,factor:(i%2?1:-1)*input/teeth,phase:i%2?Math.PI/teeth:0}
 })
}
export type Wheel=ReturnType<typeof layout>[number]
export type Pt=[number,number]
const involute=(t:number)=>Math.tan(t)-t
// Common module 1, 25 degree pressure angle. Each flank consists of sampled
// involute points. Small clearance leaves space for the molded bevel.
export function teethPath(n:number):Pt[]{
 const r=n/2,alpha=25*Math.PI/180,base=r*Math.cos(alpha),root=r-1.23,tip=r+.94
 const out:Pt[]=[]
 const half=(radius:number)=>Math.PI/(2*n)+involute(alpha)-involute(Math.acos(Math.min(1,base/radius)))-.023/r
 const push=(radius:number,t:number)=>out.push([radius*Math.cos(t),radius*Math.sin(t)])
 const start=Math.max(root+.12,base)
 for(let i=0;i<n;i++){
  const t=i*TAU/n
  push(root,t-Math.PI/n)
  push(root,t-half(start)-.12/r)
  for(let j=0;j<=6;j++){const a=start+(tip-start)*j/6;push(a,t-half(a))}
  push(tip,t)
  for(let j=6;j>=0;j--){const a=start+(tip-start)*j/6;push(a,t+half(a))}
  push(root,t+half(start)+.12/r)
 }
 return out
}
export function windows(n:number):Pt[][] {
 const r=n/2,outer=r-2.2,inner=Math.max(2.7,r*.35),count=n<=16?4:n<=24?5:6
 const result:Pt[][]=[]
 for(let i=0;i<count;i++){
  const t=i*TAU/count,u=Math.PI/count-.108
  const path:Pt[]=[]
  for(const sign of [1,-1]){
   const radius=sign===1?outer:inner,arc=u*(sign===1?1:.68)
   for(let j=0;j<=12;j++){
    const a=t+sign*arc*(j/6-1)
    path.push([radius*Math.cos(a),radius*Math.sin(a)])
   }
  }
  // round the four corners of the openings
  let points=path
  for(let pass=0;pass<2;pass++){
   const next:Pt[]=[]
   points.forEach(([x,y],k)=>{const [X,Y]=points[(k+1)%points.length]
    next.push([x*.8+X*.2,y*.8+Y*.2],[x*.2+X*.8,y*.2+Y*.8])})
   points=next
  }
  result.push(points.filter((_,k)=>k%3===0))
 }
 return result
}
export function trainBox(train:Train){
 const w=train.input+train.output+train.middle+9
 const d=Math.max(train.input,train.output,train.middle)+10
 return {w,d}
}
export function nextSize(v:number,delta:number){return Math.max(12,Math.min(48,v+delta*4))}
export const swatches={
 input:['#ffda2d','#e18a00','#fff6a2'],output:['#2767ef','#153fac','#75beff'],middle:['#20c7b3','#087e80','#9ef4d7']
}
export const tasks=[
 {title:'שלושה סיבובים מול אחד',text:'המנוע מסתובב 60 פעמים בדקה. בחרו גלגלים כך שהגלגל הכחול יסתובב 20 פעמים בדקה.',hint:'נסו לבחור לגלגל הכחול מספר שיניים גדול פי שלושה מזה של הצהוב.',start:{input:12,output:24,middle:0},ok:(t:Train)=>t.output===3*t.input,why:'כל סיבוב של הצהוב מקדם את הכחול בשליש סיבוב.'},
 {title:'להכפיל את המהירות',text:'איך גורמים לגלגל הכחול להסתובב פעמיים בכל סיבוב של המנוע?',hint:'נסו לבחור 24 שיניים בגלגל הצהוב. כמה שיניים צריך בכחול?',start:{input:12,output:24,middle:0},ok:(t:Train)=>t.input===2*t.output,why:'הגלגל הקטן משלים שני סיבובים בזמן שהגדול משלים אחד.'},
 {title:'באותו כיוון',text:'גרמו לגלגל הכחול להסתובב באותו כיוון ובאותה מהירות כמו הגלגל הצהוב.',hint:'בחרו שני גלגלים שווים והוסיפו ביניהם גלגל ביניים מהמגש.',start:{input:12,output:36,middle:0},ok:(t:Train)=>!!t.middle&&t.input===t.output,why:'שני מפגשים בין גלגלים הופכים את הכיוון פעמיים. גודל גלגל הביניים לא משנה את מהירות היציאה.'},
 {title:'הילוך לטיפוס',text:'חברו צמיג לציר הכחול. מצאו את ההילוך שנותן את מומנט הסיבוב הגדול ביותר בעזרת החלקים שבמעבדה.',hint:'נסו גלגל מניע קטן ככל האפשר וגלגל מונע גדול ככל האפשר. אל תשכחו את הצמיג.',start:{input:24,output:24,middle:0},ok:(t:Train,tire:boolean)=>tire&&t.input===12&&t.output===48,why:'קיבלתם מומנט גדול פי ארבעה ומהירות קטנה פי ארבעה, במודל ללא חיכוך.'}
]

