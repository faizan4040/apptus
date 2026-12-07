import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import DiscoverGemsSection from "./DiscoverGemsSection";
import DesignBanner from "./DesignBanner";

import uiux_1 from "../assets/images/uiux_1.gif";
import uiux_5 from "../assets/videos/uiux_5.mp4";
import designer from "../assets/images/designer.jpg";
// Videos `assets/videos/` se aate hain
import uiux_3 from "../assets/videos/uiux_3.mp4";

import { FaPenNib, FaLaptopCode, FaMobileAlt, FaBullhorn } from "react-icons/fa";

/* Palette: bg #080908 | lime #B7F63B | white #FFFFFF | grey #A3A3A3 | surface #1A1D18 */

// Buttons ke links, apne routes ke hisaab se badlo
const CASE_STUDY_LINK = "/portfolio";
const CONTACT_LINK = "/contact";

// Sample numbers hain: apne real results se badal dena
const stats = [
  ["+42%", "Conversion rate"],
  ["3x", "Engagement"],
  ["90%", "Retention"],
];

const services = [
  {
    title: "Logo Design",
    desc: "Unique, memorable logos that define your brand identity.",
    icon: FaPenNib,
    back: "Brand-first logo systems built on strategy and research.",
  },
  {
    title: "Web Design",
    desc: "High-quality, responsive websites focused on UI and UX.",
    icon: FaLaptopCode,
    back: "Conversion-focused layouts that use modern UX patterns.",
  },
  {
    title: "Mobile App Design",
    desc: "Intuitive mobile interfaces that keep users engaged.",
    icon: FaMobileAlt,
    back: "iOS and Android UI systems with smooth, simple flows.",
  },
  {
    title: "Digital Marketing",
    desc: "Creative campaigns that drive real results.",
    icon: FaBullhorn,
    back: "Performance-driven visuals and brand storytelling.",
  },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

// NEW: Video tile. Muted loop, sirf screen par dikhne par chalta hai, play/pause button ke saath.
// Video load na ho to poster image dikhti hai.
const VideoTile = ({ src, poster, alt }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  // Muted DOM pe force set karo (React ka muted attribute kai browsers mein reliable nahi)
  useEffect(() => {
    if (ref.current) ref.current.muted = true;
  }, []);

  // Screen par aaye to play, bahar jaye to pause
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.4 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce, failed]);

  if (failed) {
    return <img src={poster} alt={alt} className="w-full h-full object-cover rounded-[1.5rem]" />;
  }

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className="relative w-full h-full overflow-hidden rounded-[1.5rem]">
      <video
        ref={ref}
        src={src}
        poster={poster}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={(e) => {
          console.error("Video error:", e.currentTarget.error);
          setFailed(true);
        }}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause video" : "Play video"}
        className="clay absolute bottom-3 right-3 rounded-full px-4 py-2 text-xs font-semibold text-white"
      >
        {playing ? "Pause" : "Play"}
      </button>
    </div>
  );
};

// Flip card: desktop par hover se, touch/keyboard par click/Enter se palatta hai
const FlipCard = ({ item }) => {
  const [flipped, setFlipped] = useState(false);
  const Icon = item.icon;

  const onClick = () => {
    // Desktop par hover already kaam karta hai, isliye toggle sirf touch devices par
    if (window.matchMedia("(hover: none)").matches) setFlipped((f) => !f);
  };

  return (
    <div className={`flip h-[300px] ${flipped ? "is-flipped" : ""}`}>
      <div className="flip-inner">
        {/* FRONT */}
        <button
          type="button"
          onClick={onClick}
          aria-label={`${item.title}: ${item.desc} Tap to see more.`}
          className="flip-face clay rounded-[2rem] p-7 flex flex-col items-center justify-center text-center"
        >
          <span className="clay-lime w-16 h-16 rounded-full grid place-items-center mb-5">
            <Icon className="text-2xl" />
          </span>
          <h3 className="font-bold text-xl mb-2">{item.title}</h3>
          <p className="text-[#A3A3A3] text-sm leading-relaxed">{item.desc}</p>
        </button>

        {/* BACK */}
        <div className="flip-face flip-back clay-lime rounded-[2rem] p-7 flex flex-col items-center justify-center text-center">
          <h4 className="font-extrabold text-xl mb-3">{item.title}</h4>
          <p className="text-sm leading-relaxed mb-6">{item.back}</p>
          <a
            href={CONTACT_LINK}
            tabIndex={flipped ? 0 : -1}
            className="bg-[#080908] text-white px-6 py-2.5 rounded-full text-sm font-semibold inline-flex items-center gap-2 btn-press"
          >
            Start a project <Arrow />
          </a>
        </div>
      </div>
    </div>
  );
};

