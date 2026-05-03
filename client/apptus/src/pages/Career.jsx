"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Briefcase, IndianRupee, Search, Filter, ArrowUpRight, Clock, Users, TrendingUp, Award, ChevronDown } from "lucide-react";

/* ── Reveal hook ── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, dir = "up", className = "" }) {
  const [ref, vis] = useInView();
  const t = dir === "left" ? "translateX(-50px)" : dir === "right" ? "translateX(50px)" : "translateY(36px)";
  return (
    <div ref={ref} className={className}
      style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : t, transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
}

/* ── Data ── */
const jobs = [
  {
    dept: "Design",
    title: "UI/UX Designer",
    type: "Full-time",
    salary: "50,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    exp: "2+ Years",
    tag: "Design",
    color: "bg-pink-100 text-pink-800",
    desc: "Seeking a UI/UX Designer with 2+ years of experience in user-centered design for mobile and web interfaces. You'll craft intuitive experiences that delight users and drive engagement.",
  },
  {
    dept: "Software Developer",
    title: "Frontend Developer",
    type: "Full-time",
    salary: "80,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    exp: "3+ Years",
    tag: "Dev",
    color: "bg-blue-100 text-blue-800",
    desc: "Hiring a Frontend Developer skilled in React, TypeScript, and Tailwind CSS to build fast, scalable web applications with pixel-perfect precision.",
  },
  {
    dept: "SEO",
    title: "SEO Executive",
    type: "Full-time",
    salary: "40,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    exp: "1+ Year",
    tag: "SEO",
    color: "bg-green-100 text-green-800",
    desc: "Looking for an SEO Executive with hands-on experience in keyword research, on-page optimization, and Google Analytics to drive organic growth.",
  },
  {
    dept: "Marketing",
    title: "Google & Meta Ads Manager",
    type: "Full-time",
    salary: "40,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    exp: "2+ Years",
    tag: "Ads",
    color: "bg-orange-100 text-orange-800",
    desc: "Searching for an expert in Google and Meta ad platforms who can plan, execute, and optimize paid campaigns that deliver measurable ROI.",
  },
  {
    dept: "eCommerce",
    title: "eCommerce Account Executive",
    type: "Full-time",
    salary: "95,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    exp: "2+ Years",
    tag: "Commerce",
    color: "bg-purple-100 text-purple-800",
    desc: "Manage and grow online storefronts across Amazon, Flipkart, and other marketplaces — optimizing listings, inventory, and sales performance.",
  },
  {
    dept: "AI & Development",
    title: "AI/ML Engineer",
    type: "Full-time",
    salary: "1,20,000",
    mode: "Hybrid",
    location: "Jaipur, Rajasthan",
    exp: "3+ Years",
    tag: "AI",
    color: "bg-yellow-100 text-yellow-800",
    desc: "Build and deploy machine learning models, LLM integrations, and AI automation pipelines that power next-generation enterprise products.",
  },
];

const depts = ["All", "Design", "Software Developer", "SEO", "Marketing", "eCommerce", "AI & Development"];
const perks = [
  { icon: TrendingUp, title: "Career Growth", desc: "Clear paths, mentorship, and skill-building programs to accelerate your journey." },
  { icon: Users,     title: "Great Culture",  desc: "A collaborative, inclusive team where ideas are heard and celebrated." },
  { icon: Award,     title: "Recognition",    desc: "We celebrate achievements, both big and small, every step of the way." },
  { icon: Clock,     title: "Work-Life Balance", desc: "Flexible hours and a culture that respects your time outside of work." },
];

