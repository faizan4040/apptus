import React, { useEffect, useRef, useState } from "react";
import worldImg from "../assets/images/global.png";

import logo1 from "../assets/icons/icons.png";
import logo2 from "../assets/icons/icons.png";
import logo3 from "../assets/icons/icons.png";
import logo4 from "../assets/icons/icons.png";
import logo5 from "../assets/icons/icons.png";
import logo6 from "../assets/icons/icons.png";
import logo7 from "../assets/icons/icons.png";
import logo8 from "../assets/icons/icons.png";
import logo9 from "../assets/icons/icons.png";
import logo10 from "../assets/icons/icons.png";
import logo11 from "../assets/icons/icons.png";
import logo12 from "../assets/icons/icons.png";

const logos = [
  logo1, logo2, logo3, logo4, logo5, logo6,
  logo7, logo8, logo9, logo10, logo11, logo12,
];

// Split into two rows so they can scroll opposite directions
const rowA = logos.slice(0, 6);
const rowB = logos.slice(6, 12);

// Approximate pin positions on the world map (percentage of image box)
const pins = [
  { top: "32%", left: "18%", label: "New York" },
  { top: "62%", left: "28%", label: "São Paulo" },
  { top: "26%", left: "48%", label: "London" },
  { top: "55%", left: "52%", label: "Lagos" },
  { top: "34%", left: "70%", label: "Dubai" },
  { top: "38%", left: "80%", label: "Singapore" },
  { top: "66%", left: "84%", label: "Sydney" },
];

