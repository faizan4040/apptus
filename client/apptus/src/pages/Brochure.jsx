import React from 'react'
import { motion } from "framer-motion";
import { Download, Mail, FileText } from "lucide-react";

const Brochure = () => {
  return (
    <div>
         <section className="py-28 px-6 bg-[#020617] relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-indigo-600/20 blur-[200px] rounded-full"></div>

      <div className="max-w-6xl mx-auto relative z-10 grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 bg-indigo-500/20 px-4 py-1 rounded-full text-sm mb-4">
            <FileText size={16}/> Company Resource
          </div>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-6">
            Download Zectagon Brochure
          </h2>

          <p className="text-gray-300 text-lg mb-8">
            Stay at the forefront of the tech world with Zectagon’s latest insights and solutions.
            Discover how our innovative services empower businesses to scale faster and smarter.
          </p>

          {/* INPUT + BUTTON */}
          <div className="flex flex-col sm:flex-row gap-4">

            <div className="relative flex-1">
              <Mail className="absolute top-4 left-4 text-gray-400" size={18}/>
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full pl-11 pr-4 py-4 rounded-full bg-white/10 text-white 
                border border-white/20 backdrop-blur-lg focus:outline-none 
                focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              className="relative px-8 py-4 rounded-full bg-indigo-600 
              text-white font-semibold shadow-xl overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r 
              from-transparent via-white/50 to-transparent 
              translate-x-[-100%] hover:translate-x-[200%] 
              transition duration-700"></span>

              <span className="relative flex items-center gap-2">
                <Download size={18}/> Download
              </span>
            </motion.button>

          </div>

          <p className="text-xs text-gray-500 mt-3">
            We respect your privacy. No spam ever.
          </p>
        </motion.div>

        {/* RIGHT SIDE CARD */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="relative"
        >

          <div className="relative rounded-3xl overflow-hidden border 
          border-white/10 backdrop-blur-xl bg-white/5 shadow-2xl">

            {/* FLOAT BADGE */}
            <div className="absolute top-4 left-4 bg-indigo-600 text-xs 
            px-3 py-1 rounded-full text-white z-10">
              PDF 2026 Edition
            </div>

            <img
              src="/brochure.png"
              alt="Brochure"
              className="w-full h-[400px] object-cover"
            />

            <div className="p-6 text-white">
              <h3 className="text-xl font-semibold mb-2">
                Company Overview & Services
              </h3>
              <p className="text-gray-300 text-sm">
                Explore our AI solutions, case studies, product offerings,
                and enterprise success strategies.
              </p>
            </div>

          </div>

        </motion.div>

      </div>
    </section>
    </div>
  )
}

export default Brochure