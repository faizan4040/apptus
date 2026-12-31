import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBullhorn, FaLaptopCode, FaMobileAlt, FaPenNib } from 'react-icons/fa'
import { RefreshCw } from 'lucide-react'
import { Rise } from '../Clay'
import Ico from '../mobile/Ico'

const ART = {
  logo: <><path className="d-pen" d="M30 90C30 40 60 20 100 20s70 22 70 60-30 34-50 18-10-48 24-48" fill="none" stroke="var(--ds-accent-text)" strokeWidth="9" strokeLinecap="round" pathLength="1" />{[[30, 90], [100, 20], [144, 50]].map(([x, y]) => <rect key={x} x={x - 5} y={y - 5} width="10" height="10" fill="#1A1D18" stroke="#fff" strokeWidth="2" />)}</>,
  web: <><rect x="18" y="12" width="164" height="96" rx="12" fill="#2A2F25" /><circle cx="32" cy="25" r="3.5" fill="#fff" opacity=".5" /><circle cx="44" cy="25" r="3.5" fill="#fff" opacity=".5" /><rect className="d-grow" x="32" y="42" width="66" height="10" rx="5" fill="#fff" /><rect className="d-grow b" x="32" y="60" width="50" height="8" rx="4" fill="#fff" opacity=".45" /><rect className="d-grow c" x="32" y="80" width="38" height="16" rx="8" fill="var(--ds-accent)" /><rect className="d-pulse" x="112" y="42" width="56" height="54" rx="10" fill="var(--ds-accent)" opacity=".8" /></>,
  app: <><rect x="68" y="4" width="64" height="114" rx="14" fill="#2A2F25" /><g className="d-slide"><rect x="76" y="20" width="48" height="36" rx="8" fill="var(--ds-accent)" /><rect x="76" y="62" width="48" height="20" rx="6" fill="#fff" opacity=".8" /><rect x="76" y="88" width="48" height="20" rx="6" fill="#fff" opacity=".35" /></g><circle className="d-tap" cx="112" cy="76" r="9" fill="#fff" /></>,
  ads: <><path d="M54 48h22l44-24v76L76 76H54a8 8 0 0 1-8-8V56a8 8 0 0 1 8-8Z" fill="var(--ds-accent)" /><path d="M62 78h16l6 26H70Z" fill="#fff" opacity=".7" />{['M132 46q12 16 0 32', 'M144 36q20 26 0 52', 'M156 26q28 36 0 72'].map((d, i) => <path key={d} className="d-wave" style={{ animationDelay: `${i * 0.25}s` }} d={d} fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />)}</>,
}
const ITEMS = [
  ['Logo Design', 'Unique, memorable logos that define your brand identity.', 'Brand-first logo systems built on strategy and research.', FaPenNib, 'logo'],
  ['Web Design', 'High-quality, responsive websites focused on UI and UX.', 'Conversion-focused layouts that use modern UX patterns.', FaLaptopCode, 'web'],
  ['Mobile App Design', 'Intuitive mobile interfaces that keep users engaged.', 'iOS and Android UI systems with smooth, simple flows.', FaMobileAlt, 'app'],
  ['Digital Marketing', 'Creative campaigns that drive real results.', 'Performance-driven visuals and brand storytelling.', FaBullhorn, 'ads'],
]

function Card({ item: [title, desc, back, icon, art] }) {
  const [on, setOn] = useState(false)
  const link = useRef(null)
  const mouse = (v) => (e) => e.pointerType === 'mouse' && setOn(v)
  const flip = (e) => {
    setOn(true)
    if (e.detail === 0) requestAnimationFrame(() => link.current?.focus())
  }
  return (
    <div className={`ds-flip ${on ? 'is-on' : ''}`} onPointerEnter={mouse(true)} onPointerLeave={mouse(false)}>
      <div className="in">
        <button type="button" className="face ds-dark" inert={on} onClick={flip} aria-label={`${title}. See how we work`}>
          <svg viewBox="0 0 200 122" className="mb-6 w-full" aria-hidden="true">{ART[art]}</svg>
          <b className="block text-2xl font-extrabold">{title}</b>
          <span className="mt-2 block text-white/75">{desc}</span>
        </button>
        <div className="face back" inert={!on}>
          <Ico of={icon} size={34} />
          <p className="mt-4 text-2xl font-extrabold leading-snug">{back}</p>
          <div className="mt-auto flex w-full items-center justify-between gap-3">
            <Link ref={link} to="/contactus" state={{ message: `Hi Kodavvy, I would like to start a ${title} project.` }} className="ds-ink">Start a project</Link>
            <button type="button" className="grid size-11 place-items-center" aria-label="Turn the card back" onClick={() => setOn(false)}><RefreshCw size={19} /></button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  return (
    <section id="ds-services" className="ds-black py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Rise className="max-w-2xl">
          <h2 className="text-4xl font-extrabold leading-[1.08] lg:text-6xl">Our services</h2>
          <p className="mt-4 text-lg text-white/75">Design that supports every part of your brand. Hover over a card, or tap it on your phone, to see how we work.</p>
        </Rise>
        <div className="mt-11 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {ITEMS.map((it, i) => <Rise key={it[0]} delay={i * 0.07}><Card item={it} /></Rise>)}
        </div>
      </div>
    </section>
  )
}
