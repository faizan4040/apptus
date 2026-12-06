import React, { useEffect, useState } from "react";
import Home from "../assets/images/home.jpg";
import { Link } from "react-router-dom";

const stats = [
  { label: "Years Experience", value: 2 },
  { label: "Products Built", value: 25 },
  { label: "Projects Delivered", value: 100, suffix: "+" },
];

const technologies = [
  { name: "OpenAI GPT-4", tag: "LLM" },
  { name: "LangChain", tag: "Orchestration" },
  { name: "TensorFlow", tag: "ML" },
  { name: "PyTorch", tag: "Deep Learning" },
  { name: "Vector DB", tag: "RAG" },
  { name: "AWS / GCP", tag: "Cloud" },
];

const codeLines = [
  "const ai = require('intelligence')",
  "",
  "function build(idea) {",
  "  return ai.transform(idea)",
  "}",
  "",
  "build(yourStartup) // → 🚀",
];

const Herosection = () => {
  const [counts, setCounts] = useState(stats.map(() => 0));
  const [typed, setTyped] = useState([]);
  const [cursorLine, setCursorLine] = useState(0);

  useEffect(() => {
    stats.forEach((stat, i) => {
      animateCount(stat.value, i, 1200 + i * 300);
    });
  }, []);

  useEffect(() => {
    let lineIdx = 0;
    let charIdx = 0;
    let cancelled = false;
    const out = [];

    const tick = () => {
      if (cancelled || lineIdx >= codeLines.length) return;
      const line = codeLines[lineIdx];
      if (charIdx <= line.length) {
        out[lineIdx] = line.slice(0, charIdx);
        setTyped([...out]);
        setCursorLine(lineIdx);
        charIdx++;
        setTimeout(tick, line === "" ? 60 : 22);
      } else {
        lineIdx++;
        charIdx = 0;
        setTimeout(tick, 120);
      }
    };
    const start = setTimeout(tick, 900);
    return () => {
      cancelled = true;
      clearTimeout(start);
    };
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
    <section className="relative overflow-hidden bg-[#06060a] text-white">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

          .font-display { font-family: 'Space Grotesk', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
          .font-mono { font-family: 'JetBrains Mono', monospace; }

          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-16px); }
          }
          @keyframes blink {
            0%, 50% { opacity: 1; }
            51%, 100% { opacity: 0; }
          }
          @keyframes pulse-dot {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}
      </style>

      {/* circuit grid texture */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(#5B8CFF 1px, transparent 1px), linear-gradient(90deg, #5B8CFF 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="absolute -top-32 right-0 w-130 h-130 bg-[#5B8CFF]/20 blur-[150px] rounded-full" />
      <div className="absolute bottom-0 left-1/4 w-95 h-95 bg-[#FF6B4A]/10 blur-[130px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 pt-24 lg:pt-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT */}
          <div>
            <span className="font-mono inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/4 backdrop-blur-md text-xs tracking-wider uppercase text-[#8FB2FF] border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5B8CFF]" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
              AI-Powered Software Studio
            </span>

            <h1 className="font-display mt-6 text-4xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.08] tracking-tight">
              We Build{" "}
              <span className="bg-linear-to-r from-[#5B8CFF] to-[#FF6B4A] bg-clip-text text-transparent">
                Intelligent
              </span>{" "}
              Software
              <br />
              For the{" "}
              <span className="bg-linear-to-r from-[#5B8CFF] to-[#FF6B4A] bg-clip-text text-transparent">
                AI-First World
              </span>
            </h1>

            <p className="font-body mt-6 text-[#9B94B3] max-w-xl text-base sm:text-lg leading-relaxed">
              We help startups and enterprises design, build, and scale
              high-performance digital products powered by AI, automation, and
              modern cloud architecture.
            </p>

            {/* stat readout strip */}
            <div className="font-mono mt-10 flex items-stretch max-w-lg divide-x divide-white/10 border-y border-white/10">
              {stats.map((stat, i) => (
                <div key={i} className="flex-1 py-4 px-4 first:pl-0">
                  <h3 className="text-2xl sm:text-3xl font-medium text-white tabular-nums">
                    {counts[i]}
                    <span className="text-[#5B8CFF]">{stat.suffix || ""}</span>
                  </h3>
                  <p className="font-body text-[11px] sm:text-xs text-[#71698f] mt-1.5 uppercase tracking-wide">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA — now matches headline gradient */}
            <div className="font-body mt-12 flex flex-wrap gap-4">
              <Link to="/contactus">
                <button className="group relative px-8 py-4 rounded-xl cursor-pointer font-semibold bg-linear-to-r from-[#5B8CFF] to-[#FF6B4A] hover:brightness-110 transition-all shadow-[0_8px_30px_-8px_rgba(91,140,255,0.5)] hover:scale-[1.02]">
                  <span className="flex items-center gap-2">
                    Hire Developers
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </button>
              </Link>

              <Link to="/portfolio">
                <button className="px-8 py-4 cursor-pointer rounded-xl font-semibold border border-white/15 text-white hover:border-white/40 hover:bg-white/5 transition">
                  View Portfolio
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">
            <img
              src={Home}
              alt="AI Illustration"
              className="relative w-full max-w-md lg:max-w-lg"
              style={{ animation: "float 6s ease-in-out infinite" }}
            />

            {/* signature: live terminal card */}
            <div className="font-mono absolute -bottom-6 -left-4 sm:left-0 w-70 rounded-xl bg-[#0B0A12]/95 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B4A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFC24A]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#5FD97C]" />
                <span className="ml-2 text-[10px] text-[#71698f]">build.js</span>
              </div>
              <div className="p-4 text-[11px] leading-[1.7] text-[#9B94B3] min-h-32.5">
                {codeLines.map((_, i) => (
                  <div key={i}>
                    <span className="text-[#8FB2FF]">{typed[i] || ""}</span>
                    {cursorLine === i && (
                      <span
                        className="inline-block w-1.5 h-3 bg-[#5B8CFF] ml-0.5 align-middle"
                        style={{ animation: "blink 1s step-end infinite" }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* floating capability chip */}
            <div className="font-mono absolute top-4 right-0 sm:right-6 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/6 backdrop-blur-md border border-white/10 text-[11px] text-[#8FB2FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#5FD97C]" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
              Model training live
            </div>
          </div>
        </div>

        {/* AI TECHNOLOGIES STRIP */}
        <div className="mt-24 pb-16 border-t border-white/10 pt-10">
          <p className="font-mono text-xs uppercase tracking-wider text-[#71698f] mb-6">
            AI Technologies We Work With
          </p>

          <div className="relative overflow-hidden mask-[linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div
              className="flex gap-4 w-max"
              style={{ animation: "marquee 22s linear infinite" }}
            >
              {[...technologies, ...technologies].map((tech, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-5 py-3 rounded-xl bg-white/3 border border-white/10 hover:border-[#5B8CFF]/40 hover:bg-white/6 transition shrink-0"
                >
                  <span className="w-2 h-2 rounded-sm bg-linear-to-br from-[#5B8CFF] to-[#FF6B4A]" />
                  <div>
                    <p className="font-body text-sm font-medium text-white whitespace-nowrap">
                      {tech.name}
                    </p>
                    <p className="font-mono text-[10px] text-[#71698f] uppercase tracking-wide">
                      {tech.tag}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Herosection;



























// import React, { useEffect, useState } from "react";
// import Home from "../assets/images/home.png";
// import { Link } from "react-router-dom";


// const stats = [
//   { label: "Years Experience", value: 2 },
//   { label: "Products Built", value: 25 },
//   { label: "Projects Delivered", value: 100, suffix: "+" },
// ];

// const Herosection = () => {
//   const [counts, setCounts] = useState(stats.map(() => 0));

//   useEffect(() => {
//     stats.forEach((stat, i) => {
//       animateCount(stat.value, i, 1000 + i * 300);
//     });
//   }, []);

//   const animateCount = (target, index, duration) => {
//     const start = performance.now();
//     const step = (time) => {
//       const progress = Math.min((time - start) / duration, 1);
//       setCounts((prev) => {
//         const copy = [...prev];
//         copy[index] = Math.floor(progress * target);
//         return copy;
//       });
//       if (progress < 1) requestAnimationFrame(step);
//     };
//     requestAnimationFrame(step);
//   };

//   return (
//     <section className="relative overflow-hidden bg-[#0b0613] text-white">
      
//       <div className="absolute -top-40 -left-40 w-125 h-125 bg-fuchsia-600/30 blur-[140px] rounded-full" />
//       <div className="absolute -bottom-40 -right-40 w-125 h-125 bg-purple-600/30 blur-[140px] rounded-full" />

//       <div className="relative max-w-7xl mx-auto px-6 py-24 lg:py-32">
//         <div className="grid lg:grid-cols-2 gap-16 items-center">

//           {/* LEFT */}
//           <div>
//             <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-sm font-medium text-fuchsia-400 border border-white/20">
//               AI-Powered Software Company
//             </span>

//             <h1 className="mt-6 text-4xl sm:text-5xl lg:text-5xl font-extrabold leading-tight">
//               We Build{" "}
//               <span className="bg-linear-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
//                 Intelligent
//               </span>{" "}
//               Software
//               <br />
//               For the{" "}
//               <span className="bg-linear-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
//                 AI-First World
//               </span>
//             </h1>

//             <p className="mt-6 text-gray-300 max-w-xl text-base sm:text-lg">
//               We help startups and enterprises design, build, and scale
//               high-performance digital products powered by AI, automation, and
//               modern cloud architecture.
//             </p>

//             <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg">
//               {stats.map((stat, i) => (
//                 <div
//                   key={i}
//                   className="rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-4 text-center hover:bg-white/10 transition"
//                 >
//                   <h3 className="text-3xl font-bold text-fuchsia-400">
//                     {counts[i]}
//                     {stat.suffix || ""}
//                   </h3>
//                   <p className="text-xs sm:text-sm text-gray-400 mt-1">
//                     {stat.label}
//                   </p>
//                 </div>
//               ))}
//             </div>

//             {/* CTA */}
//             <div className="mt-12 flex flex-wrap gap-4">
//               <Link to="/contactus">
//               <button  className="relative px-8 py-4 rounded-2xl cursor-pointer font-semibold bg-linear-to-r from-fuchsia-600 to-purple-600 hover:scale-105 transition-transform shadow-lg shadow-fuchsia-600/30">
//                 Hire Developers
//               </button>
//               </Link>
              
//               <Link to="/portfolio">
//                 <button className="px-8 py-4 cursor-pointer rounded-2xl font-semibold border border-white/30 text-white hover:bg-white hover:text-black transition">
//                   View Portfolio
//                 </button>
//               </Link>
//             </div>
//           </div>

//           {/* RIGHT */}
//           <div className="relative flex justify-center">
//             <div className="absolute inset-0 bg-linear-to-tr from-fuchsia-500/30 to-purple-500/30 rounded-3xl blur-3xl" />
//             <img
//               src={Home}
//               alt="AI Illustration"
//               className="relative w-full max-w-md lg:max-w-lg animate-[float_6s_ease-in-out_infinite]"
//             />
//           </div>
//         </div>
//       </div>

//       {/* FLOAT ANIMATION */}
//       <style>
//         {`
//           @keyframes float {
//             0%,100% { transform: translateY(0px); }
//             50% { transform: translateY(-20px); }
//           }
//         `}
//       </style>
//     </section>
//   );
// };

// export default Herosection;
