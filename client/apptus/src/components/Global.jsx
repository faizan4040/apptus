import React, { useEffect, useMemo, useRef, useState } from "react";
import worldImg from "../assets/images/global.png";

/* ------------------------------------------------------------------ */
/*  CLIENT LOGOS                                                       */
/*  Naya logo add karna: 1) file ko src/assets/logos/ me rakho         */
/*  2) neeche ek import + ek line `clientLogos` me add karo. Bas!      */
/*  Slider khud adjust ho jata hai (rows, repeat, speed sab auto).     */
/*  Agar logo me white text ho (jaise Quick Mason) to `dark: true`.    */
/* ------------------------------------------------------------------ */
import savingKaro from "../assets/logos/saving-karo.png";
import quickMason from "../assets/logos/quick-mason.png";
import constructEzy from "../assets/logos/constructezy.webp";
import brilyant from "../assets/logos/brilyant.avif";
import parrotMoney from "../assets/logos/parrot-money.avif";
import titanFulfillment from "../assets/logos/titan-fulfillment.avif";

const clientLogos = [
  { name: "Saving Karo", src: savingKaro },
  { name: "Quick Mason", src: quickMason, dark: true },
  { name: "ConstructEzy", src: constructEzy },
  { name: "Brilyant", src: brilyant },
  { name: "Parrot Money", src: parrotMoney },
  { name: "Titan Fulfillment", src: titanFulfillment },
];

// 6+ logos → alternate hokar 2 rows me bat jate hain.
// 6 se kam → dono rows me sab logos (doosri row ulti order me).
const splitRows = clientLogos.length >= 6;
const rowA = splitRows ? clientLogos.filter((_, i) => i % 2 === 0) : clientLogos;
const rowB = splitRows ? clientLogos.filter((_, i) => i % 2 === 1) : [...clientLogos].reverse();

// Ordered route: the line travels from point to point on scroll.
// x / y are percentages of the map image box.
const pins = [
  { x: 18, y: 32, label: "New York" },
  { x: 28, y: 62, label: "São Paulo" },
  { x: 52, y: 55, label: "Lagos" },
  { x: 48, y: 26, label: "London" },
  { x: 70, y: 34, label: "Dubai" },
  { x: 80, y: 38, label: "Singapore" },
  { x: 84, y: 66, label: "Sydney" },
];

/** Smooth curved path through all pins (viewBox 0..100). */
function buildPath(points) {
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const p0 = points[i - 1];
    const p1 = points[i];
    const mx = (p0.x + p1.x) / 2;
    const my = (p0.y + p1.y) / 2;
    // push the control point upward so each hop arcs like a flight path
    const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
    const cy = my - dist * 0.28;
    d += ` Q ${mx} ${cy} ${p1.x} ${p1.y}`;
  }
  return d;
}

/** Fires `true` once the element enters the viewport. */
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

