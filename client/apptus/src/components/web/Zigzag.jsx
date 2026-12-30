import { useState } from "react";
import { AnimatePresence, motion as Motion, Reorder } from "framer-motion";
import { Bug, Check, Eye, EyeOff, Globe, GripVertical, KeyRound, Lock, Rocket, ShieldCheck, ShieldOff, Sparkles, User, Wand2 } from "lucide-react";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";

const parts = {
  Banner: "h-14 bg-[#080908]",
  Services: "h-8 bg-[#cfd4c6]",
  Gallery: "h-10 bg-[#B7F63B]",
  Reviews: "h-7 bg-[#e4e7df]",
  Contact: "h-8 bg-[#5c6057]",
};
/* Drag a section and the page follows */
function Arrange() {
  const [order, setOrder] = useState(Object.keys(parts));
  const [off, setOff] = useState({});
  const move = (x, by) => {
    const from = order.indexOf(x);
    const to = from + by;
    if (to < 0 || to >= order.length) return;
    const next = [...order];
    next.splice(from, 1);
    next.splice(to, 0, x);
    setOrder(next);
  };
  return (
    <div className="grid h-full grid-cols-[1.1fr_1fr] gap-4 sm:gap-6">
      <Reorder.Group axis="y" values={order} onReorder={setOrder} className="flex flex-col justify-between">
        {order.map((x) => (
          <Reorder.Item key={x} value={x} className="clay flex cursor-grab touch-none select-none items-center rounded-2xl pr-1 text-sm font-semibold active:cursor-grabbing">
            <button type="button" aria-label={`${x}: press the up or down arrow key to move`} onKeyDown={(e) => { const by = { ArrowUp: -1, ArrowDown: 1 }[e.key]; if (by) { e.preventDefault(); move(x, by); } }} className="flex min-w-0 flex-1 cursor-grab items-center gap-1.5 rounded-xl py-3 pl-2 text-left sm:gap-2 sm:pl-3"><GripVertical size={16} className="flex-none text-[#A3A3A3]" /><span className={`truncate ${off[x] ? "opacity-40" : ""}`}>{x}</span></button>
            <button type="button" aria-label={`${off[x] ? "Show" : "Hide"} ${x}`} onClick={() => setOff({ ...off, [x]: !off[x] })} className="grid size-9 flex-none cursor-pointer place-items-center rounded-full text-[#B7F63B] hover:bg-white/10">{off[x] ? <EyeOff size={15} /> : <Eye size={15} />}</button>
          </Reorder.Item>
        ))}
      </Reorder.Group>
      <div aria-hidden="true" className="flex flex-col gap-1.5 overflow-hidden rounded-2xl bg-white p-2.5">
        <span className="flex justify-between px-1 pb-1"><i className="h-2 w-8 rounded bg-[#080908]" /><i className="h-2 w-14 rounded bg-[#cfd4c6]" /></span>
        <AnimatePresence>
          {order.filter((x) => !off[x]).map((x) => <Motion.span layout key={x} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className={`grid flex-none place-items-center rounded-lg text-[10px] font-bold ${parts[x]} ${["Banner", "Contact"].includes(x) ? "text-white" : "text-[#080908]"}`}>{x}</Motion.span>)}
        </AnimatePresence>
      </div>
    </div>
  );
}

