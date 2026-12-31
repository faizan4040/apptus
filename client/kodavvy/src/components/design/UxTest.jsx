import { useEffect, useState } from 'react'
import { Check, Coffee, Flag, Play, RotateCcw } from 'lucide-react'
import { Rise } from '../Clay'

const CODES = { 'BEV-H': ['HC-S', 'HC-M', 'HC-L'], 'BEV-C': ['IC-S', 'IC-M', 'IC-L'], FOOD: ['SW-1', 'SW-2', 'CK-1'] }
const EMPTY = { cat: '', code: '', ok: false }

function BadForm({ done }) {
  const [f, setF] = useState(EMPTY)
  const [err, setErr] = useState('')
  const submit = () => {
    if (!f.cat) setErr('ERR 104: FIELD 1 NULL')
    else if (!f.code) setErr('ERR 107: FIELD 2 NULL')
    else if (f.code !== 'IC-L') setErr('ERR 212: ITEM DOES NOT MATCH TASK')
    else if (!f.ok) setErr('ERR 340: DECLARATION MISSING')
    else done()
  }
  return (
    <div className="ds-bad">
      <p className="hd">ORDER ENTRY FORM 7-B</p>
      <fieldset><legend>Category code*</legend>{Object.keys(CODES).map((c) => <button key={c} type="button" aria-pressed={f.cat === c} onClick={() => { setF({ ...f, cat: c, code: '' }); setErr('') }}>{c}</button>)}</fieldset>
      <fieldset><legend>Item ref (see code list)*</legend>{f.cat ? CODES[f.cat].map((c) => <button key={c} type="button" aria-pressed={f.code === c} onClick={() => { setF({ ...f, code: c }); setErr('') }}>{c}</button>) : <span>--</span>}</fieldset>
      <label><input type="checkbox" checked={f.ok} onChange={(e) => setF({ ...f, ok: e.target.checked })} /> Untick if you do not wish to not proceed</label>
      <div className="row"><button type="button" className="no" onClick={() => { setF(EMPTY); setErr('FORM CLEARED') }}>CANCEL</button><button type="button" className="go" onClick={submit}>proceed w/ submission</button></div>
      <p className="er" role="status">{err}</p>
    </div>
  )
}

function GoodForm({ done }) {
  const [size, setSize] = useState('')
  const [miss, setMiss] = useState(false)
  return (
    <div className="ds-good">
      <div className={`cup s-${size || 'Medium'}`} aria-hidden="true"><i /><b /><em /></div>
      <p className="mt-3 text-2xl font-extrabold">Iced coffee</p>
      <div className="ds-seg mt-4 w-full" role="group" aria-label="Size">
        {['Small', 'Medium', 'Large'].map((s) => <button key={s} type="button" className="flex-1" aria-pressed={size === s} onClick={() => { setSize(s); setMiss(false) }}>{s}</button>)}
      </div>
      <button type="button" className="ds-btn mt-4 w-full justify-center disabled:opacity-60" disabled={!size} onClick={() => (size === 'Large' ? done() : setMiss(true))}>{size ? `Order one ${size.toLowerCase()}` : 'Choose a size'}</button>
      <p className="mt-2 h-5 text-sm font-semibold" role="status">{miss && 'Almost. Your task was a large one.'}</p>
    </div>
  )
}

function Bars({ title, unit, a, b, digits = 0 }) {
  const top = Math.max(a, b, 0.1)
  return (
    <div>
      <p className="font-bold">{title}</p>
      {[['Confusing form', a, 'bg-white/30'], ['Our design', b, 'ds-fill']].map(([n, val, c]) => (
        <div key={n} className="mt-2 grid grid-cols-[7.5rem_1fr_auto] items-center gap-3 text-sm">
          <span className="text-white/75">{n}</span>
          <span className="h-4"><i className={`ds-bar block h-full rounded-r ${c}`} style={{ width: `${Math.max(3, (val / top) * 100)}%` }} /></span>
          <span className="min-w-12 text-right font-bold">{val.toFixed(digits)}{unit}</span>
        </div>
      ))}
    </div>
  )
}