/** Fires `true` once the element scrolls into view, then stays true. */
function useInView(threshold = 0.25) {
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

const MarqueeRow = ({ items, direction = "left", speed = 28 }) => (
  <div className="group overflow-hidden">
    <div
      className="flex w-max items-center gap-10 sm:gap-14"
      style={{
        animation: `global-marquee-${direction} ${speed}s linear infinite`,
      }}
    >
      {[...items, ...items, ...items].map((logo, i) => (
        <div
          key={i}
          className="
            flex h-16 w-32 shrink-0 items-center justify-center
            rounded-xl border border-fuchsia-100 bg-white/60
            grayscale opacity-70 transition-all duration-300
            hover:grayscale-0 hover:opacity-100 hover:scale-105
            hover:border-fuchsia-300 hover:shadow-[0_8px_24px_-8px_rgba(192,38,211,0.35)]
          "
        >
          <img
            src={logo}
            alt="Client logo"
            className="h-8 sm:h-9 max-w-[70%] object-contain"
          />
        </div>
      ))}
    </div>
  </div>
);

const Global = () => {
  const [headingRef, headingIn] = useInView();
  const [mapRef, mapIn] = useInView(0.15);
  const [logosRef, logosIn] = useInView(0.1);

  return (
    <section className="relative w-full overflow-hidden px-5 sm:px-8 md:px-16 lg:px-24 py-14">
      {/* Inline keyframes — no extra deps required */}
      <style>{`
        @keyframes global-marquee-left {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        @keyframes global-marquee-right {
          from { transform: translateX(-33.333%); }
          to { transform: translateX(0); }
        }
        @keyframes global-radar-ping {
          0% { transform: scale(0.6); opacity: 0.7; }
          75% { transform: scale(2.6); opacity: 0; }
          100% { transform: scale(2.6); opacity: 0; }
        }
        @keyframes global-fade-up {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .global-anim, .global-anim * { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-24 -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-fuchsia-300/25 blur-[110px]"
      />

      {/* ================= HEADING ================= */}
      <div
        ref={headingRef}
        className="mb-8 flex flex-col items-center gap-2 lg:mr-12 lg:items-end"
        style={{
          opacity: headingIn ? 1 : 0,
          animation: headingIn ? "global-fade-up 0.7s ease-out both" : "none",
        }}
      >
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-fuchsia-500">
          Worldwide reach
        </span>
        <h2 className="text-center text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-right">
          We Serve{" "}
          <span className="bg-gradient-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
            Globally
          </span>
        </h2>
      </div>

      {/* ================= WORLD MAP + RADAR PINS ================= */}
      <div
        ref={mapRef}
        className="relative mb-14 flex justify-center"
        style={{
          opacity: mapIn ? 1 : 0,
          animation: mapIn ? "global-fade-up 0.9s 0.1s ease-out both" : "none",
        }}
      >
        <div className="relative w-full max-w-7xl">
          <img
            src={worldImg}
            alt="Global Presence"
            className="h-auto max-h-105 w-full object-contain sm:max-h-120"
          />

          {mapIn &&
            pins.map((pin, i) => (
              <div
                key={pin.label}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ top: pin.top, left: pin.left }}
              >
                <span className="group relative flex h-3 w-3">
                  <span
                    className="absolute inline-flex h-full w-full rounded-full bg-fuchsia-500"
                    style={{
                      animation: `global-radar-ping 2.4s ${i * 0.3}s ease-out infinite`,
                    }}
                  />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-purple-600 shadow-[0_0_0_3px_rgba(255,255,255,0.9)]" />
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-900 px-2 py-1 text-[10px] font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    {pin.label}
                  </span>
                </span>
              </div>
            ))}
        </div>
      </div>

      {/* ================= LOGOS MARQUEE ================= */}
      <div
        ref={logosRef}
        className="global-anim mx-auto max-w-6xl"
        style={{
          opacity: logosIn ? 1 : 0,
          animation: logosIn ? "global-fade-up 0.8s 0.15s ease-out both" : "none",
        }}
      >
        <p className="mb-6 text-center text-sm font-medium text-gray-500">
          Trusted by teams across every continent
        </p>

        <div className="space-y-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <MarqueeRow items={rowA} direction="left" speed={26} />
          <MarqueeRow items={rowB} direction="right" speed={30} />
        </div>
      </div>
    </section>
  );
};

export default Global;



















// import React from "react";
// import worldImg from "../assets/images/global.png";

// import logo1 from "../assets/icons/icons.png";
// import logo2 from "../assets/icons/icons.png";
// import logo3 from "../assets/icons/icons.png";
// import logo4 from "../assets/icons/icons.png";
// import logo5 from "../assets/icons/icons.png";
// import logo6 from "../assets/icons/icons.png";
// import logo7 from "../assets/icons/icons.png";
// import logo8 from "../assets/icons/icons.png";
// import logo9 from "../assets/icons/icons.png";
// import logo10 from "../assets/icons/icons.png";
// import logo11 from "../assets/icons/icons.png";
// import logo12 from "../assets/icons/icons.png";

// const logos = [
//   logo1, logo2, logo3, logo4, logo5, logo6,
//   logo7, logo8, logo9, logo10, logo11, logo12,
// ];

// const Global = () => {
//   return (
//     <section className="w-full px-5 sm:px-8 md:px-16 lg:px-24 py-14">

//       {/* ================= HEADING ================= */}
//       <div className="flex justify-center lg:justify-end mb-8 lg:mr-12">
//         <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center lg:text-right text-gray-900">
//         We Serve{" "}
//         <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
//           Globally
//         </span>
//       </h2>

//       </div>

//       {/* ================= WORLD IMAGE ================= */}
//       <div className="w-full mb-14 flex justify-center">
//         <img
//           src={worldImg}
//           alt="Global Presence"
//           className="
//             w-full
//             max-w-7xl
//             h-auto
//             max-h-105
//             sm:max-h-120
//             object-contain
//           "
//         />
//       </div>

//       {/* ================= LOGOS GRID ================= */}
//       <div
//   className="
//     max-w-6xl mx-auto
//     grid
//     grid-cols-2
//     sm:grid-cols-3
//     lg:grid-cols-6
//   "
// >
//   {logos.map((logo, index) => (
//     <div
//       key={index}
//       className={`
//         flex items-center justify-center py-6
//         border-fuchsia-200

//         /* DESKTOP (6 columns) */
//         ${index < logos.length - 6 ? "lg:border-b" : ""}
//         ${index % 6 !== 5 ? "lg:border-r" : ""}

//         /* TABLET (3 columns) */
//         ${index < logos.length - 3 ? "sm:border-b" : ""}
//         ${index % 3 !== 2 ? "sm:border-r" : ""}

//         /* MOBILE (2 columns) */
//         ${index < logos.length - 2 ? "border-b" : ""}
//         ${index % 2 !== 1 ? "border-r" : ""}
//       `}
//     >
//       <img
//         src={logo}
//         alt="Client Logo"
//         className="h-8 sm:h-9 lg:h-10 object-contain"
//       />
//     </div>
//   ))}
// </div>


//     </section >
//   );
// };

// export default Global;
