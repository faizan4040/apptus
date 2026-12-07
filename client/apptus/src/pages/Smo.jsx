import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaBoxOpen, FaShareAlt, FaBullhorn, FaLaptopCode, FaUsers, FaRocket,
  FaCheck, FaFacebookF, FaInstagram, FaLinkedinIn,
} from "react-icons/fa";
import seo from "../assets/images/seo.jpg";
import Social_Media from "../assets/images/Social_Media.jpg";
import SeoProgressSection from "./SeoProgressSection";
import SmoPricingSection from "./SmoPricingSection";

const CONTACT_LINK = "/contact";

// Banner menu and social links: change the paths to match your site
const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service", href: "/smo", active: true },
  { label: "Contact", href: CONTACT_LINK },
];
const SOCIAL = [
  { label: "Facebook", href: "#", icon: FaFacebookF },
  { label: "Instagram", href: "#", icon: FaInstagram },
  { label: "LinkedIn", href: "#", icon: FaLinkedinIn },
];

const slides = [
  { a: "Social media", b: "optimization", text: "We turn your social profiles into marketing tools that drive engagement, increase visibility and boost conversions." },
  { a: "Profiles people", b: "remember", text: "Visually strong, well-organized profiles that make a lasting first impression on every visitor." },
  { a: "Engagement", b: "that grows", text: "Content, community and campaigns planned together so your audience keeps coming back." },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const focusAreas = [
  "Strategy", "Content creation", "SEO optimization",
  "UI / UX design", "Analytics", "Email marketing",
];

const missionPoints = [
  "Deliver innovative and engaging strategies",
  "Help brands connect with their audiences",
  "Drive measurable results",
  "Lead to sustainable growth",
  "Empower businesses",
  "Build a strong online presence",
];

const visionPoints = [
  "Set new standards in digital engagement",
  "Create powerful brand storytelling",
  "Deliver positive digital experiences",
  "Inspire meaningful connections",
  "Drive consistent success",
];

const services = [
  { icon: FaBoxOpen, title: "Product management", desc: "We streamline your product's online journey: strategy, positioning and performance monitoring, so your offers reach the right audience." },
  { icon: FaShareAlt, title: "Social media marketing", desc: "Engaging content, managed profiles and a growing community across Facebook, Instagram, LinkedIn and more." },
  { icon: FaBullhorn, title: "Advertising", desc: "Targeted ads on Google, Facebook and LinkedIn that put your brand in front of likely customers." },
  { icon: FaLaptopCode, title: "Digital marketing", desc: "SEO, content marketing, email marketing and paid campaigns that raise brand awareness." },
  { icon: FaUsers, title: "Online collaboration", desc: "Partnerships with influencers, partners and communities for greater reach and engagement." },
  { icon: FaRocket, title: "Platform boosting", desc: "Profile optimization and engagement work that increases followers, visibility and brand trust." },
];

const reveal = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.5 },
};

const Heading = ({ title, text, dark }) => (
  <div className="text-center mb-14">
    <h2 className={`text-4xl md:text-5xl font-extrabold ${dark ? "text-white" : "text-[#080908]"}`}>{title}</h2>
    {text && (
      <p className={`mt-4 max-w-2xl mx-auto leading-relaxed ${dark ? "text-[#A3A3A3]" : "text-[#5c6057]"}`}>{text}</p>
    )}
  </div>
);