/** Plays 0 → 1 automatically (time based) once `active` becomes true. */
function useAutoProgress(active, duration = 5000, delay = 400) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      return;
    }
    let raf = 0;
    let startTime = 0;
    const timer = setTimeout(() => {
      const tick = (now) => {
        if (!startTime) startTime = now;
        const t = Math.min(1, (now - startTime) / duration);
        // gentle ease-in-out
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        setProgress(eased);
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      clearTimeout(timer);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [active, duration, delay]);
  return progress;
}

// Ek "set" me kam se kam itne tiles honge, taaki chhoti list me bhi
// slider ke beech me khali jagah na dikhe (wide screens tak cover ho).
const MIN_TILES_PER_SET = 10;

/**
 * Infinite marquee jo logos ki sankhya ke hisab se khud adjust hota hai.
 * `pace` = har logo ko screen se guzarne me kitne seconds (chhota = tez).
 * Logos badhne par speed same rehti hai, loop hamesha seamless.
 */
const MarqueeRow = ({ items, direction = "left", pace = 3 }) => {
  const repeat = Math.max(1, Math.ceil(MIN_TILES_PER_SET / items.length));
  const set = Array.from({ length: repeat }, () => items).flat();
  const track = [...set, ...set]; // 2 same halves → -50% par perfect loop
  const duration = set.length * pace;

  return (
    <div className="logo-row overflow-hidden py-4">
      <div
        className="logo-track flex w-max items-center"
        style={{ animation: `global-marquee-${direction} ${duration}s linear infinite` }}
      >
        {track.map((logo, i) => {
          const isCopy = i >= set.length;
          return (
            <div
              key={i}
              aria-hidden={isCopy || undefined}
              className={`${
                logo.dark ? "clay-tile-dark" : "clay-tile"
              } mr-6 flex h-24 w-44 shrink-0 items-center justify-center px-5 sm:mr-8`}
            >
              <img
                src={logo.src}
                alt={isCopy ? "" : logo.name}
                loading="lazy"
                draggable={false}
                className="max-h-12 w-full object-contain"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Global = () => {
  const [headingRef, headingIn] = useInView();
  const [logosRef, logosIn] = useInView(0.1);

  const [mapRef, mapIn] = useInView(0.3);
  const pathRef = useRef(null);
  const progress = useAutoProgress(mapIn, 5000, 400);

  const d = useMemo(() => buildPath(pins), []);

  // when (0..1) along the route each pin gets reached (chord-length estimate)
  const pinAt = useMemo(() => {
    const seg = pins.slice(1).map((p, i) =>
      Math.hypot(p.x - pins[i].x, p.y - pins[i].y)
    );
    const total = seg.reduce((a, b) => a + b, 0);
    let acc = 0;
    return pins.map((_, i) => {
      if (i > 0) acc += seg[i - 1];
      return acc / total;
    });
  }, []);

  // position of the travelling "plane" dot
  const [dot, setDot] = useState({ x: pins[0].x, y: pins[0].y });
  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    const pt = path.getPointAtLength(len * progress);
    setDot({ x: pt.x, y: pt.y });
  }, [progress]);

  const reached = pinAt.filter((t) => progress >= t - 0.001).length;

  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-16 sm:px-8 md:px-16 lg:px-24">
      <style>{`
        /* ---------- claymorphism ---------- */
        .clay-panel {
          background: linear-gradient(145deg, #20241c 0%, #1A1D18 100%);
          border-radius: 40px;
          box-shadow:
            18px 18px 40px rgba(8, 9, 8, 0.35),
            -14px -14px 34px rgba(255, 255, 255, 0.9),
            inset -10px -10px 22px rgba(0, 0, 0, 0.45),
            inset 10px 10px 22px rgba(255, 255, 255, 0.05);
        }
        .clay-inset {
          background: linear-gradient(145deg, #0d0f0c, #12150f);
          border-radius: 28px;
          box-shadow:
            inset 8px 8px 18px rgba(0, 0, 0, 0.70),
            inset -8px -8px 18px rgba(255, 255, 255, 0.04);
        }
        /* light tile — dark logos ke liye */
        .clay-tile {
          background: linear-gradient(145deg, #ffffff, #eef0ea);
          border-radius: 24px;
          box-shadow:
            8px 8px 18px rgba(8, 9, 8, 0.18),
            -6px -6px 14px rgba(255, 255, 255, 0.95),
            inset -4px -4px 8px rgba(8, 9, 8, 0.06),
            inset 4px 4px 8px rgba(255, 255, 255, 0.9);
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .clay-tile:hover {
          transform: translateY(-6px) scale(1.05);
          box-shadow:
            12px 18px 26px rgba(8, 9, 8, 0.24),
            0 0 22px rgba(183, 246, 59, 0.45),
            inset -4px -4px 8px rgba(8, 9, 8, 0.08),
            inset 4px 4px 8px rgba(255, 255, 255, 0.9);
        }
        .clay-pin {
          background: radial-gradient(circle at 30% 28%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
          border-radius: 9999px;
          box-shadow:
            0 0 10px rgba(183, 246, 59, 0.5),
            4px 6px 10px rgba(0, 0, 0, 0.5),
            inset -3px -3px 6px rgba(60, 90, 5, 0.35),
            inset 3px 3px 6px rgba(255, 255, 255, 0.6);
        }
        .clay-chip {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          box-shadow:
            5px 5px 12px rgba(8, 9, 8, 0.35),
            -4px -4px 10px rgba(255, 255, 255, 0.5),
            inset -2px -2px 5px rgba(0, 0, 0, 0.35),
            inset 2px 2px 5px rgba(255, 255, 255, 0.06);
        }
        .clay-ball {
          background: radial-gradient(circle at 30% 28%, #ffffff 0%, #B7F63B 50%, #6f9a14 100%);
          border-radius: 9999px;
          box-shadow:
            0 0 14px rgba(183, 246, 59, 0.6),
            5px 8px 14px rgba(0, 0, 0, 0.5),
            inset -4px -4px 8px rgba(60, 90, 5, 0.3),
            inset 4px 4px 8px rgba(255, 255, 255, 0.8);
        }

        /* dark clay tile — white / light logos ke liye */
        .clay-tile-dark {
          background: linear-gradient(145deg, #1A1D18, #080908);
          border-radius: 24px;
          box-shadow:
            8px 8px 18px rgba(8, 9, 8, 0.35),
            -6px -6px 14px rgba(255, 255, 255, 0.95),
            inset -4px -4px 8px rgba(0, 0, 0, 0.35),
            inset 4px 4px 8px rgba(255, 255, 255, 0.10);
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .clay-tile-dark:hover {
          transform: translateY(-6px) scale(1.05);
          box-shadow:
            12px 18px 26px rgba(8, 9, 8, 0.45),
            0 0 22px rgba(183, 246, 59, 0.45),
            inset -4px -4px 8px rgba(0, 0, 0, 0.35),
            inset 4px 4px 8px rgba(255, 255, 255, 0.10);
        }

        /* hover par slider ruk jaye */
        .logo-row:hover .logo-track { animation-play-state: paused; }

        /* ---------- keyframes ---------- */
        @keyframes global-marquee-left  { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes global-marquee-right { from { transform: translateX(-50%); } to { transform: translateX(0); } }
        @keyframes global-radar-ping {
          0%   { transform: scale(0.6); opacity: .7; }
          75%  { transform: scale(2.8); opacity: 0; }
          100% { transform: scale(2.8); opacity: 0; }
        }
        @keyframes global-fade-up {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes global-float {
          0%, 100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        @keyframes global-dash {
          to { stroke-dashoffset: -3; }
        }
        @media (prefers-reduced-motion: reduce) {
          .global-anim, .global-anim * { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ambient blobs */}
      <div aria-hidden className="pointer-events-none absolute -left-20 top-40 -z-10 h-72 w-72 rounded-full bg-[#B7F63B]/25 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute -right-20 bottom-20 -z-10 h-80 w-80 rounded-full bg-[#B7F63B]/20 blur-[110px]" />

      {/* ================= HEADING ================= */}
      <div
        ref={headingRef}
        className="global-anim mb-10 flex flex-col items-center gap-3 lg:mr-12 lg:items-end"
        style={{
          opacity: headingIn ? 1 : 0,
          animation: headingIn ? "global-fade-up 0.7s ease-out both" : "none",
        }}
      >
        <span className="clay-chip px-5 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B7F63B]">
          Worldwide reach
        </span>
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-[#080908] sm:text-5xl lg:text-right">
          We Serve{" "}
          <span className="rounded-xl bg-[#B7F63B] px-3 py-0.5 text-[#080908]">
            Globally
          </span>
        </h2>
      </div>

      {/* ================= MAP PANEL ================= */}
      <div ref={mapRef} className="clay-panel relative mx-auto mb-16 w-full max-w-7xl p-4 sm:p-8">
        {/* progress counter */}
        <div className="absolute left-5 top-5 z-20 sm:left-8 sm:top-8">
          <div className="clay-chip flex items-center gap-2 px-4 py-2 text-xs font-bold text-white sm:text-sm">
            <span className="clay-pin inline-block h-3 w-3" />
            {reached} / {pins.length} regions
          </div>
        </div>

        <div className="clay-inset relative overflow-hidden p-3 sm:p-6">
          <div className="relative">
            <img
              src={worldImg}
              alt="Global Presence"
              className="h-auto max-h-105 w-full object-contain opacity-90 sm:max-h-120"
            />

            {/* ---- route line (draws on scroll) ---- */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden
            >
              <defs>
                <linearGradient id="global-route" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#B7F63B" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
              </defs>

              {/* faint dashed guide of the full route */}
              <path
                d={d}
                fill="none"
                stroke="#A3A3A3"
                strokeOpacity="0.6"
                strokeWidth="2"
                strokeDasharray="0.8 1.6"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* glowing clay line that fills with scroll */}
              <path
                ref={pathRef}
                d={d}
                pathLength="1"
                fill="none"
                stroke="url(#global-route)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                vectorEffect="non-scaling-stroke"
                style={{
                  strokeDasharray: 1,
                  strokeDashoffset: 1 - progress,
                  filter: "drop-shadow(0 3px 4px rgba(183,246,59,.55))",
                }}
              />
            </svg>

            {/* ---- travelling ball ---- */}
            <div
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${dot.x}%`,
                top: `${dot.y}%`,
                opacity: progress > 0.005 ? 1 : 0,
                transition: "opacity .3s",
              }}
            >
              <div className="clay-ball h-5 w-5 sm:h-6 sm:w-6" style={{ animation: "global-float 1.6s ease-in-out infinite" }} />
            </div>

            {/* ---- pins ---- */}
            {pins.map((pin, i) => {
              const active = progress >= pinAt[i] - 0.001;
              const labelBelow = i % 2 === 1;
              return (
                <div
                  key={pin.label}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${pin.x}%`, top: `${pin.y}%` }}
                >
                  <div
                    className="relative flex h-4 w-4 items-center justify-center sm:h-5 sm:w-5"
                    style={{
                      transform: active ? "scale(1)" : "scale(0)",
                      opacity: active ? 1 : 0,
                      transition:
                        "transform .55s cubic-bezier(.34,1.56,.64,1), opacity .3s",
                    }}
                  >
                    {active && (
                      <span
                        className="absolute inline-flex h-full w-full rounded-full bg-[#B7F63B]"
                        style={{
                          animation: `global-radar-ping 2.4s ${i * 0.25}s ease-out infinite`,
                        }}
                      />
                    )}
                    <span className="clay-pin relative inline-flex h-full w-full" />

                    {/* label chip */}
                    <span
                      className="clay-chip pointer-events-none absolute left-1/2 whitespace-nowrap px-3 py-1 text-[10px] font-bold text-white sm:text-xs"
                      style={{
                        [labelBelow ? "top" : "bottom"]: "170%",
                        transform: `translateX(-50%) translateY(${active ? 0 : labelBelow ? -8 : 8}px)`,
                        opacity: active ? 1 : 0,
                        transition: "all .5s .15s ease-out",
                      }}
                    >
                      {pin.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* thin clay progress bar */}
        <div className="clay-inset mx-auto mt-5 h-4 w-full max-w-md p-[3px]" style={{ borderRadius: 9999 }}>
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#B7F63B] to-white"
            style={{
              width: `${Math.max(progress * 100, 4)}%`,
              boxShadow: "inset 2px 2px 3px rgba(255,255,255,.6), inset -2px -2px 3px rgba(60,90,5,.3)",
              transition: "width .15s linear",
            }}
          />
        </div>
      </div>

      {/* ================= LOGOS ================= */}
      <div
        ref={logosRef}
        className="global-anim mx-auto max-w-6xl"
        style={{
          opacity: logosIn ? 1 : 0,
          animation: logosIn ? "global-fade-up 0.8s 0.15s ease-out both" : "none",
        }}
      >
        <p className="mb-4 text-center text-sm font-semibold text-[#1A1D18]/70">
          Trusted by teams across every continent
        </p>
        <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <MarqueeRow items={rowA} direction="left" pace={3} />
          <MarqueeRow items={rowB} direction="right" pace={3.4} />
        </div>
      </div>
    </section>
  );
};

export default Global;