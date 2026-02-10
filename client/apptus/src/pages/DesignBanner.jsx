import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTwitter, FaInstagram, FaDribbble } from "react-icons/fa";

import uiux_1 from "../assets/images/uiux_1.gif";
import uiux_2 from "../assets/images/uiux_2.jpg";
import uiux_3 from "../assets/images/uiux_3.jpg";

const slides = [
  {
    title: "UI/UX",
    highlight: "DESIGN",
    desc: "We craft intuitive, user-centric experiences that convert users into customers.",
    image: uiux_1,
  },
  {
    title: "APP",
    highlight: "DESIGN",
    desc: "High-performance mobile app interfaces with pixel-perfect precision.",
    image: uiux_2,
  },
  {
    title: "BRAND",
    highlight: "IDENTITY",
    desc: "Strong visual identity that builds trust and recognition.",
    image: uiux_3,
  },
  {
    title: "UI/UX",
    highlight: "DESIGN",
    desc: "We craft intuitive, user-centric experiences that convert users into customers.",
    image: uiux_1,
  },
  {
    title: "APP",
    highlight: "DESIGN",
    desc: "High-performance mobile app interfaces with pixel-perfect precision.",
    image: uiux_2,
  },
  {
    title: "BRAND",
    highlight: "IDENTITY",
    desc: "Strong visual identity that builds trust and recognition.",
    image: uiux_3,
  },
];

export default function DesignBanner() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      4500
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen bg-[#ecebfb] flex items-center justify-center overflow-hidden">
      <div className="relative w-[95%] max-w-8xl bg-purple-400 rounded-3xl shadow-2xl overflow-hidden">

        {/* DIAGONAL PANEL */}
        <div className="absolute inset-y-0 left-0 w-[58%] bg-linear-to-b from-[#2b0a3d] to-[#12021a] clip-diagonal z-10" />

        {/* DOT SLIDER */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 z-30 flex flex-col gap-4">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition ${
                i === index ? "bg-fuchsia-500 scale-125" : "bg-gray-500"
              }`}
            />
          ))}
        </div>

        <div className="relative grid md:grid-cols-2 min-h-[550px] z-20">

          {/* LEFT CONTENT */}
          <div className="relative px-14 py-10 text-white flex flex-col justify-between">

            <nav className="flex gap-8 text-sm tracking-widest uppercase text-gray-300">
              <span className="text-fuchsia-500">Home</span>
              <span>About</span>
              <span>Service</span>
              <span>Contact</span>
            </nav>

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6 }}
                className="max-w-md"
              >
                <h1 className="text-5xl font-extrabold leading-tight">
                  {slides[index].title} <br />
                  <span className="text-fuchsia-500">
                    {slides[index].highlight}
                  </span>
                </h1>

                <p className="text-gray-300 mt-6 text-sm leading-relaxed">
                  {slides[index].desc}
                </p>

                <button className="mt-8 px-8 py-3 rounded-full bg-fuchsia-600 hover:bg-fuchsia-700 transition font-semibold">
                  START
                </button>

                <div className="flex gap-4 mt-8">
                  {[FaTwitter, FaInstagram, FaDribbble].map((Icon, i) => (
                    <motion.a
                      key={i}
                      whileHover={{ scale: 1.2, rotate: 8 }}
                      className="w-9 h-9 border border-gray-400 rounded-full flex items-center justify-center hover:border-fuchsia-500"
                    >
                      <Icon />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT IMAGE (FIXED) */}
          <div className="relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.img
                key={index}
                src={slides[index].image}
                alt="Design preview"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.7 }}
                className="max-w-lg drop-shadow-4xl z-10 object-cover rounded-full"
              />
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