export default function UxTest() {
  const [phase, setPhase] = useState('idle')
  const [taps, setTaps] = useState(0)
  const [t0, setT0] = useState(0)
  const [secs, setSecs] = useState(0)
  const [bad, setBad] = useState(null)
  const [good, setGood] = useState(null)
  const live = phase === 'bad' || phase === 'good'

  useEffect(() => {
    if (!live) return
    const t = setInterval(() => setSecs((performance.now() - t0) / 1000), 100)
    return () => clearInterval(t)
  }, [live, t0])

  const start = (p) => { setTaps(0); setSecs(0); setT0(performance.now()); setPhase(p) }
  const took = () => (performance.now() - t0) / 1000
  const endBad = (quit) => { setBad({ taps: taps + (quit ? 0 : 1), secs: took(), quit }); setPhase('mid') }
  const endGood = () => { setGood({ taps: taps + 1, secs: took() }); setPhase('done') }
  // Every press on a control inside the test counts as one tap.
  const count = (e) => { if (live && e.target.closest('button:not([data-free]), input')) setTaps((n) => n + 1) }

  const ratio = good && bad && good.secs > 0 ? bad.secs / good.secs : 0
  return (
    <section id="ds-test" className="ds-black py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Rise>
          <h2 className="text-4xl font-extrabold leading-[1.08] lg:text-6xl">Feel what bad design costs</h2>
          <p className="mt-5 max-w-xl text-lg text-white/75">Do one small job twice. First in a confusing form, then in a screen we designed. We count your own taps and seconds, nothing is made up.</p>
          <p className="ds-dark mt-7 flex items-center gap-4 rounded-3xl p-5 text-lg font-bold"><span className="ds-badge"><Coffee size={22} /></span> Your task: order one large iced coffee.</p>
          <div className="mt-6 flex gap-8" aria-hidden="true">
            <p><b className="ds-tint block text-4xl font-extrabold tabular-nums">{live ? taps : phase === 'mid' ? bad.taps : phase === 'done' ? good.taps : 0}</b><span className="text-sm text-white/75">taps</span></p>
            <p><b className="ds-tint block text-4xl font-extrabold tabular-nums">{(live ? secs : phase === 'mid' ? bad.secs : phase === 'done' ? good.secs : 0).toFixed(1)}</b><span className="text-sm text-white/75">seconds</span></p>
          </div>
        </Rise>
        <Rise delay={0.1}>
          <div className="ds-dark flex min-h-110 flex-col justify-center rounded-4xl p-4 sm:p-7" onClick={count}>
            {phase === 'idle' && (
              <div className="text-center"><p className="text-2xl font-extrabold">Ready? The clock starts when you do.</p><button type="button" className="ds-btn mt-6" onClick={() => start('bad')}><Play size={18} /> Start the test</button></div>
            )}
            {phase === 'bad' && (<><BadForm done={() => endBad(false)} /><button type="button" data-free className="mx-auto mt-4 flex min-h-10 items-center gap-2 text-sm font-semibold text-white/75 hover:text-white" onClick={() => endBad(true)}><Flag size={15} /> I give up</button></>)}
            {phase === 'mid' && (
              <div className="text-center"><p className="text-2xl font-extrabold">{bad.quit ? 'That is exactly what customers do too.' : 'Done, but it was work.'}</p><p className="mx-auto mt-3 max-w-sm text-white/75">{bad.taps} {bad.taps === 1 ? 'tap' : 'taps'} in {bad.secs.toFixed(1)} seconds{bad.quit ? ' before you left' : ''}. Now the same task in our design.</p><button type="button" className="ds-btn mt-6" onClick={() => start('good')}><Play size={18} /> Try our design</button></div>
            )}
            {phase === 'good' && <GoodForm done={endGood} />}
            {phase === 'done' && (
              <div>
                <p className="flex items-center gap-3 text-2xl font-extrabold"><span className="ds-badge"><Check size={22} /></span>{bad.quit ? 'This time you finished it.' : ratio >= 1.2 ? `${ratio.toFixed(1)} times faster` : 'Same task, less thinking'}</p>
                <div className="mt-6 grid gap-6"><Bars title="Your taps" unit="" a={bad.taps} b={good.taps} /><Bars title="Your time" unit=" s" a={bad.secs} b={good.secs} digits={1} /></div>
                <p className="mt-5 text-sm text-white/75">{bad.quit ? 'You gave up on the confusing form. ' : ''}You knew the task the second time, so part of the gain is practice. The rest is design.</p>
                <button type="button" className="mt-4 flex min-h-10 items-center gap-2 font-bold underline-offset-4 hover:underline" onClick={() => setPhase('idle')}><RotateCcw size={16} /> Try again</button>
              </div>
            )}
          </div>
        </Rise>
      </div>
    </section>
  )
}
