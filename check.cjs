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

