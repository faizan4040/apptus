import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { FaTwitter, FaInstagram, FaDribbble } from "react-icons/fa";

import uiux_1 from "../assets/images/uiux_1.gif";
import uiux_2 from "../assets/videos/uiux_2.mp4";
import uiux_4 from "../assets/videos/uiux_4.mp4";

// FIX: `poster_img` define hi nahi tha, isi se ReferenceError aata tha aur screen white ho jati thi.
// Video load hone se pehle / fail hone par ye image dikhegi.
const poster_img = uiux_1;

const START_LINK = "/contact";
const NAV = [
  ["Home", "/"],
  ["About", "/about"],
  ["Service", "/services"],
  ["Contact", "/contact"],
];
const SOCIALS = [
  { Icon: FaTwitter, href: "https://twitter.com/", label: "Twitter" },
  { Icon: FaInstagram, href: "https://instagram.com/", label: "Instagram" },
  { Icon: FaDribbble, href: "https://dribbble.com/", label: "Dribbble" },
];

const slides = [
  {
    title: "UI/UX",
    highlight: "design",
    desc: "We craft intuitive, user-centric experiences that turn visitors into customers.",
    image: uiux_1,
    alt: "UI/UX design preview, animated",
  },
  {
    type: "video",
    title: "App",
    highlight: "design",
    desc: "High-performance mobile app interfaces, designed with pixel-perfect precision.",
    src: uiux_2,
    poster: poster_img,
    alt: "Mobile app design preview",
  },
  {
    type: "video",
    title: "Motion",
    highlight: "design",
    desc: "Animated product demos and brand videos that explain your idea in seconds.",
    src: uiux_4,
    poster: poster_img,
    alt: "Motion design preview",
    duration: 10000, // video slide zyada der rukti hai (ms)
  },
];

// Video slide: muted autoplay loop, play/pause aur sound ke buttons ke saath
function VideoSlide({ slide, reduce }) {
  const ref = useRef(null);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  // React `muted` attribute DOM pe reliably set nahi karta, isliye ref se set karo
  useEffect(() => {
    const v = ref.current;
    if (v) v.muted = muted;
  }, [muted]);

  // Mount par muted force karke autoplay try karo
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    v.muted = true;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => setPlaying(false));
  }, [reduce]);

  if (failed) {
    return (
      <img
        src={slide.poster}
        alt={slide.alt}
        className="absolute inset-0 w-full h-full object-cover"
      />
    );
  }

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video
        ref={ref}
        src={slide.src}
        poster={slide.poster}
        className="absolute inset-0 w-full h-full object-cover"
        muted
        loop
        playsInline
        preload="auto"
        aria-label={slide.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={(e) => {
          console.error("Video error:", e.currentTarget.error);
          setFailed(true);
        }}
      />
      <div className="absolute bottom-3 right-3 flex gap-2">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          className="clay rounded-full px-4 py-2 text-xs font-semibold"
        >
          {playing ? "Pause" : "Play"}
        </button>
        <button
          type="button"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          className="clay rounded-full px-4 py-2 text-xs font-semibold"
        >
          {muted ? "Sound off" : "Sound on"}
        </button>
      </div>
    </>
  );
}

