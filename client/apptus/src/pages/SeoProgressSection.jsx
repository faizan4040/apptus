import { motion, useInView } from "framer-motion"
import { useRef, useEffect, useState } from "react"

const data = [
  { value: 70, label: "Improving Brand" },
  { value: 87, label: "Gaining Traffic" },
  { value: 80, label: "Target Relevance" },
  { value: 90, label: "Increase Trust" }
]

function CircleProgress({ value, label }) {

  const ref = useRef(null)
  const inView = useInView(ref, { once:true })

  const [count,setCount] = useState(0)

  const radius = 70
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (value/100) * circumference

  useEffect(()=>{
    if(inView){
      let start = 0
      const interval = setInterval(()=>{
        start += 1
        if(start >= value){
          start = value
          clearInterval(interval)
        }
        setCount(start)
      },15)
    }
  },[inView,value])

  return(

    <div ref={ref} className="flex flex-col items-center ">

      <div className="relative w-40 h-40 max-w-8xl rounded-3xl">

        <svg className="-rotate-90" width="160" height="160">

          {/* BG */}
          <circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#eee"
            strokeWidth="12"
            fill="transparent"
          />

          {/* PROGRESS */}
          <motion.circle
            cx="80"
            cy="80"
            r={radius}
            stroke="#d946ef"
            strokeWidth="12"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset:circumference }}
            animate={{
              strokeDashoffset: inView ? offset : circumference
            }}
            transition={{ duration:1.5 }}
          />

        </svg>

        {/* COUNT */}
        <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold">
          {count}%
        </div>

      </div>

      <p className="mt-4 text-gray-600 text-sm font-medium text-center">
        {label}
      </p>

    </div>

  )
}

export default function SeoProgressSection(){

  return(

    <section className="py-28 bg-white max-w-8xl rounded-4xl">

      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Performance That Matters
          </h2>

          <p className="text-gray-500">
            Real measurable results driven by data-focused SEO strategies
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">

          {data.map((item,i)=>(
            <CircleProgress key={i} {...item} />
          ))}

        </div>

      </div>

    </section>

  )
}
