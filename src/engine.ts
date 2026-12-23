export const pi=Math.PI
export const clamp=(v:number,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v))
export function ease(t:number,start:number,end:number){
  const u=clamp((t-start)/(end-start))
  return u*u*(3-2*u)
}
export function noise(seed:number){
  const n=Math.sin(seed*12.9898+78.233)*43758.5453
  return n-Math.floor(n)
}
export type Point=[number,number,number]
export type Sample={x:number,y:number,z:number,ink:string,glyph:string,part:number,route?:number,offset:number}
export type View={yaw:number,pitch:number,wind:number,pulse:number}
export const jade=['#202728','#2a3632','#3c5148','#586d5c','#81907a','#acb19a']
export const brass=['#392829','#513635','#744b3c','#966952','#b38762','#d4b18a']
export class Model{
  part=0
  offset=0
  points:Sample[]=[]
  add(x:number,y:number,z:number,colors:string[],light:number,symbols='.:;*#%',route?:number){
    const l=clamp(light,0,.999)
    this.points.push({x,y,z,part:this.part,offset:this.offset,ink:colors[Math.floor(l*colors.length)],glyph:symbols[Math.floor(l*symbols.length)],route})
  }
  line(a:Point,b:Point,palette:string[],shade:number){
    const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/1.5)||1
    for(let i=0;i<=n;i++){
      const u=i/n
      this.add(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,palette,shade,'+*#')
    }
  }
}

// Rotate actual surface samples, then retain the nearest point in each ASCII cell.
export class Projector{
  depths=new Float32Array(192*144)
  visible:Sample[]=[]
  active:number[]=[]
  project(model:Model,v:View){
    const rows=144+Math.ceil(model.points[0].offset/5)
    if(this.depths.length<rows*192)this.depths=new Float32Array(rows*192)
    this.depths.fill(-Infinity)
    this.active.length=0
    const cy=Math.cos(v.yaw),sy=Math.sin(v.yaw),cx=Math.cos(v.pitch),sx=Math.sin(v.pitch)
    for(const sample of model.points){
      const weight=clamp((552-sample.y)/365)
      const x=sample.x*cy+sample.z*sy+weight*weight*(v.wind+v.pulse*14)
      const depth=sample.z*cy-sample.x*sy
      const y=(sample.y-285)*cx-depth*sx
      const z=(sample.y-285)*sx+depth*cx
      const scale=1500/(1500-z)
      const col=Math.round(x*scale/3)+96,row=Math.round((285+y*scale+sample.offset)/5)+12
      if(col<0||col>=192||row<0||row>=rows)continue
      const k=row*192+col
      if(z<=this.depths[k])continue
      if(this.depths[k]===-Infinity)this.active.push(k)
      this.depths[k]=z
      this.visible[k]=sample
    }
  }
  hit(x:number,y:number,r:number){
    const rr=r*r
    return this.active.some(k=>((k%192-96)*3-x)**2+((Math.floor(k/192)-12)*5-y)**2<rr)
  }
  flush(c:CanvasRenderingContext2D,cells=this.active){
    c.font='bold 5.6px Consolas, monospace'
    for(const k of cells){
      const p=this.visible[k]
      c.fillStyle=p.ink
      c.fillText(p.glyph,(k%192-96)*3-1.5,(Math.floor(k/192)-12)*5+2)
    }
  }
}
