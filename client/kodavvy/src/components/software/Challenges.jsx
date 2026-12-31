import { useState } from "react";
import { Check, RotateCcw, Sparkles, X } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import { challenges } from "../../data/software";
import { ghost, lime } from "./ui";

export default function Challenges() {
  const [done, setDone] = useState([]);
  const [busy, setBusy] = useState(false);
  const later = useTimers();
  const n = done.length;
  const full = n === challenges.length;
  const flip = (i) => setDone((all) => (all.includes(i) ? all.filter((x) => x !== i) : [...all, i]));
  const all = () => {
    if (full) { setDone([]); return; }
    setBusy(true);
    const left = challenges.map((_, i) => i).filter((i) => !done.includes(i));
    left.forEach((i, k) => later(() => {
      setDone((d) => (d.includes(i) ? d : [...d, i]));
      if (k === left.length - 1) setBusy(false);
    }, k * 160));
  };
  return (
    <section className="dk bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head dark badge="Problems we solve" before="Addressing Key" mark="Software" after="Challenges"
          desc="We engineer solutions that eliminate performance bottlenecks, security risks, and scalability limitations." />
        <Reveal className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="w-full max-w-md">
            <p aria-live="polite" className="mb-2 text-sm font-semibold">{full ? "All solved. This is how software should feel." : `${n} of ${challenges.length} solved. Tap a problem that sounds familiar.`}</p>
            <div className="clay-inset h-3 overflow-hidden rounded-full"><div className="h-full rounded-full bg-[#B7F63B] transition-[width] duration-500" style={{ width: `${(n / challenges.length) * 100}%` }} /></div>
          </div>
          <button type="button" disabled={busy} onClick={all} className={full ? ghost : lime}>{full ? <><RotateCcw size={16} />Bring them back</> : <><Sparkles size={16} />Solve all</>}</button>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {challenges.map((c, i) => {
            const on = done.includes(i);
            return (
              <Reveal key={c.title} delay={(i % 3) * 0.08} className="h-full">
                <div className={`btn-press relative flex h-full flex-col rounded-[2rem] p-6 ${on ? "clay-lime" : "clay"}`}>
                  <div className="mb-5 flex items-center justify-between">
                    <span className={`grid size-12 place-items-center rounded-full text-xl ${on ? "bg-[#080908] text-[#B7F63B]" : "clay-inset text-[#B7F63B]"}`}><Ico of={c.icon} /></span>
                    <span className={`flex items-center gap-1.5 text-sm font-bold ${on ? "" : "text-[#A3A3A3]"}`}>{on ? <Check size={16} /> : <X size={16} />}{on ? "Solved" : "Problem"}</span>
                  </div>
                  <h3 className="text-lg font-semibold leading-snug">
                    <button type="button" aria-pressed={on} disabled={busy} onClick={() => flip(i)} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[2rem]">{c.title}</button>
                  </h3>
                  <p key={String(on)} className={`play mt-2 leading-relaxed ${on ? "text-[#080908]/80" : "text-[#A3A3A3]"}`}>{on ? c.fix : c.pain}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
