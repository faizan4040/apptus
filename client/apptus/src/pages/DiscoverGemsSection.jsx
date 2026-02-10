import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import uiux from '../assets/images/uiux.gif'

export default function DiscoverGemsSection() {
  const [open, setOpen] = useState(false);

  return (
     <section className="py-32 bg-[#f7f8fa]">
      <div className="max-w-7xl mx-auto px-6">
        {/* MAIN CARD */}
        <div className="relative rounded-3xl overflow-hidden p-px bg-linear-to-br from-indigo-500/40 via-fuchsia-500/30 to-transparent shadow-[0_40px_120px_-20px_rgba(99,102,241,0.4)]">
          
          <div className="relative bg-black rounded-3xl p-12 grid md:grid-cols-2 gap-10 overflow-hidden">

            {/* LEFT CONTENT */}
            <div className="relative z-10 text-white">
              {/* Top Nav */}
              <div className="flex items-center justify-between mb-12">
                <span className="text-xl font-semibold tracking-wide">
                  sayings
                </span>

                <div className="flex gap-8 text-sm text-gray-400">
                  {["Topics", "Authors", "Quote of the Day"].map((item) => (
                    <span
                      key={item}
                      className="cursor-pointer hover:text-white transition"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Headline */}
              <h1 className="font-display text-5xl leading-tight mb-6">
                Discover <br />
                <span className="bg-linear-to-r from-indigo-300 to-fuchsia-300 bg-clip-text text-transparent">
                  Hidden Gems
                </span>
              </h1>

              <p className="text-gray-400 max-w-md mb-10">
                Unlock wisdom from the most famous and forgotten quotes,
                curated and ranked by quote experts.
              </p>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="bg-indigo-200 text-black px-7 py-3 rounded-xl font-medium shadow-lg hover:bg-indigo-300 transition"
              >
                Get a quote
              </motion.button>
            </div>

            {/* RIGHT VIDEO CARD */}
            <motion.div
              onClick={() => setOpen(true)}
              whileHover={{ scale: 1.03, rotate: -0.5 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              className="relative cursor-pointer rounded-2xl overflow-hidden bg-neutral-900"
            >
              <img
                src={uiux}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/40 via-black/10 to-transparent" />

              {/* hint */}
              <span className="absolute bottom-4 right-4 text-xs text-white/70">
                Click to explore →
              </span>
            </motion.div>

            {/* SLIDE PANEL */}
            <AnimatePresence>
              {open && (
                <motion.div
                  initial={{ x: "100%", opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: "100%", opacity: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 20,
                  }}
                  className="absolute inset-y-0 right-0 w-full md:w-1/2 bg-black rounded-3xl p-10 z-20"
                >
                  <button
                    onClick={() => setOpen(false)}
                    className="text-gray-400 hover:text-white mb-10 transition"
                  >
                    ← Back
                  </button>

                  <h2 className="font-display text-4xl text-white mb-6">
                    Today’s Hidden Quote
                  </h2>

                  <p className="text-gray-300 leading-relaxed mb-8 text-lg">
                    “Do not go where the path may lead, go instead where there
                    is no path and leave a trail.”
                  </p>

                  <span className="text-gray-500 text-sm">
                    — Ralph Waldo Emerson
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
