import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Award, Bookmark, Briefcase, Clock, MapPin, Search, TrendingUp, Users, X } from "lucide-react";
import { ClayStyles, Rise } from "../components/Clay";
import RoadTimeline from "../components/RoadTimeline";
import ApplyDialog from "../components/ApplyDialog";
import { JOBS, rupees, years } from "../data/jobs";

// ---- Yahan apni details badlo ----
const HR_EMAIL = "info@kodavvy.com"; // applications is email par aati hain
const HERO_PHOTO = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80";
const TICKER = ["We're Hiring", "Join kodavvy", "Build the Future", "Grow Your Career", "Jaipur, Rajasthan", "Full-Time Roles"];
const PERKS = [
  { icon: TrendingUp, title: "Career Growth", tone: "ac-lime", desc: "Clear paths, mentorship, and skill-building programs to accelerate your journey." },
  { icon: Users, title: "Great Culture", tone: "", desc: "A collaborative, inclusive team where ideas are heard and celebrated." },
  { icon: Award, title: "Recognition", tone: "ac-butter", desc: "We celebrate achievements, both big and small, every step of the way." },
  { icon: Clock, title: "Work-Life Balance", tone: "ac-mint", desc: "Flexible hours and a culture that respects your time outside of work." },
];
const STEPS = [
  { title: "Pick a role", tone: "ac-lime", desc: "Filter the openings by department or work mode and choose the one that fits you.", tags: ["Search", "Filter", "Save"] },
  { title: "Fill the short form", tone: "ac-mint", desc: "Add your name, email and mobile number, plus a resume or portfolio link if you have one.", tags: ["Contact details", "Portfolio link"] },
  { title: "Attach resume and send", tone: "ac-butter", desc: "Your email opens with the details filled in. Attach your resume, press send, and it reaches our team.", tags: ["Email", "Resume"] },
];

/* ---- Everything below is worked out from src/data/jobs.js ---- */
const count = (key) => Object.entries(JOBS.reduce((n, j) => ({ ...n, [j[key]]: (n[j[key]] || 0) + 1 }), {}));
const DEPARTMENTS = count("department");
const MODES = count("mode");
const TONES = ["ac-lime", "ac-butter", "ac-mint", "ac-sage"];
const toneOf = (dept) => TONES[DEPARTMENTS.findIndex(([d]) => d === dept) % TONES.length];
const STATS = JOBS.length
  ? [
      [JOBS.length, JOBS.length === 1 ? "Open position" : "Open positions"],
      [DEPARTMENTS.length, DEPARTMENTS.length === 1 ? "Department hiring" : "Departments hiring"],
      [rupees(Math.max(...JOBS.map((j) => j.salary))), "Highest monthly salary"],
      [years(Math.min(...JOBS.map((j) => j.minYears))), "Experience to start"],
    ]
  : [];

const SAVED_KEY = "kodavvy-saved-jobs";
const readSaved = () => {
  try {
    const list = JSON.parse(localStorage.getItem(SAVED_KEY));
    return Array.isArray(list) ? list.filter((id) => JOBS.some((j) => j.id === id)) : [];
  } catch {
    return [];
  }
};

const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
  });

const Eyebrow = ({ children, tone = "ac-sage" }) => (
  <span className={`ac-clay ac-chip ${tone} inline-block px-5 py-2.5 text-sm font-bold`}>{children}</span>
);

