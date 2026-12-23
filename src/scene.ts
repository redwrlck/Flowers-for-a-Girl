import {grow} from './flowers'
import {Projector,clamp,noise,pi,type Model} from './engine'
import type {Spot} from './wildlife'

export function arrangement(w:number,h:number,seed=20809){
  w=Math.max(1,w);h=Math.max(1,h)
  const ratio=w/h,portrait=ratio<.86
  const pairs=ratio>2.05?3:ratio>1.15?2:1
  const available=Math.max(100,h-(portrait?100:48))
  const main=Math.min(available/555,w/(portrait?401:517))
  const layout=[{x:w*.5,base:h,s:main,yaw:-.19,alpha:1,lean:0,
    extension:Math.max(0,available/main-550)}]
  // Distribute the flower heads independently of the roots.
  for(let j=1;j<=pairs;j++)for(const side of [-1,1]){
    const k=seed+17*j+side*5
    const d=pairs===1?.296:pairs===2?(j===1?.225:.406):[0,.168,.308,.433][j]
    const head=w*(.5+side*(d+(noise(k)-.5)*.034))
    const high=side*(noise(seed+91)<.5?-1:1)>0
    const height=available*((j===1?(high?.77:.61):j===2?(high?.40:.51):.66)+.09*(noise(k+4)-.5))
    const crownHeight=portrait?Math.min(height,available*(high?.596:.426)):height
    const s=Math.min(main*(.68+noise(k+1)*.17),crownHeight/533,
      w*(pairs===1?.00124:pairs===2?.000645:.00045),
      Math.min(head,w-head)/161)
    const extension=Math.max(0,crownHeight/s-550)
    const lean=side*(j===1?1:-1)*(.105+noise(k+3)*.25)
    const offset=clamp(Math.sin(lean)*(367+extension)*s,-w*.112,w*.112)
    const root=clamp(head-offset,w*.024,w*.976)
    const tilt=Math.asin(clamp((head-root)/((367+extension)*s),-.42,.42))
    layout.push({x:root,base:h,s,yaw:-side*(.2+noise(k+6)*.56),
      alpha:.66+.25*noise(k+7),lean:tilt,extension})
  }
  return layout
}
type Slot=ReturnType<typeof arrangement>[number]
export class Plant{
  slot:Slot
  id:number
  parts=new Map<number,{image:HTMLCanvasElement,left:number,top:number,width:number,height:number,x:number,y:number}>()
  image=document.createElement('canvas')
  projector=new Projector()
  model?:Model
  age=0
  stage=-1
  angle=0
  rootY=550
  extension=-1
  pitch=.16
  yaw:number
  held=false
  bend=0
  basePitch=.16
  targetBend=0
  gripBend=0
  targetPitch=0
  leftRoom=0
  rightRoom=0
  breezeTime=0
  lastPaint?:number
  dirty=true
  bloom:Spot[]=[]
  stalk:Spot[]=[]
  constructor(slot:Slot,id:number,elapsed=0){
    this.age=Math.min(8,elapsed-id*.19)
    this.slot=slot;this.id=id;this.yaw=slot.yaw
  }
  release(still:boolean){
    this.held=false
    this.gripBend=this.targetBend=this.targetPitch=0
    if(still){
      this.bend=0
      this.pitch=this.basePitch
      this.dirty=true
    }
  }
  reset(){
    this.release(true)
    this.stage=-1;this.age=0;this.model=undefined;this.dirty=true
  }
  aim(yaw:number,pitch:number){
    this.yaw=clamp(yaw,-1.14,1.14);this.pitch=this.basePitch=clamp(pitch,-.54,.62);this.dirty=true
  }
  pull(start:number,tilt:number,dx:number,dy:number,lever:number){
    // Project onto the tangent instead of taking atan2 across the root.
    const angle=this.slot.lean+start
    const tangent=dx*Math.cos(angle)+dy*Math.sin(angle)
    this.targetBend=tangent/Math.max(lever,95)
    this.targetPitch=clamp(tilt+dy/Math.max(320,lever),-.13,.13)
  }
  advance(t:number,still:boolean){
    const dt=this.lastPaint===undefined?0:clamp(t-this.lastPaint,0,.06)
    this.lastPaint=t
    if(!this.held)this.breezeTime+=dt
    const follow=still?1:1-Math.exp(-dt*(this.held?32:10))
    const pitch=this.basePitch+this.targetPitch
    const next=Math.abs(pitch-this.pitch)<.003?pitch:this.pitch+(pitch-this.pitch)*follow
    if(next!==this.pitch){this.pitch=next;this.dirty=true}
    const limit=this.targetBend<0?this.leftRoom+this.gripBend:this.rightRoom-this.gripBend
    const target=this.gripBend+(limit>0?limit*Math.tanh(this.targetBend/limit):0)
    this.bend+=(target-this.bend)*follow
    if(!this.held&&Math.abs(this.bend)<.0001)this.bend=0
  }
  prepare(index:number,seed:number,dpr:number,viewport=Infinity){
    const fps=this.id===0?30:18
    const stage=Math.min(8,Math.floor(Math.max(0,this.age)*fps)/fps)
    if(stage!==this.stage||this.extension!==this.slot.extension){
      this.extension=this.slot.extension
      this.model=grow(index,stage,seed+this.id*71,this.extension,this.id)
      this.stage=stage;this.dirty=true
    }
    if(!this.dirty||!this.model)return
    this.dirty=false
    const p=this.projector
    p.project(this.model,{yaw:this.yaw,pitch:this.pitch,wind:0,pulse:0})
    const resolution=clamp(this.slot.s*dpr,1.15,2.5)
    const width=Math.ceil(500*resolution),height=Math.ceil((620+this.extension)*resolution)
    if(this.image.width!==width||this.image.height!==height){
      this.image.width=width;this.image.height=height
    }
    const layer=this.image.getContext('2d')!
    layer.setTransform(resolution,0,0,resolution,250*resolution,30*resolution)
    layer.clearRect(-250,-30,501,621+this.extension)
    if(stage<8){
      p.flush(layer)
    }else{
      // Cache each visible petal and branch at maturity so the breeze can
      // flex them independently without rebuilding the model every frame.
      const groups=new Map<number,number[]>()
      for(const cell of p.active){
        const part=p.visible[cell].part
        if(!groups.has(part))groups.set(part,[])
        groups.get(part)!.push(cell)
      }
      p.flush(layer,groups.get(0)??[])
      for(const id of this.parts.keys())if(!groups.has(id))this.parts.delete(id)
      for(const [id,cells] of groups){
        if(!id)continue
        let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
        let x=0,y=0,nearest=Infinity
        for(const cell of cells){
          const px=(cell%192-96)*3,py=(Math.floor(cell/192)-12)*5
          left=Math.min(left,px-4);right=Math.max(right,px+4)
          top=Math.min(top,py-6);bottom=Math.max(bottom,py+5)
          const distance=id<0?-py:Math.hypot(px,py-183)
          if(distance<nearest){nearest=distance;x=px;y=py}
        }
        const image=this.parts.get(id)?.image??document.createElement('canvas')
        const width=right-left,height=bottom-top
        image.width=Math.ceil(width*resolution)
        image.height=Math.ceil(height*resolution)
        const ink=image.getContext('2d')!
        ink.setTransform(resolution,0,0,resolution,-left*resolution,-top*resolution)
        p.flush(ink,cells)
        this.parts.set(id,{image,left,top,width,height,x,y})
      }
    }
    // Pick actual visible cells of this projection for perching and walking.
    this.bloom=[];this.stalk=[]
    const route:{u:number,spot:Spot}[]=[]
    const {lean,s,x:root}=this.slot
    const cos=Math.cos(lean),sin=Math.sin(lean)
    this.rootY=285+265*Math.cos(this.pitch)*1500/(1500-265*Math.sin(this.pitch))+this.extension-5
    let left=root,right=root,top=this.slot.base,radius=1
    for(const k of p.active){
      const x=(k%192-96)*3,y=(Math.floor(k/192)-12)*5
      const dy=y-this.rootY
      const px=root+s*(x*cos-dy*sin)
      left=Math.min(left,px);right=Math.max(right,px)
      top=Math.min(top,this.slot.base+s*(x*sin+dy*cos))
      radius=Math.max(radius,x*x+dy*dy)
      const point=p.visible[k]
      if(point.part>=0&&point.y<235&&point.y>60&&point.z>16)this.bloom.push([x,y])
    }
    const cy=Math.cos(this.yaw),sy=Math.sin(this.yaw),cx=Math.cos(this.pitch),sx=Math.sin(this.pitch)
    // The arc length bounds the displacement of every visible glyph.
    const reach=Math.sqrt(radius)*s
    const room=(pixels:number)=>clamp((pixels-5)/reach-.012,0,.21)
    const headroom=clamp((top-5)/Math.max(1,right-root,root-left)-.012,0,.21)
    this.leftRoom=Math.min(room(left),headroom)
    this.rightRoom=Math.min(room(viewport-right),headroom)
    for(const point of this.model.points){
      if(point.route===undefined)continue
      const depth=point.z*cy-point.x*sy
      const perspective=1500/(1500-(point.y-285)*sx-depth*cx)
      route.push({u:point.route,spot:[(point.x*cy+point.z*sy)*perspective,
        285+((point.y-285)*cx-depth*sx)*perspective+point.offset]})
    }
    this.stalk=route.sort((a,b)=>a.u-b.u).map(r=>r.spot)
    this.bloom.sort((a,b)=>a[1]-b[1])
  }
  at(part:'bloom'|'stem',u:number):Spot{
    const list=part==='bloom'?this.bloom:this.stalk
    const n=(list.length-1)*(part==='bloom'?u*.21:u)
    const a=list[Math.floor(n)]||[0,part==='bloom'?164:416],b=list[Math.ceil(n)]||a
    const f=n-Math.floor(n)
    const x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f-this.rootY
    const {base,s,x:cx}=this.slot
    return [cx+s*(x*Math.cos(this.angle)-y*Math.sin(this.angle)),base+s*(x*Math.sin(this.angle)+y*Math.cos(this.angle))]
  }
  hit(px:number,py:number){
    const scale=this.slot.s
    const x=(px-this.slot.x)/scale,y=(py-this.slot.base)/scale
    const a=this.angle
    return this.projector.hit(x*Math.cos(a)+y*Math.sin(a),this.rootY+y*Math.cos(a)-x*Math.sin(a),Math.max(12,13/this.slot.s))
  }
  paint(c:CanvasRenderingContext2D,t:number,still:boolean){
    const {x,base,s,alpha}=this.slot
    const wind=still?0:.007*Math.sin(this.breezeTime*1.28+this.id*2)+.004*Math.sin(this.breezeTime*2.16+this.id)
    this.bend=clamp(this.bend,-this.leftRoom,this.rightRoom)
    this.angle=this.slot.lean+wind+this.bend
    c.save()
    c.translate(x,base);c.scale(s,s);c.rotate(this.angle)
    c.globalAlpha=alpha
    c.translate(0,-this.rootY)
    c.drawImage(this.image,-250,-30,500,620+this.extension)
    if(this.stage===8){
      for(const [id,part] of this.parts){
        const phase=this.id*1.73+id*2.4
        const breeze=Math.sin(this.breezeTime*1.22+phase)+.38*Math.sin(this.breezeTime*2.31+phase*.7)
        c.save()
        c.translate(part.x,part.y)
        if(!still){
          c.rotate((id<0?.043:.017)*breeze)
          if(id>0)c.scale(1+.012*breeze,1+.018*Math.sin(this.breezeTime*1.3+phase))
        }
        c.drawImage(part.image,part.left-part.x,part.top-part.y,part.width,part.height)
        c.restore()
      }
    }
    c.restore()
  }
}