const clock = () => performance.now();
const clutter = ["Offers", "Login", "News", "Click", "Menu", "Download", "Help", "Share", "Book", "Join", "Terms", "More", "Search", "Back", "Alerts"];
/* The visitor times themselves on a busy page and a clean page */
function FindIt() {
  const [step, setStep] = useState("idle");
  const [since, setSince] = useState(0);
  const [took, setTook] = useState([]);
  const begin = (next) => { setSince(clock()); setStep(next); };
  const found = () => {
    const all = [...(step === "busy" ? [] : took), (clock() - since) / 1000];
    setTook(all);
    setStep(all.length === 2 ? "end" : "between");
  };
  const btn = "clay-lime btn-press cursor-pointer rounded-full px-6 py-3 font-bold";
  if (step === "busy") return <div className="grid h-full grid-cols-3 content-center gap-2">{clutter.map((x, i) => <button key={x} type="button" onClick={x === "Book" ? found : undefined} className={`cursor-pointer rounded-lg px-1 py-2.5 text-xs font-bold ${["bg-[#B7F63B] text-[#080908]", "bg-white text-[#080908]", "bg-[#5c6057] text-white"][(i * 2) % 3]}`}>{x}</button>)}</div>;
  if (step === "clean") return <div className="grid h-full place-items-center content-center gap-4 rounded-2xl bg-white p-4 text-center text-[#080908]"><p className="text-xl font-bold">Your visit, sorted</p><button type="button" onClick={found} className="cursor-pointer rounded-full bg-[#080908] px-10 py-4 font-bold text-[#B7F63B]">Book</button></div>;
  return (
    <div className="grid h-full place-items-center content-center gap-4 text-center" aria-live="polite">
      {step === "idle" && <><p className="text-lg font-semibold">How fast can you find “Book”?</p><button type="button" onClick={() => begin("busy")} className={btn}>Start</button></>}
      {step === "between" && <><p className="text-lg font-semibold">Busy page: <span className="text-[#B7F63B]">{took[0].toFixed(1)} sec</span><br />Now try a clean one.</p><button type="button" onClick={() => begin("clean")} className={btn}>Next page</button></>}
      {step === "end" && <>
        <div className="w-full space-y-3 text-left text-sm font-semibold">
          {["Busy page", "Clean page"].map((x, i) => <div key={x}><p className="mb-1.5 flex justify-between"><span>{x}</span><span>{took[i].toFixed(1)} sec</span></p><span className="block h-3 rounded-full bg-white/10"><i className={`web-bar block h-full rounded-full ${i ? "bg-[#B7F63B]" : "bg-white"}`} style={{ width: `${Math.max(4, (took[i] / Math.max(...took)) * 100)}%` }} /></span></div>)}
        </div>
        <p className="text-sm text-[#A3A3A3]">Those are your own times. Your visitors feel the same.</p>
        <button type="button" onClick={() => { setTook([]); setStep("idle"); }} className={btn}>Play again</button>
      </>}
    </div>
  );
}

const fixes = [["Smaller images", 2.4], ["Browser caching", 1.2], ["Lighter code", 1.1], ["Nearby servers", 0.7]];
function Boost() {
  const [on, setOn] = useState([]);
  const [state, setState] = useState("idle");
  const later = useTimers();
  const time = fixes.reduce((t, [x, s]) => (on.includes(x) ? t - s : t), 6);
  const load = () => { setState("busy"); later(() => setState("done"), time * 1000); };
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="grid grid-cols-2 gap-2.5">
        {fixes.map(([x]) => { const yes = on.includes(x); return <button key={x} type="button" aria-pressed={yes} disabled={state === "busy"} onClick={() => { setState("idle"); setOn(yes ? on.filter((y) => y !== x) : [...on, x]); }} className={`btn-press cursor-pointer rounded-2xl px-2 py-3 text-xs font-semibold sm:text-sm ${yes ? "clay-lime" : "clay"}`}>{x}</button>; })}
      </div>
      <div className="relative grid flex-1 place-items-center overflow-hidden rounded-2xl bg-white text-[#080908]">
        {state === "done" ? <Motion.p initial={{ scale: 0.7 }} animate={{ scale: 1 }} className="flex items-center gap-2 font-bold"><Check size={18} />Page ready</Motion.p> : <p className="text-3xl font-extrabold">{time.toFixed(1)} <span className="text-base font-semibold">sec</span></p>}
        {state !== "idle" && <i className="grow-x absolute inset-x-0 bottom-0 h-2 bg-[#B7F63B]" style={{ animationDuration: `${time}s` }} />}
      </div>
      <button type="button" disabled={state === "busy"} onClick={load} className="clay-lime btn-press cursor-pointer rounded-full py-3 font-bold disabled:opacity-60">{state === "busy" ? "Loading…" : "Load the page"}</button>
    </div>
  );
}

