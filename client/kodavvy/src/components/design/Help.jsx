import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Hammer, TrendingUp } from 'lucide-react'
import { Rise } from '../Clay'
import Ico from '../mobile/Ico'
import { media } from './data'

const PATHS = [
  ['Building from scratch', 'You have an idea and need the first design.', Hammer, 'Hi Kodavvy, I am building a new product from scratch and need help with the design.'],
  ['Scaling an existing platform', 'It is live, and it should work better.', TrendingUp, 'Hi Kodavvy, I have an existing platform and want to improve and scale its design.'],
]

export default function Help() {
  const [pick, setPick] = useState(0)
  return (
    <section id="ds-help" className="bg-white py-20 text-[#14170F] sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Rise dir="left"><div className="ds-media mx-auto max-w-140"><img src={media.designer} alt="Our designer at work" loading="lazy" className="w-full mix-blend-multiply" /></div></Rise>
        <Rise dir="right">
          <h2 className="text-4xl font-extrabold leading-[1.08] lg:text-6xl">How can we help you?</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#3A4031]">Our team of expert designers, developers and consultants is here to support you at every stage of your digital journey. Whether you're building from scratch or scaling an existing platform, we provide the right solutions to help your business grow faster and smarter in a competitive market.</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2" role="group" aria-label="Where are you now?">
            {PATHS.map(([t, d, icon], i) => (
              <button key={t} type="button" aria-pressed={pick === i} onClick={() => setPick(i)} className="ds-choice">
                <span className="ds-badge"><Ico of={icon} size={20} /></span><b className="mt-3 block text-lg leading-snug">{t}</b><span className="mt-1 block text-sm text-[#3A4031]">{d}</span>
              </button>
            ))}
          </div>
          <Link to="/contactus" state={{ message: PATHS[pick][3] }} className="ds-btn mt-7">Get help <ArrowUpRight size={18} /></Link>
        </Rise>
      </div>
    </section>
  )
}
