import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Play, ShoppingBag } from 'lucide-react'
import { Rise } from '../Clay'

const KINDS = ['Website', 'App', 'Logo', 'Brand video', 'Online store']
// bg, ink, block colour, text on the block, corner radius, font
const FEELS = {
  Calm: ['#EAF0E6', '#24352B', '#8DB39A', '#14211A', '18px', 'inherit'],
  Bold: ['#080908', '#FFFFFF', 'var(--ds-accent)', 'var(--ds-accent-ink)', '0px', 'inherit'],
  Playful: ['#FFE27A', '#3A1D5C', '#FF6F91', '#2B0A1A', '32px', 'inherit'],
  Premium: ['#1C1A17', '#F4E9D4', '#C9A66B', '#1C1A17', '3px', '"Playfair Display", Georgia, serif'],
}
const LINES = { Calm: 'Take a breath. We have it covered.', Bold: 'No limits. No excuses.', Playful: 'Life is short. Have fun!', Premium: 'Made slowly. Made well.' }

function Preview({ name, kind, feel }) {
  const [bg, ink, block, on, r, f] = FEELS[feel]
  const mark = <span className="mark">{name.trim()[0]?.toUpperCase() || 'Y'}</span>
  return (
    <div className={`ds-prev f-${feel}`} style={{ '--bg': bg, '--ink': ink, '--block': block, '--on': on, '--r': r, fontFamily: f }}>
      <div key={kind} className={`ds-pop k k-${kind.split(' ').pop().toLowerCase()}`}>
        {kind === 'Logo' && <>{mark}<b className="nm">{name}</b></>}
        {kind === 'Brand video' && <><b className="nm roll">{name}</b><p>{LINES[feel]}</p><span className="mark play"><Play size={26} /></span><i className="time"><i /></i></>}
        {(kind === 'Website' || kind === 'App') && <><div className="bar">{mark}<b>{name}</b></div><b className="nm">{LINES[feel]}</b><span className="cta">Get started</span><div className="tiles"><i /><i /><i /></div></>}
        {kind === 'Online store' && <><div className="bar">{mark}<b>{name}</b><ShoppingBag size={18} className="ml-auto" /></div><div className="tiles shop">{['New in', 'Best loved', 'Gifts', 'Offers'].map((t) => <i key={t}><span>{t}</span></i>)}</div></>}
      </div>
    </div>
  )
}

export default function Brief() {
  const [name, setName] = useState('')
  const [kind, setKind] = useState('Website')
  const [feel, setFeel] = useState('Bold')
  const brand = name.trim() || 'Your brand'
  const what = `${/^[AEIOU]/.test(kind) ? 'an' : 'a'} ${kind === 'App' ? 'app' : kind.toLowerCase()}`
  const message = `Hi Kodavvy, I need ${what}${name.trim() ? ` for "${name.trim()}"` : ''}. It should feel ${feel.toLowerCase()}.`
  return (
    <section id="ds-brief" className="ds-light ds-dots pb-32 pt-20 sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Rise>
          <h2 className="text-4xl font-extrabold leading-[1.08] lg:text-6xl">Now it is your turn</h2>
          <p className="mt-4 max-w-lg text-lg text-[#3A4031]">Three quick answers and you will see a first mood. Send it to us and we design the real thing.</p>
          <label className="mt-7 block font-bold">Brand name
            <input value={name} maxLength={22} onChange={(e) => setName(e.target.value)} placeholder="Your brand" className="ds-input mt-2" autoComplete="organization" />
          </label>
          <fieldset className="mt-6"><legend className="mb-2 font-bold">What do you need?</legend><div className="flex flex-wrap gap-2">{KINDS.map((k) => <button key={k} type="button" className="ds-opt" aria-pressed={kind === k} onClick={() => setKind(k)}>{k}</button>)}</div></fieldset>
          <fieldset className="mt-6"><legend className="mb-2 font-bold">How should it feel?</legend><div className="flex flex-wrap gap-2">{Object.keys(FEELS).map((k) => <button key={k} type="button" className="ds-opt" aria-pressed={feel === k} onClick={() => setFeel(k)}>{k}</button>)}</div></fieldset>
          <Link to="/contactus" state={{ message }} className="ds-btn mt-8">Send this brief <ArrowUpRight size={18} /></Link>
        </Rise>
        <Rise delay={0.1}><Preview name={brand} kind={kind} feel={feel} /></Rise>
      </div>
    </section>
  )
}