const traffic = [["Visitor", User, true], ["Stolen password", KeyRound], ["Harmful code", Bug]];
function Shield() {
  const [guard, setGuard] = useState(true);
  const [fly, setFly] = useState(null);
  const [note, setNote] = useState("Send someone to the website");
  const [hit, setHit] = useState(false);
  const later = useTimers();
  const send = (x) => {
    const [label, , good] = x;
    const stop = !good && guard;
    setFly({ icon: x[1], good, stop });
    setNote(`${label} is on the way…`);
    later(() => {
      setFly(null);
      if (!good && !stop) setHit(true);
      setNote(good ? "Visitor let in. Welcome!" : stop ? `${label} blocked at the door` : `${label} got in. The website is down.`);
    }, 1000);
  };
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 text-sm font-semibold" aria-live="polite">{note}</p>
        <button type="button" role="switch" aria-checked={guard} disabled={!!fly} onClick={() => setGuard(!guard)} className={`btn-press flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-bold ${guard ? "clay-lime" : "clay"}`}>{guard ? <ShieldCheck size={16} /> : <ShieldOff size={16} />}Protection {guard ? "on" : "off"}</button>
      </div>
      <div className="relative flex-1">
        <span className="absolute inset-x-6 top-1/2 h-px bg-white/15" />
        <span className={`absolute left-[58%] top-1/2 h-24 w-2.5 -translate-y-1/2 rounded-full transition ${guard ? "bg-[#B7F63B] shadow-[0_0_25px_#B7F63B]" : "bg-white/10"}`} />
        <span className={`clay absolute right-0 top-1/2 grid size-20 -translate-y-1/2 place-items-center rounded-3xl text-[11px] font-bold ${hit ? "text-[#A3A3A3]" : "text-[#B7F63B]"}`}><span className="grid justify-items-center gap-1.5">{hit ? <Bug size={24} /> : <Globe size={24} />}{hit ? "Down" : "Safe"}</span></span>
        {fly && <Motion.span initial={{ left: "0%", y: "-50%" }} animate={{ left: fly.stop ? ["0%", "48%", "30%"] : "82%", opacity: fly.stop ? [1, 1, 0] : 1 }} transition={{ duration: 0.95 }} className={`absolute top-1/2 grid size-11 place-items-center rounded-full ${fly.good ? "bg-[#B7F63B] text-[#080908]" : "bg-white text-[#080908]"}`}><Ico of={fly.icon} size={19} /></Motion.span>}
      </div>
      <div className="flex flex-wrap gap-2.5">
        {hit ? <button type="button" onClick={() => { setHit(false); setGuard(true); setNote("Restored from backup. Protection is on."); }} className="clay-lime btn-press cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold">Restore the website</button>
          : traffic.map((x) => <button key={x[0]} type="button" disabled={!!fly} onClick={() => send(x)} className="clay btn-press flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold hover:text-[#B7F63B] disabled:opacity-60"><Ico of={x[1]} size={15} />{x[0]}</button>)}
      </div>
    </div>
  );
}

const rows = [
  ["Custom Web Solutions", "Tailor made websites built specifically for your business goals. Scalable, secure and performance driven architecture.", Arrange, Sparkles],
  ["UI UX Optimization", "Engaging interfaces that boost interaction and retention.", FindIt, Wand2],
  ["Performance Boost", "Lightning fast load times for better SEO & UX.", Boost, Rocket],
  ["Secure Architecture", "Built with modern frameworks ensuring data protection, scalability and enterprise level security.", Shield, Lock],
];

export default function Zigzag() {
  return (
    <section className="px-4 pb-24 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-7 lg:grid-cols-5">
        {rows.map(([title, desc, demo, icon], i) => (
          <Reveal key={title} delay={(i % 2) * 0.1} className={`h-full min-w-0 ${i % 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
            <article className="clay flex h-full flex-col rounded-[2.5rem] p-5 text-white md:p-6">
              <div className="clay-inset relative h-80 overflow-hidden rounded-[2rem] p-5"><Ico of={demo} /></div>
              <div className="mt-6 flex items-center gap-3"><span className="clay-lime grid size-11 flex-none place-items-center rounded-2xl"><Ico of={icon} size={19} /></span><h3 className="text-2xl font-semibold">{title}</h3></div>
              <p className="mt-3 leading-relaxed text-[#A3A3A3]">{desc}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
