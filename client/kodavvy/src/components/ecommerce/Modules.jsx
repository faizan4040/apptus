import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Plus, X } from "lucide-react";
import { modules } from "../../data/ecommerce";
import Reveal from "./Reveal";

function ModuleDialog({ module, added, onToggle, onPlan, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="module-title"
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="ecom-dialog m-auto w-[min(560px,calc(100vw-32px))] max-h-[calc(100dvh-32px)] rounded-3xl bg-white text-gray-900 p-0 shadow-2xl"
    >
      <div className="relative bg-linear-to-br from-[#080908] via-[#12150f] to-[#26301a] text-white p-8 pr-16">
        <module.icon size={32} className="text-[#b7f63b] mb-4" aria-hidden="true" />
        <h3 id="module-title" className="text-2xl font-bold">{module.title}</h3>
        <p className="mt-2 text-gray-200">{module.text}</p>
        <button type="button" onClick={onClose} aria-label="Close" className="absolute top-5 right-5 w-10 h-10 grid place-items-center rounded-full bg-white/15 hover:bg-white/25 cursor-pointer"><X size={20} aria-hidden="true" /></button>
      </div>
      <div className="p-8">
        <p className="font-semibold mb-4">What we can include</p>
        <ul className="space-y-3 text-gray-700">
          {module.items.map((item) => <li key={item} className="flex gap-3"><Check size={20} className="text-[#4f7a00] shrink-0 mt-0.5" aria-hidden="true" />{item}</li>)}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <button type="button" onClick={onToggle} aria-pressed={added} className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold cursor-pointer active:scale-95 transition ${added ? "bg-[#e3ffa6] text-[#3a5a00]" : "bg-[#b7f63b] text-black"}`}>
            {added ? <Check size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}{added ? "Added to my plan" : "Add to my plan"}
          </button>
          {added && <button type="button" onClick={onPlan} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold border border-gray-300 hover:border-black cursor-pointer">See my plan <ArrowRight size={18} aria-hidden="true" /></button>}
        </div>
      </div>
    </dialog>
  );
}

export default function Modules({ chosen, onToggle, onPlan }) {
  const track = useRef(null);
  const [scroll, setScroll] = useState({ at: 0, size: 1 }); // both are parts of 1
  const [open, setOpen] = useState(null);

  const measure = () => {
    const el = track.current;
    if (!el) return; // the page is closing
    setScroll({ at: el.scrollLeft / el.scrollWidth, size: el.clientWidth / el.scrollWidth });
  };
  useEffect(() => {
    const watcher = new ResizeObserver(measure);
    watcher.observe(track.current);
    return () => watcher.disconnect();
  }, []);

  const move = (dir) => {
    const el = track.current;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (el.children[1].offsetLeft - el.children[0].offsetLeft), behavior: smooth ? "smooth" : "auto" });
  };
  const arrows = [
    { dir: -1, icon: ArrowLeft, label: "Previous modules", off: scroll.at <= 0.005 },
    { dir: 1, icon: ArrowRight, label: "Next modules", off: scroll.at + scroll.size >= 0.995 },
  ];

  return (
    <section className="bg-[#f9fafc] py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 max-w-3xl leading-tight text-balance">Websites Tailored For Diverse Industry Verticals</h2>
          <div className="flex gap-3">
            {arrows.map((a) => (
              <button key={a.dir} type="button" onClick={() => move(a.dir)} disabled={a.off} aria-label={a.label} className="w-12 h-12 grid place-items-center rounded-full bg-[#080908] text-[#b7f63b] cursor-pointer hover:bg-[#b7f63b] hover:text-black active:scale-90 transition disabled:bg-gray-200 disabled:text-gray-500 disabled:cursor-not-allowed">
                <a.icon size={20} aria-hidden="true" />
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul ref={track} onScroll={measure} className="relative ecom-hide-scroll mt-10 -mx-2 px-2 scroll-px-2 py-4 flex gap-6 overflow-x-auto snap-x snap-mandatory">
            {modules.map((m) => {
              const added = chosen.includes(m.id);
              return (
                <li key={m.id} className="group snap-start shrink-0 w-full sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)] rounded-3xl bg-white border border-gray-200 p-8 flex flex-col transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_50px_rgba(8,9,8,0.14)]">
                  <span className="w-14 h-14 rounded-2xl grid place-items-center bg-[#080908] text-[#b7f63b] transition-colors duration-300 group-hover:bg-[#b7f63b] group-hover:text-black"><m.icon size={24} aria-hidden="true" /></span>
                  <h3 className="mt-6 text-xl font-bold text-gray-900">{m.title}</h3>
                  <p className="mt-2 mb-6 text-gray-600">{m.text}</p>
                  <div className="mt-auto flex items-center justify-between gap-3">
                    <button type="button" onClick={() => setOpen(m)} aria-label={`Explore Module: ${m.title}`} className="inline-flex items-center gap-2 py-2 font-semibold text-[#4f7a00] cursor-pointer hover:text-black">
                      Explore Module <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </button>
                    {added && <span className="inline-flex items-center gap-1 text-sm font-medium text-[#3a5a00] bg-[#e3ffa6] rounded-full px-3 py-1"><Check size={14} aria-hidden="true" /> In plan</span>}
                  </div>
                </li>
              );
            })}
          </ul>
          <div aria-hidden="true" className="mt-6 h-1 rounded-full bg-gray-200 overflow-hidden">
            <div data-bar className="h-full rounded-full bg-[#6f9a14]" style={{ width: `${scroll.size * 100}%`, marginLeft: `${scroll.at * 100}%` }} />
          </div>
        </Reveal>
      </div>

      {open && (
        <ModuleDialog
          module={open}
          added={chosen.includes(open.id)}
          onToggle={() => onToggle(open.id)}
          onPlan={() => { setOpen(null); onPlan(); }}
          onClose={() => setOpen(null)}
        />
      )}
    </section>
  );
}
