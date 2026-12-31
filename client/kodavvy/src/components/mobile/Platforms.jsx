import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import Reveal from "../ecommerce/Reveal";
import DreamApp from "./DreamApp";
import PickCard from "./PickCard";
import { platforms } from "../../data/mobile";

/* Phones shown for each card, same order as platforms */
const shows = [["ios"], ["android"], ["ios", "android"], ["ios", "android"]];

export default function Platforms({ dream, set }) {
  const [at, setAt] = useState(2);
  const pick = (i) => { setAt(i); if (shows[i].length === 1) set({ platform: shows[i][0] }); };
  const both = shows[at].length === 2;
  return (
    <section className="px-4 pb-12 pt-24 md:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_1.35fr]">
        <div className="grid gap-5 sm:max-lg:grid-cols-2">
          {platforms.map((p, i) => <Reveal key={p.title} delay={i * 0.08}><PickCard {...p} on={at === i} onPick={() => pick(i)} /></Reveal>)}
        </div>
        <Reveal className="min-w-0">
          <div data-stage className={`duo relative gap-6 ${both ? "two" : ""}`}>
            <div aria-hidden="true" className="absolute inset-10 rounded-full bg-[#B7F63B]/40 blur-3xl" />
            <AnimatePresence mode="popLayout" initial={false}>
              {shows[at].map((p, i) => (
                <Motion.div layout key={p} initial={{ opacity: 0, scale: 0.7, rotate: i ? 12 : -12 }} animate={{ opacity: 1, scale: 1, rotate: 0, y: both && i ? 28 : 0 }} exit={{ opacity: 0, scale: 0.7 }} transition={{ type: "spring", stiffness: 220, damping: 22 }}>
                  <DreamApp app={dream.app} name={dream.name} platform={p} light={dream.light} onLight={() => set({ light: !dream.light })} className="h-[600px]" />
                </Motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