// Render the low foliage once per layout, behind the interactive stems.
export function border(w:number,h:number,seed:number,dpr:number){
  const layer=document.createElement('canvas')
  const height=Math.ceil(Math.min(h*.19,170))
  layer.width=Math.ceil(w*dpr);layer.height=Math.ceil(height*dpr)
  const c=layer.getContext('2d')!
  c.scale(dpr,dpr)
  c.font='bold 7px Consolas, monospace'
  const clusters=Math.ceil(w/175)
  for(let i=0;i<clusters;i++){
    const k=seed+i*57
    const root=w*(i+.18+.64*noise(k))/clusters
    const size=height*(.29+.67*noise(k+2))
    for(let j=0;j<7;j++){
      const spread=(j-3)*.24+(noise(k+j)-.5)*.27
      const length=size*(.46+.5*noise(k+j*7))
      const count=Math.ceil(length/4)
      for(let n=0;n<=count;n++){
        const u=n/count
        const x=root+length*(spread*u+.17*Math.sin(u*3+j)*u)
        const y=height+2-length*u*(1-.42*Math.abs(spread)*u)
        c.fillStyle=['#192620','#23352e','#33473c','#4a6150'][Math.floor(3.9*u)]
        c.fillText(Math.abs(spread)<.2?'|':spread<0?'\\':'/',x,y)
        if(j%2===0||n%2||u<.21)continue
        const reach=Math.sin(Math.PI*u)*length*.095
        for(const side of [-1,1])for(let v=0;v<reach;v+=3){
          c.fillText(v<reach*.55?'+':':',x+v*side,y-v*.77)
        }
      }
    }
  }
  return layer
}



