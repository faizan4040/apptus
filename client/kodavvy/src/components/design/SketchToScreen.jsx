import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ChevronsLeftRight, Monitor, ShoppingBag, Smartphone } from 'lucide-react'
import { Rise } from '../Clay'

const LEAVES = [
  ['M60 78C58 50 40 40 26 34c0 22 12 38 34 44Z', 'M60 78c2-30 20-42 36-48 0 24-12 42-36 48Z', 'M60 78C50 54 52 30 60 12c10 18 12 42 0 66Z'],
  ['M60 80C40 74 24 60 20 42c20 2 36 16 40 38Z', 'M60 80c20-6 36-20 40-38-20 2-36 16-40 38Z', 'M60 60C46 48 44 32 50 18c14 8 18 26 10 42Z'],
  ['M60 80C52 60 44 40 34 22c18 8 26 32 26 58Z', 'M60 80c8-20 16-40 26-58-18 8-26 32-26 58Z', 'M60 80c-4-24-3-46 0-66 3 20 4 42 0 66Z'],
]
const Plant = ({ k = 0, pot = '#D9764A' }) => (
  <svg viewBox="0 0 120 120" aria-hidden="true">
    {LEAVES[k].map((d, i) => <path key={d} d={d} fill={['#2F7D4F', '#3F9A62', '#6BBF6F'][i]} />)}
    <path d="M38 78h44l-6 32a6 6 0 0 1-6 5H50a6 6 0 0 1-6-5Z" fill={pot} /><path d="M35 74h50v9H35z" rx="3" fill={pot} style={{ filter: 'brightness(1.12)' }} />
  </svg>
)
const GOODS = [['Fern', '₹349', 0, '#D9764A'], ['Rubber plant', '₹599', 1, '#E8B04A'], ['Snake plant', '₹449', 2, '#7B8FD6']]

function Shop({ app }) {
  return (
    <div className={`ds-shop ${app ? 'is-app' : ''}`}>
      <header><b><span>Fern &amp; Pot</span></b><nav><span>Plants</span><span>Pots</span><span>Care</span></nav><i className="bag"><ShoppingBag /></i></header>
      <div className="lead">
        <div>
          <h4><span>Bring the outside in</span></h4>
          <p><span>Easy plants for busy homes, at your door in two days.</span></p>
          <em><span>Shop plants</span></em>
        </div>
        <div className="ph big"><Plant k={1} pot="#FFFFFF" /></div>
      </div>
      <div className="goods">
        {GOODS.map(([n, p, k, pot]) => (
          <div key={n}><div className="ph"><Plant k={k} pot={pot} /></div><strong><span>{n}</span></strong><small><span>{p}</span></small></div>
        ))}
      </div>
    </div>
  )
}

export default function SketchToScreen() {
  const reduce = useReducedMotion()
  const [app, setApp] = useState(() => window.innerWidth < 640)
  const [v, setV] = useState(reduce ? 50 : 96)
  const box = useRef(null)
  const own = useRef(false)

  useEffect(() => {
    if (reduce) return
    let raf
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const run = (t) => {
        if (own.current) return
        const k = Math.min(1, Math.max(0, (t - t0) / 2600))
        const s = k < 0.6 ? k / 0.6 : 1 - (k - 0.6) / 0.4
        const e2 = s * s * (3 - 2 * s)
        setV(k < 0.6 ? 96 - e2 * 90 : 50 - e2 * 44)
        if (k < 1) raf = requestAnimationFrame(run)
      }
      raf = requestAnimationFrame(run)
    }, { threshold: 0.5 })
    io.observe(box.current)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [reduce])

  const at = `calc(${v}% + ${22 - v * 0.44}px)`
  return (
    <section id="ds-sketch" className="ds-light ds-dots py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Rise className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-extrabold leading-[1.08] lg:text-6xl">From rough sketch to real screen</h2>
            <p className="mt-4 text-lg text-[#3A4031]">Pull the handle. On the left is how we plan a screen, on the right is how we finish it.</p>
          </div>
          <div className="ds-seg shrink-0 self-start md:self-auto" role="group" aria-label="Screen type">
            <button type="button" aria-pressed={!app} onClick={() => setApp(false)}><Monitor size={16} /> Website</button>
            <button type="button" aria-pressed={app} onClick={() => setApp(true)}><Smartphone size={16} /> App</button>
          </div>
        </Rise>
        <Rise delay={0.1} className="mt-10">
          <div className={`ds-device ${app ? 'is-app' : ''}`}>
            <div ref={box} className="ds-compare">
              <Shop app={app} />
              <div className="ds-sketch" aria-hidden="true" style={{ clipPath: `inset(0 calc(100% - ${at}) 0 0)` }}><Shop app={app} /></div>
              <div className="ds-line" style={{ left: at }} aria-hidden="true"><span><ChevronsLeftRight size={20} /></span></div>
              <input type="range" min="0" max="100" step="1" value={Math.round(v)} aria-label="Compare the sketch with the finished screen" onChange={(e) => { own.current = true; setV(+e.target.value) }} />
            </div>
          </div>
          <div className="mt-5 flex justify-center gap-6 text-sm font-bold text-[#3A4031]"><span>← Sketch</span><span className="font-medium">Demo design</span><span>Finished →</span></div>
        </Rise>
      </div>
    </section>
  )
}