const Design = () => {
  return (
    <div className="w-full bg-[#080908] text-white overflow-x-hidden">
      {/* HERO */}
      <DesignBanner />

      {/* ============ CASE STUDY (black) ============ */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#B7F63B]/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="clay-lime inline-block text-sm font-bold px-4 py-2 rounded-full mb-6">
              UI/UX case study
            </span>

            <h2 className="text-4xl lg:text-6xl font-extrabold leading-[1.08] mb-6">
              Designing experiences users love and that convert
            </h2>

            <p className="text-[#A3A3A3] text-lg leading-relaxed max-w-xl">
              We design data-driven, conversion-focused UI/UX that reduces friction and
              increases engagement.
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-10">
              {stats.map(([n, l]) => (
                <div key={l} className="clay rounded-[1.5rem] p-4 sm:p-5">
                  <p className="text-2xl sm:text-3xl font-extrabold text-[#B7F63B]">{n}</p>
                  <p className="text-[#A3A3A3] text-xs sm:text-sm mt-1">{l}</p>
                </div>
              ))}
            </div>

            <a
              href={CASE_STUDY_LINK}
              className="clay-lime mt-10 inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold btn-press"
            >
              View case study <Arrow />
            </a>
          </div>

          {/* Media: 2 VIDEO (lamba + upar wala) + 1 chhota image */}
          <div className="grid grid-cols-2 grid-rows-2 gap-5 h-[420px] sm:h-[540px]">
            <div className="clay rounded-[2rem] p-2 row-span-2">
              <VideoTile src={uiux_3} poster={uiux_1} alt="UI/UX case study video" />
            </div>
            <div className="clay rounded-[2rem] p-2">
              <VideoTile src={uiux_5} poster={uiux_1} alt="UI/UX screen design video" />
            </div>
            <div className="clay rounded-[2rem] p-2">
              <img src={uiux_1} alt="UI/UX design preview, animated" className="w-full h-full object-cover rounded-[1.5rem]" />
            </div>
          </div>
        </div>
      </section>

      {/* ============ HOW CAN WE HELP (white) ============ */}
      <section className="light bg-white text-[#080908] py-28">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="clay rounded-[3rem] p-3">
            <img
              src={designer}
              alt="Our designer at work"
              className="w-full h-[420px] object-cover rounded-[2.4rem]"
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
              How can we help you?
            </h2>
            <p className="text-[#5c6057] text-lg leading-relaxed mb-10 max-w-lg">
              Our team of expert designers, developers and consultants is here to support you at
              every stage of your digital journey. Whether you&apos;re building from scratch or
              scaling an existing platform, we provide the right solutions to help your business
              grow faster and smarter in a competitive market.
            </p>
            <a
              href={CONTACT_LINK}
              className="clay-lime inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold btn-press"
            >
              Get help <Arrow />
            </a>
          </div>
        </div>
      </section>

      {/* Aapka alag component: iske colors alag se update karne honge */}
      <DiscoverGemsSection />

      {/* ============ SERVICES (black) ============ */}
      <section className="py-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold">Our services</h2>
            <p className="mt-4 text-[#A3A3A3] max-w-xl mx-auto">
              Design that supports every part of your brand. Hover over a card, or tap it on your
              phone, to see how we work.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((item) => (
              <FlipCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* ============ STYLES ============ */}
      <style>{`
        .clay {
          background: #1A1D18;
          box-shadow:
            14px 14px 30px rgba(0,0,0,.65),
            -8px -8px 22px rgba(255,255,255,.035),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-lime {
          background: #B7F63B;
          color: #080908;
          box-shadow:
            8px 8px 18px rgba(0,0,0,.55),
            0 0 24px rgba(183,246,59,.18),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }
        .light .clay {
          background: #F3F5EF;
          box-shadow:
            14px 14px 30px rgba(8,9,8,.14),
            -10px -10px 24px rgba(255,255,255,.95),
            inset 5px 5px 10px rgba(255,255,255,.95),
            inset -7px -7px 14px rgba(8,9,8,.07);
        }
        .light .clay-lime {
          box-shadow:
            8px 8px 18px rgba(8,9,8,.2),
            inset 4px 4px 8px rgba(255,255,255,.6),
            inset -5px -5px 10px rgba(90,130,0,.4);
        }

        .btn-press { transition: transform .2s; }
        .btn-press:hover { transform: translateY(-3px); }
        .btn-press:active { transform: translateY(2px); }

        /* Flip card */
        .flip { perspective: 1000px; }
        .flip-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform .7s cubic-bezier(.22,1,.36,1);
        }
        .flip.is-flipped .flip-inner { transform: rotateY(180deg); }
        @media (hover: hover) {
          .flip:hover .flip-inner { transform: rotateY(180deg); }
        }
        .flip-face {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .flip-back { transform: rotateY(180deg); }

        a:focus-visible, button:focus-visible { outline: 2px solid #B7F63B; outline-offset: 3px; }
        .light a:focus-visible, .light button:focus-visible { outline-color: #080908; }
        @media (prefers-reduced-motion: reduce) { .flip-inner { transition: none; } }
      `}</style>
    </div>
  );
};

export default Design;