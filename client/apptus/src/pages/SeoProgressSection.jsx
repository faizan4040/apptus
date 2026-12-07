import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"

/* Palette
   Deep Black   #080908  headings on the white page
   Neon Lime    #B7F63B  progress and highlights
   Pure White   #FFFFFF  page background and card text
   Soft Grey    #A3A3A3  labels inside dark cards
   Dark Surface #1A1D18  cards
*/

const data = [
  { value: 70, label: "Improving Brand" },
  { value: 87, label: "Gaining Traffic" },
  { value: 80, label: "Target Relevance" },
  { value: 90, label: "Increase Trust" },
]

/* same clay shadow as the .clay cards on the white page in Smo.jsx */
const clayCard = {
  boxShadow:
    "14px 14px 30px rgba(8,9,8,0.3), -8px -8px 22px rgba(255,255,255,0.9), inset 5px 5px 10px rgba(255,255,255,0.07), inset -7px -7px 14px rgba(0,0,0,0.55)",
}

const clayDisc = {
  boxShadow:
    "6px 8px 16px rgba(0,0,0,0.6), -3px -3px 8px rgba(255,255,255,0.04), inset 4px 4px 9px rgba(255,255,255,0.08), inset -6px -7px 12px rgba(0,0,0,0.55)",
}

function CircleProgress({ value, label }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  const [count, setCount] = useState(0)

  const radius = 62
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value / 100) * circumference

  useEffect(() => {
    if (!inView) return
    let start = 0
    const interval = setInterval(() => {
      start += 1
      if (start >= value) {
        start = value
        clearInterval(interval)
      }
      setCount(start)
    }, 15)
    return () => clearInterval(interval)
  }, [inView, value])

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -10 }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      style={clayCard}
      className="flex flex-col items-center bg-[#1A1D18] rounded-[2.5rem] px-6 py-10"
    >
      <div className="relative w-40 h-40">
        <svg className="-rotate-90" width="160" height="160">
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#0d0f0c"
            strokeWidth="14"
            fill="transparent"
          />

          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#B7F63B"
            strokeWidth="14"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{
              strokeDashoffset: inView ? offset : circumference,
            }}
            transition={{ duration: 1.5 }}
            style={{ filter: "drop-shadow(0 0 6px rgba(183,246,59,0.45))" }}
          />
        </svg>

        <div
          style={clayDisc}
          className="absolute inset-[26px] rounded-full bg-[#1A1D18] flex items-center justify-center text-2xl font-bold text-white"
        >
          {count}%
        </div>
      </div>

      <p className="mt-6 text-[#A3A3A3] text-sm font-medium text-center">
        {label}
      </p>
    </motion.div>
  )
}

/* Section spacing matches the other sections in Smo.jsx: py-24, max-w-7xl */
export default function SeoProgressSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-72 rounded-full bg-[#B7F63B]/25 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#080908]">
            Performance That Matters
          </h2>

          <p className="mt-4 max-w-2xl mx-auto leading-relaxed text-[#5c6057]">
            Real measurable results driven by data-focused SEO strategies
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.map((item, i) => (
            <CircleProgress key={i} {...item} />
          ))}
        </div>
      </div>
    </section>
  )
}