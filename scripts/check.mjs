import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const html=readFileSync('Flowers-for-a-Girl.html','utf8')
const script=html.split('<script>')[1].split('mount(document')[0]
const {mount,Projector,pick,grow,catalog,profiles,Plant,arrangement,Wildlife}=new Function(script+';return {mount,Projector,pick,grow,catalog,profiles,Plant,arrangement,Wildlife}')()
assert.equal((html.match(/<canvas\b/g)||[]).length,1)
assert(profiles.length===catalog.length && profiles.every(p=>p.name&&p.latin&&p.source.startsWith('https://')))
assert.equal(profiles.length,120)
const front={yaw:-.25,pitch:.17,wind:0,pulse:0}
for(let i=0;i<catalog.length;i++){
 const frame=t=>grow(i,t,20805+i)
 const full=frame(8),p=new Projector()
 assert.deepEqual(full,frame(8))
 assert.notDeepEqual(full.points.slice(-90),grow(i,8,20805+i+71).points.slice(-90))
 assert(frame(0).points.length<frame(3).points.length)
 assert(frame(4).points.length<full.points.length)
 p.project(full,front)
 assert(p.hit(0,180,25))
 assert(!p.hit(235,30,10))
 const cells=[...p.active]
 p.project(full,{...front,yaw:.96})
 assert.notDeepEqual(p.active,cells)
 for(const yaw of [-1.14,-.25,0,1.14])for(const pitch of [-.54,.17,.62]){
   p.project(full,{...front,yaw,pitch})
   assert(p.active.length>400)
   for(const k of p.active){
     assert(Math.abs(k%192-96)*3<250)
     assert((Math.floor(k/192)-12)*5<600)
   }
 }
}
console.log('OK: catalog, geometry, hit testing, projection and growth')
assert(catalog.length>100)
const fauna=new Wildlife()
const habitats=[{age:3},{age:4},{age:7}]
fauna.update(0,habitats)
assert.equal(fauna.visitors.length,0)
habitats[1].age=8
const seen=new Set()
for(let i=0;i<240;i++){
 fauna.update(i,habitats)
 assert(fauna.visitors.length<=3)
 for(const v of fauna.visitors){
   if(v.kind!=='bat')assert.equal(v.target,1)
   seen.add(v.kind)
 }
}
assert.equal(seen.size,4)
class Element extends EventTarget{
 children=[]
 replaceChildren(){this.children=[]}
 append(...nodes){this.children.push(...nodes)}
 querySelectorAll(){return this.children}
 focus(){}
 setAttribute(k,v){this[k]=v}
 setPointerCapture(){}
 getBoundingClientRect(){return {left:0,top:0,width:500}}
}
let pending,rendered=0,rotations=[]
const motion=new Element(),nodes={}
globalThis.matchMedia=()=>motion
globalThis.devicePixelRatio=1
globalThis.ResizeObserver=class{observe(){}disconnect(){}}
globalThis.requestAnimationFrame=cb=>{pending=now=>{pending=null;cb(now)};return 1}
globalThis.cancelAnimationFrame=()=>{pending=null}
const ctx=new Proxy({fillText(){rendered++},rotate(a){rotations.push(a)},createRadialGradient:()=>({addColorStop(){}})},{get:(obj,k)=>obj[k]??(()=>{})})
const screen=new Proxy(ctx,{get:(obj,k)=>k==='fillText'?()=>{}:obj[k]})
const animals=new Wildlife()
const patch=[{age:8,at:()=>[240,205]}]
animals.update(8,patch)
animals.paint(ctx,patch,13,500,766,false)
const perched=animals.visitors[0]
assert(perched.pos)
animals.startle(0,13,[245,189],500)
assert.equal(perched.escape.x,perched.pos[0])
assert.equal(perched.escape.y,perched.pos[1])
animals.paint(ctx,patch,13.5,500,766,false)
animals.update(17,patch)
assert(!animals.visitors.includes(perched))
animals.startle(1,18,[170,140],500)
assert(animals.visitors.some(v=>v.target===1&&v.escape.x===170))
console.log('OK: startled insects depart from their actual position and expire')
nodes.canvas=Object.assign(new Element(),{clientWidth:500,clientHeight:766,getContext:()=>screen})
globalThis.document=Object.assign(new Element(),{createElement:()=>Object.assign(new Element(),{getContext:()=>ctx}),querySelector:q=>nodes[q]??=new Element()})
for(const [w,h,count] of [[390,844,3],[1280,740,5],[2200,900,7]]){
 const slots=arrangement(w,h)
 assert.equal(slots.length,count)
 assert.deepEqual(slots,arrangement(w,h,20809))
 assert.notDeepEqual(slots,arrangement(w,h,20810))
 assert(slots.every(s=>s.base===h))
 for(const [i,slot] of slots.entries()){
   const p=new Plant(slot,i,10)
   p.prepare(4,20809,1)
   const bottom=Math.max(...p.projector.active.map(k=>(Math.floor(k/192)-12)*5))
   assert(bottom>=p.rootY)
   assert(p.hit(...p.at('bloom',.48)))
 }
 assert.equal(slots[0].x,w/2)
 for(const slot of slots)assert(slot.s>0&&slot.s<=slots[0].s)
}
for(let i=0;i<catalog.length;i++){
 const p=new Plant(arrangement(500,766)[0],0,10)
 p.prepare(i,20805+i,1)
 assert(p.stalk.length>100&&p.bloom.length>10)
 const [x,y]=p.at('bloom',.5)
 assert(p.hit(x,y))
 for(let j=1;j<p.stalk.length;j++){
   const [a,b]=p.stalk[j-1],[d,e]=p.stalk[j]
   assert(Math.hypot(a-d,b-e)<10)
 }
}
const fire=(name,x,y)=>nodes.canvas.dispatchEvent(Object.assign(new Event(name),{pointerId:1,clientX:x,clientY:y,button:0}))
const prepared=[]
const originalPrepare=Plant.prototype.prepare
Plant.prototype.prepare=function(index,seed,dpr){
 prepared[this.id]=index
 return originalPrepare.call(this,index,seed,dpr)
}
const dispose=mount(document)
try{
 const name=nodes.h1.textContent
 assert.equal(name,profiles[prepared[0]].name)
 assert.equal(nodes['#latin'].href,profiles[prepared[0]].source)
 assert(rendered>500)
 assert(!html.includes('<button'))
 pending(0)
 const start=rendered
 pending(2000);assert(rendered-start>40)
 const stems=rendered-start
 pending(5000);assert(rendered-start-stems>stems)
 pending(9500)
 const initial=[...prepared]
 assert.deepEqual(prepared,Array(3).fill(initial[0]))
 const first=rendered
 pending(9700);assert(rendered===first)
 fire('pointerdown',250,230);pending(9820)
 fire('pointermove',475,300);pending(9860)
 assert(rendered-first>500)
 fire('pointerup',475,300)
 for(let i=0;i<2;i++){fire('pointerdown',250,230);fire('pointerup',250,230)}
 pending(9900);pending(18100)
 assert.equal(nodes.h1.textContent,name)
 document.hidden=true;document.dispatchEvent(new Event('visibilitychange'))
 assert.equal(pending,null)

 document.hidden=false;document.dispatchEvent(new Event('visibilitychange'))
 assert.equal(nodes.h1.textContent,name)
 assert.deepEqual(prepared,initial)
 pending(20000)
 motion.matches=true;motion.dispatchEvent(new Event('change'))
 assert.equal(pending,null)
}finally{
 dispose()

}
console.log('OK: random profile, wildlife, caching, drag, same-species variations and gesture replay, visibility and reduced motion')