export default function DesignBanner() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = (i) => setIndex((i + slides.length) % slides.length);

  useEffect(() => {
    if (paused || reduce) return;
    const timer = setTimeout(
      () => setIndex((p) => (p + 1) % slides.length),
      slides[index].duration || 4500
    );
    return () => clearTimeout(timer);
  }, [index, paused, reduce]);

  const slide = slides[index];
  const dur = reduce ? 0 : 0.6;

  return (
    <section
      className="relative bg-white text-[#080908] pt-24 pb-14 md:pt-30 md:pb-20 px-4 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Design services"
    >
      <div className="absolute top-0 left-1/4 w-[34rem] h-[34rem] rounded-full bg-[#B7F63B]/25 blur-3xl" />

      <div className="relative w-[95%] max-w-[1600px] mx-auto clay-hero text-white rounded-[3rem] p-6 sm:p-9 md:p-11">
        {/* Top nav */}
        <nav className="flex flex-wrap items-center justify-between gap-4 mb-8" aria-label="Design page">
          <ul className="clay-inset rounded-full p-1.5 flex flex-wrap gap-1">
            {NAV.map(([label, href], i) => (
              <li key={label}>
                <a
                  href={href}
                  className={`block px-5 py-2 rounded-full text-sm font-semibold transition-colors ${
                    i === 0 ? "clay-lime" : "text-[#A3A3A3] hover:text-white"
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex gap-3">
            {SOCIALS.map(({ Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={reduce ? undefined : { scale: 1.12, rotate: 8 }}
                className="clay w-10 h-10 rounded-full grid place-items-center text-[#B7F63B]"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </nav>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT CONTENT */}
          <div className="min-h-72 flex flex-col justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: reduce ? 0 : 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -30 }}
                transition={{ duration: dur }}
                aria-live="polite"
              >
                <h1 className="text-5xl sm:text-6xl lg:text-6xl font-extrabold leading-[1.05]">
                  {slide.title}
                  <br />
                  <span className="text-[#B7F63B]">{slide.highlight}</span>
                </h1>
                <p className="text-[#A3A3A3] mt-4 text-lg leading-relaxed max-w-md">{slide.desc}</p>
                <a
                  href={START_LINK}
                  className="clay-lime mt-6 inline-flex items-center gap-2 px-9 py-3.5 rounded-full font-bold btn-press"
                >
                  Start a project
                </a>
              </motion.div>
            </AnimatePresence>

            {/* Slider controls */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => go(index - 1)}
                aria-label="Previous slide"
                className="clay w-11 h-11 rounded-full grid place-items-center text-[#B7F63B] text-lg btn-press"
              >
                ‹
              </button>
              <div className="flex items-center gap-2" role="tablist" aria-label="Choose slide">
                {slides.map((s, i) => (
                  <button
                    key={`${s.title}-${i}`}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Go to slide ${i + 1}: ${s.title} ${s.highlight}`}
                    onClick={() => go(i)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      i === index ? "w-10 bg-[#B7F63B]" : "w-3 bg-[#A3A3A3]/40 hover:bg-[#A3A3A3]"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() => go(index + 1)}
                aria-label="Next slide"
                className="clay w-11 h-11 rounded-full grid place-items-center text-[#B7F63B] text-lg btn-press"
              >
                ›
              </button>
            </div>
          </div>

          {/* RIGHT IMAGE / VIDEO */}
          <div className="clay-inset rounded-[2.5rem] p-3 h-[280px] sm:h-[360px] md:h-[420px]">
            <div className="relative w-full h-full overflow-hidden rounded-[2rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: reduce ? 1 : 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: reduce ? 1 : 1.05 }}
                  transition={{ duration: reduce ? 0 : 0.7 }}
                  className="absolute inset-0"
                >
                  {slide.type === "video" ? (
                    <VideoSlide slide={slide} reduce={reduce} />
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .clay-hero {
          background: #1A1D18;
          box-shadow:
            18px 18px 40px rgba(8,9,8,.28),
            -10px -10px 28px rgba(255,255,255,.9),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -8px -8px 16px rgba(0,0,0,.5);
        }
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
        .clay-inset {
          background: #0f110e;
          box-shadow:
            inset 6px 6px 12px rgba(0,0,0,.7),
            inset -4px -4px 10px rgba(255,255,255,.04);
        }
        .btn-press { transition: transform .2s; }
        .btn-press:hover { transform: translateY(-3px); }
        .btn-press:active { transform: translateY(2px); }
        a:focus-visible, button:focus-visible { outline: 2px solid #B7F63B; outline-offset: 3px; }
      `}</style>
    </section>
  );
}