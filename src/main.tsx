import {useLayoutEffect, useRef} from 'react'
import {createRoot} from 'react-dom/client'
import layout from './layout.html?raw'
import {mount} from './garden'
import './style.css'

// Keep the HTML shell shared with the standalone design proof.
function Garden(){
  const host = useRef<HTMLDivElement>(null)
  useLayoutEffect(()=> mount(host.current!), [])
  return <div ref={host} dangerouslySetInnerHTML={{__html:layout}} />
}
createRoot(document.getElementById('root')!).render(<Garden/>)
