import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowRight, Check, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { modules, platforms } from "../../data/ecommerce";
import Reveal from "./Reveal";

const chip = (on) =>
  `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-left cursor-pointer active:scale-95 transition ${on ? "bg-[#b7f63b] text-black border-[#b7f63b]" : "border-white/30 hover:border-[#b7f63b]"}`;

export default function PlanBuilder({ ref, platform, onPlatform, chosen, onToggle }) {
  const platformName = platforms.find((p) => p.id === platform)?.name;
  const picked = modules.filter((m) => chosen.includes(m.id));
  const message = [
    "Hi kodavvy, I want to build an online store.",
    `Platform: ${platformName || "not sure yet, please suggest one"}`,
    picked.length > 0 && `Modules: ${picked.map((m) => m.title).join(", ")}`,
  ].filter(Boolean).join("\n");

  return (
    <section ref={ref} id="plan" className="bg-white py-24 px-6 scroll-mt-4">
      <Reveal className="max-w-7xl mx-auto">
        <div className="bg-linear-to-br from-[#080908] via-[#12150f] to-[#26301a] text-white rounded-4xl shadow-[0_20px_80px_rgba(0,0,0,0.3)] p-6 sm:p-10 md:p-16 grid lg:grid-cols-[1fr_380px] gap-12">
          <div className="min-w-0">
            <h2 className="text-3xl md:text-5xl font-bold leading-tight text-balance">Plan your store in two choices</h2>
            <h3 className="mt-10 mb-4 text-lg font-semibold">Which platform?</h3>
            <div className="flex flex-wrap gap-3">
              {[...platforms, { id: "", name: "Not sure yet" }].map((p) => (
                <button key={p.id} type="button" onClick={() => onPlatform(p.id)} aria-pressed={p.id === platform} className={chip(p.id === platform)}>
                  {p.icon && <p.icon size={p.wide ? 28 : 18} aria-hidden="true" />}{p.name}
                </button>
              ))}
            </div>
            <h3 className="mt-8 mb-4 text-lg font-semibold">What should it include?</h3>
            <div className="flex flex-wrap gap-3">
              {modules.map((m) => {
                const on = chosen.includes(m.id);
                return (
                  <button key={m.id} type="button" onClick={() => onToggle(m.id)} aria-pressed={on} className={chip(on)}>
                    {on ? <Check size={18} className="shrink-0" aria-hidden="true" /> : <Plus size={18} className="shrink-0" aria-hidden="true" />}{m.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-3xl bg-white text-gray-900 p-7 flex flex-col min-h-90">
            <h3 className="text-xl font-bold">Your plan</h3>
            <p className="mt-4 text-sm text-gray-600">Platform</p>
            <p className="text-lg font-semibold">{platformName || "We'll suggest one"}</p>
            <p className="mt-4 text-sm text-gray-600">Modules</p>
            <ul className="mt-1 mb-6" aria-live="polite">
              <AnimatePresence initial={false}>
                {picked.map((m) => (
                  <Motion.li key={m.id} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
                    <span className="flex items-center gap-2 py-1 font-medium"><m.icon className="text-[#4f7a00] shrink-0" aria-hidden="true" />{m.title}</span>
                  </Motion.li>
                ))}
              </AnimatePresence>
              {!picked.length && <li className="py-1 text-gray-700">Pick what you need, or leave it open.</li>}
            </ul>
            <Link to="/contactus" state={{ message }} className="group mt-auto flex items-center justify-center gap-2 py-3.5 px-3 whitespace-nowrap max-sm:text-sm rounded-xl font-semibold text-black bg-[#b7f63b] hover:bg-[#c9ff62] active:scale-95 transition">
              Continue to contact form <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
            <p className="mt-3 text-sm text-gray-600 text-center">Your choices will be filled in for you.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
