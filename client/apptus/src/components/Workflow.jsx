import React, { useEffect, useRef, useState } from "react";
import workflowImg from "../assets/images/Workflow.png";

import icon1 from "../assets/icons/icons1.png";
import icon2 from "../assets/icons/icons2.png";
import icon3 from "../assets/icons/icons3.png";
import icon4 from "../assets/icons/icons4.png";
import icon5 from "../assets/icons/icons5.png";

import bgElement from "../assets/icons/workshadow.png";

const steps = [
  {
    icon: icon1,
    title: "Understand & Plan",
    desc: "We analyze your business goals, users, and requirements to create a clear roadmap.",
  },
  {
    icon: icon2,
    title: "Design (UI/UX)",
    desc: "We craft intuitive, clean, and brand-aligned user experiences.",
  },
  {
    icon: icon3,
    title: "Development",
    desc: "We build fast, secure, and scalable solutions using modern technologies.",
  },
  {
    icon: icon4,
    title: "Testing & Launch",
    desc: "We rigorously test performance and security before launch.",
  },
  {
    icon: icon5,
    title: "Support & Maintenance",
    desc: "We provide continuous updates, monitoring, and long-term support.",
  },
];

/** Tracks which step indices have scrolled into view, in order, so the
 *  connecting line can fill up to match — and stays filled once reached. */
function useActiveSteps(count) {
  const refs = useRef([]);
  const [active, setActive] = useState(() => new Set());

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.dataset.stepIndex);
            setActive((prev) => {
              if (prev.has(idx)) return prev;
              const next = new Set(prev);
              next.add(idx);
              return next;
            });
          }
        });
      },
      { threshold: 0.5, rootMargin: "0px 0px -10% 0px" }
    );

    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [count]);

  return [refs, active];
}

function useInViewOnce(threshold = 0.3) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

