import React, { useEffect, useRef, useState } from "react";

import health from "../assets/icons/health.png";
import travels from "../assets/icons/travel.png";
import game from "../assets/icons/game.png";
import learning from "../assets/icons/learning.png";
import realstate from "../assets/icons/realstate.png";
import socialmedia from "../assets/icons/socialmedia.png";
import ticket from "../assets/icons/ticket.png";
import food from "../assets/icons/food.png";
import banking from "../assets/icons/banking.png";

const packages = [
  { title: "Healthcare & Fitness", icon: health },
  { title: "Tour & Travel", icon: travels },
  { title: "Gaming & Sports", icon: game },
  { title: "E-Learning", icon: learning },
  { title: "Real Estate", icon: realstate },
  { title: "Social Networking", icon: socialmedia },
  { title: "Event & Tickets", icon: ticket },
  { title: "Food & Restaurant", icon: food },
  { title: "AI & ML", icon: banking },
];

/** Reveals the cards (with a stagger) the first time the grid scrolls into view. */
function useInViewOnce(threshold = 0.15) {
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

const DigitalPackage = () => {
  const [gridRef, gridIn] = useInViewOnce();

  return (
    <section className="dp-section relative overflow-hidden py-24 sm:py-28">
      <style>{`
        .dp-section {
          background: #FFFFFF;
        }

        @keyframes dp-float   { 0%,100% { transform: translateY(0); }   50% { transform: translateY(-18px); } }
        @keyframes dp-float-2 { 0%,100% { transform: translateY(0); }   50% { transform: translateY(14px); } }
        @keyframes dp-rise    { from { opacity: 0; transform: translateY(34px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes dp-pulse   { 0%,100% { opacity: 1; } 50% { opacity: .4; } }

        @media (prefers-reduced-motion: reduce) {
          .dp-anim { animation: none !important; }
          .dp-card, .dp-icon, .dp-hover { transition: none !important; }
        }

        /* ---------- claymorphism (dark cards on white) ---------- */
        .dp-ball {
          background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 50%, #6f9a14 100%);
          border-radius: 9999px;
          box-shadow:
            14px 18px 30px rgba(8, 9, 8, 0.30),
            inset -10px -10px 20px rgba(60, 90, 5, 0.40),
            inset 10px 10px 20px rgba(255, 255, 255, 0.55);
        }

        .dp-chip {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          box-shadow:
            7px 8px 16px rgba(8, 9, 8, 0.35),
            -3px -3px 9px rgba(255, 255, 255, 0.9),
            inset -2px -2px 5px rgba(0, 0, 0, 0.35),
            inset 2px 2px 5px rgba(255, 255, 255, 0.06);
        }

        .dp-card {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 32px;
          box-shadow:
            12px 14px 28px rgba(8, 9, 8, 0.35),
            -6px -6px 16px rgba(255, 255, 255, 0.9),
            inset -6px -6px 12px rgba(0, 0, 0, 0.35),
            inset 6px 6px 12px rgba(255, 255, 255, 0.05);
          transition: transform .35s ease, box-shadow .35s ease;
        }
        .dp-card:hover {
          transform: translateY(-10px);
          box-shadow:
            16px 26px 38px rgba(8, 9, 8, 0.45),
            0 0 28px rgba(183, 246, 59, 0.40),
            inset -6px -6px 12px rgba(0, 0, 0, 0.30),
            inset 6px 6px 12px rgba(255, 255, 255, 0.06);
        }

        /* hover: card fills with lime clay */
        .dp-hover {
          background: linear-gradient(145deg, #c9ff62 0%, #B7F63B 100%);
          border-radius: 32px;
          box-shadow:
            inset -6px -6px 12px rgba(80, 120, 5, 0.35),
            inset 6px 6px 12px rgba(255, 255, 255, 0.45);
          opacity: 0;
          transition: opacity .35s ease;
        }
        .dp-card:hover .dp-hover { opacity: 1; }

        /* icon socket — light, taaki colored icons dikhte rahen */
        .dp-socket {
          background: linear-gradient(145deg, #e4e7de, #ffffff);
          border-radius: 9999px;
          box-shadow:
            inset 6px 6px 13px rgba(8, 9, 8, 0.25),
            inset -6px -6px 13px rgba(255, 255, 255, 0.95);
        }
        .dp-icon {
          background: linear-gradient(145deg, #ffffff, #eef0ea);
          border-radius: 9999px;
          box-shadow:
            5px 6px 12px rgba(8, 9, 8, 0.28),
            -3px -3px 8px rgba(255, 255, 255, 0.95),
            inset -2px -2px 5px rgba(8, 9, 8, 0.08),
            inset 2px 2px 5px rgba(255, 255, 255, 0.95);
          transition: transform .35s ease;
        }
        .dp-card:hover .dp-icon { transform: scale(1.12) rotate(-6deg); }

        .dp-index {
          background: linear-gradient(145deg, #12150f, #0d0f0c);
          border-radius: 9999px;
          box-shadow:
            inset 2px 2px 5px rgba(0, 0, 0, 0.70),
            inset -2px -2px 5px rgba(255, 255, 255, 0.06);
        }

        .dp-title { transition: color .3s ease; }
        .dp-card:hover .dp-title { color: #080908; }
      `}</style>

      {/* ambient glow */}
      <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#B7F63B]/25 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[#B7F63B]/20 blur-[120px]" />

      {/* floating clay balls */}
      <div
        aria-hidden
        className="dp-ball dp-anim pointer-events-none absolute -left-8 top-40 hidden h-24 w-24 sm:block lg:h-32 lg:w-32"
        style={{ animation: "dp-float 7s ease-in-out infinite" }}
      />
      <div
        aria-hidden
        className="dp-ball dp-anim pointer-events-none absolute -right-6 top-24 hidden h-16 w-16 sm:block lg:h-20 lg:w-20"
        style={{ animation: "dp-float-2 6s ease-in-out infinite" }}
      />
      <div
        aria-hidden
        className="dp-ball dp-anim pointer-events-none absolute -bottom-6 right-1/4 hidden h-14 w-14 md:block"
        style={{ animation: "dp-float 8s ease-in-out infinite" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center max-w-5xl mx-auto mb-16 sm:mb-20">

          {/* Eyebrow */}
          <span className="dp-chip inline-flex items-center gap-2.5 px-6 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#B7F63B]">
            <span
              className="dp-ball dp-anim inline-block h-2.5 w-2.5"
              style={{ animation: "dp-pulse 1.8s ease-in-out infinite", boxShadow: "none" }}
            />
            Complete Digital Package
          </span>

          {/* Main Heading */}
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#080908] leading-tight">
            Transforming Industries Through{" "}
            <span className="rounded-xl bg-[#B7F63B] px-3 py-0.5 text-[#080908]">
              Expertise
            </span>
          </h2>

          {/* Description */}
          <p className="text-[#1A1D18]/75 text-base sm:text-lg mt-6 leading-relaxed">
            At <span className="font-semibold text-[#080908]">kodavvy Technologies</span>,
            we drive innovation and growth through our deep expertise and innovative
            solutions. We help businesses tackle challenges, embrace change, and
            discover new opportunities across technology, marketing, and design,
            enabling impactful results and transforming possibilities.
          </p>
        </div>

        {/* CARDS */}
        <div ref={gridRef} className="flex flex-wrap justify-center gap-8">

          {packages.map((item, i) => (
            <div
              key={i}
              className="
                group
                relative
                w-full
                sm:w-[calc(50%-16px)]
                lg:w-[calc(20%-25.6px)]
                max-w-64
              "
              style={{
                opacity: gridIn ? 1 : 0,
                animation: gridIn
                  ? `dp-rise .7s ${i * 0.07}s cubic-bezier(.22,1,.36,1) backwards`
                  : "none",
              }}
            >
              <div className="dp-card relative overflow-hidden px-6 pb-8 pt-10 text-center">
                {/* hover fill */}
                <span className="dp-hover pointer-events-none absolute inset-0" />

                {/* index */}
                <span className="dp-index absolute left-5 top-5 z-10 px-3 py-1 text-[10px] font-bold tracking-widest text-[#B7F63B]">
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* ICON */}
                <div className="relative z-10 mb-5 flex justify-center">
                  <div className="dp-socket grid h-24 w-24 place-items-center">
                    <div className="dp-icon grid h-[4.25rem] w-[4.25rem] place-items-center">
                      <img
                        src={item.icon}
                        alt={item.title}
                        className="h-9 w-9 object-contain"
                      />
                    </div>
                  </div>
                </div>

                {/* TITLE */}
                <h4 className="dp-title relative z-10 text-lg font-bold leading-snug text-white">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default DigitalPackage;