// Ferns, hanging vines and translucent drifting pollen surround the canopy.
export function thicket(c:CanvasRenderingContext2D,w:number,h:number,seed:number){
  c.font='bold 6px monospace'
  for(const side of [-1,1]){
    c.save()
    c.globalAlpha=.72; c.translate(side===1?0:w,0);c.scale(side,1)
    for(let branch=0;branch<3;branch++){
      const k=seed+side*22+branch*31
      const length=h*(.1+noise(k)*.19)
      const x0=w*(.01+.16*branch)
      const bend=side*(noise(k+5)-.5)*Math.min(w*.28,180)
      const steps=Math.ceil(length/4)
      for(let j=0;j<steps;j++){
        const u=j/steps
        const x=x0+bend*u*u+12*Math.sin(3*u+branch)
        const y=h-u*length
        c.fillStyle='#34453e';c.fillText(':',x,y)
        if(j%3!==0)continue
        const n=Math.ceil(2+Math.sin(u*pi)*Math.min(12,w*.012))
        for(const direction of [-1,1])for(let s=0;s<n;s++){
          c.fillStyle=s>n*.68?'#485d4a':'#263a32'
          const px=x+direction*s*3,py=y-s*2.6-u*s
          c.fillText(direction===1?'/':'\\',px,py)
          if(s<n*.65)c.fillText('+',px,py+3)
        }
      }
    }
    c.restore()
  }
}
export function tendrils(c:CanvasRenderingContext2D,w:number,h:number,t:number,seed:number){
  c.save()
  c.font='6px monospace'
  for(const side of [-1,1]){
    const length=h*(side===1?.35:.48)
    for(let i=0;i<length;i+=4){
      const u=i/length
      const x=(side===1?0:w)+side*(-7+Math.sin(pi*u)*(18+Math.sin(u*8+seed)*9+6*Math.sin(t*.9+side)))
      const y=h*.32+i
      c.fillStyle='#445447'
      c.fillText('|',x,y)
      if(i%24===0){
        const n=4+Math.floor(noise(i+seed)*8)
        for(let j=0;j<n;j++){
          c.fillStyle=j>n*.6?'#526653':'#314139'
          const py=y+j*(1+Math.sin(i+t*.57))
          const breadth=Math.sin(pi*j/n)*4
          c.fillText(j===n-1?'.':'*',x+side*j*3,py)
          if(breadth>1.5)for(const d of [-1,1])c.fillText(':',x+side*j*3,py+d*breadth)
        }
      }
    }
  }
  for(let i=0;i<24;i++){
    const phase=seed+i*15
    const u=(noise(phase)+t*(.018+.013*noise(phase+2)))%1
    c.globalAlpha=.53*Math.sin(u*pi)**2
    c.fillStyle=i%2?'#b48495':'#c0ac86'
    c.font='10px monospace'
    c.fillText(i%3?',':'.',w*noise(phase+1)+28*Math.sin(t*.63+i),h*(1-u*.85))
  }
  c.restore()
}
