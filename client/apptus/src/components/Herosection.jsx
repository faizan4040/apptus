import React, { useEffect, useState } from "react";
import Home from "../assets/images/home.png";
import { Link } from "react-router-dom";


const stats = [
  { label: "Years Experience", value: 2 },
  { label: "Products Built", value: 25 },
  { label: "Projects Delivered", value: 100, suffix: "+" },
];

const Herosection = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    stats.forEach((stat, i) => {
      animateCount(stat.value, i, 1000 + i * 300);
    });
  }, []);

  const animateCount = (target, index, duration) => {
    const start = performance.now();
    const step = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      setCounts((prev) => {
        const copy = [...prev];
        copy[index] = Math.floor(progress * target);
        return copy;
      });
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <section className="relative overflow-hidden bg-[#0b0613] text-white">
      
      <div className="absolute -top-40 -left-40 w-125 h-125 bg-fuchsia-600/30 blur-[140px] rounded-full" />
      <div className="absolute -bottom-40 -right-40 w-125 h-125 bg-purple-600/30 blur-[140px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-sm font-medium text-fuchsia-400 border border-white/20">
              AI-Powered Software Company
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-5xl font-extrabold leading-tight">
              We Build{" "}
              <span className="bg-linear-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                Intelligent
              </span>{" "}
              Software
              <br />
              For the{" "}
              <span className="bg-linear-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                AI-First World
              </span>
            </h1>

            <p className="mt-6 text-gray-300 max-w-xl text-base sm:text-lg">
              We help startups and enterprises design, build, and scale
              high-performance digital products powered by AI, automation, and
              modern cloud architecture.
            </p>

            <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-4 text-center hover:bg-white/10 transition"
                >
                  <h3 className="text-3xl font-bold text-fuchsia-400">
                    {counts[i]}
                    {stat.suffix || ""}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-12 flex flex-wrap gap-4">
              <Link to="/contactus">
              <button  className="relative px-8 py-4 rounded-2xl cursor-pointer font-semibold bg-linear-to-r from-fuchsia-600 to-purple-600 hover:scale-105 transition-transform shadow-lg shadow-fuchsia-600/30">
                Hire Developers
              </button>
              </Link>
              
              <Link to="/portfolio">
                <button className="px-8 py-4 cursor-pointer rounded-2xl font-semibold border border-white/30 text-white hover:bg-white hover:text-black transition">
                  View Portfolio
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-linear-to-tr from-fuchsia-500/30 to-purple-500/30 rounded-3xl blur-3xl" />
            <img
              src={Home}
              alt="AI Illustration"
              className="relative w-full max-w-md lg:max-w-lg animate-[float_6s_ease-in-out_infinite]"
            />
          </div>
        </div>
      </div>

      {/* FLOAT ANIMATION */}
      <style>
        {`
          @keyframes float {
            0%,100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
        `}
      </style>
    </section>
  );
};

export default Herosection;
