import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight, ArrowUpRight, Bot, BrainCircuit, Building2, Check, Code2, Cog, Compass, Handshake, Layers, Linkedin,
  Mail, Rocket, Search, ShieldCheck, Smartphone, Sparkles, Target, TrendingUp, Workflow,
} from "lucide-react";
import { ClayStyles, Rise } from "../components/Clay";
import RoadTimeline from "../components/RoadTimeline";
import faizanPhoto from "../assets/images/team/faizan-saifi.webp";
import shahwazPhoto from "../assets/images/team/shahwaz-saifi.webp";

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
  const photo = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80";
  const intro = "We design exceptional brands, products, web apps, mobile apps, websites for startups and enterprises — turning complex ideas into powerful digital products.";
  return (
    <section className="ac-hero flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <div className="ac-clay ac-hero-panel relative flex w-full md:items-center">
        {/* Team photo: right side of the panel (on phones it sits under the text) */}
        <div className="ac-hero-photo absolute inset-y-4 right-4 hidden w-[38%] overflow-hidden md:block xl:w-[44%]">
          <img src={photo} alt="Our team working together around a table" className="h-full w-full object-cover object-[62%_50%]" />
        </div>

        {/* Loose clay balls */}
        <span aria-hidden="true" className="ac-clay ac-ball ac-butter ac-float absolute bottom-[9%] right-[39%] hidden h-24 w-24 xl:block" />
        <span aria-hidden="true" className="ac-clay ac-ball ac-lime ac-float absolute bottom-[23%] right-[35.5%] hidden h-12 w-12 xl:block" style={{ animationDelay: "-2.5s" }} />

        {/* Rotating badge */}
        <div className="ac-clay ac-ball ac-ink absolute right-4 top-4 z-20 h-24 w-24 sm:right-8 sm:top-8 xl:right-10 xl:top-10 xl:h-36 xl:w-36">
          <svg viewBox="0 0 120 120" className="ac-spin h-full w-full" role="img" aria-label="Since 2025, leading digital agency">
            <defs>
              <path id="hero-badge-ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" />
            </defs>
            <text fontSize="10" fill="#B7F63B" fontWeight="bold">
              <textPath href="#hero-badge-ring" textLength="268" lengthAdjust="spacing">SINCE 2025 · LEADING DIGITAL AGENCY ·</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="ac-clay ac-ball ac-flat ac-lime flex h-11 w-11 items-center justify-center text-[#14170F] xl:h-14 xl:w-14">
              <ArrowUpRight className="h-6 w-6 xl:h-7 xl:w-7" strokeWidth={2.5} aria-hidden="true" />
            </span>
          </span>
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-4 pb-4 pt-7 sm:px-8 sm:py-[min(4svh,2rem)] md:block">
          <Rise>
            <p className="ac-clay ac-chip ac-sage mb-[min(3svh,1.5rem)] inline-block px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] sm:text-sm">Company Profile</p>
          </Rise>

          <Rise delay={0.1}>
            <h1 className="text-[clamp(2.4rem,min(12vw,7svh),4rem)] font-black leading-[1.05] md:text-[clamp(2.5rem,min(6.4vw,11svh),6rem)]">
              Creating{" "}
              <span className="ac-clay ac-hero-pill ac-lime mt-2 lg:mt-0">brands</span>
              <span className="mt-[min(2svh,1rem)] flex items-center gap-8">
                <span className="shrink-0">and digital</span>
                <span className="ac-clay ac-hero-note hidden max-w-md px-6 py-4 text-sm font-normal leading-relaxed text-[#3A4330] md:block xl:[@media(min-height:760px)]:text-base">{intro}</span>
              </span>
              <span className="ac-clay ac-hero-pill ac-lime mt-[min(2svh,1rem)]">solutions</span>
            </h1>

            <p className="mt-[min(2.5svh,1.25rem)] max-w-md text-base leading-relaxed text-[#48523A] md:hidden">{intro}</p>
          </Rise>

          <div className="ac-hero-photo relative mt-5 min-h-28 grow overflow-hidden md:hidden">
            <img src={photo} alt="Our team working together around a table" className="absolute inset-0 h-full w-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ── TICKER ──
function Ticker() {
  const items = ["Web Development", "UI/UX Design", "App Development", "Innovative Ideas", "Development Agency", "AI & GenAI", "Automation"];
  const tones = ["ac-lime", "", "ac-sage", "ac-ink", "ac-butter", "", "ac-mint"];
  return (
    <div className="overflow-hidden pt-10 pb-6">
      <div className="ac-marquee flex py-5">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex">
            {items.map((item, i) => (
              <li key={item} className={`ac-clay ac-chip ${tones[i]} mr-5 whitespace-nowrap px-7 py-4 text-base font-bold`}>
                {item}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

// ── WHY ──
function WhySection() {
  const cards = [
    { title: "AI & GenAI Expertise", desc: "Custom LLM integrations, prompt engineering, AI automation workflows, and enterprise AI solutions.", Icon: BrainCircuit, tone: "ac-lime", ball: "ac-ink", iconColor: "text-[#B7F63B]" },
    { title: "Scalable Architecture", desc: "High-performance backend systems, secure APIs, cloud-native deployments, and scalable SaaS products.", Icon: Layers, tone: "", ball: "ac-mint", iconColor: "" },
    { title: "Business-Focused Dev", desc: "Every solution is aligned with ROI, automation efficiency, and long-term digital transformation strategy.", Icon: TrendingUp, tone: "ac-sage", ball: "", iconColor: "" },
  ];
  return (
    <section className="px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
          <Rise>
            <h2 className="ac-h2">Digital agency problems and their best solutions</h2>
            <p className="mt-7 max-w-[56ch] text-base leading-relaxed text-[#48523A] md:text-lg">
              Crafting compelling digital experiences that captivate audiences and drive meaningful connections. Our digital agency combines innovation, strategy, and expertise to fuel your online success.
            </p>
          </Rise>

          <Rise delay={0.1} className="relative pb-14">
            <div className="ac-clay p-3 sm:p-4">
              <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80" alt="Team planning a project around a whiteboard" loading="lazy" className="h-72 w-full rounded-[26px] object-cover sm:h-96" />
            </div>
            <div className="ac-clay absolute bottom-0 left-5 w-40 p-2.5 sm:left-8 sm:w-56">
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80" alt="Two colleagues reviewing work together" loading="lazy" className="h-24 w-full rounded-[22px] object-cover sm:h-32" />
            </div>
            <div className="ac-float absolute -top-7 right-2 sm:-right-5">
              <div className="ac-clay ac-ball ac-lime flex h-28 w-28 flex-col items-center justify-center sm:h-32 sm:w-32">
                <span className="text-3xl font-black tracking-tight sm:text-4xl">50+</span>
                <span className="text-xs font-bold">AI Projects</span>
              </div>
            </div>
            <div className="ac-float absolute bottom-2 right-6 sm:right-14" style={{ animationDelay: "-2.5s" }}>
              <div className="ac-clay ac-ball ac-ink flex h-24 w-24 flex-col items-center justify-center sm:h-28 sm:w-28">
                <span className="text-2xl font-black tracking-tight text-[#B7F63B] sm:text-3xl">10+</span>
                <span className="text-xs font-bold">Industries</span>
              </div>
            </div>
          </Rise>
        </div>

        <div className="mt-16 grid gap-7 md:mt-20 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr]">
          {cards.map((item, i) => {
            const { title, desc, Icon, tone, ball, iconColor } = item;
            return (
            <Rise key={title} delay={i * 0.1} className={i === 0 ? "md:col-span-2 lg:col-span-1" : ""}>
              <article className={`ac-clay ac-lift ${tone} flex h-full flex-col p-8`}>
                <span className={`ac-clay ac-ball ${ball} mb-10 flex h-16 w-16 items-center justify-center`}>
                  <Icon className={`h-7 w-7 ${iconColor}`} strokeWidth={2.2} aria-hidden="true" />
                </span>
                <h3 className="mt-auto text-2xl font-black tracking-tight">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3A4330]">{desc}</p>
              </article>
            </Rise>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── SERVICES ──
function Services() {
  const services = [
    { title: "Search Engine Optimization", items: ["Technical SEO audit", "Keyword & content plan", "Local search ranking"], Icon: Search, to: "/seo", tone: "", ball: "ac-butter" },
    { title: "Mobile App Development", items: ["Android & iOS apps", "App UI/UX design", "Store launch & updates"], Icon: Smartphone, to: "/mobile", tone: "ac-ink", ball: "ac-lime" },
    { title: "Digital Strategy Consulting", items: ["Process & system review", "Automation roadmap", "Growth planning"], Icon: Compass, to: "/contactus", tone: "ac-mint", ball: "" },
    { title: "Web Design & Development", items: ["Business websites", "Custom web apps", "Speed & responsiveness"], Icon: Code2, to: "/web", tone: "", ball: "ac-lime" },
  ];
  return (
    <section className="px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <Rise className="lg:sticky lg:top-32">
            <h2 className="ac-h2">Explore unique digital agency service</h2>
            <p className="mt-6 max-w-[44ch] leading-relaxed text-[#48523A]">
              From the first idea to launch and growth, one team handles the whole build.
            </p>
            <Link to="/contactus" className="ac-clay ac-chip ac-btn ac-lime mt-9 inline-flex items-center gap-3 px-8 py-4 font-bold">
              Start a project <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </Rise>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 sm:pb-14">
          {services.map((item, i) => {
            const { title, items, Icon, to, tone, ball } = item;
            const dark = tone === "ac-ink";
            return (
              <div key={title} className={i % 2 ? "sm:translate-y-14" : ""}>
                <Rise delay={(i % 2) * 0.1} className="h-full">
                  <Link to={to} className={`ac-clay ac-lift ${tone} group flex h-full flex-col p-8`}>
                    <div className="flex items-start justify-between">
                      <span className={`ac-clay ac-ball ${ball} flex h-16 w-16 items-center justify-center text-[#14170F]`}
                        style={dark ? { boxShadow: "6px 8px 18px rgba(0,0,0,.4), inset 4px 5px 9px var(--lit), inset -6px -7px 12px var(--dim)" } : undefined}>
                        <Icon className="h-7 w-7" strokeWidth={2.2} aria-hidden="true" />
                      </span>
                      <ArrowUpRight className="h-6 w-6 opacity-50 transition group-hover:opacity-100" aria-hidden="true" />
                    </div>
                    <h3 className="mt-9 text-2xl font-black leading-tight tracking-tight">{title}</h3>
                    <ul className={`mt-5 space-y-2.5 text-[15px] ${dark ? "text-[#C9D3B9]" : "text-[#3A4330]"}`}>
                      {items.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <Check className={`h-4 w-4 shrink-0 ${dark ? "text-[#B7F63B]" : "text-[#4F7A00]"}`} strokeWidth={3} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Link>
                </Rise>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── STORY ──
function StorySection() {
  return (
    <section className="px-3 py-14 sm:px-6 md:py-16">
      <Rise className="mx-auto max-w-6xl">
        <div className="ac-clay ac-ink grid items-center gap-7 p-4 sm:p-6 md:grid-cols-[auto_1fr] md:gap-8 lg:gap-12">
          <figure className="ac-clay ac-flat ac-lime mx-auto w-full max-w-[17rem] p-3 text-[#14170F] md:w-64 lg:w-[clamp(17rem,calc((100svh-17rem)*.8),23rem)] lg:max-w-none">
            <img src={faizanPhoto} alt="Faizan Saifi, Co-Founder of kodavvy Technologies" width="1023" height="1152" loading="lazy" className="h-auto w-full rounded-[26px]" />
            <figcaption className="px-3 pb-1 pt-3">
              <span className="block text-xl font-black tracking-tight">Faizan Saifi</span>
              <span className="block text-[15px] font-bold">Co-Founder</span>
            </figcaption>
          </figure>
          <div className="px-2 pb-4 md:py-2 lg:pr-6">
            <h2 className="ac-h2" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.9rem)" }}>Inspiration Behind <span className="text-[#B7F63B]">kodavvy Technologies</span></h2>
            <p className="mt-5 max-w-[58ch] text-[17px] leading-relaxed text-white lg:text-lg">
              kodavvy was founded to solve real-world business problems using intelligent technology. The vision was to build a company that blends innovation, originality, and reliability.
            </p>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-[#B9C4A8]">
              Many companies struggle with daily operational challenges and inefficient systems. kodavvy believes technology can provide simple yet powerful solutions to enhance productivity.
            </p>
            <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-[#B9C4A8]">
              By developing AI-enabled platforms and enterprise software, kodavvy is committed to creating transformative digital ecosystems that drive measurable results.
            </p>
            <Link to="/portfolio" className="ac-clay ac-chip ac-flat ac-btn ac-lime mt-6 inline-flex items-center gap-3 px-7 py-3.5 font-bold text-[#14170F]">
              See our work <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Rise>
    </section>
  );
}

// ── JOURNEY ──
function Timeline() {
  const steps = [
    { title: "Foundation & Vision", desc: "kodavvy was established to provide innovative IT solutions. Initially focused on web, software, and mobile application development while delivering cost-effective technology services.", tags: ["Web Development", "Software Solutions", "Mobile Apps"], tone: "ac-butter" },
    { title: "Expansion & Diversification", desc: "As the client base expanded, kodavvy integrated communication solutions including Bulk SMS, Voice Call automation, IVR, and enterprise eCommerce platforms.", tags: ["Bulk SMS", "IVR Systems", "Voice Automation", "Toll-Free"], tone: "ac-mint" },
    { title: "Major Projects & Market Presence", desc: "kodavvy strengthened its position by delivering scalable enterprise solutions using modern JavaScript frameworks and cloud-native architectures.", tags: ["Enterprise SaaS", "Automation Platforms", "React + Node"], tone: "ac-sage" },
    { title: "Innovation & Future Growth", desc: "kodavvy is now focused on AI-driven software, enterprise automation, and intelligent business ecosystems to expand globally.", tags: ["AI Platforms", "GenAI Automation", "Enterprise Software"], tone: "ac-lime" },
  ];
  return (
    <section className="px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Rise><h2 className="ac-h2 md:text-center">Company Journey</h2></Rise>

        <RoadTimeline steps={steps} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}

// ── VALUES ──
function Values() {
  const vals = [
    { title: "Result-Oriented", desc: "Every line of code we write is measured against business outcomes and real-world impact.", Icon: Target, tone: "ac-lime" },
    { title: "Trust & Reliability", desc: "We build long-term partnerships based on transparency, honesty, and consistent delivery.", Icon: ShieldCheck, tone: "ac-mint" },
    { title: "Innovation First", desc: "We constantly push boundaries using the latest AI, cloud, and software technologies.", Icon: Rocket, tone: "ac-butter" },
    { title: "Client-Centric", desc: "Your success is our success. We align every decision with your goals and growth strategy.", Icon: Handshake, tone: "ac-sage" },
  ];
  return (
    <section className="px-3 py-16 sm:px-6 md:py-24">
      <div className="ac-well mx-auto max-w-7xl px-5 py-14 sm:px-10 md:py-20">
        <Rise><h2 className="ac-h2 text-center">Our Core Values</h2></Rise>
        <div className="mt-20 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-4">
          {vals.map((item, i) => {
            const { title, desc, Icon, tone } = item;
            return (
            <Rise key={title} delay={i * 0.08} className="h-full">
              <article className="ac-clay ac-lift relative flex h-full flex-col items-center px-6 pb-9 pt-20 text-center">
                <span className={`ac-clay ac-ball ${tone} absolute -top-10 flex h-24 w-24 items-center justify-center`}>
                  <Icon className="h-10 w-10" strokeWidth={2} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-black tracking-tight">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#48523A]">{desc}</p>
              </article>
            </Rise>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ── TEAM ──
// To show a real photo, import it and set `photo`. To show social icons, fill `linkedin` / `email`.
const TEAM = [
  { name: "Faizan Saifi", role: "Co-Founder", about: "Turns ideas into working products, from the first screen to the final release.", look: "glasses", tone: "ac-mint", clay: ["#F2FFF6", "#8FCBA6", "#4E8A66"], photo: faizanPhoto, linkedin: "", email: "" },
  { name: "Shahwaz Saifi", role: "Founder & CEO", about: "Sets the direction for kodavvy and stays close to every client we work with.", look: "tie", tone: "ac-lime", clay: ["#FBFFE9", "#D3E6A2", "#8CA653"], photo: shahwazPhoto, linkedin: "", email: "", lead: true },
  // TODO: replace with the third member's real name and role
  { name: "Team Member", role: "Tech Expert", about: "Builds and maintains the systems that keep our clients' products running.", look: "headset", tone: "ac-butter", clay: ["#FFFEF0", "#E8D67C", "#A8923A"], photo: null, linkedin: "", email: "" },
];

// Neutral clay figure, used until a real photo is added
function ClayFigure({ look, clay: [light, mid, deep] }) {
  const id = `ac-fig-${look}`;
  return (
    <svg viewBox="0 0 240 240" className="absolute inset-x-0 bottom-0 mx-auto h-[94%]" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-head`} cx="36%" cy="28%" r="78%">
          <stop offset="0" stopColor={light} /><stop offset=".55" stopColor={mid} /><stop offset="1" stopColor={deep} />
        </radialGradient>
        <radialGradient id={`${id}-ink`} cx="34%" cy="18%" r="90%">
          <stop offset="0" stopColor="#56634A" /><stop offset=".5" stopColor="#2A3322" /><stop offset="1" stopColor="#11150D" />
        </radialGradient>
        <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" /></filter>
      </defs>
      {/* body */}
      <path d="M22 250 C22 186 62 164 120 164 S218 186 218 250Z" fill={`url(#${id}-ink)`} />
      <ellipse cx="120" cy="170" rx="38" ry="13" fill="#000" opacity=".35" filter={`url(#${id}-soft)`} />
      <rect x="99" y="138" width="42" height="42" rx="20" fill={deep} />
      {look === "tie" && <path d="M112 182h16l-4 12 8 34-12 14-12-14 8-34Z" fill="#B7F63B" />}
      {look === "glasses" && <path d="M92 174c6 20 50 20 56 0" stroke="#B7F63B" strokeWidth="7" strokeLinecap="round" fill="none" />}
      {look === "headset" && <circle cx="160" cy="208" r="9" fill="#B7F63B" />}
      {/* head */}
      <circle cx="59" cy="101" r="12" fill={deep} /><circle cx="181" cy="101" r="12" fill={deep} />
      <circle cx="120" cy="94" r="62" fill={`url(#${id}-head)`} />
      <ellipse cx="96" cy="58" rx="22" ry="11" fill="#fff" opacity=".55" transform="rotate(-28 96 58)" filter={`url(#${id}-soft)`} />
      {/* face */}
      <ellipse cx="98" cy="98" rx="6" ry="8" fill="#14170F" /><ellipse cx="142" cy="98" rx="6" ry="8" fill="#14170F" />
      <circle cx="100" cy="95" r="2" fill="#fff" /><circle cx="144" cy="95" r="2" fill="#fff" />
      <path d="M106 119c7 9 21 9 28 0" stroke="#14170F" strokeWidth="5" strokeLinecap="round" fill="none" />
      {look === "glasses" && (
        <g stroke="#1C2216" strokeWidth="6" fill="rgba(255,255,255,.22)">
          <rect x="77" y="80" width="38" height="35" rx="15" /><rect x="125" y="80" width="38" height="35" rx="15" />
          <path d="M115 95h10M77 94 60 90M163 94l17-4" fill="none" strokeLinecap="round" />
        </g>
      )}
      {look === "headset" && (
        <g>
          <path d="M57 96C52 6 188 6 183 96" stroke={`url(#${id}-ink)`} strokeWidth="12" strokeLinecap="round" fill="none" />
          <rect x="44" y="78" width="24" height="44" rx="12" fill={`url(#${id}-ink)`} /><rect x="172" y="78" width="24" height="44" rx="12" fill={`url(#${id}-ink)`} />
          <path d="M184 120c0 20-18 26-34 26" stroke="#2A3322" strokeWidth="6" strokeLinecap="round" fill="none" />
          <circle cx="148" cy="146" r="7" fill="#B7F63B" />
        </g>
      )}
    </svg>
  );
}

function Team() {
  return (
    <section className="px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Rise className="mx-auto max-w-2xl text-center">
          <h2 className="ac-h2">Meet the Team</h2>
          <p className="mt-5 leading-relaxed text-[#48523A] md:text-lg">
            Three people who plan, design and build your product, and who you talk to directly.
          </p>
        </Rise>

        <div className="mt-14 grid gap-9 md:grid-cols-3 md:gap-6 lg:gap-9">
          {TEAM.map((m, i) => (
            <Rise key={m.name} delay={i * 0.12} className={m.lead ? "order-first md:order-none" : "md:pt-10"}>
              <article className={`ac-clay ac-lift ${m.lead ? "ac-ink flex h-full flex-col" : ""} p-4 text-center`}>
                <div className={`ac-clay ${m.lead ? "ac-flat" : ""} ${m.tone} relative aspect-[1023/1152] overflow-hidden ${m.lead ? "md:aspect-auto md:flex-1" : ""}`}>
                  {m.photo
                    ? <img src={m.photo} alt={m.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
                    : <ClayFigure look={m.look} clay={m.clay} />}
                </div>
                <div className="px-3 pb-5 pt-7">
                  <h3 className="text-2xl font-black tracking-tight">{m.name}</h3>
                  <p className={`mt-1.5 font-bold ${m.lead ? "text-[#B7F63B]" : "text-[#4F7A00]"}`}>{m.role}</p>
                  <p className={`mt-4 text-[15px] leading-relaxed ${m.lead ? "text-[#C9D3B9]" : "text-[#48523A]"}`}>{m.about}</p>
                  {(m.linkedin || m.email) && (
                    <div className="mt-6 flex justify-center gap-3 text-[#14170F]">
                      {m.linkedin && (
                        <a href={m.linkedin} target="_blank" rel="noreferrer" aria-label={`${m.name} on LinkedIn`} className="ac-clay ac-chip ac-lime flex h-12 w-12 items-center justify-center">
                          <Linkedin className="h-5 w-5" aria-hidden="true" />
                        </a>
                      )}
                      {m.email && (
                        <a href={`mailto:${m.email}`} aria-label={`Email ${m.name}`} className="ac-clay ac-chip ac-lime flex h-12 w-12 items-center justify-center">
                          <Mail className="h-5 w-5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </Rise>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ──
function CTA() {
  const features = [
    { label: "AI Automation Systems", Icon: Workflow },
    { label: "Generative AI SaaS Platforms", Icon: Sparkles },
    { label: "Enterprise AI Integration", Icon: Building2 },
  ];
  const capabilities = [
    { label: "AI Agents", Icon: Bot, tone: "ac-lime" },
    { label: "GenAI Models", Icon: BrainCircuit, tone: "ac-mint" },
    { label: "Automation", Icon: Cog, tone: "ac-butter" },
  ];
  return (
    <section className="px-3 pb-20 pt-10 sm:px-6 md:pb-28">
      <Rise className="mx-auto max-w-7xl">
        <div className="ac-clay ac-lime grid items-center gap-10 p-5 pt-10 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:p-14">
          <div className="px-2 sm:px-0">
            <h2 className="ac-h2">Looking for a Custom AI Product?</h2>
            <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#26300F] md:text-lg">
              We design and develop intelligent AI-powered software tailored to your business workflow, automation needs, and digital transformation goals.
            </p>
            <Link to="/contactus" className="ac-clay ac-chip ac-btn ac-ink mt-9 inline-flex items-center gap-3 px-9 py-5 text-lg font-bold"
              style={{ boxShadow: "8px 12px 24px rgba(60,92,0,.45), inset 3px 4px 8px var(--lit), inset -5px -6px 12px var(--dim)" }}>
              Request a Quote <ArrowRight className="h-5 w-5 text-[#B7F63B]" aria-hidden="true" />
            </Link>
          </div>

          <div className="ac-clay ac-flat ac-ink p-6 sm:p-9" style={{ "--drop": "rgba(60,92,0,.4)" }}>
            <h3 className="text-xl font-black tracking-tight sm:text-2xl">AI Engineering Capabilities</h3>
            <ul className="mt-8 grid grid-cols-3 gap-3">
              {capabilities.map((item) => {
                const { label, Icon, tone } = item;
                return (
                <li key={label} className="flex flex-col items-center gap-4 text-center">
                  <span className={`ac-clay ac-ball ac-flat ${tone} flex h-20 w-20 items-center justify-center text-[#14170F] sm:h-24 sm:w-24`}>
                    <Icon className="h-9 w-9" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span className="text-sm font-bold">{label}</span>
                </li>
                );
              })}
            </ul>
            <ul className="mt-9 space-y-3">
              {features.map((item) => {
                const { label, Icon } = item;
                return (
                <li key={label} className="flex items-center gap-4 rounded-full px-6 py-4 text-[15px] font-semibold"
                  style={{ background: "#171C12", boxShadow: "inset 4px 5px 10px rgba(0,0,0,.6), inset -2px -3px 6px rgba(214,240,160,.10)" }}>
                  <Icon className="h-5 w-5 shrink-0 text-[#B7F63B]" aria-hidden="true" />
                  {label}
                </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Rise>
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
      <div className="ac-root">
        <ClayStyles />
        <Ticker />
        <WhySection />
        <Services />
        <StorySection />
        <Timeline />
        <Values />
        <Team />
        <CTA />
      </div>
    </div>
  );
}