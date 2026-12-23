import {clamp,pi,ease,noise} from './engine'
type Ink=CanvasRenderingContext2D
export type Spot=[number,number]
type Kind='bat'|'moth'|'butterfly'|'mantis'
type Visitor={kind:Kind,start:number,span:number,rest:number,scale:number,side:number,variant:number,target:number,pos?:Spot,escape?:{at:number,x:number,y:number,duration:number}}
export type Habitat={age:number,at:(part:'bloom'|'stem',u:number)=>Spot}
const random=(lo:number,hi:number)=>lo+Math.random()*(hi-lo)
const mix=(a:number,b:number,u:number)=>a+(b-a)*u

// Each row describes the two lobes of one wing. Fold them around the thorax
// with a slight delay on the trailing edge and a slower rhythm when perched.
const swallowtail=[
  '           .*+',
  '        .+#@o*',
  '      .+%##+*:',
  '    .+%#:=#o+',
  '   +%#=::%#*: ',
  '  +#=-:+##o+ ',
  ' .#=:.+#%*+  ',
  ' :#++**+:.   ',
  ' .+##%#*+    ',
  '  +%#:+o*:   ',
  '  :##o@#+    ',
  '   *++:#*    ',
  '    .  +:    ',
  '       *     ',
  '       +     ',
  '      :o     ',
  '      .*     ']
const wingInk:Record<string,string>={
  '.':'#7466a1',':':'#554c85','=':'#50417c','-':'#7768aa',
  '#':'#6861ab','%':'#9186d1','+':'#b3a3e1','*':'#d5c5f5',
  o:'#f7dbae','@':'#fff0c8'
}
function butterfly(c:Ink,v:Visitor,t:number,settled:number){
  const phase=2*pi*v.variant+t*10.4+.63*Math.sin(3.4*t)
  c.font='bold 5px Consolas,monospace'
  c.textAlign='center'
  for(const side of [-1,1]){
    c.save()
    c.scale(side,1)
    for(let row=0;row<swallowtail.length;row++){
      const flap=Math.sin(phase-row*.047)
      const opening=mix(.88+.64*flap,1.05+.18*Math.cos(t*2.1),settled)
      const span=Math.sin(opening)
      for(let j=1;j<swallowtail[row].length;j++){
        const ch=swallowtail[row][j]
        if(ch===' ')continue
        const x=j*2.92*span
        const y=(row-7)*3.44-j*.49*Math.cos(opening)+1.8
        c.fillStyle=v.variant>.52&&ch==='#'?'#578c92':v.variant>.52&&ch==='%'?'#94c4b4':wingInk[ch]
        c.fillText(ch,x,y)
      }
    }
    // The two eyespots follow the fold of their respective wing lobes.
    for(const [row,col] of [[3,10],[10,6]]){
      const open=mix(.88+.64*Math.sin(phase-row*.047),1.05+.18*Math.cos(t*2.1),settled)
      const span=Math.sin(open)
      const x=col*2.92*span,y=(row-7)*3.44-col*.49*Math.cos(open)
      c.save();c.translate(x,y);c.scale(span,1)
      eyeSpot(c,4.2,v.variant>.52?'#85d6c5':'#b39ae9')
      c.restore()
    }
    c.fillStyle='#e3ceb9'
    c.fillText('/',2,-7);c.fillText('/',4,-10);c.fillText('o',6,-13)
    c.restore()
  }
  c.fillStyle='#ecd4ad'
  c.fillText('@',0,-4)
  c.fillText('#',0,0)
  c.fillText('|',0,4)
  c.fillText(':',0,8)
  c.fillText('.',0,10)
}


function eyeSpot(c:Ink,r:number,color:string){
  for(const [size,ink] of [[r,'#211725'],[r*.81,color],[r*.58,'#281b35'],[r*.26,'#f4ce91']] as const){
    c.fillStyle=ink
    c.beginPath();c.arc(0,0,size,0,2*pi);c.fill()
  }
  c.fillStyle='#fff4da';c.fillRect(-r*.35,-r*.42,1.2,1.2)
}

