import React, { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight, FaQuoteLeft } from "react-icons/fa";

import user1 from "../assets/icons/icons.png";
import user2 from "../assets/icons/icons.png";
import user3 from "../assets/icons/icons.png";
import user4 from "../assets/icons/icons.png";

const testimonials = [
  {
    name: "John Doe",
    role: "CEO",
    img: user1,
    rating: 5,
    desc: "Highly recommend! Professional team with great results.",
  },
  {
    name: "Jane Smith",
    role: "Marketing Head",
    img: user2,
    rating: 5,
    desc: "Fast, reliable, and always ready to help.",
  },
  {
    name: "Alex Johnson",
    role: "Product Manager",
    img: user3,
    rating: 5,
    desc: "Delivered on time and exceeded expectations.",
  },
  {
    name: "Emily Brown",
    role: "Founder",
    img: user4,
    rating: 5,
    desc: "Amazing experience from start to finish.",
  },
];

const AUTOPLAY_MS = 6000;

export const Testimonial = () => {
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const total = testimonials.length;

  const prev = () => setActive((p) => (p - 1 + total) % total);
  const next = () => setActive((p) => (p + 1) % total);

  // slow autoplay — pauses on hover/focus, off for reduced-motion users
  useEffect(() => {
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (paused || reduce) return;
    const id = setInterval(() => setActive((p) => (p + 1) % total), AUTOPLAY_MS);
    return () => clearInterval(id);
  }, [paused, active, total]);

  const getPos = (index) => {
    const diff = (index - active + total) % total;
    if (diff === 0) return "center";
    if (diff === 1) return "right";
    if (diff === total - 1) return "left";
    return "hidden";
  };

  return (
    <section className="ts-section relative overflow-hidden py-24 sm:py-28">
      <style>{`
        .ts-section {
          background: #FFFFFF;
        }

        @keyframes ts-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @keyframes ts-pulse { 0%,100% { opacity: 1; } 50% { opacity: .4; } }

        @media (prefers-reduced-motion: reduce) {
          .ts-anim { animation: none !important; }
          .ts-slot, .ts-nav, .ts-dot { transition: none !important; }
        }

        /* ---------- carousel positions ---------- */
        .ts-slot {
          position: absolute;
          transition: transform .6s cubic-bezier(.22,1,.36,1), opacity .6s ease, filter .6s ease;
          will-change: transform, opacity;
        }
        .ts-slot[data-pos="center"] { z-index: 30; transform: translateX(0) scale(1); opacity: 1; }
        .ts-slot[data-pos="left"]   { z-index: 20; transform: translateX(-21rem) scale(.88); opacity: .75; filter: saturate(.9); cursor: pointer; }
        .ts-slot[data-pos="right"]  { z-index: 20; transform: translateX(21rem) scale(.88);  opacity: .75; filter: saturate(.9); cursor: pointer; }
        .ts-slot[data-pos="hidden"] { z-index: 10; transform: scale(.7); opacity: 0; pointer-events: none; }

        /* small screens: only the centre card is shown */
        @media (max-width: 1023px) {
          .ts-slot[data-pos="left"]  { transform: translateX(-12rem) scale(.8); opacity: 0; pointer-events: none; }
          .ts-slot[data-pos="right"] { transform: translateX(12rem) scale(.8);  opacity: 0; pointer-events: none; }
        }

        /* ---------- claymorphism (dark cards on white) ---------- */
        .ts-card {
          width: min(26rem, 84vw);
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 40px;
          box-shadow:
            16px 18px 38px rgba(8, 9, 8, 0.35),
            -10px -10px 28px rgba(255, 255, 255, 0.9),
            inset -8px -8px 18px rgba(0, 0, 0, 0.40),
            inset 8px 8px 18px rgba(255, 255, 255, 0.05);
        }
        .ts-top {
          background: linear-gradient(145deg, #0d0f0c, #12150f);
          border-radius: 30px;
          box-shadow:
            inset 8px 8px 18px rgba(0, 0, 0, 0.70),
            inset -8px -8px 18px rgba(255, 255, 255, 0.04);
        }
        /* avatar chip — light, taaki icon / photo dikhe */
        .ts-avatar {
          background: linear-gradient(145deg, #ffffff, #eef0ea);
          border-radius: 9999px;
          box-shadow:
            7px 9px 18px rgba(0, 0, 0, 0.50),
            -3px -3px 8px rgba(255, 255, 255, 0.10),
            inset -3px -3px 7px rgba(8, 9, 8, 0.10),
            inset 3px 3px 7px rgba(255, 255, 255, 0.95);
        }
        .ts-ball {
          background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
          border-radius: 9999px;
          color: #080908;
          box-shadow:
            0 0 12px rgba(183, 246, 59, 0.40),
            4px 6px 12px rgba(8, 9, 8, 0.40),
            inset -3px -3px 7px rgba(60, 90, 5, 0.35),
            inset 3px 3px 7px rgba(255, 255, 255, 0.55);
        }
        .ts-stars {
          background: linear-gradient(145deg, #12150f, #0d0f0c);
          border-radius: 9999px;
          box-shadow:
            inset 3px 3px 7px rgba(0, 0, 0, 0.70),
            inset -3px -3px 7px rgba(255, 255, 255, 0.05);
        }
        .ts-role {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          box-shadow:
            4px 4px 10px rgba(8, 9, 8, 0.35),
            -3px -3px 8px rgba(255, 255, 255, 0.10),
            inset -2px -2px 4px rgba(0, 0, 0, 0.35),
            inset 2px 2px 4px rgba(255, 255, 255, 0.06);
        }

        .ts-nav {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          color: #B7F63B;
          box-shadow:
            8px 8px 18px rgba(8, 9, 8, 0.35),
            -6px -6px 14px rgba(255, 255, 255, 0.9),
            inset -3px -3px 6px rgba(0, 0, 0, 0.35),
            inset 3px 3px 6px rgba(255, 255, 255, 0.06);
          transition: transform .2s ease, box-shadow .2s ease, color .2s ease, background .2s ease;
        }
        .ts-nav:hover {
          color: #080908;
          background: linear-gradient(145deg, #c9ff62 0%, #B7F63B 100%);
          transform: translateY(-3px);
          box-shadow:
            0 0 22px rgba(183, 246, 59, 0.50),
            9px 11px 20px rgba(8, 9, 8, 0.35),
            inset -4px -4px 8px rgba(80, 120, 5, 0.35),
            inset 4px 4px 8px rgba(255, 255, 255, 0.45);
        }
        .ts-nav:active {
          transform: translateY(1px);
          box-shadow:
            inset 5px 5px 10px rgba(80, 120, 5, 0.50),
            inset -3px -3px 6px rgba(255, 255, 255, 0.25);
        }

        .ts-dot {
          height: 14px;
          width: 14px;
          border-radius: 9999px;
          background: linear-gradient(145deg, #ffffff, #dfe2d8);
          box-shadow:
            3px 3px 7px rgba(8, 9, 8, 0.22),
            -2px -2px 5px rgba(255, 255, 255, 0.95);
          transition: width .4s ease, background .4s ease;
        }
        .ts-dot-active {
          width: 38px;
          background: linear-gradient(145deg, #20241c 0%, #080908 100%);
          box-shadow:
            0 0 0 2px #B7F63B,
            3px 4px 8px rgba(8, 9, 8, 0.35),
            inset -2px -2px 4px rgba(0, 0, 0, 0.35),
            inset 2px 2px 4px rgba(255, 255, 255, 0.10);
        }
      `}</style>

      {/* ambient glows + floating clay balls */}
      <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[#B7F63B]/25 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#B7F63B]/20 blur-[130px]" />
      <div
        aria-hidden
        className="ts-ball ts-anim pointer-events-none absolute left-[6%] top-24 hidden h-14 w-14 lg:block"
        style={{ animation: "ts-float 6s ease-in-out infinite" }}
      />
      <div
        aria-hidden
        className="ts-ball ts-anim pointer-events-none absolute right-[7%] bottom-28 hidden h-20 w-20 lg:block"
        style={{ animation: "ts-float 7.5s ease-in-out infinite reverse" }}
      />

      {/* Heading */}
      <div className="relative z-10 mb-6 px-4 text-center">
        <span className="ts-role inline-flex items-center gap-2.5 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[#B7F63B]">
          <span
            className="ts-ball ts-anim inline-block h-2.5 w-2.5"
            style={{ animation: "ts-pulse 1.8s ease-in-out infinite" }}
          />
          Testimonials
        </span>
        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-[#080908] sm:text-5xl">
          What Our{" "}
          <span className="rounded-xl bg-[#B7F63B] px-3 py-0.5 text-[#080908]">
            Clients Say
          </span>
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-[#1A1D18]/70 sm:text-lg">
          Real feedback from real clients.
        </p>
      </div>

      {/* Slider */}
      <div
        className="relative z-10 mx-auto flex h-[34rem] max-w-7xl items-center justify-center"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
      >
        {/* Cards */}
        {testimonials.map((item, index) => {
          const pos = getPos(index);
          return (
            <div
              key={index}
              className="ts-slot"
              data-pos={pos}
              aria-hidden={pos !== "center" || undefined}
              onClick={() => pos === "left" ? prev() : pos === "right" ? next() : null}
            >
              <div className="ts-card p-3 sm:p-4">
                {/* IMAGE */}
                <div className="ts-top relative flex h-40 items-center justify-center">
                  <span className="ts-ball absolute left-5 top-5 grid h-10 w-10 place-items-center text-sm">
                    <FaQuoteLeft />
                  </span>
                  <div className="ts-avatar grid h-28 w-28 place-items-center p-2">
                    <img
                      src={item.img}
                      alt={item.name}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                </div>

                {/* CONTENT */}
                <div className="px-4 pb-5 pt-6 text-center sm:px-5">
                  <p className="text-base leading-relaxed text-white">
                    “{item.desc}”
                  </p>

                  {/* STARS */}
                  <div
                    className="ts-stars mx-auto mt-5 flex w-fit justify-center px-4 py-1.5"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array(item.rating)
                      .fill(0)
                      .map((_, i) => (
                        <span
                          key={i}
                          className="text-lg text-[#B7F63B]"
                          style={{ textShadow: "0 2px 3px rgba(183, 246, 59, 0.45)" }}
                        >
                          ★
                        </span>
                      ))}
                  </div>

                  {/* NAME */}
                  <h4 className="mt-5 text-lg font-extrabold text-white">
                    {item.name}
                  </h4>
                  <span className="ts-role mt-2 inline-block px-4 py-1 text-xs font-bold text-[#B7F63B]">
                    {item.role}
                  </span>
                </div>
              </div>
            </div>
          );
        })}

        {/* Controls */}
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="ts-nav absolute left-3 z-40 flex h-12 w-12 cursor-pointer items-center justify-center sm:left-6"
        >
          <FaChevronLeft />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="ts-nav absolute right-3 z-40 flex h-12 w-12 cursor-pointer items-center justify-center sm:right-6"
        >
          <FaChevronRight />
        </button>
      </div>

      {/* Dots */}
      <div className="relative z-10 -mt-4 flex items-center justify-center gap-3">
        {testimonials.map((t, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show testimonial from ${t.name}`}
            aria-current={i === active || undefined}
            className={`ts-dot cursor-pointer ${i === active ? "ts-dot-active" : ""}`}
          />
        ))}
      </div>
    </section>
  );
};