import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowLeft, Check, Cloud, CreditCard, Heart, MapPin, Minus, Play, Plus, ShoppingBag, Smartphone } from "lucide-react";
import Ico from "./Ico";
import { useTimers } from "./usePhone";

/* Six small things to play with, one per expertise card */
const lime = "bg-[#B7F63B] text-[#080908] font-bold";
const box = "clay-inset relative h-52 overflow-hidden rounded-3xl p-4";

export function CustomerDemo({ app }) {
  const [n, setN] = useState(0);
  const [love, setLove] = useState(false);
  const item = app.items[0];
  return (
    <div className={`${box} flex flex-col`}>
      <div className="flex items-center gap-3">
        <span className="grid size-20 flex-none place-items-center rounded-2xl bg-[#B7F63B] text-[#080908]"><Ico of={item.icon} size={34} /></span>
        <p className="min-w-0 flex-1 font-bold leading-snug">{item.n}<span className="block truncate text-xs font-normal text-[#A3A3A3]">{item.s}</span></p>
        <button type="button" aria-label="Like" aria-pressed={love} onClick={() => setLove(!love)} className="play grid size-10 flex-none place-items-center self-start rounded-full bg-white/10"><Heart size={18} className={love ? "fill-[#B7F63B] text-[#B7F63B]" : ""} /></button>
      </div>
      <div className="mt-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button type="button" aria-label="Less" disabled={!n} onClick={() => setN(n - 1)} className="play grid size-10 place-items-center rounded-full bg-white/10 disabled:opacity-40"><Minus size={16} /></button><b className="w-5 text-center">{n}</b><button type="button" aria-label="More" onClick={() => setN(Math.min(9, n + 1))} className={`play grid size-10 place-items-center rounded-full ${lime}`}><Plus size={16} /></button>
        </div>
        <span className="relative grid size-12 place-items-center rounded-full bg-white/10"><ShoppingBag size={20} />{n > 0 && <Motion.span key={n} initial={{ scale: 2 }} animate={{ scale: 1 }} className={`absolute -right-1 -top-1 grid size-5 place-items-center rounded-full text-[11px] ${lime}`}>{n}</Motion.span>}</span>
      </div>
    </div>
  );
}

const looks = [["#080908", "#B7F63B", "#ffffff"], ["#ffffff", "#080908", "#080908"], ["#B7F63B", "#080908", "#080908"]];
export function DesignDemo() {
  const [r, setR] = useState(18);
  const [at, setAt] = useState(0);
  const [bg, ac, tx] = looks[at];
  return (
    <div className={`${box} flex items-center gap-4`}>
      <div className="flex h-full w-32 flex-none flex-col p-3 transition-colors duration-300" style={{ background: bg, color: tx, borderRadius: r }}>
        <div className="h-14 transition-colors" style={{ background: ac, borderRadius: r * 0.7 }} />
        <p className="mt-2 text-sm font-bold">Hello!</p><div className="mt-1 h-1.5 w-4/5 rounded-full opacity-30" style={{ background: tx }} />
        <span className="mt-auto py-2 text-center text-xs font-bold" style={{ background: ac, color: bg, borderRadius: r }}>Button</span>
      </div>
      <div className="min-w-0 flex-1">
        <label className="text-xs text-[#A3A3A3]">Corners<input type="range" min="0" max="30" value={r} onChange={(e) => setR(+e.target.value)} className="mt-2 w-full" /></label>
        <p className="mt-5 text-xs text-[#A3A3A3]">Colours</p>
        <div className="mt-2 flex gap-2">{looks.map(([c], i) => <button key={c} type="button" aria-label={`Colour ${i + 1}`} aria-pressed={at === i} onClick={() => setAt(i)} className={`play size-9 rounded-full ring-2 ring-offset-2 ring-offset-[#131512] ${at === i ? "ring-[#B7F63B]" : "ring-white/20"}`} style={{ background: c }} />)}</div>
      </div>
    </div>
  );
}