function moonMoth(c:Ink,v:Visitor,t:number,settled:number){
  const wing=[
    '        .:+**:', '     .+##=+%o*','  .+##=:.=+#*',' :#%:=+=:=#*',
    '+%=:+o@+=+*',' ##+=**+#:',' :*+##%+',' .+%o@#*','  *#=+#',
    '  :##+:','   +#*','    #+','    :#','     +','     :*','      .+']
  c.font='bold 5px monospace'
  c.textAlign='center'
  const ink=v.variant>.5?['#667b64','#b3c799','#eddba1']:['#846458','#c9a997','#ffe4b4']
  for(const side of [-1,1]){
    c.save();c.scale(side,1)
    wing.forEach((row,i)=>{
      const flap=mix(.69+.3*Math.sin(t*21-i*.12),.82+.06*Math.sin(t*2),settled)
      for(let j=0;j<row.length;j++){
        const symbol=row[j]
        if(symbol===' ')continue
        c.fillStyle=ink['@o'.includes(symbol)?2:'*+#'.includes(symbol)?1:0]
        c.fillText(symbol,(3+3.25*j)*flap,i*3.65-15+j*(flap-.85))
      }
    })
    for(const row of [4,7]){
      const flap=mix(.69+.3*Math.sin(t*21-row*.12),.82+.06*Math.sin(t*2),settled)
      const j=row===4?5.5:4.5
      c.save();c.translate((3+3.25*j)*flap,row*3.65-17+j*(flap-.85))
      c.scale(flap,1);eyeSpot(c,row===4?4:3.4,ink[2]);c.restore()
    }
    c.fillStyle=ink[1]
    for(let k=1;k<=5;k++)c.fillText('ˇ',1+k*1.35,-8-k*1.55)
    c.fillText('/',3,-9);c.fillText('>',5,-12);c.fillText('.',7,-13)
    c.restore()
  }
  c.fillStyle=ink[2]
  c.fillText('@',0,-5);c.fillText('#',0,-1);c.fillText('|',0,3);c.fillText(':',0,7)
}

function batWings(c:Ink,t:number){
  c.font='bold 5px monospace';c.textAlign='center'
  for(const side of [-1,1]){
    c.save();c.scale(side,1)
    for(let i=0;i<=18;i++){
      const u=i/18,phase=t*14-.86*u
      const x=3+i*2.45*(.81+.19*Math.sin(phase))
      const top=-4-16*Math.sin(pi*u)+u*15*Math.cos(phase)
      const depth=(1-u**2)*(14+7*Math.sin(pi*u)-6*Math.abs(Math.sin(pi*i/6)))
      for(let k=0;k<=depth;k+=2.45){
        const rib=i%6===0
        c.fillStyle=k===0?'#d1acbf':rib?'#aa859f':k+2.45>depth?'#937399':'#665276'
        c.fillText(k===0?'*':rib?'/':k+2.45>depth?'v':(i%2?':':'·'),x+k*.15,top+k)
      }
    }
    c.fillStyle='#bf97aa';c.fillText('Λ',2,-6);c.fillText('#',2,-3)
    c.fillStyle='#ffbf89';c.fillText('•',2,-2)
    c.fillStyle='#937992';c.fillText('╲',2,8)
    c.restore()
  }
  c.fillStyle='#99748e';c.fillText('◆',0,1);c.fillText('#',0,4);c.fillText('v',0,7)
}

