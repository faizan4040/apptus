import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Image, Lock, LockOpen, MousePointerClick, Rocket, Sparkles, Type, Wand2 } from "lucide-react";
import Reveal from "../ecommerce/Reveal";
import Ico from "./Ico";
import { useTimers } from "./usePhone";

const lime = "bg-[#B7F63B] text-[#080908] font-bold";
const stage = "clay-inset relative h-72 overflow-hidden rounded-[2rem] p-5";

const parts = [["Banner", Image], ["Text", Type], ["Button", MousePointerClick]];
function Builder() {
  const [list, setList] = useState([[1, "Banner"], [2, "Text"]]);
  const add = (n) => setList((l) => [...l.slice(-3), [(l.at(-1)?.[0] ?? 0) + 1, n]]);
  return (
    <div className={`${stage} flex gap-4 max-sm:flex-col`}>
      <div className="flex gap-2 sm:flex-col sm:justify-center">{parts.map(([n, icon]) => <button key={n} type="button" onClick={() => add(n)} className="play flex flex-1 items-center justify-center gap-2 rounded-2xl bg-white/10 px-3 py-2.5 text-sm font-semibold hover:bg-[#B7F63B] hover:text-[#080908] sm:flex-none sm:justify-start sm:px-4"><Ico of={icon} size={16} />{n}</button>)}</div>
      <div className="min-h-0 flex-1 overflow-hidden rounded-2xl bg-white p-3 text-[#080908]">
        <div className="mb-2 flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-[#E5E5E5]" />)}</div>
        <AnimatePresence mode="popLayout">
          {list.map(([id, n]) => (
            <Motion.button layout key={id} type="button" aria-label={`Remove ${n}`} title="Click to remove" onClick={() => setList((l) => l.filter((x) => x[0] !== id))} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="mb-2 block w-full cursor-pointer">
              {n === "Banner" && <span className="grid h-14 place-items-center rounded-xl bg-[#B7F63B]"><Image size={20} /></span>}
              {n === "Text" && <span className="block space-y-1.5 py-1"><i className="block h-2.5 w-3/5 rounded-full bg-[#080908]" /><i className="block h-2 w-full rounded-full bg-[#E5E5E5]" /></span>}
              {n === "Button" && <span className="block w-24 rounded-full bg-[#080908] py-2 text-xs font-bold text-white">Button</span>}
            </Motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* left, top, width, height (percent) and tilt: before → after */
const tiles = [[[6, 48, 44, 26, -9], [0, 0, 100, 34, 0]], [[50, 8, 30, 40, 12], [0, 40, 31, 34, 0]], [[14, 6, 28, 30, 7], [34.5, 40, 31, 34, 0]], [[62, 52, 36, 26, -14], [69, 40, 31, 34, 0]], [[34, 70, 40, 16, 5], [25, 82, 50, 18, 0]]];
function Tidy() {
  const [ok, setOk] = useState(false);
  return (
    <div className={`${stage} flex flex-col gap-4`}>
      <div className="relative flex-1">{tiles.map((t, i) => { const [l, top, w, h, r] = t[+ok]; return <Motion.span key={i} initial={false} animate={{ left: `${l}%`, top: `${top}%`, width: `${w}%`, height: `${h}%`, rotate: r }} transition={{ type: "spring", stiffness: 170, damping: 17, delay: i * 0.04 }} className={`absolute rounded-xl ${i === 0 || i === 4 ? "bg-[#B7F63B]" : "bg-[#3a4034]"}`} />; })}</div>
      <button type="button" onClick={() => setOk(!ok)} className={`play flex items-center justify-center gap-2 rounded-full py-3 text-sm ${lime}`}><Wand2 size={16} />{ok ? "Mess it up" : "Make it better"}</button>
    </div>
  );
}

function Race() {
  const [go, setGo] = useState(0); // even: at the start, odd: racing
  const racing = go % 2 === 1;
  return (
    <div className={`${stage} flex flex-col`}>
      {[["Slow site", 4.5], ["Fast site", 0.7]].map(([n, time], i) => (
        <div key={n} className="mb-5">
          <p className="mb-2 text-sm font-semibold">{n}</p>
          <div className="relative h-12 rounded-full bg-black/40"><Motion.span initial={false} animate={{ left: racing ? "100%" : "0%", x: racing ? "-100%" : "0%" }} transition={{ duration: racing ? time : 0.3, ease: i ? "easeOut" : "linear" }} className={`absolute top-0 grid size-12 place-items-center rounded-full ${i ? lime : "bg-[#A3A3A3] text-[#080908]"}`}><Rocket size={20} className="rotate-45" /></Motion.span></div>
        </div>
      ))}
      <button type="button" onClick={() => setGo(go + 1)} className={`play mt-auto flex items-center justify-center gap-2 rounded-full py-3 text-sm ${lime}`}><Rocket size={16} />{racing ? "Back to start" : "Start the race"}</button>
    </div>
  );
}

/* Only a picture of scrambling, not real encryption */
const marks = "#%&@$*?!+=";
const scramble = (t) => [...t].map((c, i) => (c === " " ? " " : marks[(c.charCodeAt(0) + i * 7) % marks.length])).join("");
function Safe() {
  const [text, setText] = useState("My card PIN is secret");
  const [shut, setShut] = useState(0); // how many letters are scrambled
  const later = useTimers();
  const locked = shut > 0;
  const flip = () => {
    if (locked) { setShut(0); return; }
    for (let i = 1; i <= text.length; i += 1) later(() => setShut(i), i * 28);
  };
  return (
    <div className={`${stage} flex flex-col gap-4`}>
      <input value={text} readOnly={locked} onChange={(e) => setText(e.target.value)} maxLength={30} aria-label="Secret message" className="w-full rounded-full bg-black/40 px-5 py-3 text-sm" />
      <div className={`grid flex-1 place-items-center rounded-2xl p-3 text-center transition-colors ${locked ? "bg-[#080908] text-[#B7F63B]" : "bg-white/10"}`}><div>{locked ? <Lock className="mx-auto mb-2" /> : <LockOpen className="mx-auto mb-2" />}<p className="break-all font-mono text-sm">{scramble(text).slice(0, shut) + text.slice(shut)}</p></div></div>
      <button type="button" disabled={!text} onClick={flip} className={`play flex items-center justify-center gap-2 rounded-full py-3 text-sm disabled:opacity-50 ${lime}`}>{locked ? <><LockOpen size={16} />Unlock</> : <><Lock size={16} />Lock it</>}</button>
    </div>
  );
}

const rows = [
  ["Custom Web Solutions", "Tailor made websites built specifically for your business goals. Scalable, secure and performance driven architecture.", Builder, Sparkles],
  ["UI UX Optimization", "Engaging interfaces that boost interaction and retention.", Tidy, Wand2],
  ["Performance Boost", "Lightning fast load times for better SEO & UX.", Race, Rocket],
  ["Secure Architecture", "Built with modern frameworks ensuring data protection, scalability and enterprise level security.", Safe, Lock],
];

export default function Zigzag() {
  return (
    <section className="px-4 pb-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-5">
        {rows.map(([title, desc, demo, icon], i) => {
          const wide = i === 0 || i === 3;
          return (
            <Reveal key={title} delay={(i % 2) * 0.1} className={`h-full min-w-0 ${wide ? "lg:col-span-3" : "lg:col-span-2"}`}>
              <article className="clay flex h-full flex-col rounded-[2.5rem] p-5 md:p-6">
                <Ico of={demo} />
                <div className="mt-6 flex items-center gap-3"><span className="clay-lime grid size-11 flex-none place-items-center rounded-2xl"><Ico of={icon} size={19} /></span><h3 className="text-2xl font-semibold">{title}</h3></div>
                <p className="mt-3 leading-relaxed text-[#A3A3A3]">{desc}</p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
