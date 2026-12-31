import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ChevronDown, ChevronUp, PenTool } from 'lucide-react'
import { SECTIONS } from './data'

export default function Dock({ wire, setWire }) {
  const reduce = useReducedMotion()
  const [now, setNow] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver((list) => {
      for (const e of list) if (e.isIntersecting) setNow(SECTIONS.findIndex(([id]) => id === e.target.id))
    }, { rootMargin: '-45% 0px -54% 0px' })
    SECTIONS.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el) })
    return () => io.disconnect()
  }, [])

  const go = (i) => document.getElementById(SECTIONS[i]?.[0])?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  const show = now > 0
  return (
    <div className="ds-dock">
      <nav aria-label="Sections of this page" className={show ? 'is-up' : ''} inert={!show}>
        <div className="hidden lg:flex">
          {SECTIONS.map(([id, n], i) => <button key={id} type="button" aria-current={now === i ? 'true' : undefined} onClick={() => go(i)}>{n}</button>)}
        </div>
        <div className="flex min-w-0 flex-1 items-center lg:hidden">
          <button type="button" aria-label="Previous section" onClick={() => go(now - 1)}><ChevronUp size={18} /></button>
          <span className="min-w-0 flex-1 truncate px-1 text-center text-sm font-bold sm:min-w-32">{SECTIONS[now][1]}</span>
          <button type="button" aria-label="Next section" disabled={now === SECTIONS.length - 1} onClick={() => go(now + 1)}><ChevronDown size={18} /></button>
        </div>
        <button type="button" className="wire" aria-pressed={wire} onClick={() => setWire(!wire)}><PenTool size={16} /> <span className="hidden sm:inline">Wireframe view</span><span className="sm:hidden">Wire</span></button>
      </nav>
    </div>
  )
}