const Smo = () => {
  const [slide, setSlide] = useState(0);
  const [playing, setPlaying] = useState(true);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!playing || reduce) return;
    const t = setInterval(() => setSlide((n) => (n + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [playing, reduce]);

  const go = (n) => setSlide((n + slides.length) % slides.length);
  const current = slides[slide];

  return (
    <div className="w-full bg-white text-[#080908] overflow-x-hidden">
      {/* ============ HERO BANNER ============ */}
      <section className="relative pt-28 pb-12 overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[70%] h-72 rounded-full bg-[#B7F63B]/25 blur-3xl" />

        <div className="relative max-w-[1500px] mx-auto px-4 md:px-8">
          <div className="clay rounded-[3rem] md:rounded-[4rem] p-6 md:p-10 md:min-h-[500px]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <nav aria-label="Banner menu" className="clay-inset rounded-full p-2 flex items-center gap-1 overflow-x-auto max-w-full">
                {NAV.map((n) => (
                  <a
                    key={n.label}
                    href={n.href}
                    aria-current={n.active ? "page" : undefined}
                    className={`px-5 py-2.5 rounded-full text-sm md:text-base font-semibold whitespace-nowrap ${n.active ? "clay-lime" : "text-[#E5E5E5] hover:text-[#B7F63B]"}`}
                  >
                    {n.label}
                  </a>
                ))}
              </nav>
              <div className="flex gap-3">
                {SOCIAL.map(({ label, href, icon: Icon }) => (
                  <a key={label} href={href} aria-label={label} className="clay-round w-11 h-11 rounded-full grid place-items-center text-[#B7F63B] btn-press">
                    <Icon />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-10 items-center mt-8 lg:mt-4">
              <div className="flex flex-col justify-between min-h-[340px]">
                <motion.div key={slide} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <h1 className="text-5xl md:text-6xl font-extrabold leading-[0.98] mb-5">
                    {current.a}
                    <br />
                    <span className="text-[#B7F63B]">{current.b}</span>
                  </h1>
                  <p className="text-[#A3A3A3] text-base md:text-lg leading-relaxed max-w-lg mb-7">{current.text}</p>
                  <a href={CONTACT_LINK} className="clay-lime inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base btn-press">
                    Get started <Arrow />
                  </a>
                </motion.div>

                <div className="flex items-center gap-4 mt-8" role="group" aria-label="Slide controls">
                  <button type="button" onClick={() => go(slide - 1)} aria-label="Previous slide" className="clay-round w-12 h-12 rounded-full text-[#B7F63B] text-xl btn-press">‹</button>
                  <div className="flex items-center gap-3">
                    {slides.map((_, n) => (
                      <button
                        key={n} type="button" onClick={() => setSlide(n)} aria-label={`Go to slide ${n + 1}`}
                        aria-current={n === slide}
                        className={`h-3 rounded-full transition-all ${n === slide ? "w-12 bg-[#B7F63B]" : "w-3 bg-[#5c6057]"}`}
                      />
                    ))}
                  </div>
                  <button type="button" onClick={() => go(slide + 1)} aria-label="Next slide" className="clay-round w-12 h-12 rounded-full text-[#B7F63B] text-xl btn-press">›</button>
                </div>
              </div>

              <div className="clay-inset rounded-[2.5rem] p-3">
                <div className="relative rounded-[2rem] overflow-hidden">
                  <img src={Social_Media} alt="Social media marketing" className="w-full h-[260px] md:h-[380px] object-cover" />
                  <button
                    type="button" onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pause slideshow" : "Play slideshow"}
                    className="absolute bottom-4 right-4 bg-white text-[#080908] rounded-full px-5 py-2 text-sm font-semibold shadow-lg"
                  >
                    {playing ? "Pause" : "Play"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHAT WE COVER ============ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="clay rounded-[3rem] p-8 md:p-14 grid lg:grid-cols-3 gap-12 items-center">
            <ul className="space-y-4">
              {focusAreas.map((item) => (
                <li key={item} className="flex items-center gap-3 text-lg font-medium">
                  <span className="clay-lime w-7 h-7 rounded-full grid place-items-center shrink-0">
                    <FaCheck className="text-xs" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-snug">
                Social media profiles people want to follow
              </h2>
              <p className="text-[#A3A3A3] mb-6 leading-relaxed">
                At Apptus Technology we turn ordinary profiles into engaging, well-organized
                pages: strong visuals, a clear message and a strategy behind every post.
              </p>
              <a href="#services" className="clay-lime inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold btn-press">
                Explore services <Arrow />
              </a>
            </div>

            <div className="clay rounded-[2rem] p-3">
              <img src={Social_Media} alt="Social media brand identity" className="w-full h-56 object-cover rounded-[1.5rem]" />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">Build a strong brand identity</h3>
                <p className="text-sm text-[#A3A3A3]">Strengthen your digital presence with modern marketing that feels consistent on every platform.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MISSION AND VISION (black) ============ */}
      <section className="dk py-24 bg-[#080908] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div {...reveal} className="clay rounded-[3rem] p-3">
              <img src={seo} alt="Engaging social media results" className="w-full h-[320px] md:h-[400px] object-cover rounded-[2.4rem]" />
            </motion.div>

            <motion.div {...reveal}>
              <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">
                Engaging more, with results you can see
              </h2>
              <p className="text-[#A3A3A3] text-lg leading-relaxed">
                Social media is more than posting content. It is about building real connections
                and delivering results that support long-term business growth.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { title: "Our mission", points: missionPoints },
              { title: "Our vision", points: visionPoints },
            ].map((block) => (
              <div key={block.title} className="clay rounded-[2.5rem] p-8 md:p-10">
                <h3 className="text-2xl font-bold mb-6">{block.title}</h3>
                <ul className="space-y-3">
                  {block.points.map((p) => (
                    <li key={p} className="flex gap-3 text-[#E5E5E5]">
                      <FaCheck className="text-[#B7F63B] mt-1 shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PROGRESS (your own component) ============ */}
      <section className="py-24">
        <SeoProgressSection />
      </section>

      {/* ============ SERVICES (black) ============ */}
      <section id="services" className="dk scroll-mt-24 py-24 bg-[#080908] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <Heading dark title="Our social media services" text="Services designed to grow your brand presence, boost engagement and deliver measurable success across platforms." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div key={s.title} {...reveal} transition={{ duration: 0.5, delay: i * 0.05 }} className="clay rounded-[2rem] p-8 hover-lift">
                  <span className="clay-lime w-14 h-14 rounded-full grid place-items-center mb-6">
                    <Icon className="text-xl" />
                  </span>
                  <h3 className="text-xl font-bold mb-2">{s.title}</h3>
                  <p className="text-[#A3A3A3] text-sm leading-relaxed">{s.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ PRICING (your own component) ============ */}
      <SmoPricingSection />

      {/* ============ STYLES ============ */}
      <style>{`
        html { scroll-behavior: smooth; }

        /* White page, black cards */
        .clay {
          background: #1A1D18;
          color: #fff;
          box-shadow:
            14px 14px 30px rgba(8,9,8,.3),
            -8px -8px 22px rgba(255,255,255,.9),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-inset {
          background: #131512;
          box-shadow: inset 6px 6px 12px rgba(0,0,0,.6), inset -4px -4px 10px rgba(255,255,255,.04);
        }
        .clay-round {
          background: #1A1D18;
          box-shadow: 6px 6px 14px rgba(0,0,0,.55), -3px -3px 10px rgba(255,255,255,.04), inset 2px 2px 4px rgba(255,255,255,.06);
        }
        .dk .clay {
          box-shadow:
            14px 14px 30px rgba(0,0,0,.65),
            -8px -8px 22px rgba(255,255,255,.035),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .dk .clay-lime {
          box-shadow:
            8px 8px 18px rgba(0,0,0,.55),
            0 0 24px rgba(183,246,59,.18),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }
        .clay-lime {
          background: #B7F63B;
          color: #080908;
          box-shadow:
            8px 8px 18px rgba(8,9,8,.25),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }

        .btn-press { transition: transform .2s; }
        .btn-press:hover { transform: translateY(-3px); }
        .btn-press:active { transform: translateY(2px); }
        .hover-lift { transition: transform .3s; }
        .hover-lift:hover { transform: translateY(-6px); }

        a:focus-visible, button:focus-visible { outline: 2px solid #080908; outline-offset: 3px; }
        .dk a:focus-visible, .dk button:focus-visible { outline-color: #B7F63B; }
        .clay a:focus-visible, .clay button:focus-visible { outline-color: #B7F63B; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .btn-press, .hover-lift { transition: none; }
        }
      `}</style>
    </div>
  );
};

export default Smo;