/* ── Ticker ── */
function Ticker() {
  const items = ["We're Hiring", "Join kodavvy", "Build the Future", "Grow Your Career", "Jaipur, Rajasthan", "Full-Time Roles"];
  return (
    <div className="overflow-hidden bg-[#b5f23d] py-3 border-y-2 border-black">
      <div className="flex whitespace-nowrap" style={{ animation: "ticker 22s linear infinite", width: "max-content" }}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className="flex items-center gap-4 text-black font-black text-sm uppercase tracking-widest px-8">
            {item}<span className="text-lg">✦</span>
          </span>
        ))}
      </div>
      <style>{`@keyframes ticker{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </div>
  );
}

/* ── Hero ── */
function CareerHero() {
  return (
    <section className="relative min-h-[70vh] bg-black overflow-hidden flex items-center">
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80" alt="office"
          className="w-full h-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/90 to-black/50" />
      </div>

      {/* Spinning badge */}
      <div className="absolute top-24 right-8 md:right-24 w-28 h-28 md:w-32 md:h-32">
        <svg viewBox="0 0 120 120" className="w-full h-full" style={{ animation: "spin 18s linear infinite" }}>
          <defs><path id="ch" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
          <text fontSize="10.5" fill="#b5f23d" fontWeight="bold" letterSpacing="3">
            <textPath href="#ch">KODAVVY · WE'RE HIRING · JOIN US ·</textPath>
          </text>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-7 h-7 text-[#b5f23d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
          </svg>
        </div>
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}`}</style>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <Reveal dir="up">
          <p className="text-[#b5f23d] font-black text-xs uppercase tracking-[0.3em] mb-5">We're Hiring</p>
        </Reveal>
        <Reveal dir="up" delay={0.1}>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black text-white leading-[1.05] mb-6">
            Latest Job
            <span className="block mt-3">
              Openings at{" "}
              <span className="text-black bg-[#b5f23d] px-4 py-1 rounded-[70px] inline-block">kodavvy</span>
            </span>
          </h1>
        </Reveal>
        <Reveal dir="up" delay={0.2}>
          <p className="text-white/50 text-base max-w-lg leading-relaxed mb-10">
            Looking for a workplace where your skills make a real difference? Be part of a team that values innovation, growth, and meaningful work.
          </p>
        </Reveal>
        <Reveal dir="up" delay={0.3}>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#openings" className="group inline-flex items-center gap-3 px-8 py-4 bg-[#b5f23d] text-black font-black text-sm uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300">
              View Openings
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
            <button className="inline-flex items-center px-8 py-4 border-2 border-white/30 hover:border-[#b5f23d] text-white font-black text-sm uppercase tracking-widest rounded-full transition-all duration-300">
              Contact HR
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Stats ── */
function StatsBar() {
  const stats = [
    { val: `${jobs.length}+`, label: "Open Positions" },
    { val: "50+",   label: "Team Members" },
    { val: "100%",  label: "On-Site Culture" },
    { val: "5★",    label: "Glassdoor Rating" },
  ];
  return (
    <div className="bg-black border-b-2 border-[#b5f23d]/20 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <Reveal key={i} dir="up" delay={i * 0.08}>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-black text-[#b5f23d] mb-1">{s.val}</div>
              <div className="text-white/40 text-xs font-bold uppercase tracking-widest">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ── Perks ── */
function Perks() {
  return (
    <section className="bg-[#f5f5f0] py-24 px-6 border-b-2 border-black/10">
      <div className="max-w-7xl mx-auto">
        <Reveal dir="up">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-[#b5f23d]" />
            <p className="text-sm font-black uppercase tracking-widest text-gray-500">Why kodavvy</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-16">Why Work With Us?</h2>
        </Reveal>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {perks.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={i} dir="up" delay={i * 0.08}>
                <div className="group bg-white border-2 border-black/10 hover:border-[#b5f23d] rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 cursor-default">
                  <div className="w-11 h-11 bg-[#b5f23d] rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                    <Icon size={18} className="text-black" />
                  </div>
                  <h3 className="text-base font-black text-black mb-2">{p.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{p.desc}</p>
                  <div className="mt-5 w-6 h-0.5 bg-black/10 group-hover:w-12 group-hover:bg-[#b5f23d] transition-all duration-300" />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Apply Modal ── */
function ApplyModal({ job, onClose }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      style={{ background: "rgba(0,0,0,0.7)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.92, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl"
      >
        {/* Header */}
        <div className="bg-black px-7 py-6 flex items-start justify-between">
          <div>
            <p className="text-[#b5f23d] text-xs font-black uppercase tracking-widest mb-1">{job.dept}</p>
            <h3 className="text-white font-black text-xl">{job.title}</h3>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-white/40 text-xs flex items-center gap-1"><MapPin size={11} />{job.location}</span>
              <span className="text-white/40 text-xs flex items-center gap-1"><Briefcase size={11} />{job.type}</span>
            </div>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white transition-colors mt-1">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-7">
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form key="form" onSubmit={submit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
                {[
                  { name: "name",    placeholder: "Full Name",      type: "text" },
                  { name: "email",   placeholder: "Email Address",  type: "email" },
                  { name: "phone",   placeholder: "Phone Number",   type: "tel" },
                ].map((f) => (
                  <input key={f.name} required type={f.type} name={f.name} placeholder={f.placeholder}
                    value={form[f.name]} onChange={handle}
                    className="w-full bg-[#f5f5f0] border-2 border-transparent focus:border-[#b5f23d] rounded-xl px-4 py-3 text-sm font-medium text-black placeholder-gray-400 outline-none transition-all duration-200"
                  />
                ))}

                {/* File upload */}
                <label className="flex items-center gap-3 w-full bg-[#f5f5f0] border-2 border-dashed border-black/20 hover:border-[#b5f23d] rounded-xl px-4 py-3 cursor-pointer transition-all duration-200 group">
                  <svg className="w-4 h-4 text-gray-400 group-hover:text-[#b5f23d] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span className="text-sm text-gray-400 group-hover:text-black transition-colors font-medium">Upload Resume (PDF)</span>
                  <input type="file" accept=".pdf" className="hidden" />
                </label>

                <textarea name="message" placeholder="Cover letter (optional)" rows={3}
                  value={form.message} onChange={handle}
                  className="w-full bg-[#f5f5f0] border-2 border-transparent focus:border-[#b5f23d] rounded-xl px-4 py-3 text-sm font-medium text-black placeholder-gray-400 outline-none transition-all duration-200 resize-none"
                />

                <button type="submit" disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-black hover:bg-[#b5f23d] hover:text-black text-white font-black text-sm uppercase tracking-widest rounded-xl transition-all duration-300 disabled:opacity-60">
                  {loading ? (
                    <><svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>Submitting...</>
                  ) : (
                    <>Submit Application <ArrowUpRight size={15} /></>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
                <div className="w-16 h-16 bg-[#b5f23d] rounded-full flex items-center justify-center mx-auto mb-5">
                  <svg className="w-7 h-7 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="text-xl font-black text-black mb-2">Application Submitted!</h4>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">We'll review your application and get back to you within 3–5 business days.</p>
                <button onClick={onClose} className="px-8 py-3 bg-black text-white font-black text-sm uppercase tracking-widest rounded-full hover:bg-[#b5f23d] hover:text-black transition-all duration-300">
                  Close
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Job Card ── */
function JobCard({ job, i, onApply }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal dir="up" delay={i * 0.07}>
      <div className="group bg-white border-2 border-black/10 hover:border-[#b5f23d] rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <div className="p-6">
          {/* Top row */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-black rounded-xl flex items-center justify-center shrink-0">
                <span className="text-[#b5f23d] text-xs font-black">{job.tag}</span>
              </div>
              <div>
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-full ${job.color}`}>
                  {job.dept}
                </span>
              </div>
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest bg-[#b5f23d] text-black px-3 py-1.5 rounded-full">
              {job.mode}
            </span>
          </div>

          {/* Title */}
          <h3 className="text-xl font-black text-black mb-2 group-hover:text-[#b5f23d] transition-colors duration-300">
            {job.title}
          </h3>

          {/* Desc toggle */}
          <p className={`text-gray-500 text-sm leading-relaxed mb-4 ${open ? "" : "line-clamp-2"}`}>
            {job.desc}
          </p>
          <button onClick={() => setOpen(!open)}
            className="flex items-center gap-1 text-xs font-black text-black/40 hover:text-[#b5f23d] uppercase tracking-wide mb-5 transition-colors">
            {open ? "Show less" : "Read more"}
            <ChevronDown size={12} className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
          </button>

          {/* Meta chips */}
          <div className="flex flex-wrap gap-2 mb-6">
            {[
              { icon: Briefcase,    val: job.type },
              { icon: Clock,        val: job.exp },
              { icon: MapPin,       val: job.location },
              { icon: IndianRupee,  val: `₹${job.salary}/mo` },
            ].map((m, j) => {
              const Icon = m.icon;
              return (
                <span key={j} className="flex items-center gap-1.5 bg-[#f5f5f0] text-black text-xs font-semibold px-3 py-1.5 rounded-lg">
                  <Icon size={11} className="text-gray-400" />{m.val}
                </span>
              );
            })}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t-2 border-black/5 group-hover:border-[#b5f23d]/30 transition-colors">
            <button onClick={() => onApply(job)}
              className="group/btn flex items-center gap-2 px-6 py-2.5 bg-black hover:bg-[#b5f23d] text-white hover:text-black font-black text-xs uppercase tracking-widest rounded-full transition-all duration-300">
              Apply Now
              <ArrowUpRight size={13} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
            </button>
            <button className="text-xs font-bold text-gray-400 hover:text-black transition-colors uppercase tracking-wide">
              Save Job
            </button>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Job Listings ── */
function JobListings() {
  const [search, setSearch]       = useState("");
  const [activeDept, setActiveDept] = useState("All");
  const [activeType, setActiveType] = useState("All");
  const [selectedJob, setSelectedJob] = useState(null);

  const filtered = jobs.filter((j) => {
    const matchSearch = j.title.toLowerCase().includes(search.toLowerCase()) || j.dept.toLowerCase().includes(search.toLowerCase());
    const matchDept   = activeDept === "All" || j.dept === activeDept;
    const matchType   = activeType === "All" || j.type === activeType;
    return matchSearch && matchDept && matchType;
  });

  return (
    <section id="openings" className="bg-[#f5f5f0] py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <Reveal dir="up">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-8 h-0.5 bg-[#b5f23d]" />
            <p className="text-sm font-black uppercase tracking-widest text-gray-500">Open Roles</p>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">Join Our Team</h2>
          <p className="text-gray-500 text-base mb-12 max-w-xl">
            Explore opportunities and grow your career with us. All roles are based in Jaipur, Rajasthan.
          </p>
        </Reveal>

        {/* Search + Filters */}
        <Reveal dir="up" delay={0.1}>
          <div className="bg-white border-2 border-black/10 rounded-2xl p-5 mb-10">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">

              {/* Search */}
              <div className="relative lg:col-span-2">
                <Search size={15} className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400 pointer-events-none" />
                <input type="text" placeholder="Search roles, departments..."
                  value={search} onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#f5f5f0] border-2 border-transparent focus:border-[#b5f23d] rounded-xl text-sm font-medium text-black placeholder-gray-400 outline-none transition-all duration-200"
                />
              </div>

              {/* Dept filter */}
              <div className="relative">
                <Filter size={14} className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400 pointer-events-none" />
                <select value={activeDept} onChange={(e) => setActiveDept(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#f5f5f0] border-2 border-transparent focus:border-[#b5f23d] rounded-xl text-sm font-medium text-black outline-none appearance-none cursor-pointer transition-all duration-200">
                  {depts.map((d) => <option key={d}>{d}</option>)}
                </select>
              </div>

              {/* Type filter */}
              <div className="relative">
                <Briefcase size={14} className="absolute top-1/2 -translate-y-1/2 left-4 text-gray-400 pointer-events-none" />
                <select value={activeType} onChange={(e) => setActiveType(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#f5f5f0] border-2 border-transparent focus:border-[#b5f23d] rounded-xl text-sm font-medium text-black outline-none appearance-none cursor-pointer transition-all duration-200">
                  {["All", "Full-time", "Part-time", "Hybrid"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>

            </div>

            {/* Active filters */}
            <div className="flex items-center gap-3 mt-4 flex-wrap">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wide">
                {filtered.length} role{filtered.length !== 1 ? "s" : ""} found
              </span>
              {activeDept !== "All" && (
                <button onClick={() => setActiveDept("All")}
                  className="flex items-center gap-1 text-xs font-black bg-[#b5f23d] text-black px-3 py-1 rounded-full">
                  {activeDept} ✕
                </button>
              )}
              {search && (
                <button onClick={() => setSearch("")}
                  className="flex items-center gap-1 text-xs font-black bg-black text-white px-3 py-1 rounded-full">
                  "{search}" ✕
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Dept pills */}
        <Reveal dir="up" delay={0.15}>
          <div className="flex flex-wrap gap-3 mb-10">
            {depts.map((d) => (
              <button key={d} onClick={() => setActiveDept(d)}
                className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest border-2 transition-all duration-200 ${
                  activeDept === d ? "bg-[#b5f23d] text-black border-[#b5f23d]" : "bg-white text-black border-black/10 hover:border-[#b5f23d]"
                }`}>
                {d}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((job, i) => (
              <JobCard key={i} job={job} i={i} onApply={setSelectedJob} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-gray-500 font-bold text-lg">No roles match your search.</p>
            <button onClick={() => { setSearch(""); setActiveDept("All"); setActiveType("All"); }}
              className="mt-5 px-6 py-3 bg-[#b5f23d] text-black font-black text-sm uppercase tracking-widest rounded-full">
              Clear Filters
            </button>
          </div>
        )}

      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedJob && <ApplyModal job={selectedJob} onClose={() => setSelectedJob(null)} />}
      </AnimatePresence>
    </section>
  );
}

/* ── CTA Banner ── */
function CTABanner() {
  return (
    <section className="bg-black py-24 px-6 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full border-4 border-[#b5f23d]/10 pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full border-4 border-[#b5f23d]/10 pointer-events-none" />
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <Reveal dir="up">
          <p className="text-[#b5f23d] font-black text-xs uppercase tracking-[0.3em] mb-4">Can't find your role?</p>
          <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
            Send Us Your{" "}
            <span className="text-black bg-[#b5f23d] px-4 py-1 rounded-[70px] inline-block">Resume</span>
          </h2>
          <p className="text-white/40 text-base leading-relaxed max-w-xl mx-auto mb-10">
            Don't see the perfect role? We're always looking for talented people. Drop us your resume and we'll reach out when something fits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group inline-flex items-center gap-3 px-8 py-4 bg-[#b5f23d] text-black font-black text-sm uppercase tracking-widest rounded-full hover:bg-white transition-all duration-300">
              Send Resume
              <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
            <button className="inline-flex items-center px-8 py-4 border-2 border-white/20 hover:border-[#b5f23d] text-white font-black text-sm uppercase tracking-widest rounded-full transition-all duration-300">
              Contact HR
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Root ── */
export default function Career() {
  return (
    <div className="font-sans antialiased">
      <CareerHero />
      <Ticker />
      <StatsBar />
      <Perks />
      <JobListings />
      <CTABanner />
    </div>
  );
}