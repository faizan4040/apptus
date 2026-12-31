import { useMemo, useRef, useState } from "react";
import { projectsData } from "./projectsData";

/* Palette: bg #080908 | lime #B7F63B | white #FFFFFF | grey #A3A3A3 | surface #1A1D18 */

const categories = ["All", ...new Set(projectsData.map((p) => p.category))];
const hostOf = (url) => new URL(url).hostname.replace(/^www\./, "");

const Arrow = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function ProjectShowcase() {
  const [cat, setCat] = useState("All");
  const [selectedId, setSelectedId] = useState(null);
  const rail = useRef(null);

  const list = useMemo(
    () => (cat === "All" ? projectsData : projectsData.filter((p) => p.category === cat)),
    [cat]
  );

  // Rail se jo project choose karo wahi upar featured mein dikhta hai
  const featured = list.find((p) => p.id === selectedId) || list[0];
  const index = list.findIndex((p) => p.id === featured?.id) + 1;

  const changeCat = (c) => {
    setCat(c);
    setSelectedId(null);
    rail.current?.scrollTo({ left: 0 });
  };

  const scrollRail = (dir) =>
    rail.current?.scrollBy({ left: dir * 320, behavior: "smooth" });

  if (!featured) return null;

  return (
    <section className="light py-24 bg-white text-[#080908] overflow-hidden" aria-label="Featured projects">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold">Featured work</h2>
          <p className="mt-3 text-[#5c6057] max-w-lg">
            Pick a project below to preview it, then open the live site.
          </p>
        </div>

        {/* Category chips */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => changeCat(c)}
              aria-pressed={cat === c}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm transition-all ${
                cat === c ? "clay-lime font-bold" : "clay text-[#5c6057] hover:text-[#080908]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Featured project */}
        <div className="clay rounded-[2.5rem] p-3 mb-10">
          <div key={featured.id} className="relative rounded-[2rem] overflow-hidden group animate-fade">
            <img
              src={featured.image}
              alt={featured.title}
              className="w-full h-[320px] sm:h-[460px] object-cover object-top group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080908] via-[#080908]/50 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 flex flex-wrap items-end justify-between gap-6">
              <div className="max-w-xl">
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="clay-lime text-xs font-bold px-3 py-1.5 rounded-full">{featured.category}</span>
                  <span className="bg-black/50 backdrop-blur text-xs text-white/80 px-3 py-1.5 rounded-full">{hostOf(featured.link)}</span>
                </div>
                <h3 className="text-3xl sm:text-4xl font-extrabold mb-2 text-white">{featured.title}</h3>
                <p className="text-white/80 leading-relaxed">{featured.description}</p>
              </div>
              <a
                href={featured.link}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-lime inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold btn-press"
              >
                Visit project <Arrow />
              </a>
            </div>
          </div>
        </div>

        {/* Rail controls */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-[#5c6057]">
            <span className="text-[#080908] font-semibold">{index}</span> / {list.length}
          </p>
          <div className="flex gap-3">
            <button onClick={() => scrollRail(-1)} aria-label="Scroll left" className="clay w-11 h-11 rounded-full grid place-items-center text-[#080908] text-lg btn-press">‹</button>
            <button onClick={() => scrollRail(1)} aria-label="Scroll right" className="clay w-11 h-11 rounded-full grid place-items-center text-[#080908] text-lg btn-press">›</button>
          </div>
        </div>

        {/* Horizontal rail */}
        <div ref={rail} className="flex gap-6 overflow-x-auto pb-8 pt-2 px-2 -mx-2 snap-x snap-mandatory no-scrollbar">
          {list.map((p) => {
            const active = p.id === featured.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedId(p.id)}
                aria-label={`Preview ${p.title}`}
                aria-current={active}
                className={`clay snap-start shrink-0 w-[280px] rounded-[2rem] p-3 text-left transition-all duration-300 hover:-translate-y-2 ${
                  active ? "ring-[3px] ring-[#B7F63B]" : ""
                }`}
              >
                <div className="h-40 overflow-hidden rounded-[1.5rem]">
                  <img src={p.image} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
                </div>
                <div className="px-2 pt-4 pb-2">
                  <span className="inline-block bg-[#B7F63B] text-[#080908] text-[11px] font-bold px-2.5 py-1 rounded-full mb-2">{p.category}</span>
                  <h4 className="font-semibold">{p.title}</h4>
                </div>
              </button>
            );
          })}
        </div>
      </div>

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
        .no-scrollbar { scrollbar-width: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        a:focus-visible, button:focus-visible { outline: 2px solid #B7F63B; outline-offset: 3px; }
        @keyframes fade { from { opacity: 0; } to { opacity: 1; } }
        .animate-fade { animation: fade .35s ease-out; }
        @media (prefers-reduced-motion: reduce) { .animate-fade { animation: none; } }
      `}</style>
    </section>
  );
}