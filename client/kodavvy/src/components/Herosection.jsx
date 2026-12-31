import React, { useEffect, useState } from "react";
import Home from "../assets/images/home.jpg";
import { Link } from "react-router-dom";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

const stats = [
  { label: "Years Experience", value: 2 },
  { label: "Products Built", value: 25 },
  { label: "Projects Delivered", value: 100, suffix: "+" },
];

// Naya tool add karna ho to bas yahan ek line jodo — slider khud adjust hoga.
const technologies = [
  { name: "OpenAI GPT-4", tag: "LLM" },
  { name: "Claude", tag: "LLM" },
  { name: "Gemini", tag: "LLM" },
  { name: "Llama 3", tag: "Open LLM" },
  { name: "LangChain", tag: "Orchestration" },
  { name: "LangGraph", tag: "Agents" },
  { name: "LlamaIndex", tag: "RAG" },
  { name: "CrewAI", tag: "Agents" },
  { name: "TensorFlow", tag: "ML" },
  { name: "PyTorch", tag: "Deep Learning" },
  { name: "scikit-learn", tag: "ML" },
  { name: "Hugging Face", tag: "Models" },
  { name: "OpenCV", tag: "Vision" },
  { name: "Whisper", tag: "Speech" },
  { name: "Stable Diffusion", tag: "GenAI" },
  { name: "Pinecone", tag: "Vector DB" },
  { name: "Weaviate", tag: "Vector DB" },
  { name: "ChromaDB", tag: "Vector DB" },
  { name: "Ollama", tag: "Local AI" },
  { name: "FastAPI", tag: "Backend" },
  { name: "MLflow", tag: "MLOps" },
  { name: "Docker", tag: "DevOps" },
  { name: "Kubernetes", tag: "DevOps" },
  { name: "AWS SageMaker", tag: "Cloud" },
  { name: "Google Vertex AI", tag: "Cloud" },
  { name: "Azure OpenAI", tag: "Cloud" },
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

const half = Math.ceil(technologies.length / 2);
const rowA = technologies.slice(0, half);
const rowB = technologies.slice(half);

/* ------------------------------------------------------------------ */
/*  TECH MARQUEE (auto-adjusts to however many items there are)        */
/* ------------------------------------------------------------------ */

const MIN_TILES_PER_SET = 10;

const TechRow = ({ items, direction = "left", pace = 3 }) => {
  const repeat = Math.max(1, Math.ceil(MIN_TILES_PER_SET / items.length));
  const set = Array.from({ length: repeat }, () => items).flat();
  const track = [...set, ...set]; // 2 same halves → perfect loop at -50%
  const duration = set.length * pace;

  return (
    <div className="hc-row overflow-hidden py-3">
      <div
        className="hc-track flex w-max items-center"
        style={{ animation: `hc-marquee-${direction} ${duration}s linear infinite` }}
      >
        {track.map((tech, i) => (
          <div
            key={i}
            aria-hidden={i >= set.length || undefined}
            className="hc-tile mr-5 flex shrink-0 items-center gap-3 px-5 py-3"
          >
            <span className="hc-ball inline-block h-3.5 w-3.5 shrink-0" />
            <div>
              <p className="hc-body whitespace-nowrap text-sm font-bold text-white">
                {tech.name}
              </p>
              <p className="hc-mono text-[10px] font-bold uppercase tracking-wide text-[#B7F63B]">
                {tech.tag}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  MAIN                                                               */
/* ------------------------------------------------------------------ */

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

  const pop = (delay = 0) => ({
    animation: `hc-pop .7s ${delay}s cubic-bezier(.22,1,.36,1) both`,
  });

  return (
    <section className="relative overflow-hidden bg-[#080908] text-white">
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap');

          .hc-display { font-family: 'Space Grotesk', sans-serif; }
          .hc-body { font-family: 'Inter', sans-serif; }
          .hc-mono { font-family: 'JetBrains Mono', monospace; }

          /* ---------- claymorphism (Hero) — dark / neon lime ---------- */
          .hc-panel {
            background: linear-gradient(145deg, #1f231c 0%, #1A1D18 100%);
            border-radius: 40px;
            box-shadow:
              18px 18px 40px rgba(0, 0, 0, 0.65),
              -14px -14px 34px rgba(255, 255, 255, 0.04),
              inset -10px -10px 22px rgba(0, 0, 0, 0.45),
              inset 10px 10px 22px rgba(255, 255, 255, 0.05);
          }
          .hc-inset {
            background: linear-gradient(145deg, #0d0f0c, #12150f);
            border-radius: 28px;
            box-shadow:
              inset 8px 8px 18px rgba(0, 0, 0, 0.7),
              inset -8px -8px 18px rgba(255, 255, 255, 0.04);
          }
          .hc-tile {
            background: linear-gradient(145deg, #20241c, #1A1D18);
            border-radius: 24px;
            box-shadow:
              8px 8px 18px rgba(0, 0, 0, 0.6),
              -6px -6px 14px rgba(255, 255, 255, 0.04),
              inset -4px -4px 8px rgba(0, 0, 0, 0.35),
              inset 4px 4px 8px rgba(255, 255, 255, 0.05);
            transition: transform .3s ease, box-shadow .3s ease;
          }
          .hc-tile:hover {
            transform: translateY(-6px);
            box-shadow:
              12px 18px 26px rgba(0, 0, 0, 0.65),
              0 0 22px rgba(183, 246, 59, 0.22),
              inset -4px -4px 8px rgba(0, 0, 0, 0.35),
              inset 4px 4px 8px rgba(255, 255, 255, 0.06);
          }
          .hc-chip {
            background: linear-gradient(145deg, #20241c, #1A1D18);
            border-radius: 9999px;
            box-shadow:
              5px 5px 12px rgba(0, 0, 0, 0.6),
              -4px -4px 10px rgba(255, 255, 255, 0.04),
              inset -2px -2px 5px rgba(0, 0, 0, 0.35),
              inset 2px 2px 5px rgba(255, 255, 255, 0.05);
          }
          .hc-ball {
            background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
            border-radius: 9999px;
            color: #080908;
            box-shadow:
              0 0 12px rgba(183, 246, 59, 0.45),
              4px 6px 10px rgba(0, 0, 0, 0.5),
              inset -3px -3px 6px rgba(60, 90, 5, 0.35),
              inset 3px 3px 6px rgba(255, 255, 255, 0.55);
          }
          .hc-ball-green {
            background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
            border-radius: 9999px;
            box-shadow: 0 0 8px rgba(183, 246, 59, 0.5), 3px 4px 8px rgba(0, 0, 0, 0.5), inset -2px -2px 4px rgba(60, 90, 5, 0.35), inset 2px 2px 4px rgba(255, 255, 255, 0.6);
          }
          .hc-ball-coral {
            background: radial-gradient(circle at 30% 26%, #fecaca 0%, #f87171 55%, #b91c1c 100%);
            border-radius: 9999px;
            box-shadow: 3px 4px 8px rgba(0, 0, 0, 0.5), inset -2px -2px 4px rgba(127, 29, 29, 0.35), inset 2px 2px 4px rgba(255, 255, 255, 0.6);
          }
          .hc-ball-amber {
            background: radial-gradient(circle at 30% 26%, #fef3c7 0%, #fbbf24 55%, #b45309 100%);
            border-radius: 9999px;
            box-shadow: 3px 4px 8px rgba(0, 0, 0, 0.5), inset -2px -2px 4px rgba(120, 53, 15, 0.35), inset 2px 2px 4px rgba(255, 255, 255, 0.6);
          }
          /* dark clay (terminal) */
          .hc-dark {
            background: linear-gradient(145deg, #1A1D18, #080908);
            border: 1px solid rgba(183, 246, 59, 0.18);
            border-radius: 28px;
            box-shadow:
              12px 14px 28px rgba(0, 0, 0, 0.7),
              -6px -6px 14px rgba(255, 255, 255, 0.04),
              inset -5px -5px 10px rgba(0, 0, 0, 0.5),
              inset 5px 5px 10px rgba(255, 255, 255, 0.06);
          }
          /* clay buttons */
          .hc-btn {
            position: relative;
            border-radius: 9999px;
            padding: 1rem 2.4rem;
            font-weight: 700;
            cursor: pointer;
            transition: transform .2s ease, box-shadow .2s ease;
          }
          .hc-btn:hover { transform: translateY(-4px); }
          .hc-btn-primary {
            color: #080908;
            background: linear-gradient(145deg, #c9ff62 0%, #B7F63B 100%);
            box-shadow:
              10px 10px 22px rgba(0, 0, 0, 0.55),
              0 0 26px rgba(183, 246, 59, 0.35),
              inset -5px -5px 10px rgba(80, 120, 5, 0.35),
              inset 5px 5px 10px rgba(255, 255, 255, 0.45);
          }
          .hc-btn-primary:active {
            transform: translateY(2px);
            box-shadow:
              3px 3px 8px rgba(0, 0, 0, 0.55),
              inset 6px 6px 12px rgba(80, 120, 5, 0.5),
              inset -4px -4px 8px rgba(255, 255, 255, 0.25);
          }
          .hc-btn-white {
            color: #FFFFFF;
            background: linear-gradient(145deg, #20241c, #1A1D18);
            border: 1px solid rgba(255, 255, 255, 0.08);
            box-shadow:
              10px 10px 22px rgba(0, 0, 0, 0.6),
              -6px -6px 14px rgba(255, 255, 255, 0.04),
              inset -4px -4px 8px rgba(0, 0, 0, 0.35),
              inset 4px 4px 8px rgba(255, 255, 255, 0.05);
          }
          .hc-btn-white:active {
            transform: translateY(2px);
            box-shadow:
              3px 3px 8px rgba(0, 0, 0, 0.6),
              inset 6px 6px 12px rgba(0, 0, 0, 0.5),
              inset -4px -4px 8px rgba(255, 255, 255, 0.05);
          }

          .hc-row:hover .hc-track { animation-play-state: paused; }

          @keyframes hc-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
          @keyframes hc-float-2 { 0%,100% { transform: translateY(0); } 50% { transform: translateY(10px); } }
          @keyframes hc-blink { 0%,50% { opacity: 1; } 51%,100% { opacity: 0; } }
          @keyframes hc-pulse { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
          @keyframes hc-pop { from { opacity: 0; transform: translateY(30px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
          @keyframes hc-marquee-left  { from { transform: translateX(0); } to { transform: translateX(-50%); } }
          @keyframes hc-marquee-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
          @keyframes hc-shift { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }

          @media (prefers-reduced-motion: reduce) {
            .hc-anim, .hc-anim *, .hc-track { animation: none !important; }
            .hc-tile, .hc-btn { transition: none !important; }
          }
        `}
      </style>

      {/* ambient blobs */}
      <div className="pointer-events-none absolute -right-24 -top-32 h-[520px] w-[520px] rounded-full bg-[#B7F63B]/15 blur-[130px]" />
      <div className="pointer-events-none absolute -left-32 top-1/2 h-[420px] w-[420px] rounded-full bg-[#B7F63B]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[360px] w-[360px] rounded-full bg-[#1A1D18] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 pt-24 sm:px-6 lg:pt-32">
        <div className="grid items-center gap-20 lg:grid-cols-2 lg:gap-14">
          {/* ================= LEFT ================= */}
          <div>
            <span
              className="hc-chip hc-mono inline-flex items-center gap-2.5 px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#B7F63B]"
              style={pop(0)}
            >
              <span
                className="hc-ball hc-anim inline-block h-3 w-3"
                style={{ animation: "hc-pulse 2s ease-in-out infinite" }}
              />
              AI-Powered Software Studio
            </span>

            <h1
              className="hc-display mt-7 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
              style={pop(0.1)}
            >
              We Build{" "}
              <span
                className="hc-anim bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(90deg,#B7F63B,#FFFFFF,#B7F63B)",
                  backgroundSize: "200% 100%",
                  animation: "hc-shift 6s linear infinite",
                }}
              >
                Intelligent
              </span>{" "}
              Software
              <br />
              For the{" "}
              <span
                className="hc-anim bg-clip-text text-transparent"
                style={{
                  backgroundImage: "linear-gradient(90deg,#B7F63B,#FFFFFF,#B7F63B)",
                  backgroundSize: "200% 100%",
                  animation: "hc-shift 6s linear infinite",
                }}
              >
                AI-First World
              </span>
            </h1>

            <p
              className="hc-body mt-6 max-w-xl text-base leading-relaxed text-[#A3A3A3] sm:text-lg"
              style={pop(0.2)}
            >
              We help startups and enterprises design, build, and scale
              high-performance digital products powered by AI, automation, and
              modern cloud architecture.
            </p>

            {/* stat tiles */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-4" style={pop(0.3)}>
              {stats.map((stat, i) => (
                <div key={i} className="hc-tile flex flex-col justify-between px-4 py-4">
                  <h3 className="hc-display text-3xl font-bold tabular-nums text-[#B7F63B] sm:text-4xl">
                    {counts[i]}
                    {stat.suffix || ""}
                  </h3>
                  <p className="hc-body mt-2 text-[11px] font-semibold uppercase leading-tight tracking-wide text-[#A3A3A3] sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="hc-body mt-12 flex flex-wrap gap-5" style={pop(0.4)}>
              <Link to="/contactus">
                <button className="hc-btn hc-btn-primary group">
                  <span className="flex items-center gap-2">
                    Hire Developers
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </span>
                </button>
              </Link>

              <Link to="/portfolio">
                <button className="hc-btn hc-btn-white">View Portfolio</button>
              </Link>
            </div>
          </div>

          {/* ================= RIGHT ================= */}
          <div className="relative mx-auto w-full max-w-lg pb-14 pt-4" style={pop(0.2)}>
            <div className="hc-panel p-4 sm:p-5">
              <div className="hc-inset p-4 sm:p-6">
                <img
                  src={Home}
                  alt="AI Illustration"
                  className="hc-anim relative block w-full"
                  style={{ animation: "hc-float 6s ease-in-out infinite" }}
                />
              </div>
            </div>

            {/* live terminal (dark clay) */}
            <div
              className="hc-dark hc-mono absolute -bottom-2 -left-3 w-[17.5rem] overflow-hidden sm:-left-10"
            >
              <div className="flex items-center gap-2 px-5 py-3">
                <span className="hc-ball-coral inline-block h-3 w-3" />
                <span className="hc-ball-amber inline-block h-3 w-3" />
                <span className="hc-ball-green inline-block h-3 w-3" />
                <span className="ml-2 text-[10px] text-[#A3A3A3]">build.js</span>
              </div>
              <div className="min-h-[8.5rem] px-5 pb-5 pt-1 text-[11px] leading-[1.7] text-[#A3A3A3]">
                {codeLines.map((_, i) => (
                  <div key={i}>
                    <span className="text-[#B7F63B]">{typed[i] || ""}</span>
                    {cursorLine === i && (
                      <span
                        className="ml-0.5 inline-block h-3 w-1.5 bg-[#B7F63B] align-middle"
                        style={{ animation: "hc-blink 1s step-end infinite" }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* floating chip */}
            <div
              className="hc-chip hc-mono hc-anim absolute right-0 top-0 flex items-center gap-2 px-4 py-2 text-[11px] font-bold text-white sm:-right-6"
              style={{ animation: "hc-float-2 5s ease-in-out infinite" }}
            >
              <span
                className="hc-ball-green hc-anim inline-block h-3 w-3"
                style={{ animation: "hc-pulse 1.8s ease-in-out infinite" }}
              />
              Model training live
            </div>

            {/* floating ball */}
            <div
              className="hc-ball hc-anim absolute -right-1 bottom-2 grid h-16 w-16 place-items-center text-2xl sm:-right-5"
              style={{ animation: "hc-float 4.5s ease-in-out infinite" }}
            >
              🤖
            </div>
          </div>
        </div>

        {/* ================= AI TECHNOLOGIES ================= */}
        <div className="mt-28 pb-20">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-1">
            <p className="hc-mono text-xs font-bold uppercase tracking-wider text-[#A3A3A3]">
              AI Technologies We Work With
            </p>
            <span className="hc-chip hc-mono px-4 py-1.5 text-[11px] font-bold text-[#B7F63B]">
              {technologies.length}+ tools
            </span>
          </div>

          <div className="hc-panel p-3 sm:p-5">
            <div className="hc-inset overflow-hidden py-2">
              <div
                style={{
                  maskImage:
                    "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
                }}
              >
                <TechRow items={rowA} direction="left" pace={3} />
                <TechRow items={rowB} direction="right" pace={3.4} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Herosection;