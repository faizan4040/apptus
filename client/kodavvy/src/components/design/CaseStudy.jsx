import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Rise } from '../Clay'
import Clip from './Clip'
import { media } from './data'

// SAMPLE numbers: replace them with real results from one of your projects.
const STATS = [['+42%', 'Conversion rate'], ['3x', 'Engagement'], ['90%', 'Retention']]

export default function CaseStudy() {
  return (
    <section id="ds-case" className="ds-black relative overflow-hidden py-20 sm:py-28">
      <div className="ds-glow" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Rise>
          <span className="ds-pill">UI/UX case study</span>
          <h2 className="mt-6 text-4xl font-extrabold leading-[1.08] lg:text-6xl">Designing experiences users love and that convert</h2>
          <p className="mt-6 max-w-xl text-lg text-white/75">We design data-driven, conversion-focused UI/UX that reduces friction and increases engagement.</p>
          <div className="mt-9 grid grid-cols-3 gap-3 sm:gap-5">
            {STATS.map(([n, l]) => (
              <div key={l} className="ds-dark rounded-3xl px-2 py-5 text-center sm:px-5">
                <p className="ds-tint text-2xl font-extrabold sm:text-4xl">{n}</p>
                <p className="mt-1 text-xs text-white/75 sm:text-sm">{l}</p>
              </div>
            ))}
          </div>
          <Link to="/portfolio" className="ds-btn mt-9">View case study <ArrowUpRight size={18} /></Link>
        </Rise>
        <Rise delay={0.12} className="grid h-105 grid-cols-2 grid-rows-2 gap-4 sm:h-135 sm:gap-5">
          <div className="ds-dark ds-tilt row-span-2 rounded-4xl p-2"><div className="ds-media relative h-full overflow-hidden rounded-3xl"><Clip src={media.caseTall} label="UI/UX case study video" fallback={media.logos} /></div></div>
          <div className="ds-dark ds-tilt rounded-4xl p-2"><div className="ds-media relative h-full overflow-hidden rounded-3xl"><Clip src={media.caseSmall} label="UI/UX screen design video" fallback={media.logos} /></div></div>
          <div className="ds-dark ds-tilt rounded-4xl p-2"><div className="ds-media relative h-full overflow-hidden rounded-3xl"><img src={media.logos} alt="UI/UX design preview, animated" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></div></div>
        </Rise>
      </div>
    </section>
  )
}