function mantis(c:Ink,phase:number){
  c.font='bold 5px monospace';c.textAlign='center'
  function limb(x:number,y:number,endX:number,endY:number,ink:string,symbol:string){
    const steps=Math.ceil(Math.hypot(endX-x,endY-y)/2.2)
    c.fillStyle=ink
    for(let i=0;i<=steps;i++)c.fillText(symbol,mix(x,endX,i/steps),mix(y,endY,i/steps))
  }
  for(const sign of [-1,1]){
    c.save();c.scale(sign,1)
    limb(2,-13,9+Math.sin(phase*.4),-24,'#afbb84','·')
    const reach=2*Math.sin(phase*.46+sign)
    limb(1,-4,9,-10+reach,'#d5d69b','+')
    limb(9,-10+reach,13,-3+reach,'#a2bd7e','>')
    limb(13,-3+reach,8,-6+reach,'#e6d59a','*')
    for(let j=0;j<2;j++){
      const step=3*Math.sin(phase+j*pi+sign*pi/2)
      const knee=2+j*8+step
      limb(2,5+j*4,11+j*3,knee,'#98b27c','+')
      limb(11+j*3,knee,17+j*3,10+10*j+step,'#708c64',':')
      c.fillStyle='#e4ce89';c.fillText('o',11+j*3,knee)
    }
    for(let i=0;i<8;i++){
      c.fillStyle=i%2?'#90a873':'#657f60'
      c.fillText('>',3*Math.sin(i*pi/8),5+i*2)
    }
    c.fillStyle='#d0da9c';c.fillText('●',3,-12)
    c.fillStyle='#273527';c.fillText('·',3,-12)
    c.restore()
  }
  limb(0,-9,0,4,'#adc184','|')
  c.fillStyle='#ced898';c.fillText('▼',0,-10)
  limb(0,5,0,18,'#b0be80',':')
}

// Each visitor follows its own approach, rest and departure clock.
export class Wildlife{
  visitors:Visitor[]=[]
  due:Record<Kind,number>={butterfly:3,moth:9.6,bat:6,mantis:13}
  phase=Math.random()*400
  // Preserve the exact screen position when a visitor is startled.
  startle(target:number,t:number,point:Spot,w:number){
    const present=this.visitors.filter(v=>v.target===target&&v.kind!=='bat'&&!v.escape&&v.pos)
    if(!present.length){
      if(this.visitors.some(v=>v.escape&&v.target===target&&t-v.escape.at<.35))return
      if(this.visitors.length>=5)return
      const insect:Visitor={kind:Math.random()<.55?'butterfly':'moth',start:t,span:3,rest:0,scale:random(.87,1.12),side:1,variant:Math.random(),target,pos:point}
      this.visitors.push(insect)
      present.push(insect)
    }
    for(const v of present){
      const [x,y]=v.pos!
      v.side=x<w*.38?1:x>w*.62?-1:Math.random()<.5?-1:1
      v.escape={at:t,x,y,duration:random(2.2,3.3)}
      v.span=t-v.start+v.escape.duration
    }
  }
  burst(c:Ink,v:Visitor,t:number,w:number,h:number,size:number){
    const {at,x,y,duration}=v.escape!
    const u=clamp((t-at)/duration)
    const lift=1-(1-u)**4
    const decay=Math.exp(-u*3.2)
    const dx=v.side*(Math.min(w*.13,92)*lift+Math.sin(u*9+v.variant*6)*18*decay*size)
    const dy=Math.min(y*.4,h*.16)*lift+(5*Math.sin(u*13+v.variant*4)+18*u)*decay*size
    const exit=u*u*u
    c.save()
    c.globalAlpha=1-ease(u,.82,1)
    c.translate(mix(x+dx,v.side>0?w+60:-60,exit),y-dy-u*u*h*.16)
    c.rotate(v.side*(.4+.27*Math.sin(11*u)))
    c.scale(size*v.scale,size*v.scale)
    if(v.kind==='butterfly')butterfly(c,v,t+u*2,0)
    else if(v.kind==='mantis'){
      c.save();c.globalAlpha*=.55;moonMoth(c,v,t*1.7,0);c.restore()
      mantis(c,t*14)
    }else moonMoth(c,v,t*1.25,0)
    c.restore()
  }