export function RevampDemo() {
  const [x, setX] = useState(50);
  return (
    <div className={`${box} !p-0`}>
      <div className="absolute inset-0 grid content-center gap-2 bg-[#A3A3A3] p-6 font-serif text-[#080908]">
        <p className="text-sm underline">my shop - home page</p>{["Click here", "Click here (new)", "Submit"].map((t) => <p key={t} className="w-32 border border-[#080908] bg-[#E5E5E5] px-2 text-xs">{t}</p>)}
      </div>
      <div className="absolute inset-0 bg-[#B7F63B] p-5 text-[#080908]" style={{ clipPath: `inset(0 0 0 ${x}%)` }}>
        <div className="ml-auto flex h-full w-40 flex-col rounded-2xl bg-[#080908] p-3 text-white"><p className="text-sm font-bold">My Shop</p><div className="my-2 grid flex-1 place-items-center rounded-xl bg-[#B7F63B] text-[#080908]"><ShoppingBag /></div><span className="rounded-full bg-white py-1.5 text-center text-xs font-bold text-[#080908]">Shop now</span></div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${x}%` }}><span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm font-bold text-[#080908]">↔</span></div>
      <input type="range" min="0" max="100" value={x} onChange={(e) => setX(+e.target.value)} aria-label="Old look or new look" className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
    </div>
  );
}

const pages = ["Home", "Item", "Paid"];
export function PrototypeDemo({ app }) {
  const [at, setAt] = useState(0);
  const item = app.items[1] ?? app.items[0];
  const go = `play w-full rounded-full py-2 text-xs ${lime}`;
  return (
    <div className={`${box} flex items-center justify-between gap-4`}>
      <div className="h-full w-32 flex-none overflow-hidden rounded-2xl bg-[#080908] p-3 ring-1 ring-white/15">
        <AnimatePresence mode="wait" initial={false}>
          <Motion.div key={at} initial={{ x: 60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: -60, opacity: 0 }} transition={{ duration: 0.18 }} className="flex h-full flex-col text-center">
            {at === 0 && <><p className="text-sm font-bold">{app.name}</p><div className="my-2 grid flex-1 grid-cols-2 gap-1.5">{app.items.slice(0, 4).map((x) => <span key={x.n} className="grid place-items-center rounded-lg bg-white/10 text-[#B7F63B]"><Ico of={x.icon} size={17} /></span>)}</div><button type="button" onClick={() => setAt(1)} className={go}>Open</button></>}
            {at === 1 && <><button type="button" aria-label="Back" onClick={() => setAt(0)} className="self-start"><ArrowLeft size={15} /></button><span className="mx-auto my-auto text-[#B7F63B]"><Ico of={item.icon} size={36} /></span><p className="mb-2 line-clamp-2 text-xs font-bold">{item.n}</p><button type="button" onClick={() => setAt(2)} className={go}>Pay</button></>}
            {at === 2 && <><Motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className={`m-auto grid size-14 place-items-center rounded-full ${lime}`}><Check /></Motion.span><button type="button" onClick={() => setAt(0)} className={go}>Again</button></>}
          </Motion.div>
        </AnimatePresence>
      </div>
      <div className="flex flex-1 flex-col gap-3">{pages.map((p, i) => <button key={p} type="button" aria-pressed={at === i} onClick={() => setAt(i)} className={`play rounded-full px-4 py-2 text-sm ${at === i ? lime : "bg-white/10"}`}>{p}</button>)}</div>
    </div>
  );
}

const apis = [["Payments", CreditCard, 18], ["Maps", MapPin, 50], ["Cloud", Cloud, 82]];
export function ApiDemo() {
  const [on, setOn] = useState([0]);
  const flip = (i) => setOn(on.includes(i) ? on.filter((x) => x !== i) : [...on, i]);
  return (
    <div className={box}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full">
        {apis.map(([n, , y], i) => <g key={n}><path d={`M22 50 C 50 50 45 ${y} 66 ${y}`} fill="none" stroke="#ffffff30" strokeWidth="2" strokeDasharray="3 5" vectorEffect="non-scaling-stroke" /><Motion.path d={`M22 50 C 50 50 45 ${y} 66 ${y}`} fill="none" stroke="#B7F63B" strokeWidth="3" vectorEffect="non-scaling-stroke" initial={false} animate={{ pathLength: on.includes(i) ? 1 : 0, opacity: on.includes(i) ? 1 : 0 }} /></g>)}
      </svg>
      <Motion.span key={on.length} initial={{ scale: 1.2 }} animate={{ scale: 1 }} className={`absolute left-[14%] top-1/2 -mt-8 -ml-8 grid size-16 place-items-center rounded-2xl ${lime}`}><Smartphone /></Motion.span>
      {apis.map(([n, icon, y], i) => <button key={n} type="button" aria-pressed={on.includes(i)} onClick={() => flip(i)} style={{ top: `${y}%` }} className={`play absolute right-4 -mt-5 flex h-10 w-32 items-center gap-2 rounded-full px-4 text-sm ${on.includes(i) ? lime : "bg-[#2a2e26]"}`}><Ico of={icon} size={16} />{n}</button>)}
    </div>
  );
}

const tests = ["Opens quickly", "Works offline", "Fits every screen", "Payment is safe"];
export function QaDemo() {
  const [n, setN] = useState(0);
  const [busy, setBusy] = useState(false);
  const later = useTimers();
  const run = () => { setN(0); setBusy(true); tests.forEach((_, i) => later(() => { setN(i + 1); if (i === tests.length - 1) setBusy(false); }, 550 * (i + 1))); };
  return (
    <div className={`${box} flex flex-col`}>
      <ul className="space-y-2.5 text-sm">{tests.map((t, i) => <li key={t} className="flex items-center gap-3"><span className={`grid size-6 place-items-center rounded-full ${i < n ? lime : busy && i === n ? "animate-spin border-2 border-[#B7F63B] border-t-transparent" : "bg-white/10"}`}>{i < n && <Check size={14} />}</span><span className={i < n ? "" : "text-[#A3A3A3]"}>{t}</span></li>)}</ul>
      <button type="button" disabled={busy} onClick={run} className={`play mt-auto flex items-center justify-center gap-2 rounded-full py-2.5 text-sm disabled:opacity-60 ${lime}`}><Play size={14} />{busy ? "Testing…" : n ? "Test again" : "Run tests"}</button>
    </div>
  );
}
