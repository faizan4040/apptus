import React, { useEffect, useMemo, useState } from "react";
import ProjectShowcase from "./ProjectShowcase";
import { projectsData } from "./projectsData";

/* Palette: bg #080908 | lime #B7F63B | white #FFFFFF | grey #A3A3A3 | surface #1A1D18 */

// Tabs aur category chips ab projectsData se khud bante hain
const topTabs = ["All", ...new Set(projectsData.map((p) => p.type))];
const categories = ["All", ...new Set(projectsData.map((p) => p.category))];
const hostOf = (url) => new URL(url).hostname.replace(/^www\./, "");

const Arrow = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

const Portfolio = () => {
  const [tab, setTab] = useState("All");
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  const inTab = useMemo(() => (tab === "All" ? projectsData : projectsData.filter((p) => p.type === tab)), [tab]);
  const counts = useMemo(() => {
    const m = { All: inTab.length };
    inTab.forEach((p) => (m[p.category] = (m[p.category] || 0) + 1));
    return m;
  }, [inTab]);

  const list = useMemo(
    () =>
      inTab.filter(
        (p) =>
          (cat === "All" || p.category === cat) &&
          p.title.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [inTab, cat, query]
  );

  // Quick view: Esc se band, background scroll lock
  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  const marquee = [...categories.slice(1), ...categories.slice(1)];

  return (
    <div className="w-full bg-[#080908] text-white overflow-x-hidden">
      {/* ============ FLOATING NAV ============ */}
      <header className="fixed top-4 inset-x-0 z-40 flex justify-center px-4">
        <nav className="clay rounded-full pl-6 pr-2 py-2 flex items-center gap-6" aria-label="Main">
          <span className="font-extrabold tracking-tight">kodavvy</span>
          <a href="#work" className="hidden sm:block text-sm text-[#A3A3A3] hover:text-white">Work</a>
          <a href="#process" className="hidden sm:block text-sm text-[#A3A3A3] hover:text-white">Why us</a>
          <a href="#contact" className="clay-lime rounded-full px-5 py-2 text-sm font-bold">Contact</a>
        </nav>
      </header>

      {/* ============ HERO ============ */}
      <section className="relative pt-40 pb-24 overflow-hidden">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[42rem] h-[42rem] rounded-full bg-[#B7F63B]/10 blur-3xl animate-blob" />
        <div className="relative max-w-6xl mx-auto px-6">
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-extrabold tracking-tight leading-[1.02]">
            We build products
            <span className="inline-block align-middle mx-3 w-24 md:w-40 h-10 md:h-16 rounded-full overflow-hidden clay-lime p-1">
              <img src={projectsData[0].image} alt="" className="w-full h-full object-cover rounded-full" />
            </span>
            people love to use.
          </h1>
          <p className="mt-8 max-w-xl text-lg text-[#A3A3A3]">
            Websites, mobile apps and AI tools for startups and enterprises, designed to look
            sharp and built to scale.
          </p>
          <div className="mt-10 flex flex-wrap gap-5">
            <a href="#work" className="clay-lime px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 btn-press">
              See our work <Arrow />
            </a>
            <a href="#contact" className="clay px-8 py-4 rounded-full font-semibold btn-press">
              Talk to us
            </a>
          </div>
        </div>

        {/* Industries marquee */}
        <div className="relative mt-20 overflow-hidden" aria-hidden="true">
          <div className="flex gap-4 w-max animate-marquee">
            {marquee.map((c, i) => (
              <span key={i} className="clay-inset rounded-full px-6 py-3 text-sm text-[#A3A3A3] whitespace-nowrap">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      <ProjectShowcase />

      {/* ============ WORK ============ */}
      <section id="work" className="py-24 bg-[#080908] text-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-end justify-between gap-8 mb-10">
            <div>
              <h2 className="text-4xl md:text-6xl font-extrabold">Selected work</h2>
              <p className="mt-3 text-[#A3A3A3] max-w-lg">
                Click any project for a quick look, then visit the live product.
              </p>
            </div>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects"
              aria-label="Search projects"
              className="clay-inset rounded-full px-6 py-3.5 text-sm bg-transparent placeholder:text-[#A3A3A3] outline-none focus:ring-2 focus:ring-[#B7F63B] w-full sm:w-72"
            />
          </div>

          {/* Service tabs (segmented) */}
          <div className="clay-inset rounded-full p-2 inline-flex flex-wrap gap-1 mb-6" role="tablist">
            {topTabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => { setTab(t); setCat("All"); }}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  tab === t ? "clay-lime" : "text-[#A3A3A3] hover:text-white"
                }`}
              >
                {t} <span className="opacity-60 ml-1">{t === "All" ? projectsData.length : projectsData.filter((p) => p.type === t).length}</span>
              </button>
            ))}
          </div>

          {/* Category chips */}
          <div className="flex gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar">
            {categories.map((c) => {
              const n = counts[c] || 0;
              const disabled = c !== "All" && n === 0;
              return (
                <button
                  key={c}
                  disabled={disabled}
                  onClick={() => setCat(c)}
                  className={`shrink-0 rounded-full px-5 py-2.5 text-sm transition-all ${
                    cat === c
                      ? "clay-lime font-bold"
                      : disabled
                      ? "clay text-[#A3A3A3]/30 cursor-not-allowed"
                      : "clay text-[#A3A3A3] hover:text-white"
                  }`}
                >
                  {c} <span className="opacity-60 ml-1">{n}</span>
                </button>
              );
            })}
          </div>

          {/* Bento grid: pehla project bada */}
          {list.length === 0 ? (
            <p className="clay rounded-[2rem] p-12 text-center text-[#A3A3A3]">
              Is filter mein koi project nahi mila. Doosri category try karo ya search clear karo.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {list.map((p, i) => {
                const big = i === 0 && list.length > 2;
                return (
                  <article
                    key={p.id}
                    className={`clay rounded-[2rem] p-3 group flex flex-col transition-transform duration-300 hover:-translate-y-2 ${
                      big ? "xl:col-span-2" : ""
                    }`}
                  >
                    <button
                      onClick={() => setSelected(p)}
                      className={`relative w-full overflow-hidden rounded-[1.5rem] text-left ${big ? "h-80" : "h-56"}`}
                      aria-label={`Quick view: ${p.title}`}
                    >
                      <img src={p.image} alt={p.title} loading="lazy" className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute top-3 left-3 clay-lime text-xs font-bold px-3 py-1.5 rounded-full">
                        {p.category}
                      </span>
                      <span className="absolute bottom-3 right-3 clay rounded-full px-4 py-2 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                        Quick view
                      </span>
                    </button>
                    <div className="px-3 pt-5 pb-3 flex items-center justify-between gap-4">
                      <div>
                        <h3 className="font-semibold text-lg">{p.title}</h3>
                        <p className="text-sm text-[#A3A3A3] mt-1 line-clamp-2">{p.description}</p>
                        <p className="text-xs text-[#B7F63B] mt-2">{hostOf(p.link)}</p>
                      </div>
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${p.title}`}
                        className="clay-lime shrink-0 w-11 h-11 rounded-full grid place-items-center btn-press"
                      >
                        <Arrow />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ============ WHY US ============ */}
      <section id="process" className="light py-24 bg-white text-[#080908] scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[1fr_1.4fr] gap-14 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Built for speed, designed to last.
            </h2>
            <p className="mt-5 text-[#5c6057] max-w-md leading-relaxed">
              We guide your business through digital transformation using scalable, modern
              solutions, from first sketch to long-term support.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              ["Design first", "Clickable prototypes before a single line of production code."],
              ["Ships in sprints", "A working build every two weeks that you can actually use."],
              ["Made to scale", "Clean architecture that grows from 100 to 100,000 users."],
              ["We stay after launch", "Monitoring, fixes and new features whenever you need them."],
            ].map(([t, d], i) => (
              <div key={t} className={`clay rounded-[2rem] p-7 ${i % 2 ? "sm:translate-y-6" : ""}`}>
                <span className="clay-lime block w-10 h-10 rounded-full mb-4" aria-hidden="true" />
                <h3 className="font-bold text-lg">{t}</h3>
                <p className="mt-2 text-sm text-[#5c6057] leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section id="contact" className="pt-16 pb-28 scroll-mt-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="clay rounded-[3rem] px-8 py-16 md:px-16 text-center relative overflow-hidden">
            <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[30rem] h-[30rem] rounded-full bg-[#B7F63B]/10 blur-3xl" />
            <h2 className="relative text-4xl md:text-6xl font-extrabold leading-tight">
              Got an idea? Let&apos;s build it.
            </h2>
            <p className="relative mt-5 text-[#A3A3A3] max-w-lg mx-auto">
              Tell us what you&apos;re working on. We reply within one business day.
            </p>
            <div className="relative mt-10 flex flex-wrap justify-center gap-5">
              <a href="mailto:hello@kodavvy.com" className="clay-lime px-9 py-4 rounded-full font-bold inline-flex items-center gap-2 btn-press">
                Start a project <Arrow />
              </a>
              <a href="#work" className="clay-inset px-9 py-4 rounded-full font-semibold btn-press">
                Browse work again
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ QUICK VIEW MODAL ============ */}
      {selected && (
        <div
          className="fixed inset-0 z-50 grid place-items-center p-4 bg-[#080908]/80 backdrop-blur-sm"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
        >
          <div
            className="clay rounded-[2.5rem] p-4 w-full max-w-3xl max-h-[92vh] overflow-y-auto animate-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img src={selected.image} alt={selected.title} className="w-full h-64 sm:h-80 object-cover object-top rounded-[2rem]" />
              <button
                onClick={() => setSelected(null)}
                aria-label="Close quick view"
                autoFocus
                className="clay absolute top-3 right-3 w-10 h-10 rounded-full grid place-items-center text-lg"
              >
                ×
              </button>
            </div>
            <div className="p-5 sm:p-7">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="clay-lime text-xs font-bold px-3 py-1.5 rounded-full">{selected.category}</span>
                <span className="clay-inset text-xs text-[#A3A3A3] px-3 py-1.5 rounded-full">{selected.type}</span>
                <span className="clay-inset text-xs text-[#B7F63B] px-3 py-1.5 rounded-full">{hostOf(selected.link)}</span>
              </div>
              <h3 className="text-3xl font-extrabold">{selected.title}</h3>
              <p className="mt-3 text-[#A3A3A3] leading-relaxed max-w-xl">{selected.description}</p>
              <a
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-lime mt-7 inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold btn-press"
              >
                Visit project <Arrow />
              </a>
            </div>
          </div>
        </div>
      )}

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
        .clay-inset {
          background: #0f110e;
          box-shadow:
            inset 6px 6px 12px rgba(0,0,0,.7),
            inset -4px -4px 10px rgba(255,255,255,.04);
        }
        .light .clay {
          background: #F3F5EF;
          box-shadow:
            14px 14px 30px rgba(8,9,8,.14),
            -10px -10px 24px rgba(255,255,255,.95),
            inset 5px 5px 10px rgba(255,255,255,.95),
            inset -7px -7px 14px rgba(8,9,8,.07);
        }
        .light .clay-inset {
          background: #E9ECE4;
          box-shadow:
            inset 6px 6px 12px rgba(8,9,8,.14),
            inset -5px -5px 10px rgba(255,255,255,.95);
        }
        .light .clay-lime {
          box-shadow:
            8px 8px 18px rgba(8,9,8,.2),
            inset 4px 4px 8px rgba(255,255,255,.6),
            inset -5px -5px 10px rgba(90,130,0,.4);
        }
        .light a:focus-visible, .light button:focus-visible { outline-color: #080908; }
        .btn-press { transition: transform .2s; }
        .btn-press:hover { transform: translateY(-3px); }
        .btn-press:active { transform: translateY(2px); }

        a:focus-visible, button:focus-visible, input:focus-visible {
          outline: 2px solid #B7F63B; outline-offset: 3px;
        }
        .no-scrollbar { scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }

        @keyframes blob {
          0%,100% { transform: translate(-50%,0) scale(1); }
          50% { transform: translate(-46%,30px) scale(1.1); }
        }
        .animate-blob { animation: blob 10s ease-in-out infinite; }

        @keyframes marquee { to { transform: translateX(-50%); } }
        .animate-marquee { animation: marquee 40s linear infinite; }

        @keyframes pop {
          from { opacity: 0; transform: translateY(16px) scale(.97); }
          to { opacity: 1; transform: none; }
        }
        .animate-pop { animation: pop .25s ease-out; }

        @media (prefers-reduced-motion: reduce) {
          .animate-blob, .animate-marquee, .animate-pop { animation: none; }
        }
      `}</style>
    </div>
  );
};

export default Portfolio;