import { useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { platforms } from "../../data/ecommerce";
import Reveal from "./Reveal";

const groups = [
  { id: "ready", title: "Ready-made platforms", text: "Faster to launch, with an admin panel already included." },
  { id: "custom", title: "Custom-built stores", text: "Coded for you when a ready-made platform is not enough." },
];

export default function Platforms({ onChoose }) {
  const [active, setActive] = useState("shopify");
  const cards = useRef({});
  const timer = useRef();

  /* The chosen card can be off screen (mostly on phones), so bring it into view once it has opened */
  const pickNeed = (id) => {
    setActive(id);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      cards.current[id]?.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" });
    }, 600);
  };

  return (
    <section className="bg-[#080908] text-white pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-[#b7f63b] uppercase text-sm mb-2">eCommerce Technologies</p>
          <h2 className="text-3xl md:text-5xl font-bold max-w-3xl leading-tight text-balance">Platforms We Use To Build Online Stores</h2>
          <p className="mt-8 mb-3 text-gray-300">What matters most to you?</p>
          <div className="flex flex-wrap gap-3">
            {platforms.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => pickNeed(p.id)}
                aria-pressed={p.id === active}
                className={`relative px-5 py-2.5 rounded-full border font-medium cursor-pointer transition-colors ${p.id === active ? "border-transparent text-black" : "border-[#48523a] hover:border-[#b7f63b]"}`}
              >
                {p.id === active && <Motion.span layoutId="platform-need" className="absolute inset-0 rounded-full bg-[#b7f63b]" />}
                <span className="relative">{p.need}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 space-y-10">
          {groups.map((g) => {
            const list = platforms.filter((p) => p.group === g.id);
            return (
              <div key={g.id}>
                <h3 className="text-xl font-semibold">{g.title}</h3>
                <p className="mt-1 mb-4 text-gray-300">{g.text}</p>
                <div className={`ecom-platform-row flex flex-col lg:flex-row gap-4 ${list.some((p) => p.id === active) ? "lg:h-110" : "lg:h-44"}`}>
                  {list.map((p) => {
                  const on = p.id === active;
                  return (
                    <div
                      key={p.id}
                      ref={(el) => { cards.current[p.id] = el; }}
                        data-platform={p.id}
                      className={`ecom-platform relative overflow-hidden rounded-3xl lg:basis-0 lg:min-w-0 ${on ? "lg:grow-[3.5] bg-linear-to-br from-[#20241c] to-[#3a4b1c]" : "lg:grow bg-[#14170f] hover:bg-[#20241c]"}`}
                    >
                      <button
                        type="button"
                        onClick={() => setActive(p.id)}
                        aria-expanded={on}
                        className={`w-full flex items-center gap-4 p-6 lg:p-3 xl:p-5 text-left cursor-pointer lg:absolute lg:inset-x-0 lg:top-0 ${on ? "" : "lg:h-full lg:flex-col lg:justify-between lg:items-start"}`}
                      >
                        <span className="h-14 flex items-center shrink-0"><p.icon size={p.wide ? 60 : 44} className="text-[#b7f63b]" aria-hidden="true" /></span>
                        <span className="text-xl lg:text-sm xl:text-lg font-bold">{p.name}</span>
                      </button>
                      <AnimatePresence initial={false}>
                        {on && (
                          <Motion.div
                            key="body"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, transition: { delay: 0.25, duration: 0.35 } }}
                            exit={{ opacity: 0, transition: { duration: 0 } }}
                            className="px-6 pb-6 lg:p-8 lg:pt-28 lg:h-full lg:flex lg:flex-col"
                          >
                            <p className="text-lg text-gray-200 max-w-xl">{p.text}</p>
                            <ul className="mt-6 space-y-3">
                              {p.points.map((point) => (
                                <li key={point} className="flex gap-3"><Check size={20} className="text-[#b7f63b] shrink-0 mt-0.5" aria-hidden="true" />{point}</li>
                              ))}
                            </ul>
                            <button type="button" onClick={() => onChoose(p.id)} className="group mt-8 lg:mt-auto self-start inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-[#b7f63b] text-black hover:bg-[#c9ff62] cursor-pointer active:scale-95 transition">
                              Plan a {p.name} store
                              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                            </button>
                          </Motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                  })}
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
