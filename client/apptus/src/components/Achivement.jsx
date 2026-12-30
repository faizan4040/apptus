import React, { useEffect, useRef, useState } from "react";
import {
  FaUsers,
  FaProjectDiagram,
  FaTrophy,
  FaSmile,
  FaGlobe,
  FaTimes,
} from "react-icons/fa";

/* =======================
   ACHIEVEMENT DATA
======================= */
const achievements = [
  {
    icon: FaUsers,
    value: "120+",
    label: "Happy Clients",
    title: "Trusted by Happy Clients",
    description:
      "We have built long-term relationships by delivering reliable, scalable, and high-quality solutions tailored to client needs.",
    mediaType: "image",
    media: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    icon: FaProjectDiagram,
    value: "300+",
    label: "Projects Delivered",
    title: "Projects That Deliver Results",
    description:
      "From startups to enterprises, we’ve successfully delivered projects across web, mobile, and cloud platforms.",
    mediaType: "image",
    media: "https://images.unsplash.com/photo-1553877522-43269d4ea984",
  },
  {
    icon: FaTrophy,
    value: "15+",
    label: "Awards Won",
    title: "Award-Winning Excellence",
    description:
      "Our work has been recognized for innovation, quality, and performance across multiple industries.",
    mediaType: "image",
    media: "https://images.unsplash.com/photo-1518544887878-4d2f8f07b04b",
  },
  {
    icon: FaSmile,
    value: "98%",
    label: "Client Satisfaction",
    title: "Customer-First Approach",
    description:
      "Client satisfaction drives everything we do. We listen, adapt, and continuously improve.",
    mediaType: "video",
    media: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    icon: FaGlobe,
    value: "10+",
    label: "Countries Served",
    title: "Global Reach",
    description:
      "We serve clients across the globe with seamless communication, support, and delivery.",
    mediaType: "image",
    media: "https://images.unsplash.com/photo-1502920917128-1aa500764ce7",
  },
];

/* =======================
   HELPERS
======================= */
function useInViewOnce(threshold = 0.25) {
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

/** "120+" → counts 0 → 120 and keeps the "+" (or "%") suffix. */
const CountUp = ({ value, start, duration = 1400 }) => {
  const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : "";
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!start || !match) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setN(target);
      return;
    }
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * target));
      if (p < 1) raf = requestAnimationFrame(step);
      else setN(target);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [start]);

  if (!match) return <>{value}</>;
  return (
    <>
      {n}
      {suffix}
    </>
  );
};