function Hero() {
  const photo = <img src={HERO_PHOTO} alt="Bright open office with desks and meeting space" className="ac-hero-photo h-full w-full object-cover" />;
  return (
    <section className="ac-hero flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <div className="ac-clay ac-hero-panel relative flex w-full md:items-center">
        <div className="absolute inset-y-4 right-4 hidden w-[38%] md:block xl:w-[42%]">{photo}</div>
        <div aria-hidden="true" className="ac-clay ac-ball ac-butter ac-float absolute bottom-[9%] right-[37%] hidden h-24 w-24 xl:block" />
        <div aria-hidden="true" className="ac-clay ac-ball ac-lime ac-float absolute bottom-[23%] right-[33.5%] hidden h-12 w-12 xl:block" style={{ animationDelay: "-2.5s" }} />
        <div aria-hidden="true" className="ac-clay ac-ball ac-ink absolute right-4 top-4 z-20 h-24 w-24 sm:right-8 sm:top-8 xl:right-10 xl:top-10 xl:h-36 xl:w-36">
          <svg viewBox="0 0 120 120" className="ac-spin h-full w-full">
            <defs><path id="career-ring" d="M60,60 m-43,0 a43,43 0 1,1 86,0 a43,43 0 1,1 -86,0" /></defs>
            <text fontSize="10" fill="#B7F63B" fontWeight="700">
              <textPath href="#career-ring" textLength="268" lengthAdjust="spacing">KODAVVY · WE&apos;RE HIRING · JOIN US ·</textPath>
            </text>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="ac-clay ac-ball ac-flat ac-lime flex h-11 w-11 items-center justify-center xl:h-14 xl:w-14"><ArrowUpRight className="h-5 w-5" /></span>
          </span>
        </div>

        <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-7xl flex-col px-4 pb-4 pt-7 sm:px-8 sm:py-[min(4svh,2rem)] md:block">
          <div className="pointer-events-auto md:max-w-[56%] xl:max-w-[60%]">
            <span className="ac-clay ac-chip ac-sage mb-[min(3svh,1.5rem)] inline-block px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.08em] sm:px-5 sm:text-sm sm:tracking-[0.16em]">We&apos;re Hiring</span>
            <h1 className="text-[clamp(2.6rem,min(12vw,8svh),4rem)] font-black leading-[1.05] md:text-[clamp(2.5rem,min(4.6vw,9.2svh),5rem)]">
              Latest Job Openings at <span className="ac-clay ac-hero-pill ac-lime mt-2">kodavvy</span>
            </h1>
            <p className="mt-[min(2.5svh,1.25rem)] max-w-lg text-base leading-relaxed text-[#48523A] xl:[@media(min-height:760px)]:text-lg">
              Looking for a workplace where your skills make a real difference? Be part of a team that values innovation, growth, and meaningful work.
            </p>
            <div className="mt-[min(3.5svh,1.75rem)] flex flex-wrap gap-2.5 sm:gap-4">
              <button type="button" onClick={() => scrollToId("openings")} className="ac-clay ac-chip ac-btn ac-ink inline-flex items-center gap-2 px-4 py-3.5 text-[15px] font-bold sm:gap-3 sm:px-8 sm:text-base md:px-6 xl:px-8">
                View Openings <ArrowUpRight className="h-5 w-5" />
              </button>
              <Link to="/contactus" className="ac-clay ac-chip ac-btn inline-flex items-center px-4 py-3.5 text-[15px] font-bold sm:px-8 sm:text-base md:px-6 xl:px-8">Contact HR</Link>
            </div>
          </div>
          <div className="relative mt-5 min-h-28 grow md:hidden"><div className="absolute inset-0">{photo}</div></div>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  const tones = ["ac-lime", "", "ac-sage", "ac-ink", "ac-butter", "", "ac-mint"];
  return (
    <div className="overflow-hidden pb-6 pt-10">
      <div className="ac-marquee flex py-5">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0} className="flex">
            {TICKER.map((t, i) => <li key={t} className={`ac-clay ac-chip ${tones[i % tones.length]} mr-5 whitespace-nowrap px-7 py-4 text-base font-bold`}>{t}</li>)}
          </ul>
        ))}
      </div>
    </div>
  );
}

