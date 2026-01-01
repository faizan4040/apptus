import React from 'react'
import Home from "../assets/images/home.png"

const Herosection = () => {

  return (
    <section className="relative max-w-8xl mx-auto overflow-hidden bg-fuchsia-100 py-52 -mb-12">
      {/* Decorative Triangle */}
      <div
        className="
          absolute top-2 left-0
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
            <div className="h-1 w-90 bg-fuchsia-800" />

            <p className="font-bold text-black">
                Trusted <span className='text-fuchsia-800 font-bold'>Website</span>  & <span className='text-fuchsia-800 font-bold'>Apps</span> Development Company
            </p>

           <div className="h-1 w-90 bg-fuchsia-800" />
            </div>


          <h2 className="text-4xl mt-8 lg:text-5xl font-bold text-gray-900 leading-tight">
            We Turn Your Vision <br /> Into Reality
          </h2>

          <p className="mt-6 text-lg text-gray-600 max-w-xl">
            We design and develop modern websites and apps, with AI-powered
            features to elevate your business.
          </p>
           <div className="h-1 w-99 bg-fuchsia-800 mt-2" />

          {/* STATS */}
         <div className="mt-4 flex items-center max-w-md -ml-10">
            {/* Experience */}
            <div className="flex-1 text-center">
                <h3 className="text-3xl font-bold text-fuchsia-800">8</h3>
                <p className="text-sm text-gray-600 mt-1">Experience</p>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-16 bg-fuchsia-800" />

            {/* Products */}
            <div className="flex-1 text-center">
                <h3 className="text-3xl font-bold text-fuchsia-800">25</h3>
                <p className="text-sm text-gray-600 mt-1">Products</p>
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-16 bg-fuchsia-800" />

            {/* Projects */}
            <div className="flex-1 text-center">
                <h3 className="text-3xl font-bold text-fuchsia-800">100+</h3>
                <p className="text-sm text-gray-600 mt-1">Projects Done</p>
            </div>
            </div>


          {/* CTA */}
          <button
            className="
              mt-10 inline-flex items-center justify-center
              rounded-full bg-fuchsia-800 px-16 py-2
              text-white font-semibold cursor-pointer
              transition-all duration-300
              shadow-[0_0_20px_rgba(134,25,143,0.6)]
              hover:shadow-[0_0_35px_rgba(134,25,143,0.9)]
              hover:bg-fuchsia-900
            "
          >
            Get a Free Quote
          </button>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative">
          <img
            src={Home} // replace with your image
            alt="Vision Illustration"
            className="w-full h-auto "
          />
        </div>
      </div>
    </section>
  );
};


export default Herosection