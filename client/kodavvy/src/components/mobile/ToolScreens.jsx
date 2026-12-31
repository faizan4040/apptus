import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { ArrowLeft, Check, Delete, Moon, Pause, Phone as PhoneIcon, Play, Plus, Send, Sun } from "lucide-react";
import { useTimers } from "./usePhone";

/* Small working screens for the tools phone. All names and amounts are samples. */
const Title = ({ children }) => <p className="px-4 pb-3 pt-2 text-[20px] font-extrabold">{children}</p>;
const field = "min-w-0 flex-1 rounded-full bg-(--card) px-4 py-2.5 text-[13px] placeholder:text-(--mut)";
const lime = "bg-[#B7F63B] text-[#080908] font-bold";

export function Customers() {
  const [people, setPeople] = useState([["Aarav", "New"], ["Meera", "Follow up"], ["Kabir", "Happy"]]);
  const [open, setOpen] = useState(null);
  const [text, setText] = useState("");
  const steps = ["New", "Follow up", "Happy"];
  const add = (e) => { e.preventDefault(); if (text.trim()) { setPeople([[text.trim(), "New"], ...people]); setText(""); } };
  const move = (s) => setPeople(people.map((p, i) => (i === open ? [p[0], s] : p)));
  const who = people[open];
  if (who) return (
    <div className="flex-1 px-4">
      <button type="button" aria-label="Back to customers" onClick={() => setOpen(null)} className="grid size-9 place-items-center rounded-full bg-(--card)"><ArrowLeft size={17} /></button>
      <span className="ph-art mx-auto mt-3 grid size-24 place-items-center rounded-full text-4xl font-extrabold">{who[0][0].toUpperCase()}</span>
      <p className="mt-3 truncate text-center text-[20px] font-extrabold">{who[0]}</p>
      <p className="mt-6 text-[12px] text-(--mut)">Status</p>
      <div className="mt-2 space-y-2">
        {steps.map((s) => <button key={s} type="button" aria-pressed={who[1] === s} onClick={() => move(s)} className={`flex w-full items-center justify-between rounded-2xl px-4 py-3.5 text-[14px] ${who[1] === s ? lime : "bg-(--card)"}`}>{s}{who[1] === s && <Check size={16} />}</button>)}
      </div>
    </div>
  );
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Title>Customers</Title>
      <form onSubmit={add} className="flex gap-2 px-4"><input value={text} onChange={(e) => setText(e.target.value)} maxLength={16} aria-label="New customer name" placeholder="Add a customer" className={field} /><button aria-label="Add customer" className={`grid size-10 flex-none place-items-center rounded-full ${lime}`}><Plus size={18} /></button></form>
      <div className="noscroll mt-4 flex-1 space-y-2 overflow-y-auto px-4 pb-3">
        <AnimatePresence initial={false}>
          {people.map(([n, s], i) => (
            <Motion.button layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} key={n + (people.length - i)} type="button" onClick={() => setOpen(i)} className="flex w-full items-center gap-3 rounded-2xl bg-(--card) p-3 text-left">
              <span className="ph-art alt grid size-10 flex-none place-items-center rounded-full font-bold">{n[0].toUpperCase()}</span>
              <span className="min-w-0 flex-1 truncate text-[14px] font-bold">{n}</span><span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${s === "Happy" ? "bg-[#B7F63B] text-[#080908]" : "bg-white/10"}`}>{s}</span>
            </Motion.button>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

const clock = (t) => `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t) % 60).padStart(2, "0")}.${Math.floor((t * 10) % 10)}`;
export function Timer() {
  const [t, setT] = useState(0);
  const [on, setOn] = useState(false);
  const [saved, setSaved] = useState([]);
  useEffect(() => {
    if (!on) return;
    const id = setInterval(() => setT((v) => v + 0.1), 100);
    return () => clearInterval(id);
  }, [on]);
  const save = () => { setSaved([clock(t), ...saved].slice(0, 3)); setT(0); setOn(false); };
  return (
    <div className="flex flex-1 flex-col">
      <Title>Time tracker</Title>
      <div className="relative mx-auto grid size-52 place-items-center">
        <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90"><circle cx="50" cy="50" r="45" fill="none" stroke="var(--card)" strokeWidth="6" /><circle cx="50" cy="50" r="45" fill="none" stroke="#B7F63B" strokeWidth="6" strokeLinecap="round" pathLength="60" strokeDasharray={`${t % 60} 60`} /></svg>
        <p className="text-[34px] font-extrabold tabular-nums">{clock(t)}</p>
      </div>
      <div className="mt-6 flex justify-center gap-3 px-4">
        <button type="button" onClick={() => setOn(!on)} className={`flex flex-1 items-center justify-center gap-2 rounded-full py-3 text-[14px] ${lime}`}>{on ? <><Pause size={16} />Pause</> : <><Play size={16} />Start</>}</button>
        <button type="button" onClick={save} disabled={!t} className="flex-1 rounded-full bg-(--card) py-3 text-[14px] font-bold disabled:opacity-40">Save</button>
      </div>
      <div className="mt-5 space-y-2 px-4">{saved.map((s, i) => <Motion.p layout initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} key={s + (saved.length - i)} className="flex justify-between rounded-2xl bg-(--card) px-4 py-2.5 text-[13px]"><span>Task {saved.length - i}</span><b className="tabular-nums">{s}</b></Motion.p>)}</div>
    </div>
  );
}

export function Payments() {
  const [sum, setSum] = useState("");
  const [state, setState] = useState("type"); // type | wait | done
  const later = useTimers();
  const press = (k) => setSum((s) => (k === "del" ? s.slice(0, -1) : s.length < 6 ? (s + k).replace(/^0+/, "") : s));
  const ask = () => { setState("wait"); later(() => setState("done"), 1600); };
  const amount = `₹${Number(sum || 0).toLocaleString("en-IN")}`;
  if (state !== "type") return (
    <div className="grid flex-1 place-items-center p-6 text-center"><div>
      <Motion.span key={state} initial={{ scale: 0.4 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 12 }} className="ping ph-art relative mx-auto grid size-24 place-items-center rounded-full text-4xl font-extrabold">{state === "done" ? <Check size={46} /> : "₹"}</Motion.span>
      <p className="mt-7 text-[28px] font-extrabold">{amount}</p><p role="status" className="mt-1 text-[14px] text-(--mut)">{state === "done" ? "Payment received" : "Waiting for payment…"}</p>
      {state === "done" && <button type="button" onClick={() => { setSum(""); setState("type"); }} className={`mt-6 rounded-full px-7 py-3 text-[14px] ${lime}`}>New payment</button>}
    </div></div>
  );
  return (
    <div className="flex flex-1 flex-col px-4 pb-3">
      <p className="mt-6 text-center text-[13px] text-(--mut)">Amount</p><p className="text-center text-[42px] font-extrabold leading-tight">{amount}</p>
      <div className="mt-auto grid grid-cols-3 gap-2">
        {["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "del"].map((k) => <button key={k} type="button" aria-label={k === "del" ? "Delete" : k} onClick={() => press(k)} className="grid h-14 place-items-center rounded-2xl bg-(--card) text-[20px] font-bold">{k === "del" ? <Delete size={20} /> : k}</button>)}
      </div>
      <button type="button" disabled={!sum} onClick={ask} className={`mt-3 rounded-full py-3.5 text-[14px] disabled:opacity-40 ${lime}`}>Request payment</button>
    </div>
  );
}

const jobs = ["Send order update", "Remind the team", "Make the invoice", "Thank the customer"];
export function Boost() {
  const [done, setDone] = useState([]);
  const [auto, setAuto] = useState(false);
  const later = useTimers();
  const toggle = (i) => setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i]));
  const run = () => { setAuto(true); setDone([]); jobs.forEach((_, i) => later(() => { setDone((d) => [...d, i]); if (i === 3) setAuto(false); }, 500 * (i + 1))); };
  const part = done.length / jobs.length;
  return (
    <div className="flex flex-1 flex-col px-4 pb-4">
      <p className="pb-3 pt-2 text-[20px] font-extrabold">Today</p>
      <div className="flex items-center gap-4 rounded-3xl bg-(--card) p-4">
        <svg viewBox="0 0 100 100" className="size-20 -rotate-90"><circle cx="50" cy="50" r="42" fill="none" stroke="var(--line)" strokeWidth="12" /><Motion.circle cx="50" cy="50" r="42" fill="none" stroke="#B7F63B" strokeWidth="12" strokeLinecap="round" initial={false} animate={{ pathLength: part, opacity: part ? 1 : 0 }} /></svg>
        <p className="text-[26px] font-extrabold leading-tight">{done.length}/{jobs.length}<span className="block text-[13px] font-normal text-(--mut)">tasks done</span></p>
      </div>
      <div className="mt-3 space-y-2">
        {jobs.map((j, i) => { const on = done.includes(i); return (
          <button key={j} type="button" aria-pressed={on} disabled={auto} onClick={() => toggle(i)} className="flex w-full items-center gap-3 rounded-2xl bg-(--card) p-3.5 text-left text-[14px]">
            <span className={`grid size-6 flex-none place-items-center rounded-full ${on ? lime : "ring-2 ring-(--mut)"}`}>{on && <Check size={14} />}</span><span className={on ? "text-(--mut) line-through" : "font-semibold"}>{j}</span>
          </button>); })}
      </div>
      <button type="button" onClick={run} disabled={auto} className={`mt-auto rounded-full py-3.5 text-[14px] disabled:opacity-60 ${lime}`}>{auto ? "Running…" : "Do it all for me"}</button>
    </div>
  );
}

export function AllDay() {
  const [h, setH] = useState(() => new Date().getHours());
  const day = h >= 6 && h < 18;
  const angle = ((h - 6) / 12) * Math.PI;
  const turn = day ? angle : angle - Math.PI;
  const label = `${h % 12 || 12}:00 ${h < 12 ? "AM" : "PM"}`;
  return (
    <div className="flex flex-1 flex-col">
      <Title>Support</Title>
      <div className={`relative mx-4 h-56 overflow-hidden rounded-3xl transition-colors duration-500 ${day ? "bg-[#B7F63B] text-[#080908]" : "bg-[#262b21] text-white"}`}>
        <span className={`absolute grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-all duration-300 ${day ? "bg-white text-[#080908]" : "bg-[#B7F63B] text-[#080908]"}`} style={{ left: `${50 - Math.cos(turn) * 38}%`, top: `${78 - Math.sin(turn) * 52}%` }}>{day ? <Sun size={26} /> : <Moon size={26} />}</span>
        <p className="absolute inset-x-0 bottom-3 text-center text-[24px] font-extrabold tabular-nums">{label}</p>
      </div>
      <div className="px-5 pt-5"><input type="range" min="0" max="23" value={h} onChange={(e) => setH(+e.target.value)} aria-label="Hour of the day" aria-valuetext={label} className="w-full" /></div>
      <div className="mx-4 mt-4 flex items-center gap-3 rounded-3xl bg-(--card) p-4">
        <span className="ping relative grid size-11 flex-none place-items-center rounded-full bg-[#B7F63B] text-[#080908]"><PhoneIcon size={18} /></span>
        <p className="text-[14px] font-bold">We are online<span className="block text-[12px] font-normal text-(--mut)">at {label}, and every other hour</span></p>
      </div>
    </div>
  );
}

const replies = ["On it! Give me a moment.", "Done. Anything else I can help with?", "Happy to help, any time!"];
export function LiveChat() {
  const [log, setLog] = useState([["them", "Hi! How can we help you today?"]]);
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const later = useTimers();
  const list = useRef(null);
  useEffect(() => { list.current.scrollTop = list.current.scrollHeight; }, [log, typing]);
  const say = (msg) => {
    if (!msg.trim() || typing) return;
    const answer = replies[(log.length >> 1) % replies.length];
    setLog((l) => [...l, ["me", msg.trim()]]); setText(""); setTyping(true);
    later(() => { setTyping(false); setLog((l) => [...l, ["them", answer]]); }, 1300);
  };
  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <Title>Live support</Title>
      <div ref={list} aria-live="polite" className="noscroll flex-1 space-y-2 overflow-y-auto px-4">
        {log.map(([who, msg], i) => <Motion.p key={i} initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={`w-fit max-w-[82%] wrap-break-word rounded-3xl px-4 py-2.5 text-[13.5px] ${who === "me" ? "ml-auto rounded-br-lg bg-[#B7F63B] text-[#080908]" : "rounded-bl-lg bg-(--card)"}`}>{msg}</Motion.p>)}
        {typing && <p className="w-fit animate-pulse rounded-3xl bg-(--card) px-4 py-2.5 text-[13px] text-(--mut)">typing…</p>}
      </div>
      <div className="noscroll flex gap-2 overflow-x-auto px-4 py-2">{["Where is my order?", "I need help"].map((q) => <button key={q} type="button" onClick={() => say(q)} className="flex-none rounded-full px-3 py-1.5 text-[12px] ring-1 ring-(--line)">{q}</button>)}</div>
      <form onSubmit={(e) => { e.preventDefault(); say(text); }} className="flex gap-2 px-4 pb-2"><input value={text} onChange={(e) => setText(e.target.value)} aria-label="Message" placeholder="Type a message" className={field} /><button aria-label="Send" className={`grid size-10 flex-none place-items-center rounded-full ${lime}`}><Send size={16} /></button></form>
    </div>
  );
}