function JobCard({ job, saved, onSave, onApply }) {
  const facts = [[MapPin, job.location], [Briefcase, job.type], [Clock, years(job.minYears)]];
  return (
    <article className="ac-clay flex h-full flex-col p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <ul className="flex flex-wrap gap-2.5">
          <li className={`ac-clay ac-chip ${toneOf(job.department)} px-4 py-2 text-sm font-bold`}>{job.department}</li>
          <li className="ac-clay ac-chip px-4 py-2 text-sm font-bold">{job.mode}</li>
        </ul>
        <button type="button" onClick={onSave} aria-pressed={saved} aria-label={`Save ${job.title}`} title={saved ? "Remove from saved" : "Save this job"} className={`ac-clay ac-ball ac-btn ${saved ? "ac-ink" : ""} flex h-12 w-12 shrink-0 items-center justify-center`}>
          <Bookmark className="h-5 w-5" fill={saved ? "currentColor" : "none"} />
        </button>
      </div>
      <h3 className="mt-6 text-2xl font-black leading-tight sm:text-[1.75rem]">{job.title}</h3>
      <p className="mt-3 leading-relaxed text-[#3A4330]">{job.desc}</p>
      <ul className="mb-7 mt-5 flex flex-wrap gap-x-6 gap-y-2.5 text-[15px] font-bold text-[#3A4330]">
        {facts.map((fact) => { const Icon = fact[0]; return <li key={fact[1]} className="inline-flex items-center gap-2"><Icon className="h-4 w-4 shrink-0" /> {fact[1]}</li>; })}
      </ul>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t-2 border-[#CBD8B1] pt-6">
        <p><span className="text-2xl font-black">{rupees(job.salary)}</span> <span className="text-[#48523A]">/month</span></p>
        <button type="button" onClick={onApply} aria-label={`Apply for ${job.title}`} className="ac-clay ac-chip ac-btn ac-ink inline-flex items-center gap-2.5 px-6 py-3.5 font-bold">Apply Now <ArrowUpRight className="h-5 w-5" /></button>
      </div>
    </article>
  );
}

const Pill = ({ on, onClick, label, n }) => (
  <button type="button" aria-pressed={on} onClick={onClick} className={`ac-clay ac-chip ac-btn ${on ? "ac-ink" : ""} inline-flex items-center gap-2.5 px-5 py-3 text-[15px] font-bold`}>
    {label} <span className={on ? "text-[#B7F63B]" : "text-[#48523A]"}>{n}</span>
  </button>
);

function Openings({ onApply }) {
  const [query, setQuery] = useState("");
  const [dept, setDept] = useState("");
  const [mode, setMode] = useState("");
  const [onlySaved, setOnlySaved] = useState(false);
  const [saved, setSaved] = useState(readSaved);

  useEffect(() => {
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(saved)); } catch { /* storage blocked: saved jobs last for this visit */ }
  }, [saved]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const list = JOBS.filter((j) => {
    const text = `${j.title} ${j.department} ${j.mode} ${j.location} ${j.desc}`.toLowerCase();
    return (!dept || j.department === dept) && (!mode || j.mode === mode) && (!onlySaved || saved.includes(j.id)) && words.every((w) => text.includes(w));
  });
  const filtered = Boolean(words.length || dept || mode || onlySaved);
  const reset = () => { setQuery(""); setDept(""); setMode(""); setOnlySaved(false); };
  const toggleSave = (id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <section id="openings" className="scroll-mt-24 px-4 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-7xl">
        <Rise className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Eyebrow>Open Roles</Eyebrow>
            <h2 className="ac-h2 mt-6">Join Our Team</h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-[#48523A]">Explore opportunities and grow your career with us. All roles are based in Jaipur, Rajasthan.</p>
        </Rise>

        {JOBS.length === 0 ? (
          <div className="ac-well mt-12 px-6 py-16 text-center text-lg">No openings right now. Send us your resume below and we&apos;ll reach out when something fits.</div>
        ) : (
          <>
            <div className="ac-clay mt-12 p-5 sm:p-7">
              <div className="relative">
                <Search aria-hidden="true" className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2" />
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search jobs" placeholder="Search by role or skill" className="ac-field w-full py-4 pl-14 pr-5 text-base placeholder:text-[#5B664A]" />
              </div>
              <div role="group" aria-label="Department" className="mt-6 flex flex-wrap gap-3">
                <Pill label="All" n={JOBS.length} on={!dept} onClick={() => setDept("")} />
                {DEPARTMENTS.map(([d, n]) => <Pill key={d} label={d} n={n} on={dept === d} onClick={() => setDept(dept === d ? "" : d)} />)}
              </div>
              <div role="group" aria-label="Work mode and saved jobs" className="mt-5 flex flex-wrap gap-3 border-t-2 border-[#CBD8B1] pt-5">
                {MODES.map(([m, n]) => <Pill key={m} label={m} n={n} on={mode === m} onClick={() => setMode(mode === m ? "" : m)} />)}
                <Pill label="Saved" n={saved.length} on={onlySaved} onClick={() => setOnlySaved(!onlySaved)} />
              </div>
            </div>

            <div className="mt-8 flex min-h-12 flex-wrap items-center justify-between gap-3">
              <p role="status" className="font-bold">{list.length} of {JOBS.length} {JOBS.length === 1 ? "role" : "roles"}</p>
              {filtered && <button type="button" onClick={reset} className="ac-clay ac-chip ac-btn inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold"><X className="h-4 w-4" /> Clear filters</button>}
            </div>

            {list.length ? (
              <ul className="mt-5 grid gap-7 lg:grid-cols-2">
                {list.map((job) => (
                  <li key={job.id} className="min-w-0 lg:odd:last:col-span-2">
                    <JobCard job={job} saved={saved.includes(job.id)} onSave={() => toggleSave(job.id)} onApply={() => onApply(job)} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="ac-well mt-5 px-6 py-16 text-center">
                <h3 className="text-2xl font-black">{onlySaved && !saved.length ? "No saved jobs yet" : "No roles match"}</h3>
                <p className="mt-3 text-[#48523A]">{onlySaved && !saved.length ? "Use the bookmark on any job card to keep it here." : "Try another word or clear the filters."}</p>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}

export default function Career() {
  const [applying, setApplying] = useState(null); // null | { job } ; job null = general application

  return (
    <div className="ac-root overflow-x-clip">
      <ClayStyles />
      <Hero />
      <Ticker />

      {STATS.length > 0 && (
        <section aria-label="Hiring at a glance" className="px-4 py-8 sm:px-8">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:gap-7 lg:grid-cols-4">
            {STATS.map(([value, label], i) => (
              <Rise key={label} delay={i * 0.08} className={`ac-clay ${["ac-lime", "", "ac-butter", "ac-mint"][i]} flex flex-col-reverse justify-end gap-1.5 p-5 sm:p-7`}>
                <dt className="text-sm font-bold text-[#3A4330] sm:text-base">{label}</dt>
                <dd className="whitespace-nowrap text-[clamp(1.1rem,5.2vw,2.25rem)] lg:text-[clamp(1.6rem,2.7vw,2.5rem)] font-black leading-tight">{value}</dd>
              </Rise>
            ))}
          </dl>
        </section>
      )}

      <section className="px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Rise>
            <Eyebrow>Why kodavvy</Eyebrow>
            <h2 className="ac-h2 mt-6">Why Work With Us?</h2>
          </Rise>
          <ul className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {PERKS.map((perk, i) => {
              const Icon = perk.icon;
              return (
                <li key={perk.title} className="min-w-0">
                  <Rise delay={i * 0.08} className="h-full">
                    <div className={`ac-clay ac-lift ${perk.tone} h-full p-7`}>
                      <span className="ac-clay ac-ball ac-ink flex h-16 w-16 items-center justify-center"><Icon className="h-7 w-7 text-[#B7F63B]" /></span>
                      <h3 className="mt-7 text-2xl font-black leading-tight">{perk.title}</h3>
                      <p className="mt-3 leading-relaxed text-[#3A4330]">{perk.desc}</p>
                    </div>
                  </Rise>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Openings onApply={(job) => setApplying({ job })} />

      <section className="px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <Rise className="text-center">
            <Eyebrow>How to apply</Eyebrow>
            <h2 className="ac-h2 mt-6">Three Steps to Apply</h2>
          </Rise>
          <RoadTimeline steps={STEPS} className="mt-14" />
        </div>
      </section>

      <section className="px-4 pb-24 pt-8 sm:px-8">
        <Rise className="mx-auto max-w-7xl">
          <div className="ac-clay ac-ink relative overflow-hidden px-6 py-14 text-center sm:px-12 sm:py-20">
            <span className="ac-clay ac-chip ac-flat ac-butter inline-block text-[#14170F] px-5 py-2.5 text-sm font-bold">Can&apos;t find your role?</span>
            <h2 className="ac-h2 mt-7 text-white">Send Us Your <span className="text-[#B7F63B]">Resume</span></h2>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#D5DDC6]">Don&apos;t see the perfect role? We&apos;re always looking for talented people. Drop us your resume and we&apos;ll reach out when something fits.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <button type="button" onClick={() => setApplying({ job: null })} className="ac-clay ac-chip ac-flat ac-btn ac-lime inline-flex text-[#14170F] items-center gap-3 px-8 py-4 font-bold">Send Resume <ArrowUpRight className="h-5 w-5" /></button>
              <Link to="/contactus" className="ac-clay ac-chip ac-flat ac-btn inline-flex items-center px-8 py-4 font-bold text-[#14170F]">Contact HR</Link>
            </div>
          </div>
        </Rise>
      </section>

      {applying && <ApplyDialog job={applying.job} email={HR_EMAIL} onClose={() => setApplying(null)} />}
    </div>
  );
}
