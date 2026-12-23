import {clamp} from './engine'
import {canopy,mist} from './atmosphere'
import {profiles} from './profiles'
import {Plant,arrangement,border,thicket,tendrils} from './scene'
import {Wildlife} from './wildlife'

const publisher='https://www.penguinrandomhouse.com/books/299829/catching-the-big-fish-by-david-lynch/9781585425402/'
const book='https://www.goodreads.com/work/quotes/1120870-catching-the-big-fish-meditation-consciousness-and-creativity'
const interview='https://www.theguardian.com/film/2007/feb/08/davidlynch'
const quotes=[
  ['Ideas are like fish.',publisher],
  ['But if you want to catch the big fish, you’ve got to go deeper.',publisher],
  ['Stay true to yourself.',book],
  ['Don’t fight the darkness.',book],
  ['Desire for an idea is like bait.',book],
  ['Cinema is a language.',book],
  ['Sometimes, we catch an idea that we fall in love with.',interview],
  ['We’re like happy campers, flowing with ideas.',interview],
  ['Negativity is the enemy of creativity.','https://www.azquotes.com/author/9149-David_Lynch/tag/creativity'],
  ['There is an ocean of creativity within every human being.','https://www.azquotes.com/author/9149-David_Lynch/tag/creativity'],
  ['Everybody’s got creativity.','https://www.azquotes.com/author/9149-David_Lynch/tag/creativity'],
  ['Intuition is the key to everything.','https://www.azquotes.com/author/9149-David_Lynch/tag/creativity']
]
const sparks=[
  'Give an idea room to grow','Follow the detail that fascinates you','Stay curious about the unknown','Let patience make space for discovery','Trust the work that holds your attention',
  'Keep looking beneath the surface','Welcome a thought before judging it','Make time for quiet reflection','Notice what brings you joy','Let imagination lead the next step'
]
const endings=[
  'and see where it leads.','then give it your full attention.','and let it surprise you.','before deciding what it means.','and keep exploring.','with patience and an open mind.','until a clearer shape appears.','and follow its energy.','one small step at a time.','and enjoy the process.'
]
const messages=[...quotes,...Array.from({length:100},(_,i)=>[
  sparks[Math.floor(i/10)]+', '+endings[i%10],publisher
])]

