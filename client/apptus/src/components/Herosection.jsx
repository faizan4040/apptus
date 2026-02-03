import React, { useEffect, useState } from 'react'
import Home from "../assets/images/home.png"

const Herosection = () => {

  // 🔹 COUNTER STATES (ADDED)
  const [experience, setExperience] = useState(0)
  const [products, setProducts] = useState(0)
  const [projects, setProjects] = useState(0)

  // 🔹 COUNTING ANIMATION (ADDED)
  useEffect(() => {
    countUp(8, setExperience, 1000)
    countUp(25, setProducts, 1200)
    countUp(100, setProjects, 1500)
  }, [])

  const countUp = (target, setter, duration) => {
    let start = 0
    const startTime = performance.now()

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const value = Math.floor(progress * target)
      setter(value)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }

  return (
    <section className="relative max-w-8xl mx-auto overflow-hidden bg-fuchsia-100 py-32 -mb-12">
      {/* Decorative Triangle */}
      <div
        className="
          absolute -top-10 left-0
          w-80 h-340
          bg-fuchsia-200
          rotate-245
          -translate-x-1/3 -translate-y-1/3
        "
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-1 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <div>

          <div className="space-y-1">
            <div className="h-1 w-118 bg-fuchsia-800" />

            <p className="font-bold text-black">
              Trusted <span className='text-fuchsia-800 font-bold'>Website</span> &{" "}
              <span className='text-fuchsia-800 font-bold'>Apps</span> Development Company for the AI Era
            </p>

            <div className="h-1 w-118 bg-fuchsia-800" />
          </div>

          <h2 className="text-4xl mt-8 lg:text-5xl font-bold text-gray-900 leading-tight">
            We Turn Your Vision <br /> Into Reality
          </h2>

          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            We turn your vision into reality crafting modern, responsive websites and apps powered by AI to supercharge your business growth.
          </p>

          <div className="h-1 w-99 bg-fuchsia-800 mt-2" />

          {/* STATS */}
          <div className="mt-4 flex items-center max-w-md -ml-10">
            {/* Experience */}
            <div className="flex-1 text-center">
              <h3 className="text-3xl font-bold text-fuchsia-800">
                {experience}
              </h3>
              <p className="text-sm text-gray-600 mt-1">Experience</p>
            </div>

            <div className="hidden sm:block w-px h-16 bg-fuchsia-800" />

            {/* Products */}
            <div className="flex-1 text-center">
              <h3 className="text-3xl font-bold text-fuchsia-800">
                {products}
              </h3>
              <p className="text-sm text-gray-600 mt-1">Products</p>
            </div>

            <div className="hidden sm:block w-px h-16 bg-fuchsia-800" />

            {/* Projects */}
            <div className="flex-1 text-center">
              <h3 className="text-3xl font-bold text-fuchsia-800">
                {projects}+
              </h3>
              <p className="text-sm text-gray-600 mt-1">Projects Done</p>
            </div>
          </div>

          {/* CTA */}
          <div className='py-12'>
            <button className="relative cursor-pointer overflow-hidden border-2 border-fuchsia-800 px-8 py-3 rounded-3xl font-semibold text-fuchsia-800 group transition-colors duration-300">
    
    {/* Text */}
    <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
    Hire Developer
    </span>

    {/* Diagonal Gradient Layer */}
    <span
      className="
        absolute inset-[-150%]
        bg-linear-to-tr from-fuchsia-700 via-fuchsia-800 to-purple-700
        transform rotate-45 scale-0
        transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]
        group-hover:scale-100 
      "
    ></span>

  </button>
          </div>
          

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <img
            src={Home}
            alt="Vision Illustration"
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  )
}

export default Herosection
