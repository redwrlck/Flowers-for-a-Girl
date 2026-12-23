import {describe,it,expect} from 'vitest'
import {arrangement} from './scene'
import {pick} from './garden'

describe('Flowers for a Girl',()=>{
  it.each([[390,844,3],[1280,740,5],[2200,900,7]])('centra la planta principal en %i × %i',(w,h,n)=>{
    const layout=arrangement(w,h)
    expect(layout.length).toBe(n)
    expect(layout[0].x).toBe(w/2)
    expect(layout.slice(1).every(p=>p.s<layout[0].s)).toBe(true)
  })
  it('elige una flor del catálogo al abrir',()=>{
    expect(pick('flowers-for-a-girl.flower',120)).toBeLessThan(120)
  })
})
