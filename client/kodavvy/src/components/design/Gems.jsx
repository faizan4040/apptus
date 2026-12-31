import { useState } from 'react'
import { Check, Copy, Sparkles } from 'lucide-react'
import { Rise } from '../Clay'
import { QUOTES, media } from './data'

const TABS = ['Topics', 'Authors', 'Quote of the Day']
const TOPICS = [...new Set(QUOTES.map((q) => q.t))]
const today = () => Math.floor(Date.now() / 864e5) % QUOTES.length

export default function Gems() {
  const [tab, setTab] = useState(2)
  const [open, setOpen] = useState(false)
  const [first] = useState(today)
  const [i, setI] = useState(0)
  const [copied, setCopied] = useState(-1)
  const quote = QUOTES[i]

  const show = (n) => { setI(n); setOpen(true) }
  const any = () => {
    const n = Math.floor(Math.random() * (QUOTES.length - 1))
    show(n >= i && open ? n + 1 : n)
  }
  // Pressing a topic again moves to the next quote of that topic.
  const topic = (t) => {
    const list = QUOTES.map((q, n) => (q.t === t ? n : -1)).filter((n) => n >= 0)
    show(list[(list.indexOf(i) + (open ? 1 : 0)) % list.length] ?? list[0])
  }
  const copy = () => navigator.clipboard?.writeText(`“${quote.q}” ${quote.a}`).then(() => setCopied(i)).catch(() => {})
  const chips = tab === 0 ? TOPICS : tab === 1 ? QUOTES.map((q) => q.a) : []

  return (
    <section id="ds-gems" className="bg-[#EDEEEA] py-16 sm:py-24">
      <Rise className="mx-auto max-w-7xl px-3 sm:px-6">
        <div className="ds-dark ds-gems rounded-[2.5rem] p-5 text-white sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="flex items-center gap-2 text-xl font-extrabold"><Sparkles size={20} className="ds-tint" /> sayings</p>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Browse quotes">
              {TABS.map((t, n) => <button key={t} type="button" aria-pressed={tab === n} className="ds-tab" onClick={() => { setTab(n); if (n === 2) show(first) }}>{t}</button>)}
            </div>
          </div>
          <div className="mt-8 grid items-center gap-9 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <h2 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">Discover Hidden Gems</h2>
              <p className="mt-4 max-w-md text-lg text-white/75">Unlock wisdom from the most famous and forgotten quotes, curated and ranked by quote experts.</p>
              <button type="button" className="ds-btn mt-6" onClick={any}>Get a quote</button>
              <div className="mt-6 flex flex-wrap gap-2 empty:hidden sm:min-h-11 sm:empty:flex">
                {chips.map((c, n) => {
                  const on = open && (tab === 0 ? quote.t === c : quote.a === c)
                  return <button key={c} type="button" aria-pressed={on} className="ds-tab is-line" onClick={() => (tab === 0 ? topic(c) : show(n))}>{c}</button>
                })}
              </div>
            </div>
            <div className="ds-cover">
              <button type="button" className="ds-cover-img ds-media" inert={open} onClick={() => show(0)}>
                <img src={media.gems} alt="" loading="lazy" />
                <span>Click to explore →</span>
              </button>
              <div className={`ds-cover-quote ${open ? 'is-open' : ''}`} inert={!open}>
                <div key={i} className="ds-pop" aria-live="polite">
                  <p className="font-bold opacity-75">{i === 0 ? "Today's Hidden Quote" : quote.t}</p>
                  <blockquote className="mt-3 text-xl font-bold leading-snug sm:text-3xl">“{quote.q}”</blockquote>
                  <p className="mt-3 font-semibold">— {quote.a}</p>
                </div>
                <div className="mt-5 flex gap-5 font-bold">
                  <button type="button" className="min-h-10" onClick={() => setOpen(false)}>← Back</button>
                  <button type="button" className="flex min-h-10 items-center gap-2" onClick={copy}>{copied === i ? <><Check size={16} /> Copied</> : <><Copy size={16} /> Copy</>}</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Rise>
    </section>
  )
}
