import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  FaSearch, FaMapMarkerAlt, FaShoppingCart, FaCogs, FaLink, FaChartLine,
  FaPenNib, FaStar, FaBullhorn, FaCheck, FaTwitter, FaInstagram, FaDribbble,
} from "react-icons/fa";
import seo from "../assets/images/seo.jpg";
import SemFaqSection from "./SemFaqSection";

const CONTACT_LINK = "/contact";

// Banner menu and social links: change the paths to match your site
const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Service", href: "/seo", active: true },
  { label: "Contact", href: CONTACT_LINK },
];
const SOCIAL = [
  { label: "Twitter", href: "#", icon: FaTwitter },
  { label: "Instagram", href: "#", icon: FaInstagram },
  { label: "Dribbble", href: "#", icon: FaDribbble },
];

const slides = [
  { a: "Rank higher", b: "on Google", text: "Search campaigns that bring qualified visitors to your website, with clear monthly numbers." },
  { a: "Local", b: "SEO", text: "Show up in your city's searches with an optimized Google Business Profile and local pages." },
  { a: "Content that", b: "converts", text: "Blogs, landing pages and on-page fixes written to attract search traffic and turn it into leads." },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

// Sample numbers: replace with your real client results
const stats = [
  ["+120%", "Organic traffic"],
  ["Top 10", "Keyword rankings"],
  ["3x", "Qualified leads"],
];

const focusAreas = [
  "Keyword strategy", "On-page optimization", "Technical SEO",
  "Local SEO", "Link building", "Monthly reporting",
];

const services = [
  { icon: FaSearch, title: "Enterprise SEO", desc: "Scalable SEO for large sites: competitive keywords, advanced technical fixes and multi-location targeting." },
  { icon: FaMapMarkerAlt, title: "Local SEO", desc: "Rank in your city with an optimized Google Business Profile, local citations and geo-targeted pages." },
  { icon: FaShoppingCart, title: "E-commerce SEO", desc: "Product page optimization, structured data and clean site structure to turn searches into orders." },
  { icon: FaCogs, title: "Technical SEO", desc: "Faster loading, mobile friendliness, crawlability and indexing fixes that search engines reward." },
  { icon: FaLink, title: "Off-page SEO", desc: "Authority building through quality backlinks, guest posts and digital PR." },
  { icon: FaChartLine, title: "Conversion optimization", desc: "Landing page testing and user behavior analysis to turn more visitors into leads and sales." },
];

const process = [
  { title: "Audit", desc: "We review your site's technical health, content and competitors to find what holds your rankings back." },
  { title: "Strategy", desc: "We pick the keywords and pages worth targeting, and set a clear plan with monthly goals." },
  { title: "Optimize", desc: "We fix technical issues, improve content and build links, starting with the biggest gains." },
  { title: "Report", desc: "You get a monthly report on rankings, traffic and leads, plus the next steps." },
];

const benefits = [
  { icon: FaChartLine, title: "Smarter keyword research", desc: "AI tools surface search topics and questions your customers actually use." },
  { icon: FaPenNib, title: "Better content", desc: "Content briefs and optimization guided by what already ranks, reviewed by our editors." },
  { icon: FaCogs, title: "Faster technical audits", desc: "Automated crawls catch broken links, slow pages and indexing errors early." },
  { icon: FaStar, title: "Review management", desc: "Collect positive reviews and respond to feedback to build trust on Google and social." },
  { icon: FaBullhorn, title: "Google Ads support", desc: "PPC campaigns that bring traffic while your organic rankings grow." },
  { icon: FaLink, title: "Content marketing", desc: "Blogs, infographics and video made to attract, inform and convert." },
];

const plans = [
  {
    title: "Basic", price: "₹12,000",
    features: ["Keyword research and analysis", "On-page SEO optimization", "Google Business Profile setup", "Basic link building", "Website audit", "Monthly performance report"],
  },
  {
    title: "Standard", price: "₹20,000", popular: true,
    features: ["Everything in Basic", "Advanced keyword targeting", "Content optimization", "Technical SEO", "Local and national SEO", "Competitor analysis", "Monthly report with insights"],
  },
  {
    title: "Premium", price: "₹35,000",
    features: ["Everything in Standard", "Custom SEO strategy", "Advanced link building and outreach", "Conversion rate optimization", "Content marketing and blogging", "Review and reputation management"],
  },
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

const Seo = () => {
  const [url, setUrl] = useState("");
  const [phone, setPhone] = useState("");
  const [sent, setSent] = useState(false);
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

  const onSubmit = (e) => {
    e.preventDefault();
    // TODO: send { url, phone } to your backend or email service
    setSent(true);
  };

  return (
    <div className="w-full bg-white text-[#080908] overflow-x-hidden">
      {/* ============ HERO BANNER ============ */}
      <section className="relative pt-28 pb-12 overflow-hidden">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[70%] h-72 rounded-full bg-[#B7F63B]/25 blur-3xl" />

        <div className="relative max-w-[1500px] mx-auto px-4 md:px-8">
          <div className="clay rounded-[3rem] md:rounded-[4rem] p-6 md:p-10 md:min-h-[590px]">
            {/* Top bar: menu + social */}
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
              {/* Left: slide text */}
              <div className="flex flex-col justify-between min-h-[340px]">
                <motion.div key={slide} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                  <h1 className="text-5xl md:text-6xl font-extrabold leading-[0.98] mb-5">
                    {current.a}
                    <br />
                    <span className="text-[#B7F63B]">{current.b}</span>
                  </h1>
                  <p className="text-[#A3A3A3] text-base md:text-lg leading-relaxed max-w-lg mb-7">{current.text}</p>
                  <a href="#audit" className="clay-lime inline-flex items-center gap-2 px-8 py-4 rounded-full font-bold text-base btn-press">
                    Get a free audit <Arrow />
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

              {/* Right: media frame */}
              <div className="clay-inset rounded-[2.5rem] p-3">
                <div className="relative rounded-[2rem] overflow-hidden">
                  <img src={seo} alt="SEO dashboard and search analytics" className="w-full h-[260px] md:h-[380px] object-cover" />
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

          {/* Stats */}
          <div className="mt-10 grid grid-cols-3 gap-4 sm:gap-6">
            {stats.map(([n, l]) => (
              <div key={l} className="clay rounded-[1.5rem] p-4 sm:p-6">
                <p className="text-2xl sm:text-4xl font-extrabold text-[#B7F63B]">{n}</p>
                <p className="text-[#A3A3A3] text-xs sm:text-sm mt-1">{l}</p>
              </div>
            ))}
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
                One team for rankings, content and reporting
              </h2>
              <p className="text-[#A3A3A3] mb-6 leading-relaxed">
                Search, content and social work best when they are planned together. We handle all
                three so your messages and results stay consistent.
              </p>
              <a href={CONTACT_LINK} className="clay-lime inline-flex items-center gap-2 px-7 py-3 rounded-full font-bold btn-press">
                Talk to our team <Arrow />
              </a>
            </div>

            <div className="clay rounded-[2rem] p-3">
              <img src={seo} alt="Search ranking report" className="w-full h-56 object-cover rounded-[1.5rem]" />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">Build a stronger brand online</h3>
                <p className="text-sm text-[#A3A3A3]">Show up where your customers search, with a site that is easy to find and easy to trust.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="dk py-24 bg-[#080908] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <Heading dark title="Our SEO services" text="Data-driven strategies that increase visibility, bring in qualified traffic and show measurable growth." />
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

      {/* ============ PROCESS ============ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <Heading title="How we work" text="A simple four-step process, repeated every month." />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p, i) => (
              <li key={p.title} className="clay rounded-[2rem] p-7">
                <span className="clay-lime w-11 h-11 rounded-full grid place-items-center font-extrabold mb-5">{i + 1}</span>
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-[#A3A3A3] text-sm leading-relaxed">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ FREE AUDIT ============ */}
      <section id="audit" className="dk py-24 relative overflow-hidden bg-[#080908] text-white">
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#B7F63B]/10 blur-3xl" />
        <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-5">
              Find out what is holding your website back
            </h2>
            <p className="text-[#A3A3A3] text-lg leading-relaxed max-w-lg">
              Share your website and phone number. We will review your SEO, technical health,
              user experience and loading speed, then call you with the biggest opportunities.
            </p>
          </div>

          <form onSubmit={onSubmit} className="clay rounded-[2.5rem] p-8 md:p-10">
            {sent ? (
              <div className="text-center py-8" role="status">
                <span className="clay-lime w-14 h-14 rounded-full grid place-items-center mx-auto mb-4"><FaCheck /></span>
                <h3 className="text-2xl font-bold mb-2">Request received</h3>
                <p className="text-[#A3A3A3]">We will contact you on {phone} with your audit.</p>
              </div>
            ) : (
              <>
                <label className="block mb-5">
                  <span className="text-sm text-[#A3A3A3] mb-2 block">Website URL</span>
                  <input
                    type="url" required value={url} onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://yourwebsite.com" className="clay-input"
                  />
                </label>
                <label className="block mb-7">
                  <span className="text-sm text-[#A3A3A3] mb-2 block">Phone number</span>
                  <input
                    type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210" className="clay-input"
                  />
                </label>
                <button type="submit" className="clay-lime w-full py-3.5 rounded-full font-bold btn-press">
                  Get my free audit
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      {/* ============ AI BENEFITS ============ */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <Heading title="Benefits of AI-assisted SEO" text="We use AI tools to work faster on research and audits, and our specialists make the decisions." />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.title} className="clay rounded-[2rem] p-8 hover-lift">
                  <span className="clay-lime w-12 h-12 rounded-full grid place-items-center mb-5">
                    <Icon />
                  </span>
                  <h3 className="text-lg font-bold mb-2">{b.title}</h3>
                  <p className="text-[#A3A3A3] text-sm leading-relaxed">{b.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section id="plans" className="dk py-24 bg-[#080908] text-white">
        <div className="max-w-7xl mx-auto px-6">
          <Heading dark title="Affordable SEO packages" text="Monthly plans for businesses at every stage. Pick one now and change it as you grow." />
          <div className="grid md:grid-cols-3 gap-10 items-stretch">
            {plans.map((plan) => (
              <div key={plan.title} className={`relative flex flex-col rounded-[2.5rem] p-9 ${plan.popular ? "clay-lime-card" : "clay"}`}>
                {plan.popular && (
                  <span className="clay-lime absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-sm font-bold">
                    Most popular
                  </span>
                )}
                <h3 className="text-2xl font-bold mb-3">{plan.title}</h3>
                <p className="text-5xl font-extrabold text-[#B7F63B] mb-1">{plan.price}</p>
                <p className="text-[#A3A3A3] mb-7">per month</p>
                <ul className="space-y-3 text-sm mb-9 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-3 text-[#E5E5E5]">
                      <FaCheck className="text-[#B7F63B] mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={CONTACT_LINK}
                  className={`${plan.popular ? "clay-lime" : "clay"} text-center py-3.5 rounded-full font-bold btn-press`}
                >
                  Choose {plan.title}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (white section) */}
      <SemFaqSection />

      {/* ============ STYLES ============ */}
      <style>{`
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
        .dk .clay-lime-card {
          box-shadow:
            14px 14px 30px rgba(0,0,0,.65),
            0 0 40px rgba(183,246,59,.15),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-lime {
          background: #B7F63B;
          color: #080908;
          box-shadow:
            8px 8px 18px rgba(8,9,8,.25),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }
        .clay-lime-card {
          background: #1A1D18;
          color: #fff;
          outline: 2px solid #B7F63B;
          box-shadow:
            14px 14px 30px rgba(8,9,8,.3),
            -8px -8px 22px rgba(255,255,255,.9),
            0 0 40px rgba(183,246,59,.3),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-input {
          width: 100%;
          padding: 14px 18px;
          border-radius: 999px;
          background: #131512;
          color: #fff;
          box-shadow: inset 5px 5px 10px rgba(0,0,0,.6), inset -4px -4px 8px rgba(255,255,255,.04);
        }
        .clay-input::placeholder { color: #6b6f66; }
        .clay-input:focus { outline: 2px solid #B7F63B; outline-offset: 2px; }

        .btn-press { transition: transform .2s; }
        .btn-press:hover { transform: translateY(-3px); }
        .btn-press:active { transform: translateY(2px); }
        .hover-lift { transition: transform .3s; }
        .hover-lift:hover { transform: translateY(-6px); }

        a:focus-visible, button:focus-visible { outline: 2px solid #080908; outline-offset: 3px; }
        .dk a:focus-visible, .dk button:focus-visible { outline-color: #B7F63B; }
        .clay a:focus-visible, .clay button:focus-visible,
        .clay-lime-card a:focus-visible { outline-color: #B7F63B; }
        @media (prefers-reduced-motion: reduce) {
          .btn-press, .hover-lift { transition: none; }
        }
      `}</style>
    </div>
  );
};

export default Seo;