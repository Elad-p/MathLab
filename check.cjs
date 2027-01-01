const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm')
const html=fs.readFileSync('docs/index.html','utf8')
const code=html.split('<script>(()=>{')[1].split('require("./main");')[0]
const ctx={};ctx.window=ctx;ctx.self=ctx;ctx.setTimeout=setTimeout;ctx.clearTimeout=clearTimeout
vm.runInNewContext(code+';this.use=require',ctx)
const use=ctx.use
for(const id of ['chance','loop','dimensions','density','motion','gauss','stats','lever','pythagoras']){
 const lab=use('./'+id)[id]
 console.log(id,lab.questions.length);assert(lab.questions.length>=5);if(['chance','loop','dimensions'].includes(id))assert.equal(lab.questions.length,6)
 for(const q of lab.questions)assert(q.options[q.correct]&&q.why&&q.hint)
}
use('./pilot')
const {ride}=use('./loop')
for(let h=2;h<=17;h+=.5)for(let r=2;r<=6;r++){
 const {points,ok,stall,duration}=ride(h,r)
 assert(Number.isFinite(duration))
 assert.equal(ok,h>=2.5*r)
 for(const [i,p] of points.entries()){
 assert(Math.abs(p.y+p.v*p.v/19.62-h)<1e-7)
 if(i)assert(p.t>points[i-1].t)
 }
 const end=points.at(-1)
 if(!ok)assert(stall?end.v<1e-5:Math.abs(end.v**2/r+9.81*Math.cos(end.angle))<1e-6)
}
const {measure}=use('./dimensions')
assert.equal(measure(3,3,false),27);assert.equal(measure(4,3,false),81);assert.equal(measure(3,3,true),36*Math.PI)
const {toss,ways}=use('./chance')
let data={counts:Array(13).fill(0),a:0,b:0,history:[]}
for(let a=0;a<6;a++)for(let b=0;b<6;b++){
 let pair=[(a+.5)/6,(b+.5)/6];data=toss(2,1,data,()=>pair.shift())
}
for(let j=2;j<=12;j++)assert.equal(ways(2,j),data.counts[j])
for(let mode=0;mode<3;mode++)assert.equal(toss(mode,1000,data).counts.reduce((x,y)=>x+y),1036)
const {floatInfo}=use('./density')
assert.equal(floatInfo(300,600,1).ratio,.5)
assert.equal(floatInfo(550,500,1.2).state,'צפה')
assert.equal(floatInfo(480,600,.8).state,'מרחפת')
assert.equal(floatInfo(550,500,1).state,'שוקעת')
console.log('PASS: nine modules + pilot, 18 new questions, 155 coaster configurations, 36 outcomes, volumes & buoyancy')
const gear=use('./gearMath')
use('./gears')
assert.equal(html,fs.readFileSync('dist/index.html','utf8'))
assert(html.includes(fs.readFileSync('public/three.LICENSE.txt','utf8')))
assert(html.includes(fs.readFileSync('public/three.min.js','utf8')))
assert.equal(gear.ratio(gear.initial),'3 : 1')
assert.equal(gear.nextSize(48,1),48)
assert.equal(gear.nextSize(12,-1),12)
for(const [i,value] of ['0','1/3','2/3','1'].entries())
 assert.equal(gear.turnLabel(i,12,36,true).replace(/[\u2066\u2069]/g,'').split(' ')[0],value)
const near=(x,y)=>assert(Math.abs(x-y)<1e-8)
let combinations=0
const solutions=gear.tasks.map(()=>0)
for(const input of gear.sizes){
 const path=gear.teethPath(input)
 assert(path.flat().every(Number.isFinite))
 assert.equal(path.length,18*input)
 for(const output of gear.sizes)for(const middle of [0,...gear.sizes]){
  const t={input,output,middle},ws=gear.layout(t)
  assert.equal(ws.length,middle?3:2)
  near(ws[0].factor,-1)
  near(ws.at(-1).factor,(middle?-1:1)*input/output)
  for(let i=1;i<ws.length;i++){
   const a=ws[i-1],b=ws[i]
   near(a.cx-b.cx,a.r+b.r)
   near(a.teeth*a.factor+b.teeth*b.factor,0)
   near(a.teeth*a.phase+b.teeth*b.phase,Math.PI)
  }
  for(const tire of [true,false]){
   const f=ws.at(-1).factor
   const goals=[Math.abs(f)===1/3,Math.abs(f)===2,f===-1,tire&&Math.abs(f)===.25]
   gear.tasks.forEach((task,i)=>{
    assert.equal(task.ok(t,tire),goals[i])
    if(goals[i])solutions[i]++
   })
  }
  combinations++
 }
}
gear.tasks.forEach((task,i)=>assert(solutions[i]&&!task.ok(task.start,false)&&task.hint&&task.why))
console.log('PASS:',combinations,'gear trains, four challenge rules with and without tire, counters and standalone files')