/* =======================
   MAIN COMPONENT
======================= */
const Achievement = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(achievements[0]);
  const [gridRef, gridIn] = useInViewOnce();

  // Esc to close + lock page scroll while the modal is open
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <style>{`
        @keyframes ac-rise  { from { opacity: 0; transform: translateY(34px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes ac-pop   { from { opacity: 0; transform: translateY(24px) scale(.94); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes ac-fade  { from { opacity: 0; } to { opacity: 1; } }
        @keyframes ac-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes ac-swap  { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

        @media (prefers-reduced-motion: reduce) {
          .ac-anim { animation: none !important; }
          .ac-card, .ac-icon, .ac-menu { transition: none !important; }
        }

        .ac-section {
          background: #B7F63B;
        }

        /* ---------- claymorphism (dark cards on neon lime) ---------- */
        .ac-card {
          background: linear-gradient(145deg, #20241c 0%, #1A1D18 100%);
          border-radius: 36px;
          box-shadow:
            14px 14px 30px rgba(8, 9, 8, 0.40),
            -10px -10px 26px rgba(255, 255, 255, 0.35),
            inset -8px -8px 18px rgba(0, 0, 0, 0.40),
            inset 8px 8px 18px rgba(255, 255, 255, 0.05);
          transition: transform .35s ease, box-shadow .35s ease;
        }
        .ac-card:hover, .ac-card:focus-visible {
          transform: translateY(-10px);
          outline: none;
          box-shadow:
            18px 26px 38px rgba(8, 9, 8, 0.50),
            -10px -10px 26px rgba(255, 255, 255, 0.40),
            inset -8px -8px 18px rgba(0, 0, 0, 0.40),
            inset 8px 8px 18px rgba(255, 255, 255, 0.06);
        }
        .ac-card:active { transform: translateY(-2px); }

        .ac-socket {
          background: linear-gradient(145deg, #0d0f0c, #12150f);
          border-radius: 9999px;
          box-shadow:
            inset 6px 6px 13px rgba(0, 0, 0, 0.70),
            inset -6px -6px 13px rgba(255, 255, 255, 0.05);
        }
        .ac-icon {
          background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
          border-radius: 9999px;
          color: #080908;
          box-shadow:
            0 0 14px rgba(183, 246, 59, 0.40),
            4px 6px 12px rgba(0, 0, 0, 0.50),
            inset -3px -3px 7px rgba(60, 90, 5, 0.35),
            inset 3px 3px 7px rgba(255, 255, 255, 0.55);
          transition: transform .35s ease;
        }
        .ac-card:hover .ac-icon { transform: scale(1.12) rotate(-8deg); }

        .ach-chip {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          box-shadow:
            5px 5px 12px rgba(8, 9, 8, 0.40),
            -4px -4px 10px rgba(255, 255, 255, 0.40),
            inset -2px -2px 5px rgba(0, 0, 0, 0.35),
            inset 2px 2px 5px rgba(255, 255, 255, 0.06);
        }
        .ac-hint {
          background: linear-gradient(145deg, #12150f, #0d0f0c);
          border-radius: 9999px;
          box-shadow:
            inset 2px 2px 5px rgba(0, 0, 0, 0.70),
            inset -2px -2px 5px rgba(255, 255, 255, 0.06);
          transition: color .3s ease;
        }
        .ac-card:hover .ac-hint { color: #FFFFFF; }

        /* ----- modal ----- */
        .ac-panel {
          background: linear-gradient(145deg, #20241c 0%, #1A1D18 100%);
          border-radius: 44px;
          box-shadow:
            24px 28px 60px rgba(0, 0, 0, 0.70),
            -10px -10px 30px rgba(255, 255, 255, 0.05),
            inset -10px -10px 22px rgba(0, 0, 0, 0.45),
            inset 10px 10px 22px rgba(255, 255, 255, 0.05);
        }
        .ac-menu-wrap {
          background: linear-gradient(145deg, #0d0f0c, #12150f);
          border-radius: 32px;
          box-shadow:
            inset 7px 7px 16px rgba(0, 0, 0, 0.70),
            inset -7px -7px 16px rgba(255, 255, 255, 0.04);
        }
        .ac-menu {
          border-radius: 9999px;
          background: linear-gradient(145deg, #20241c, #1A1D18);
          color: #FFFFFF;
          box-shadow:
            5px 5px 12px rgba(0, 0, 0, 0.60),
            -4px -4px 10px rgba(255, 255, 255, 0.04),
            inset -2px -2px 5px rgba(0, 0, 0, 0.35),
            inset 2px 2px 5px rgba(255, 255, 255, 0.05);
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .ac-menu:hover { transform: translateY(-2px); }
        .ac-menu-active {
          color: #080908;
          background: linear-gradient(145deg, #c9ff62 0%, #B7F63B 100%);
          box-shadow:
            0 0 18px rgba(183, 246, 59, 0.35),
            5px 6px 14px rgba(0, 0, 0, 0.50),
            inset -4px -4px 8px rgba(80, 120, 5, 0.35),
            inset 4px 4px 8px rgba(255, 255, 255, 0.45);
        }
        .ac-close {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          color: #B7F63B;
          box-shadow:
            5px 5px 12px rgba(0, 0, 0, 0.60),
            -4px -4px 10px rgba(255, 255, 255, 0.04),
            inset -2px -2px 5px rgba(0, 0, 0, 0.35),
            inset 2px 2px 5px rgba(255, 255, 255, 0.05);
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .ac-close:hover { transform: rotate(90deg) scale(1.05); }
        .ac-close:active {
          box-shadow:
            inset 4px 4px 9px rgba(0, 0, 0, 0.70),
            inset -4px -4px 9px rgba(255, 255, 255, 0.05);
        }
        .ac-media {
          background: linear-gradient(145deg, #0d0f0c, #12150f);
          border-radius: 32px;
          box-shadow:
            inset 8px 8px 18px rgba(0, 0, 0, 0.70),
            inset -8px -8px 18px rgba(255, 255, 255, 0.04);
        }
      `}</style>

      {/* ===== SECTION ===== */}
      <section className="ac-section relative overflow-hidden py-24 sm:py-28">
        {/* ambient glows */}
        <div className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-white/40 blur-[130px]" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-white/30 blur-[130px]" />

        <div className="relative max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 sm:mb-20">
            <span className="ach-chip inline-block px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[#B7F63B]">
              Our Track Record
            </span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#080908]">
              Our{" "}
              <span className="rounded-xl bg-[#080908] px-3 py-0.5 text-[#B7F63B]">
                Achievements
              </span>
            </h2>
            <p className="text-[#080908]/80 mt-4 max-w-2xl mx-auto text-base sm:text-lg">
              Click on any achievement to explore detailed insights.
            </p>
          </div>

          {/* ===== CARDS ===== */}
          <div
            ref={gridRef}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 pb-4"
          >
            {achievements.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className={index === achievements.length - 1 ? "col-span-2 sm:col-span-1" : ""}
                  style={{
                    opacity: gridIn ? 1 : 0,
                    animation: gridIn
                      ? `ac-rise .7s ${index * 0.09}s cubic-bezier(.22,1,.36,1) backwards`
                      : "none",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActive(item);
                      setIsOpen(true);
                    }}
                    className="ac-card group block w-full cursor-pointer px-5 pb-7 pt-8 text-center"
                  >
                    <div className="ac-socket mx-auto mb-5 grid h-24 w-24 place-items-center">
                      <div className="ac-icon grid h-16 w-16 place-items-center">
                        <Icon className="text-2xl" />
                      </div>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-extrabold tabular-nums text-[#B7F63B]">
                      <CountUp value={item.value} start={gridIn} />
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-[#A3A3A3]">
                      {item.label}
                    </p>

                    <span className="ac-hint mt-5 inline-block px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#B7F63B]/80">
                      View details →
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== MODAL ===== */}
      {isOpen && (
        <div
          className="ac-anim fixed inset-0 z-50 flex items-center justify-center bg-[#080908]/75 p-3 sm:p-4 backdrop-blur-sm"
          style={{ animation: "ac-fade .25s ease-out" }}
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={active.title}
        >
          <div
            className="ac-panel ac-anim relative max-h-[94vh] w-full max-w-6xl overflow-y-auto p-3 sm:p-4"
            style={{ animation: "ac-pop .4s cubic-bezier(.22,1,.36,1)" }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close"
              className="ac-close absolute right-5 top-5 z-20 grid h-11 w-11 cursor-pointer place-items-center sm:right-7 sm:top-7"
            >
              <FaTimes size={18} />
            </button>

            <div className="grid min-h-130 grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">

              {/* LEFT SIDE MENU */}
              <div className="ac-menu-wrap p-4 sm:p-5">
                <div className="flex gap-3 overflow-x-auto p-1 pb-3 md:flex-col md:overflow-visible md:pb-1">
                  {achievements.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = active.label === item.label;
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setActive(item)}
                        className={`
                          ac-menu flex shrink-0 cursor-pointer items-center gap-3
                          px-5 py-3 text-left text-sm font-bold md:w-full
                          ${isActive ? "ac-menu-active" : ""}
                        `}
                      >
                        <Icon className="shrink-0 text-base" />
                        <span className="whitespace-nowrap md:whitespace-normal">
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT SIDE CONTENT */}
              <div
                key={active.label}
                className="ac-anim flex flex-col p-3 sm:p-5 md:col-span-2"
                style={{ animation: "ac-swap .4s ease-out" }}
              >
                <h3 className="mb-2 pr-14 text-2xl font-extrabold text-white sm:text-3xl">
                  {active.title}
                </h3>

                <p className="mb-6 text-[#A3A3A3] sm:text-lg">
                  {active.description}
                </p>

                <div className="ac-media min-h-60 flex-1 p-3 md:min-h-0">
                  <div className="h-full min-h-56 overflow-hidden rounded-3xl bg-black md:min-h-0">
                    {active.mediaType === "video" ? (
                      <video
                        src={active.media}
                        autoPlay
                        muted
                        loop
                        controls
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <img
                        src={active.media}
                        alt={active.label}
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Achievement;