  update(t:number,plants:Habitat[]){
    this.visitors=this.visitors.filter(v=>t-v.start<v.span)
    for(const kind of Object.keys(this.due) as Kind[]){
      if(t<this.due[kind]||this.visitors.length>=3)continue
      const bat=kind==='bat',walker=kind==='mantis'
      const eligible=plants.map((p,i)=>p.age>=8?i:-1).filter(i=>i>=0)
      if(!bat&&!eligible.length)continue
      const free=eligible.filter(i=>!this.visitors.some(v=>v.kind!=='bat'&&v.target===i))
      const pool=free.length?free:eligible
      const target=walker&&eligible.includes(0)?0:pool[Math.floor(Math.random()*pool.length)]||0
      const rest=random(2,4.5)
      const span=walker?16:bat?random(5,8):random(9,12)+rest
      const start=kind==='butterfly'&&this.due[kind]===3?t-1.45:t
      this.visitors.push({kind,start,span,rest,scale:random(.77,1.12),side:Math.random()<.5?-1:1,variant:Math.random(),target})
      this.due[kind]=t+span+(walker?random(36,65):bat?random(13,27):kind==='moth'?random(1,4):random(5,12))
    }
  }
  paint(c:Ink,plants:Habitat[],t:number,w:number,h:number,behind:boolean){
    const size=clamp(Math.min(w,h)/740,.65,1.28)
    if(behind){
      for(let i=0;i<Math.min(14,Math.ceil(w/115)+3);i++){
        const a=this.phase+i*43
        const x=w*(.06+.88*noise(a))+22*Math.sin(t*.43+a)
        const y=h*(.18+.69*noise(a+1))+14*Math.cos(t*.57+a)
        const alpha=Math.sin(t*.87+a)**6
        if(alpha<.05)continue
        c.save();c.globalAlpha=.66*alpha
        const g=c.createRadialGradient(x,y,0,x,y,13*size)
        g.addColorStop(0,'#bba45d89');g.addColorStop(1,'#a6994400')
        c.fillStyle=g;c.fillRect(x-18,y-18,36,36)
        c.fillStyle='#f3df99';c.font='bold 11px monospace';c.fillText('.',x-3,y+1);c.restore()
      }
    }
    for(const v of this.visitors){
      const bat=v.kind==='bat'
      if(bat!==behind)continue
      if(v.escape){this.burst(c,v,t,w,h,size);continue}
      const age=t-v.start,u=clamp(age/v.span)
      const plant=plants[v.target]
      if(!bat&&(!plant||plant.age<8))continue
      c.save()
      c.globalAlpha=(bat?.67:.96)*ease(u,0,.055)*(1-ease(u,.93,1))
      if(v.kind==='mantis'){
        const walk=ease(u,0,.32)*.48+ease(u,.54,.89)*.52
        const [x,y]=plant.at('stem',walk)
        v.pos=[x,y];c.translate(x,y);c.rotate(-.18);c.scale(size,size)
        mantis(c,walk*42)
      }else{
        const left=v.side===1?-50:w+50,right=w-left
        let x:number,y:number,settled=0
        if(bat){
          x=mix(left,right,u)
          y=h*(.16+.06*Math.sin(9*u)+.024*Math.sin(24*u+v.variant))
        }else{
          const [tx,ty]=plant.at('bloom',v.variant)
          const land=(v.span-v.rest)*.58
          const leave=land+v.rest
          const approach=ease(age,0,land),exit=ease(age,leave,v.span)
          const hover=1-approach+exit
          const flutter=Math.sin(age*3.4+v.variant*6)
          const fly=1-approach+exit

          settled=ease(age,land-.72,land+.12)*(1-ease(age,leave-.12,leave+.72))
          x=mix(mix(left,tx,approach),right,exit)+fly*size*(42*Math.sin(age*1.8+v.variant*9)+11*Math.sin(age*4.1+v.variant*3))
          y=mix(h*(.26+.23*v.variant),ty-8*size,1-fly)+fly*size*(49*Math.cos(age*1.42+v.variant*7)+12*Math.sin(age*3.2+v.variant))
          v.pos=[x,y];c.translate(x,y)
          c.rotate(mix(.22*Math.sin(age*2.4+v.variant*8)+flutter*.09,.2*v.side,settled))
        }
        if(bat)c.translate(x,y)
        const scale=size*v.scale*(bat?.78:v.kind==='moth'?.78:1.06)
        c.scale(scale,scale)
        if(v.kind==='butterfly')butterfly(c,v,t,settled)
        else if(bat)batWings(c,t)
        else moonMoth(c,v,t,settled)
      }
      c.restore()
    }
  }
}
