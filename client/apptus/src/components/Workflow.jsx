import React, { useEffect, useRef, useState } from "react";
import workflowImg from "../assets/images/workflow.png";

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
    <section className="relative w-full overflow-hidden">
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
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes wf-pop {
          0% { transform: scale(0.6); opacity: 0; }
          70% { transform: scale(1.12); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @media (prefers-reduced-motion: reduce) {
          .wf-anim, .wf-anim * { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ================= TOP DIAGONAL LAYER ================= */}
      <div className="absolute top-10 sm:top-16 left-0 w-full h-40 sm:h-52 lg:h-64 z-10">
        <div
          className="absolute inset-0 bg-fuchsia-200"
          style={{
            clipPath: "polygon(0 55%, 100% 5%, 100% 45%, 0 80%)",
          }}
        />
      </div>

      {/* ================= MAIN DIAGONAL SECTION ================= */}
      <div
        className="relative bg-fuchsia-800 pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-24 z-10"
        style={{
          clipPath: "polygon(0 15%, 100% 0, 100% 92%, 0 100%)",
        }}
      >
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
          className="pointer-events-none absolute -left-10 top-24 h-64 w-64 rounded-full bg-purple-400/20 blur-[90px]"
          style={{ animation: "wf-orb 12s ease-in-out infinite" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-10 bottom-10 h-72 w-72 rounded-full bg-fuchsia-300/20 blur-[100px]"
          style={{ animation: "wf-orb 14s ease-in-out infinite reverse" }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">

          {/* ================= HEADING ================= */}
          <div className="text-center mt-10 sm:mb-16 lg:mb-20">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.3em] text-fuchsia-200">
              How we deliver
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Our{" "}
              <span className="bg-linear-to-r from-fuchsia-300 to-purple-300 bg-clip-text text-transparent">
                Work Flow
              </span>
            </h2>

            <p className="mt-3 sm:mt-4 text-sm sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              A simple, transparent process to deliver high-quality digital solutions.
            </p>
          </div>

          {/* ================= CONTENT GRID ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-center">

            {/* LEFT IMAGE */}
            <div ref={imgRef} className="flex justify-center">
              <img
                src={workflowImg}
                alt="Workflow"
                className="w-60 sm:w-80 lg:w-105 h-auto"
                style={{
                  opacity: imgIn ? 1 : 0,
                  animation: imgIn
                    ? "wf-fade-in 0.8s ease-out both, wf-float 7s 0.8s ease-in-out infinite"
                    : "none",
                }}
              />
            </div>

            {/* RIGHT STEPS */}
            <div className="wf-anim relative flex flex-col gap-8 sm:gap-10">

              {/* BASE DOTTED LINE */}
              <div className="absolute left-5 sm:left-7 top-0 h-full border-l-2 border-dotted border-white/25" />

              {/* ANIMATED FILL LINE — grows as steps enter view */}
              <div
                className="absolute left-5 sm:left-7 top-0 w-0.5 bg-linear-to-b from-fuchsia-200 to-purple-300 transition-[height] duration-700 ease-out"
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
                        ? `wf-fade-in 0.6s ${i * 0.06}s ease-out both`
                        : "none",
                    }}
                  >
                    {/* ICON */}
                    <div
                      className="
                        relative flex items-center justify-center shrink-0
                        w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14
                        rounded-full bg-white ring-2 ring-white
                        shadow-[0_6px_20px_rgba(255,255,255,0.5)]
                        transition-transform duration-300
                        group-hover:scale-110
                      "
                      style={{
                        animation: isActive
                          ? `wf-pop 0.5s ${i * 0.06 + 0.1}s ease-out both`
                          : "none",
                      }}
                    >
                      <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-fuchsia-600 text-[10px] font-bold text-white ring-2 ring-fuchsia-800">
                        {i + 1}
                      </span>
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                      />
                    </div>

                    {/* TEXT */}
                    <div>
                      <h4 className="text-base sm:text-lg lg:text-xl font-semibold text-white transition-colors duration-300 group-hover:text-fuchsia-200">
                        {item.title}
                      </h4>
                      <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-relaxed mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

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

export default Workflow;













