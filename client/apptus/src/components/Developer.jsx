import React, { useEffect, useRef, useState } from "react";

// Images
import devImg1 from "../assets/images/webdev.png";
import devImg2 from "../assets/images/hireuiux.png";
import { Link } from "react-router-dom";

/** Adds a fade/rise reveal the first time the element scrolls into view. */
function useInViewOnce(threshold = 0.2) {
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

const reveal = (inView, delay = 0) => ({
  opacity: inView ? 1 : 0,
  animation: inView
    ? `dv-rise .8s ${delay}s cubic-bezier(.22,1,.36,1) backwards`
    : "none",
});

const Chip = ({ children }) => (
  <span className="dv-chip px-4 py-2 text-xs sm:text-sm font-bold text-[#B7F63B]">
    {children}
  </span>
);

const ClayButton = ({ to, children }) => (
  <Link to={to}>
    <button className="dv-btn dv-btn-primary group cursor-pointer">
      <span className="flex items-center gap-2">
        {children}
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </button>
  </Link>
);

/** Clay panel + pressed-in frame holding the illustration, with floating chips. */
const ImagePanel = ({ src, alt, tag, tagTone = "green", side = "right" }) => (
  <div className="relative mx-auto w-full max-w-md pb-6 pt-4">
    <div className="dv-panel p-3 sm:p-4">
      <div className="dv-inset p-5 sm:p-7">
        <img
          src={src}
          alt={alt}
          className="dv-anim relative block w-full"
          style={{ animation: "dv-float 6s ease-in-out infinite" }}
        />
      </div>
    </div>

    {/* floating status chip */}
    <div
      className={`dv-chip dv-anim absolute bottom-0 flex items-center gap-2.5 px-4 py-2.5 text-[11px] sm:text-xs font-bold text-white ${
        side === "right" ? "-left-2 sm:-left-8" : "-right-2 sm:-right-8"
      }`}
      style={{ animation: "dv-float-2 5s ease-in-out infinite" }}
    >
      <span
        className={`dv-anim inline-block h-3 w-3 ${
          tagTone === "green" ? "dv-ball-green" : "dv-ball"
        }`}
        style={{ animation: "dv-pulse 1.8s ease-in-out infinite" }}
      />
      {tag}
    </div>

    {/* floating clay ball */}
    <div
      aria-hidden
      className={`dv-ball dv-anim absolute top-0 h-12 w-12 sm:h-16 sm:w-16 ${
        side === "right" ? "-right-2 sm:-right-6" : "-left-2 sm:-left-6"
      }`}
      style={{ animation: "dv-float 4.5s ease-in-out infinite" }}
    />
  </div>
);

const Developer = () => {
  const [r1, in1] = useInViewOnce();
  const [r2, in2] = useInViewOnce();

  return (
    <section className="dv-section relative py-24 sm:py-28 overflow-hidden">
      <style>{`
        .dv-section {
          background: #080908;
        }

        @keyframes dv-float   { 0%,100% { transform: translateY(0); }  50% { transform: translateY(-14px); } }
        @keyframes dv-float-2 { 0%,100% { transform: translateY(0); }  50% { transform: translateY(10px); } }
        @keyframes dv-rise    { from { opacity: 0; transform: translateY(34px) scale(.97); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @keyframes dv-pulse   { 0%,100% { opacity: 1; } 50% { opacity: .35; } }

        @media (prefers-reduced-motion: reduce) {
          .dv-anim { animation: none !important; }
          .dv-btn { transition: none !important; }
        }

        /* ---------- claymorphism ---------- */
        .dv-panel {
          background: linear-gradient(145deg, #20241c 0%, #1A1D18 100%);
          border-radius: 44px;
          box-shadow:
            18px 18px 40px rgba(0, 0, 0, 0.65),
            -14px -14px 34px rgba(255, 255, 255, 0.04),
            inset -10px -10px 22px rgba(0, 0, 0, 0.45),
            inset 10px 10px 22px rgba(255, 255, 255, 0.05);
        }
        .dv-inset {
          background: linear-gradient(145deg, #0d0f0c, #12150f);
          border-radius: 32px;
          box-shadow:
            inset 9px 9px 20px rgba(0, 0, 0, 0.70),
            inset -9px -9px 20px rgba(255, 255, 255, 0.04);
        }
        .dv-chip {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          box-shadow:
            6px 6px 14px rgba(0, 0, 0, 0.60),
            -4px -4px 10px rgba(255, 255, 255, 0.04),
            inset -2px -2px 5px rgba(0, 0, 0, 0.35),
            inset 2px 2px 5px rgba(255, 255, 255, 0.05);
        }
        .dv-ball {
          background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
          border-radius: 9999px;
          box-shadow:
            0 0 22px rgba(183, 246, 59, 0.35),
            8px 12px 20px rgba(0, 0, 0, 0.50),
            inset -6px -6px 12px rgba(60, 90, 5, 0.35),
            inset 6px 6px 12px rgba(255, 255, 255, 0.55);
        }
        .dv-ball-green {
          background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
          border-radius: 9999px;
          box-shadow:
            0 0 8px rgba(183, 246, 59, 0.5),
            3px 4px 8px rgba(0, 0, 0, 0.50),
            inset -2px -2px 4px rgba(60, 90, 5, 0.35),
            inset 2px 2px 4px rgba(255, 255, 255, 0.6);
        }

        /* clay button */
        .dv-btn {
          position: relative;
          border-radius: 9999px;
          padding: 1rem 2.2rem;
          font-weight: 700;
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .dv-btn:hover { transform: translateY(-4px); }
        .dv-btn-primary {
          color: #080908;
          background: linear-gradient(145deg, #c9ff62 0%, #B7F63B 100%);
          box-shadow:
            10px 10px 22px rgba(0, 0, 0, 0.55),
            0 0 26px rgba(183, 246, 59, 0.35),
            inset -5px -5px 10px rgba(80, 120, 5, 0.35),
            inset 5px 5px 10px rgba(255, 255, 255, 0.45);
        }
        .dv-btn-primary:active {
          transform: translateY(2px);
          box-shadow:
            3px 3px 8px rgba(0, 0, 0, 0.55),
            inset 6px 6px 12px rgba(80, 120, 5, 0.50),
            inset -4px -4px 8px rgba(255, 255, 255, 0.25);
        }
      `}</style>

      {/* BACKGROUND GLOWS */}
      <div className="pointer-events-none absolute -top-40 -left-40 w-96 h-96 bg-[#B7F63B]/15 blur-[130px] rounded-full" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 w-96 h-96 bg-[#B7F63B]/10 blur-[130px] rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 space-y-28 sm:space-y-36">

        {/* ================= SECTION 1 ================= */}
        <div ref={r1} className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div style={reveal(in1)}>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Hire Developers &{" "}
              <span className="bg-linear-to-r from-[#B7F63B] to-white bg-clip-text text-transparent">
                Professionals
              </span>
            </h2>

            <p className="mt-6 text-[#A3A3A3] text-lg leading-relaxed max-w-xl">
              Transform your ideas into scalable, production-ready products.
              Whether you need a single expert or a full dedicated team, we
              provide elite frontend, backend, and full-stack developers who
              deliver real business results.
            </p>

            {/* skill chips */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Chip>Frontend</Chip>
              <Chip>Backend</Chip>
              <Chip>Full-Stack</Chip>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <ClayButton to="/contactus">Hire Developer</ClayButton>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div style={reveal(in1, 0.15)}>
            <ImagePanel
              src={devImg1}
              alt="Hire Developer"
              tag="Dedicated Team"
              side="right"
            />
          </div>
        </div>

        {/* ================= SECTION 2 ================= */}
        <div ref={r2} className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <div className="order-2 lg:order-1" style={reveal(in2, 0.15)}>
            <ImagePanel
              src={devImg2}
              alt="Hire UI UX Designer"
              tag="User-Centered Design"
              side="left"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div
            className="order-1 lg:order-2 text-left lg:text-right flex flex-col items-start lg:items-end"
            style={reveal(in2)}
          >
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
              Hire UI/UX{" "}
              <span className="bg-linear-to-r from-[#B7F63B] to-white bg-clip-text text-transparent">
                Designers
              </span>
            </h2>

            <p className="mt-6 text-[#A3A3A3] text-lg leading-relaxed max-w-xl">
              We provide professional UI/UX design services focused on creating intuitive,
              user-friendly, and visually engaging interfaces for websites and mobile
              applications. Our design process combines user research, usability testing,
              and modern design principles to improve user experience, increase engagement,
              and boost conversions for your digital products.
            </p>

            {/* skill chips */}
            <div className="mt-8 flex flex-wrap gap-4 lg:justify-end">
              <Chip>User Research</Chip>
              <Chip>Usability Testing</Chip>
              <Chip>Modern Design</Chip>
            </div>

            {/* CTA */}
            <div className="mt-10">
              <ClayButton to="/contactus">Get Started</ClayButton>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Developer;