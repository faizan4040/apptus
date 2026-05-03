import React, { useState, useEffect, useRef } from "react";

// ── Minimal animation hook (no framer-motion dependency assumed) ──
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

// ── Reusable reveal wrapper ──
function Reveal({ children, delay = 0, dir = "up", className = "" }) {
  const [ref, vis] = useInView();
  const translate = dir === "left" ? "translateX(-60px)" : dir === "right" ? "translateX(60px)" : "translateY(40px)";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : translate,
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ── Marquee ticker ──
function Ticker() {
  const items = ["Web Development", "UI/UX Design", "App Development", "Innovative Ideas", "Development Agency", "AI & GenAI", "Automation"];
  const repeated = [...items, ...items];
  return (
    <div className="overflow-hidden bg-[#b5f23d] py-3 border-y-2 border-black">
      <div className="flex gap-0 animate-marquee whitespace-nowrap">
        {repeated.map((item, i) => (
          <span key={i} className="flex items-center gap-4 text-black font-bold text-sm uppercase tracking-widest px-8">
            {item}
            <span className="text-black text-lg">✦</span>
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee { from { transform: translateX(0) } to { transform: translateX(-50%) } }
        .animate-marquee { animation: marquee 28s linear infinite; width: max-content; }
      `}</style>
    </div>
  );
}

// ── Nav ──
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = ["Home", "About Us", "Services", "Portfolio", "Blog", "Contact"];
  return (
     <></>
  );
}

// ── HERO ──
function Hero() {
  return (
    <section className="relative min-h-screen bg-black overflow-hidden flex items-center">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80"
          alt="team"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-black/40" />
      </div>

      {/* Decorative badge */}
      <div className="absolute top-32 right-8 md:right-24 w-28 h-28 md:w-36 md:h-36">
        <div className="relative w-full h-full">
          <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
            <defs>
              <path id="circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/>
            </defs>
            <text fontSize="10.5" fill="#b5f23d" fontWeight="bold" letterSpacing="3">
              <textPath href="#circle">SINCE 2001 · LEADING DIGITAL AGENCY ·</textPath>
            </text>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg className="w-8 h-8 text-[#b5f23d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10"/>
            </svg>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin-slow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}.animate-spin-slow{animation:spin-slow 18s linear infinite;}`}</style>



      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
  <Reveal dir="up" delay={0}>
    <p className="text-[#b5f23d] font-bold text-sm uppercase tracking-[0.3em] mb-6">Company Profile</p>
  </Reveal>

  <Reveal dir="up" delay={0.1}>
    <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.05]">
      Creating{" "}
      <span className="inline-block">
        <span className="text-black bg-[#b5f23d] px-3 py-1 rounded-[70px] leading-tight inline-block">
          brands
        </span>
      </span>

      {/* "and digital" + paragraph side by side */}
      <span className="flex items-center gap-8 mt-4">
        <span className="shrink-0">and digital</span>
        <p className="text-white/60 text-sm sm:text-base leading-relaxed font-normal max-w-xs hidden sm:block">
          We design exceptional brands, products, web apps, mobile apps, websites for startups and enterprises — turning complex ideas into powerful digital products.
        </p>
      </span>

      <span className="inline-block mt-4">
        <span className="text-black bg-[#b5f23d] px-3 py-1 rounded-[70px] leading-tight inline-block">
          solutions
        </span>
      </span>
    </h1>

    {/* paragraph visible only on mobile (hidden on sm+) */}
    <p className="text-white/60 text-base leading-relaxed mt-6 max-w-md sm:hidden">
      We design exceptional brands, products, web apps, mobile apps, websites for startups and enterprises — turning complex ideas into powerful digital products.
    </p>
  </Reveal>

</div>
    </section>
  );
}

// ── WHY kodavvy (Problems & Solutions style) ──
function WhySection() {
  const cards = [
    { title: "AI & GenAI Expertise", desc: "Custom LLM integrations, prompt engineering, AI automation workflows, and enterprise AI solutions.", num: "01" },
    { title: "Scalable Architecture", desc: "High-performance backend systems, secure APIs, cloud-native deployments, and scalable SaaS products.", num: "02" },
    { title: "Business-Focused Dev", desc: "Every solution is aligned with ROI, automation efficiency, and long-term digital transformation strategy.", num: "03" },
  ];
  return (
    <section className="bg-[#f5f5f0] py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-start mb-20">
          <Reveal dir="left">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-1 bg-[#b5f23d] mt-3 shrink-0"></div>
              <h2 className="text-4xl md:text-5xl font-black text-black leading-tight">
                Digital agency problems<br />and their best solutions
              </h2>
            </div>
          </Reveal>
          <Reveal dir="right" delay={0.1}>
            <p className="text-gray-500 text-lg leading-relaxed pt-4">
              Crafting compelling digital experiences that captivate audiences and drive meaningful connections. Our digital agency combines innovation, strategy, and expertise to fuel your online success.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-center mb-20">
          {/* Left image block */}
          <Reveal dir="left">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                alt="team working"
                className="w-full rounded-2xl object-cover h-80 md:h-96"
              />
              {/* Badge overlay */}
              <div className="absolute bottom-6 right-6 w-20 h-20">
                <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
                  <defs>
                    <path id="c2" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"/>
                  </defs>
                  <text fontSize="10" fill="white" fontWeight="bold" letterSpacing="3">
                    <textPath href="#c2">SINCE 2001 · LEADING DIGITAL ·</textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10"/>
                  </svg>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right image block */}
          <Reveal dir="right" delay={0.1}>
            <div className="space-y-6">
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                alt="office"
                className="w-full rounded-2xl object-cover h-48"
              />
              <div className="grid grid-cols-2 gap-4">
                {[{ val: "50+", label: "AI Projects" }, { val: "10+", label: "Industries" }].map((s, i) => (
                  <div key={i} className="bg-black text-white rounded-xl p-5">
                    <div className="text-3xl font-black text-[#b5f23d]">{s.val}</div>
                    <div className="text-sm text-white/60 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* 3 cards */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <Reveal key={i} dir="up" delay={i * 0.1}>
              <div className="group bg-white border-2 border-black/10 hover:border-[#b5f23d] rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer">
                <div className="text-5xl font-black text-[#b5f23d] mb-4">{c.num}</div>
                <h3 className="text-lg font-black text-black mb-3">{c.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{c.desc}</p>
                <div className="mt-6 w-8 h-0.5 bg-black group-hover:w-16 group-hover:bg-[#b5f23d] transition-all duration-300"></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Services ──
function Services() {
  const services = [
    { icon: "🔍", title: "Search Engine Optimization", items: ["Website Development", "App Development", "UI/UX Design"] },
    { icon: "📱", title: "Mobile App Development", items: ["Website Development", "App Development", "UI/UX Design"], featured: true },
    { icon: "📊", title: "Digital Strategy Consulting", items: ["Website Development", "App Development", "UI/UX Design"] },
    { icon: "🌐", title: "Web Design & Development", items: ["Website Development", "App Development", "UI/UX Design"] },
  ];
  return (
    <section className="bg-[#f5f5f0] py-24 px-6 border-t border-black/10">
      <div className="max-w-7xl mx-auto">
        <Reveal dir="up">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-[#b5f23d]"></div>
            <p className="text-sm font-bold uppercase tracking-widest text-gray-500">What We Offer</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-16">
            Explore unique digital<br />agency service
          </h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <Reveal key={i} dir="up" delay={i * 0.08}>
              <div className={`rounded-2xl p-7 h-full flex flex-col border-2 transition-all duration-300 cursor-pointer group hover:-translate-y-1 ${s.featured ? "bg-black border-black text-white" : "bg-white border-black/10 hover:border-[#b5f23d]"}`}>
                <div className={`text-3xl mb-5`}>{s.icon}</div>
                <h3 className={`font-black text-base mb-4 ${s.featured ? "text-white" : "text-black"}`}>{s.title}</h3>
                <ul className="space-y-2 mt-auto">
                  {s.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${s.featured ? "bg-[#b5f23d]" : "bg-[#b5f23d]"}`}></span>
                      <span className={s.featured ? "text-white/70" : "text-gray-500"}>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className={`mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest group-hover:gap-3 transition-all ${s.featured ? "text-[#b5f23d]" : "text-black"}`}>
                  Learn More
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M7 17L17 7M7 7h10v10"/>
                  </svg>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Story Section ──
function StorySection() {
  return (
    <section className="bg-black py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <Reveal dir="left">
          <p className="text-[#b5f23d] font-bold text-sm uppercase tracking-[0.3em] mb-6">kodavvy Story</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-8">
            Inspiration Behind<br />kodavvy Technologies
          </h2>
          <p className="text-white/50 text-base leading-relaxed mb-5">
            kodavvy was founded to solve real-world business problems using intelligent technology. The vision was to build a company that blends innovation, originality, and reliability.
          </p>
          <p className="text-white/50 text-base leading-relaxed mb-5">
            Many companies struggle with daily operational challenges and inefficient systems. kodavvy believes technology can provide simple yet powerful solutions to enhance productivity.
          </p>
          <p className="text-white/50 text-base leading-relaxed mb-10">
            By developing AI-enabled platforms and enterprise software, kodavvy is committed to creating transformative digital ecosystems that drive measurable results.
          </p>
          <button className="group flex items-center gap-3 px-8 py-4 bg-[#b5f23d] text-black font-bold text-sm uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300">
            Our Story
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10"/>
            </svg>
          </button>
        </Reveal>

        <Reveal dir="right" delay={0.15}>
          <div className="relative">
            <div className="absolute -inset-2 rounded-3xl bg-[#b5f23d]/10 blur-2xl"></div>
            <img
              src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=80"
              alt="kodavvy story"
              className="relative rounded-3xl w-full h-105 object-cover border border-white/10"
            />
            {/* Floating stat card */}
            <div className="absolute -bottom-6 -left-6 bg-[#b5f23d] rounded-2xl p-5 shadow-2xl">
              <div className="text-3xl font-black text-black">100%</div>
              <div className="text-xs font-bold text-black/60 uppercase tracking-wide">Automation</div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// ── Timeline ──
function Timeline() {
  const steps = [
    { year: "Phase 01", title: "Foundation & Vision", desc: "kodavvy was established to provide innovative IT solutions. Initially focused on web, software, and mobile application development while delivering cost-effective technology services.", tags: ["Web Development", "Software Solutions", "Mobile Apps"] },
    { year: "Phase 02", title: "Expansion & Diversification", desc: "As the client base expanded, kodavvy integrated communication solutions including Bulk SMS, Voice Call automation, IVR, and enterprise eCommerce platforms.", tags: ["Bulk SMS", "IVR Systems", "Voice Automation", "Toll-Free"] },
    { year: "Phase 03", title: "Major Projects & Market Presence", desc: "kodavvy strengthened its position by delivering scalable enterprise solutions using modern JavaScript frameworks and cloud-native architectures.", tags: ["Enterprise SaaS", "Automation Platforms", "React + Node"] },
    { year: "Phase 04", title: "Innovation & Future Growth", desc: "kodavvy is now focused on AI-driven software, enterprise automation, and intelligent business ecosystems to expand globally.", tags: ["AI Platforms", "GenAI Automation", "Enterprise Software"] },
  ];
  return (
    <section className="bg-[#f5f5f0] py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal dir="up">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-[#b5f23d]"></div>
            <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Our Journey</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-20">Company Journey</h2>
        </Reveal>

        <div className="space-y-6">
          {steps.map((s, i) => (
            <Reveal key={i} dir={i % 2 === 0 ? "left" : "right"} delay={i * 0.08}>
              <div className="group grid md:grid-cols-[200px_1fr_auto] gap-6 items-start bg-white border-2 border-black/10 hover:border-[#b5f23d] rounded-2xl p-8 transition-all duration-300 cursor-pointer hover:shadow-lg">
                <div>
                  <div className="text-xs font-black uppercase tracking-widest text-[#b5f23d] mb-1">{s.year}</div>
                  <div className="w-8 h-0.5 bg-black/20"></div>
                </div>
                <div>
                  <h3 className="text-xl font-black text-black mb-3">{s.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
                </div>
                <div className="flex flex-wrap md:flex-col gap-2 mt-2 md:mt-0 min-w-max">
                  {s.tags.map((t, j) => (
                    <span key={j} className="px-3 py-1 bg-black/5 group-hover:bg-[#b5f23d]/15 text-black text-xs font-semibold rounded-full transition-colors duration-300">{t}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Values ──
function Values() {
  const vals = [
    { icon: "🎯", title: "Result-Oriented", desc: "Every line of code we write is measured against business outcomes and real-world impact." },
    { icon: "🔒", title: "Trust & Reliability", desc: "We build long-term partnerships based on transparency, honesty, and consistent delivery." },
    { icon: "🚀", title: "Innovation First", desc: "We constantly push boundaries using the latest AI, cloud, and software technologies." },
    { icon: "🤝", title: "Client-Centric", desc: "Your success is our success. We align every decision with your goals and growth strategy." },
  ];
  return (
    <section className="bg-black py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal dir="up">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-[#b5f23d]"></div>
            <p className="text-sm font-bold uppercase tracking-widest text-white/40">What Drives Us</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-16">Our Core Values</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {vals.map((v, i) => (
            <Reveal key={i} dir="up" delay={i * 0.08}>
              <div className="group border-2 border-white/10 hover:border-[#b5f23d] rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1">
                <div className="text-4xl mb-5">{v.icon}</div>
                <h3 className="text-lg font-black text-white mb-3">{v.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
                <div className="mt-6 w-6 h-0.5 bg-white/20 group-hover:w-12 group-hover:bg-[#b5f23d] transition-all duration-300"></div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Team ──
function Team() {
  const members = [
    { name: "Alex Rivera", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80" },
    { name: "Priya Sharma", role: "Head of AI", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80" },
    { name: "Jordan Kim", role: "Lead Developer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
    { name: "Maya Patel", role: "UX Director", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  ];
  return (
    <section className="bg-[#f5f5f0] py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal dir="up">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-[#b5f23d]"></div>
            <p className="text-sm font-bold uppercase tracking-widest text-gray-500">Know Who We Are</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-16">Meet the Team</h2>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((m, i) => (
            <Reveal key={i} dir="up" delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-2xl bg-white border-2 border-black/10 hover:border-[#b5f23d] transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <div className="relative overflow-hidden">
                  <img src={m.img} alt={m.name} className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div className="flex gap-3">
                      {["linkedin", "twitter"].map(s => (
                        <div key={s} className="w-8 h-8 bg-[#b5f23d] rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-7 3c1.93 0 3.5 1.57 3.5 3.5S14.93 14 13 14s-3.5-1.57-3.5-3.5S11.07 7 13 7zm7 13H6v-.23c0-.62.28-1.2.76-1.58C8.47 17.82 10.64 17 13 17s4.53.82 6.24 2.19c.48.38.76.97.76 1.58V20z"/></svg>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h4 className="font-black text-black text-base">{m.name}</h4>
                  <p className="text-[#b5f23d] font-bold text-xs uppercase tracking-widest mt-1">{m.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ──
function CTA() {
  const features = ["AI Automation Systems", "Generative AI SaaS Platforms", "Enterprise AI Integration"];
  return (
    <section className="relative py-28 px-6 bg-[#b5f23d] overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full border-4 border-black/10"></div>
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full border-4 border-black/10"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        <Reveal dir="left">
          <p className="text-black/50 font-bold text-sm uppercase tracking-[0.3em] mb-4">Get Started</p>
          <h2 className="text-4xl md:text-5xl font-black text-black leading-tight mb-8">
            Looking for a<br />Custom AI Product?
          </h2>
          <p className="text-black/60 text-base leading-relaxed mb-8">
            We design and develop intelligent AI-powered software tailored to your business workflow, automation needs, and digital transformation goals.
          </p>
          <div className="space-y-3 mb-10">
            {features.map((f, i) => (
              <div key={i} className="flex items-center gap-3 bg-black/10 rounded-xl px-5 py-3">
                <span className="w-2 h-2 rounded-full bg-black shrink-0"></span>
                <span className="text-black font-semibold text-sm">{f}</span>
              </div>
            ))}
          </div>
          <button className="group flex items-center gap-3 px-8 py-4 bg-black text-white font-bold text-sm uppercase tracking-widest rounded-full hover:bg-white hover:text-black transition-all duration-300">
            Request a Quote
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10"/>
            </svg>
          </button>
        </Reveal>

        <Reveal dir="right" delay={0.15}>
          <div className="bg-black rounded-3xl p-8">
            <h3 className="text-xl font-black text-[#b5f23d] mb-8">AI Engineering Capabilities</h3>
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[{ icon: "🤖", label: "AI Agents" }, { icon: "🧠", label: "GenAI Models" }, { icon: "⚙️", label: "Automation" }].map((c, i) => (
                <div key={i} className="group/card p-4 border border-white/10 rounded-xl text-center hover:border-[#b5f23d] hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                  <div className="text-2xl mb-2">{c.icon}</div>
                  <p className="text-white/60 text-xs font-semibold">{c.label}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-6 grid grid-cols-3 gap-4 text-center">
              {[{ val: "50+", label: "AI Projects" }, { val: "10+", label: "Industries" }, { val: "100%", label: "Automation" }].map((s, i) => (
                <div key={i}>
                  <div className="text-2xl font-black text-[#b5f23d]">{s.val}</div>
                  <div className="text-white/40 text-xs mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}



// ── ROOT ──
export default function About() {
  return (
    <div className="font-sans antialiased">
      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; }
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&display=swap');
        body, .font-sans { font-family: 'Syne', sans-serif; }
      `}</style>
      <Navbar />
      <Hero />
      <Ticker />
      <WhySection />
      <Services />
      <StorySection />
      <Timeline />
      <Values />
      <Team />
      <CTA />
    </div>
  );
}