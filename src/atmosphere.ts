import {noise,pi} from './engine'

// Two translucent banks of mist at different distances from the camera.
export function mist(seed:number){
  const layer=document.createElement('canvas')
  layer.width=850
  layer.height=360
  const c=layer.getContext('2d')!
  for(let i=0;i<200;i++){
    const k=seed+13*i
    const x=noise(k)*850
    const y=165+48*Math.sin(x/113+seed)+105*(noise(k+1)-.5)
    c.save()
    c.translate(x,y)
    c.scale(35+noise(k+2)*126,8+noise(k+3)*69)
    const g=c.createRadialGradient(0,0,0,0,0,1)
    g.addColorStop(0,i%2?'#ae9caf12':'#899eaf11')
    g.addColorStop(1,'#847b9700')
    c.fillStyle=g
    c.fillRect(-1,-1,2,2)
    c.restore()
  }
  return layer
}

export function canopy(w:number,h:number,seed:number){
  const layer=document.createElement('canvas')
  layer.width=Math.ceil(w*1.24)
  layer.height=Math.ceil(h*.65)
  const c=layer.getContext('2d')!
  c.font='bold 7px Consolas, monospace'
  c.translate(w*.12,0)
  const count=Math.ceil(w/81)+3
  for(let branch=0;branch<count;branch++){
    const k=seed+branch*79
    const start=(branch+noise(k))/count*1.24-.12
    const edge=Math.abs(start-.5)*2
    const clear=start<.32&&w>h || w<=h&&edge<.84
    const length=h*(clear?.045:.095+(.09+.32*edge)*noise(k+1))
    const bend=(noise(k+2)-.5)*Math.min(115,w*.18)
    const amplitude=4+noise(k+3)*10
    c.globalAlpha=clear?.23:.48+.48*noise(k+4)
    for(let y=0;y<length;y+=3){
      const u=y/length
      const x=start*w+bend*u+amplitude*Math.sin(y/34+k)
      c.fillStyle='#546857'
      c.fillText('|',x,y)
      if(y%18!==0)continue
      const side=y%36===0?1:-1
      const size=(.6+noise(k+y)*.65)*(1-.48*u)
      c.save()
      c.translate(x,y)
      c.rotate(-side*(.36+.83*noise(y+k+1)))
      c.scale(size,size)
      for(let j=0;j<10;j++){
        const width=Math.round(3*Math.sin(pi*(j+1)/11)**.74*(1-j*.05))
        for(let m=-width;m<=width;m++){
          c.fillStyle=m===0?'#788c6c':m<0?'#394f40':'#253d34'
          c.fillText(m===0?'|':m===width?':':'+',m*3,j*3)
        }
      }
      c.restore()
    }
  }
  return layer
}
