import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { ArrowUpRight, MousePointer2, Pipette, RotateCcw } from 'lucide-react'
import { ClayStyles } from '../Clay'
import useSize from '../useSize'
import Clip from './Clip'
import { FONTS, FRAMES, LIME, SWATCHES, media } from './data'

const TALL = 0.86 // canvas height / width, same as .ds-stage in the css
const START = Object.fromEntries(FRAMES.map((f) => [f.id, f.at]))
const RATIO = Object.fromEntries(FRAMES.map((f) => [f.id, f.ratio]))
const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const high = (w, id) => w / (RATIO[id] * TALL)
const fit = (f, id) => {
  const w = clamp(f.w, 28, Math.min(100, 95 * RATIO[id] * TALL))
  return { w, x: clamp(f.x, 0, 100 - w), y: clamp(f.y, 5, 100 - high(w, id)) }
}
const CORNERS = [['nw', -1, -1], ['ne', 1, -1], ['sw', -1, 1], ['se', 1, 1]]

export default function HeroStudio({ accent, setAccent, font, setFont }) {
  const reduce = useReducedMotion()
  const [stageRef, size] = useSize()
  const [frames, setFrames] = useState(START)
  const [sel, setSel] = useState('ui')
  const [corner, setCorner] = useState(18)
  const [touched, setTouched] = useState(false)
  const drag = useRef(null)
  const you = useRef(null)

  useEffect(() => {
    if (touched || reduce) return
    const t = setInterval(() => {
      if (!document.hidden) setSel((s) => FRAMES[(FRAMES.findIndex((f) => f.id === s) + 1) % FRAMES.length].id)
    }, 7000)
    return () => clearInterval(t)
  }, [touched, reduce])

  const pick = (id) => { setSel(id); setTouched(true) }
  const down = (e, id, cx = 0, cy = 0) => {
    if (e.button || (!cx && e.target.closest('button'))) return
    e.stopPropagation()
    pick(id)
    const stage = e.currentTarget.closest('.ds-stage').getBoundingClientRect()
    drag.current = { id, cx, cy, px: e.clientX, py: e.clientY, from: frames[id], stage }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    const d = drag.current
    if (!d) return
    const dx = ((e.clientX - d.px) / d.stage.width) * 100
    const dy = ((e.clientY - d.py) / d.stage.height) * 100
    let next
    if (d.cx) {
      const grow = clamp(d.from.w + d.cx * dx, 28, d.cx > 0 ? 100 - d.from.x : d.from.x + d.from.w)
      next = {
        w: grow,
        x: d.cx > 0 ? d.from.x : d.from.x + d.from.w - grow,
        y: d.cy > 0 ? d.from.y : d.from.y + high(d.from.w, d.id) - high(grow, d.id),
      }
    } else next = { ...d.from, x: d.from.x + dx, y: d.from.y + dy }
    setFrames((all) => ({ ...all, [d.id]: fit(next, d.id) }))
  }
  const up = () => { drag.current = null }
  const keys = (e, id) => {
    if (e.target !== e.currentTarget) return
    const step = { ArrowLeft: [-2, 0, 0], ArrowRight: [2, 0, 0], ArrowUp: [0, -2, 0], ArrowDown: [0, 2, 0], '+': [0, 0, 3], '=': [0, 0, 3], '-': [0, 0, -3] }[e.key]
    if (!step) return
    e.preventDefault()
    pick(id)
    setFrames((all) => ({ ...all, [id]: fit({ x: all[id].x + step[0], y: all[id].y + step[1], w: all[id].w + step[2] }, id) }))
  }
  const follow = (e) => {
    if (e.pointerType !== 'mouse' || !you.current) return
    const r = e.currentTarget.getBoundingClientRect()
    you.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`
    you.current.style.opacity = 1
  }
  const reset = () => {
    setFrames(START); setCorner(18); setAccent(LIME); setFont(0); pick('ui')
  }

  const now = FRAMES.find((f) => f.id === sel)
  const box = frames[sel]
  return (
    <section id="ds-hero" className="ac-hero ds-hero flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <ClayStyles />
      <div className="ac-clay ac-hero-panel ds-dots flex w-full min-w-0 items-center justify-center px-4 py-6 sm:px-8 lg:px-10">
        <div className="ds-hero-grid w-full max-w-7xl">
          <div className="min-w-0" style={{ gridArea: 'text' }}>
            <div className="ds-select" key={sel}>
              <h1 className="ds-title">{now.name}</h1>
              {CORNERS.map(([c]) => <i key={c} className={`ds-dot ds-${c}`} aria-hidden="true" />)}
            </div>
            <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-[#3A4031] sm:text-lg lg:min-h-[3.6em]">{now.text}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link to="/contactus" state={{ message: `Hi Kodavvy, I would like to talk about a ${now.name} project.` }} className="ds-btn">
                Start a project <ArrowUpRight size={18} />
              </Link>
              <a href="#ds-case" onClick={(e) => { e.preventDefault(); document.getElementById('ds-case').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }) }} className="py-2 font-bold underline decoration-2 underline-offset-4">See a case study</a>
            </div>
          </div>

          <div className="min-w-0" style={{ gridArea: 'stage' }}>
            <div ref={stageRef} className="ds-stage" onPointerMove={follow} onPointerLeave={() => { if (you.current) you.current.style.opacity = 0 }}>
              {FRAMES.map((f) => {
                const p = frames[f.id]
                const on = sel === f.id
                return (
                  <div
                    key={f.id} role="group" tabIndex={0} data-frame={f.id}
                    aria-label={`${f.name} frame. Use the arrow keys to move it, plus and minus to resize it.`}
                    className={`ds-frame ${on ? 'is-on' : ''}`}
                    style={{ left: `${p.x}%`, top: `${p.y}%`, width: `${p.w}%`, aspectRatio: f.ratio }}
                    onPointerDown={(e) => down(e, f.id)} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
                    onKeyDown={(e) => keys(e, f.id)}
                  >
                    <span className="ds-name">{f.name}</span>
                    <div className="ds-media relative h-full w-full overflow-hidden" style={{ borderRadius: corner }}>
                      {f.img
                        ? <img src={f.img} alt="UI/UX design preview, animated" draggable={false} className="absolute inset-0 h-full w-full object-cover" />
                        : <Clip src={f.video} label={`${f.name} video`} sound={f.sound} fallback={media.logos} />}
                    </div>
                    {on && CORNERS.map(([c, cx, cy]) => <i key={c} className={`ds-dot ds-grab ds-${c}`} aria-hidden="true" onPointerDown={(e) => down(e, f.id, cx, cy)} />)}
                    {on && size.width > 0 && (
                      <span className="ds-readout" aria-hidden="true">{Math.round((p.w / 100) * size.width)} × {Math.round((p.w / 100) * size.width / f.ratio)}</span>
                    )}
                  </div>
                )
              })}
              <span className="ds-cursor ds-cursor-us" aria-hidden="true" style={{ left: `${box.x + box.w * 0.62}%`, top: `${box.y + high(box.w, sel) * 0.55}%` }}>
                <MousePointer2 size={22} /><b>Kodavvy</b>
              </span>
              <span ref={you} className="ds-cursor ds-cursor-you" aria-hidden="true"><b>You</b></span>
            </div>
          </div>

          <div className="ds-panel" style={{ gridArea: 'panel' }}>
            <p className="text-sm font-semibold leading-snug text-[#3A4031]">This hero is a live design file. Drag a frame, change the colour, make it yours.</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex items-center gap-2" role="group" aria-label="Brand colour">
                {SWATCHES.map(([n, c]) => (
                  <button key={c} type="button" title={n} aria-label={n} aria-pressed={accent.toLowerCase() === c.toLowerCase()} className="ds-swatch" style={{ '--c': c }} onClick={() => { setAccent(c); setTouched(true) }} />
                ))}
                <label className="ds-swatch ds-own" title="Pick your own colour">
                  <Pipette size={15} aria-hidden="true" />
                  <input type="color" value={accent} aria-label="Pick your own brand colour" onChange={(e) => { setAccent(e.target.value); setTouched(true) }} />
                </label>
              </div>
              <div className="ds-seg" role="group" aria-label="Headline font">
                {FONTS.map(([n, fam], i) => (
                  <button key={n} type="button" aria-pressed={font === i} style={{ fontFamily: fam }} onClick={() => { setFont(i); setTouched(true) }}>{n}</button>
                ))}
              </div>
              <label className="flex items-center gap-2 text-sm font-bold">
                Corners
                <input type="range" min="0" max="48" value={corner} onChange={(e) => { setCorner(+e.target.value); setTouched(true) }} className="ds-range w-24" />
              </label>
              <button type="button" onClick={reset} className="flex min-h-9 items-center gap-1.5 text-sm font-bold underline-offset-4 hover:underline"><RotateCcw size={15} /> Reset</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