export function pick(key:string,length:number){
  let last=-1
  try {last=Number(localStorage.getItem(key)??-1)} catch {}
  const skip=Number.isInteger(last)&&last>=0&&last<length&&length>1
  const draw=Math.floor(Math.random()*(length-Number(skip)))
  const index=skip&&draw>=last?draw+1:draw
  try {localStorage.setItem(key,String(index))} catch {}
  return index
}
export function mount(root:HTMLElement){
  const canvas=root.querySelector('canvas')!,c=canvas.getContext('2d')!
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  const controller=new AbortController(),options={signal:controller.signal}
  const selection={index:pick('flowers-for-a-girl.flower',profiles.length),seed:Math.floor(Math.random()*1000000)}
  const quoteIndex=pick('flowers-for-a-girl.quote',messages.length)
  const [quote,url]=messages[quoteIndex]
  const quoteBox=root.querySelector<HTMLElement>('blockquote')!
  quoteBox.textContent=quoteIndex<quotes.length?'“'+quote+'”':quote
  function updateQuoteScroll(){
    quoteBox.classList?.toggle('scrollable',quoteBox.scrollHeight>quoteBox.clientHeight+1)
  }
  updateQuoteScroll()
  const quoteObserver=new ResizeObserver(updateQuoteScroll)
  quoteObserver.observe(quoteBox)
  const fauna=new Wildlife()
  let plants:Plant[]=[]
  let t=0,last:number|undefined,id=0,dpr=1,w=0,h=0
  let ground:HTMLCanvasElement,vines:HTMLCanvasElement,fog:HTMLCanvasElement[]
  let slots:ReturnType<typeof arrangement>=[]
  let yaw=0,pitch=0
  function camera(horizontal:number,vertical:number){
    yaw=clamp(horizontal,-.62,.62)
    pitch=clamp(vertical,-.33,.33)
    plants.forEach((plant,i)=>{
      const slot=slots[i]
      const x=slot.x-w/2
      const z=w*(i===0?.105:-.045-.035*Math.ceil(i/2))
      const depth=z*Math.cos(yaw)-x*Math.sin(yaw)
      const scale=1/(1+(z-depth)/(w*2.8))
      plant.slot={...slot,
        x:w/2+(x*Math.cos(yaw)+z*Math.sin(yaw))*scale,
        s:slot.s*scale*(1+pitch*.17),
        base:h+Math.max(0,depth*pitch*.18)
      }
      plant.aim(slot.yaw+yaw,.16+pitch)
    })
  }
  function populate(){
    slots=arrangement(w,h,selection.seed)
    if(w<=h){
      const header=root.querySelector('header')!
      const height=Math.max(h*.52,h-Math.max(132,header.getBoundingClientRect().bottom||0))
      const center=arrangement(w,height,selection.seed)[0]
      slots[0]={...center,base:h}
      for(const side of slots.slice(1)){
        side.extension=Math.max(0,side.extension-h*.1/side.s)
      }
    }
    plants=slots.map((slot,i)=>plants[i]??new Plant(slot,i,motion.matches?10:t))
    fauna.visitors=fauna.visitors.filter(v=>v.target<plants.length)
    camera(yaw,pitch)
  }
  let drag:{x:number,y:number,yaw:number,pitch:number,id:number,plant:Plant,moved:boolean,plantHit:boolean,started:number,bend:number,tilt:number,lever:number}|undefined
  let previous:{at:number,plant:Plant}|undefined
  function background(){
    vines=canopy(w,h,selection.seed)
    fog=[mist(selection.seed),mist(selection.seed+129)]
    ground=border(w,h,selection.seed,dpr)
    const layer=document.createElement('canvas')
    layer.width=canvas.width;layer.height=canvas.height
    const ctx=layer.getContext('2d')!
    ctx.scale(dpr,dpr)
    thicket(ctx,w,h,selection.seed)
    ctx.drawImage(ground,0,h-ground.height/dpr,w,ground.height/dpr)
    ground=layer
  }
  function draw(){
    c.setTransform(dpr,0,0,dpr,0,0)
    c.clearRect(0,0,w,h)
    const clock=motion.matches?0:t
    c.save()
    for(const [i,layer] of fog.entries()){
      const drift=Math.sin(clock*(.085+i*.026)+i*3)*.18
      c.globalAlpha=i===0?.42:.27
      c.drawImage(layer,w*(-.36+drift-yaw*(.18-i*.09)),h*(i*.29-.02+pitch*.17+.03*Math.sin(clock*.2+i)),w*1.72,h*.92)
    }
    c.restore()
    c.save()
    c.translate(-yaw*w*.085,h*pitch*.08)
    c.drawImage(ground,-w*.07,-h*.05,w*1.14,h*1.1)
    tendrils(c,w,h,clock,selection.seed)
    fauna.paint(c,plants,t,w,h,true)
    c.restore()
    c.drawImage(vines,w*(-.12+yaw*.14+.007*Math.sin(clock*.73)),-h*(.028+pitch*.084),w*1.24,h*.65)
    for(const p of plants){
      p.advance(t,motion.matches)
      p.prepare(selection.index,selection.seed,dpr,w)
    }
    fauna.update(t,plants)
    for(let i=plants.length-1;i>=0;i--)plants[i].paint(c,t,motion.matches)
    fauna.paint(c,plants,t,w,h,false)
  }
  function resize(){
    const next=Math.min(devicePixelRatio,2)
    if(w===canvas.clientWidth&&h===canvas.clientHeight&&dpr===next)return
    w=canvas.clientWidth;h=canvas.clientHeight;dpr=next
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
    background()
    populate()
    draw()
  }
  function tick(now:number){
    const dt=last===undefined?0:Math.max(0,(now-last)/1000)
    last=now;t+=dt
    for(const p of plants){
      p.age=Math.min(8,p.age+dt*(1.2+.06*Math.sin(p.id*4)))
    }
    draw()
    if(!motion.matches||plants.some(p=>p.age<8))id=requestAnimationFrame(tick)
  }
  function resume(){
    cancelAnimationFrame(id)
    last=undefined
    if(document.hidden)return
    if(motion.matches&&plants.every(p=>p.age>=8))draw()
    else id=requestAnimationFrame(tick)
  }
  function describe(){
    const profile=profiles[selection.index]
    root.querySelector('h1')!.textContent=profile.name
    const latin=root.querySelector<HTMLAnchorElement>('#latin')!
    latin.textContent=profile.latin
    latin.href=profile.source
    root.querySelector('#origin')!.textContent=profile.origin
    root.querySelector('#description')!.textContent=profile.text
    canvas.setAttribute('aria-label',profile.name+'. Arrastra una flor y suéltala para que vuelva a su lugar. Arrastra el fondo para girar el jardín. Toca dos veces una flor para verla crecer. Con el teclado, usa las flechas para girar, Intro para centrar y espacio para verla florecer.')
  }
  function replay(plant:Plant){
    plant.reset()
    fauna.visitors=fauna.visitors.filter(v=>v.escape||v.kind==='bat'||v.target!==plant.id)
    resume()
  }
  canvas.addEventListener('contextmenu',e=>e.preventDefault(),options)
  canvas.addEventListener('pointerdown',e=>{
    if(drag||e.button!==0)return
    canvas.setPointerCapture(e.pointerId)
    const box=canvas.getBoundingClientRect(),x=e.clientX-box.left,y=e.clientY-box.top
    const hit=plants.find(p=>p.hit(x,y))
    const plant=hit||plants[0]
    drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId,plant,moved:false,plantHit:!!hit,
      started:e.timeStamp,bend:plant.bend,tilt:plant.pitch-plant.basePitch,
      lever:Math.hypot(x-plant.slot.x,y-plant.slot.base)}
    if(hit){
      hit.held=true
      hit.gripBend=drag.bend
      hit.targetPitch=drag.tilt
      hit.targetBend=0
    }
  },options)
  canvas.addEventListener('pointermove',e=>{
    if(!drag||drag.id!==e.pointerId)return
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y
    if(!drag.moved&&Math.hypot(dx,dy)<5)return
    if(!drag.moved&&drag.plantHit&&!motion.matches&&drag.plant.age>=5)
      fauna.startle(drag.plant.id,t,drag.plant.at('bloom',.45),w)
    drag.moved=true
    if(drag.plantHit){
      drag.plant.pull(drag.bend,drag.tilt,dx,dy,drag.lever)
    }else camera(drag.yaw+dx/Math.max(520,w*1.2),drag.pitch-dy/Math.max(580,h*1.3))
    if(motion.matches)draw()
  },options)
  for(const name of ['pointerup','pointercancel','lostpointercapture'] as const){
    canvas.addEventListener(name,e=>{
      if(drag?.id!==e.pointerId)return
      const p=drag.plant
      if(drag.plantHit){
        p.release(motion.matches)
        if(motion.matches)draw()
      }
      if(name==='pointerup'&&drag.plantHit&&!drag.moved&&e.timeStamp-drag.started<350){
        if(previous?.plant===p&&e.timeStamp-previous.at<350){
          previous=undefined;replay(p)
        }else previous={plant:p,at:e.timeStamp}
      }else previous=undefined
      drag=undefined
    },options)
  }
  canvas.addEventListener('keydown',e=>{
    const p=plants[0]
    if(e.key==='Enter')camera(0,0)
    else if(e.key===' ')replay(p)
    else if(e.key.startsWith('Arrow')){
      camera(yaw+(e.key==='ArrowLeft'?-.1:e.key==='ArrowRight'?.1:0),
        pitch+(e.key==='ArrowDown'?-.09:e.key==='ArrowUp'?.09:0))
    }else return
    e.preventDefault();draw()
  },options)
  function cancelGrip(){
    drag?.plant.release(true)
    drag=undefined;previous=undefined
  }
  document.defaultView?.addEventListener('blur',cancelGrip,options)
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)cancelGrip()
    resume()
  },options)
  motion.addEventListener('change',()=>{if(motion.matches)plants.forEach(p=>p.age=8);resume()},options)
  describe();resize();resume()
  const observer=new ResizeObserver(resize)
  observer.observe(canvas)
  const headerObserver=new ResizeObserver(()=>{if(w<=h){populate();draw()}})
  headerObserver.observe(root.querySelector('header')!)
  return ()=>{cancelAnimationFrame(id);observer.disconnect();headerObserver.disconnect();quoteObserver.disconnect();controller.abort()}
}