const Workflow = () => {
  const [stepRefs, activeSteps] = useActiveSteps(steps.length);
  const [imgRef, imgIn] = useInViewOnce();

  const lastActiveIndex = steps.reduce(
    (max, _, i) => (activeSteps.has(i) ? i : max),
    -1
  );
  const fillPercent =
    lastActiveIndex === -1
      ? 0
      : ((lastActiveIndex + 1) / steps.length) * 100;

  return (
    <section className="wf-section relative w-full overflow-hidden py-20 sm:py-28 lg:py-32">
      <style>{`
        @keyframes wf-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-14px) rotate(1.5deg); }
        }
        @keyframes wf-orb {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, -18px) scale(1.08); }
        }
        @keyframes wf-fade-in {
          from { opacity: 0; transform: translateY(24px) scale(.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes wf-pop {
          0% { transform: scale(0.6); opacity: 0; }
          70% { transform: scale(1.12); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes wf-pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: .4; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wf-anim, .wf-anim * { animation: none !important; transition: none !important; }
          .wf-card, .wf-fill, .wf-icon { transition: none !important; }
        }

        /* ---------- claymorphism (dark cards on neon lime) ---------- */
        .wf-section {
          background: #B7F63B;
        }

        .wf-panel {
          background: linear-gradient(145deg, #20241c 0%, #1A1D18 100%);
          border-radius: 44px;
          box-shadow:
            18px 18px 40px rgba(8, 9, 8, 0.40),
            -10px -10px 26px rgba(255, 255, 255, 0.35),
            inset -10px -10px 22px rgba(0, 0, 0, 0.45),
            inset 10px 10px 22px rgba(255, 255, 255, 0.05);
        }
        .wf-inset {
          background: linear-gradient(145deg, #0d0f0c, #12150f);
          border-radius: 32px;
          box-shadow:
            inset 9px 9px 20px rgba(0, 0, 0, 0.70),
            inset -9px -9px 20px rgba(255, 255, 255, 0.04);
        }

        .wf-card {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 30px;
          box-shadow:
            10px 12px 24px rgba(8, 9, 8, 0.40),
            -5px -5px 14px rgba(255, 255, 255, 0.35),
            inset -5px -5px 11px rgba(0, 0, 0, 0.35),
            inset 5px 5px 11px rgba(255, 255, 255, 0.05);
          transition: transform .35s ease, box-shadow .35s ease;
        }
        .group:hover .wf-card {
          transform: translateY(-5px) translateX(4px);
          box-shadow:
            14px 20px 32px rgba(8, 9, 8, 0.50),
            -5px -5px 14px rgba(255, 255, 255, 0.40),
            inset -5px -5px 11px rgba(0, 0, 0, 0.35),
            inset 5px 5px 11px rgba(255, 255, 255, 0.06);
        }

        .wf-icon {
          background: linear-gradient(145deg, #ffffff, #eef0ea);
          border-radius: 9999px;
          box-shadow:
            6px 7px 14px rgba(8, 9, 8, 0.35),
            -3px -3px 8px rgba(255, 255, 255, 0.40),
            inset -3px -3px 7px rgba(8, 9, 8, 0.08),
            inset 3px 3px 7px rgba(255, 255, 255, 0.95);
          transition: transform .3s ease;
        }
        .group:hover .wf-icon { transform: scale(1.1); }

        .wf-ball {
          background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
          border-radius: 9999px;
          box-shadow:
            0 0 8px rgba(183, 246, 59, 0.5),
            3px 4px 8px rgba(8, 9, 8, 0.45),
            inset -2px -2px 4px rgba(60, 90, 5, 0.35),
            inset 2px 2px 4px rgba(255, 255, 255, 0.55);
        }

        .wf-chip {
          background: linear-gradient(145deg, #12150f, #0d0f0c);
          border-radius: 9999px;
          box-shadow:
            inset 3px 3px 7px rgba(0, 0, 0, 0.70),
            inset -3px -3px 7px rgba(255, 255, 255, 0.05);
        }
        .wf-chip-raised {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          box-shadow:
            6px 7px 14px rgba(8, 9, 8, 0.40),
            -3px -3px 8px rgba(255, 255, 255, 0.40),
            inset -2px -2px 5px rgba(0, 0, 0, 0.35),
            inset 2px 2px 5px rgba(255, 255, 255, 0.06);
        }

        /* vertical clay track: pressed-in groove + raised fill */
        .wf-groove {
          background: linear-gradient(90deg, #080908, #1A1D18);
          border-radius: 9999px;
          box-shadow:
            inset 2px 2px 5px rgba(0, 0, 0, 0.80),
            inset -2px -2px 5px rgba(255, 255, 255, 0.12);
        }
        .wf-fill {
          background: linear-gradient(90deg, #e3ffa6, #B7F63B 50%, #8fc41f);
          border-radius: 9999px;
          box-shadow:
            0 0 14px rgba(183, 246, 59, 0.75),
            inset 1px 1px 2px rgba(255, 255, 255, 0.8);
          transition: height 0.8s cubic-bezier(.22, 1, .36, 1);
        }
      `}</style>

      {/* BACKGROUND DECORATION */}
      <img
        src={bgElement}
        alt=""
        className="
          absolute
          right-0 top-1/2
          -translate-y-1/2
          w-40 sm:w-64 lg:w-80
          opacity-10
          pointer-events-none
        "
        style={{ animation: "wf-float 9s ease-in-out infinite" }}
      />

      {/* AMBIENT GLOW ORBS */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 top-24 h-72 w-72 rounded-full bg-white/40 blur-[90px]"
        style={{ animation: "wf-orb 12s ease-in-out infinite" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-10 bottom-10 h-80 w-80 rounded-full bg-white/30 blur-[100px]"
        style={{ animation: "wf-orb 14s ease-in-out infinite reverse" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">

        {/* ================= HEADING ================= */}
        <div className="text-center mb-14 sm:mb-16 lg:mb-20">
          <span className="wf-chip-raised inline-block px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[#B7F63B]">
            How we deliver
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#080908]">
            Our{" "}
            <span className="rounded-xl bg-[#080908] px-3 py-0.5 text-[#B7F63B]">
              Work Flow
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-lg lg:text-xl text-[#080908]/80 max-w-3xl mx-auto leading-relaxed">
            A simple, transparent process to deliver high-quality digital solutions.
          </p>
        </div>

        {/* ================= CONTENT GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-14 sm:gap-16 lg:gap-24 items-center md:items-start">

          {/* LEFT IMAGE */}
          <div ref={imgRef} className="flex justify-center md:sticky md:top-28">
            <div
              className="relative"
              style={{
                opacity: imgIn ? 1 : 0,
                animation: imgIn ? "wf-fade-in 0.8s ease-out backwards" : "none",
              }}
            >
              <div className="wf-panel p-3 sm:p-4">
                <div className="wf-inset p-5 sm:p-7">
                  <img
                    src={workflowImg}
                    alt="Workflow"
                    className="wf-anim block w-52 sm:w-64 lg:w-88 h-auto"
                    style={{
                      animation: imgIn
                        ? "wf-float 7s 0.8s ease-in-out infinite"
                        : "none",
                    }}
                  />
                </div>
              </div>

              {/* live progress chip */}
              <div className="wf-chip-raised absolute -bottom-4 -left-2 sm:-left-6 flex items-center gap-2.5 px-4 py-2.5 text-[11px] font-bold text-white">
                <span
                  className="wf-ball wf-anim inline-block h-2.5 w-2.5"
                  style={{ animation: "wf-pulse 1.8s ease-in-out infinite" }}
                />
                {activeSteps.size}/{steps.length} phases
              </div>
            </div>
          </div>

          {/* RIGHT STEPS */}
          <div className="relative flex flex-col gap-8 sm:gap-10">

            {/* BASE TRACK (pressed-in clay groove) */}
            <div className="wf-groove absolute left-[15px] sm:left-[19px] lg:left-[23px] top-0 h-full w-[10px]" />

            {/* ANIMATED FILL — grows as steps enter view */}
            <div
              className="wf-fill absolute left-[15px] sm:left-[19px] lg:left-[23px] top-0 w-[10px]"
              style={{ height: `${fillPercent}%` }}
            />

            {steps.map((item, i) => {
              const isActive = activeSteps.has(i);
              return (
                <div
                  key={i}
                  ref={(el) => (stepRefs.current[i] = el)}
                  data-step-index={i}
                  className="group relative flex gap-4 sm:gap-6 items-start"
                  style={{
                    opacity: isActive ? 1 : 0,
                    animation: isActive
                      ? `wf-fade-in 0.6s ${i * 0.06}s ease-out backwards`
                      : "none",
                  }}
                >
                  {/* ICON */}
                  <div
                    className="
                      wf-icon relative flex items-center justify-center shrink-0
                      w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14
                    "
                    style={{
                      animation: isActive
                        ? `wf-pop 0.5s ${i * 0.06 + 0.1}s ease-out backwards`
                        : "none",
                    }}
                  >
                    <span className="wf-ball absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center text-[10px] font-bold text-[#080908]">
                      {i + 1}
                    </span>
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                    />
                  </div>

                  {/* TEXT CARD */}
                  <div className="wf-card flex-1 px-5 py-4 sm:px-6 sm:py-5">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-base sm:text-lg lg:text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#B7F63B]">
                        {item.title}
                      </h4>
                      <span className="wf-chip hidden sm:inline-block shrink-0 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#B7F63B]">
                        Step {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-[#A3A3A3] text-sm sm:text-base leading-relaxed mt-1.5">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Workflow;