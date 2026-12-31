import { useEffect, useRef, useState } from "react";
import { AlertTriangle, ArrowRight, Bot, Check, CheckCircle2, Minus, PackageCheck, Plus, Send, Trash2 } from "lucide-react";
import { useTimers } from "../mobile/usePhone";
import { lime, mut, rupees } from "./ui";

const row = "clay-inset flex min-w-0 items-center gap-3 rounded-2xl p-3";
const round = "btn-press clay grid size-9 flex-none cursor-pointer place-items-center rounded-full disabled:opacity-40";

/* Sales CRM: move a deal along until it is won */
const lanes = ["New", "Proposal", "Won"];
export function Crm({ brand }) {
  const [deals, setDeals] = useState([
    { id: 1, who: "Mehra Traders", value: 45000, at: 0 },
    { id: 2, who: "Bluebell Cafe", value: 28000, at: 0 },
    { id: 3, who: "Nova Clinic", value: 62000, at: 1 },
    { id: 4, who: "City Motors", value: 36000, at: 2 },
    { id: 5, who: "Sunrise School", value: 54000, at: 0 },
    { id: 6, who: "Green Farms", value: 31000, at: 1 },
    { id: 7, who: "Royal Decor", value: 40000, at: 2 },
  ]);
  const won = deals.filter((d) => d.at === 2).reduce((n, d) => n + d.value, 0);
  const all = deals.reduce((n, d) => n + d.value, 0);
  const move = (id) => setDeals((list) => list.map((d) => (d.id === id ? { ...d, at: (d.at + 1) % 3 } : d)));
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">
      <div className="flex items-end justify-between gap-3">
        <p className="min-w-0"><span className={`block truncate text-xs ${mut}`}>{brand} · won this month</span><b key={won} className="play text-2xl text-[#B7F63B]" aria-live="polite">{rupees(won)}</b></p>
        <span className={`flex-none text-xs ${mut}`}>of {rupees(all)}</span>
      </div>
      <div className="clay-inset h-2.5 flex-none overflow-hidden rounded-full"><div className="h-full rounded-full bg-[#B7F63B] transition-[width] duration-700" style={{ width: `${(won / all) * 100}%` }} /></div>
      <div className="s-scroll grid min-h-0 flex-1 grid-cols-3 gap-2 overflow-y-auto sm:gap-3">
        {lanes.map((lane, i) => (
          <div key={lane} className="clay-inset min-w-0 rounded-2xl p-2 sm:p-3">
            <p className="mb-2 flex justify-between text-xs font-bold sm:text-sm">{lane}<span className={mut}>{deals.filter((d) => d.at === i).length}</span></p>
            <div className="grid gap-2">
              {deals.filter((d) => d.at === i).map((d) => (
                <button key={d.id} type="button" onClick={() => move(d.id)} className={`play btn-press min-w-0 cursor-pointer rounded-xl p-2.5 text-left ${i === 2 ? "clay-lime" : "clay"}`} aria-label={`${d.who}, ${rupees(d.value)}, ${lane}. Move to ${lanes[(i + 1) % 3]}`}>
                  <b className="block text-xs leading-snug sm:text-sm">{d.who}</b>
                  <span className={`mt-1 flex items-center justify-between text-xs ${i === 2 ? "" : mut}`}>{rupees(d.value)}{i === 2 ? <Check size={14} /> : <ArrowRight size={14} />}</span>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className={`text-center text-xs ${mut}`}>Tap a deal to move it forward</p>
    </div>
  );
}

/* AI assistant: scripted answers, typed out live */
const answers = [
  ["Which orders are late?", "2 orders are late: #1042 (1 day) and #1047 (3 hours). Both are waiting for the courier. Shall I message the customers?"],
  ["Write a reply to a refund request", "Hi Riya, thank you for telling us. Your refund is approved and will reach your account in 3 to 5 working days."],
  ["Summarise today's sales", "38 orders today. Best seller: Cotton Tee. Evening sales were the strongest, between 6 and 9 PM."],
];
export function Assistant({ brand }) {
  const [chat, setChat] = useState([{ me: false, text: `Hi! I am the ${brand} assistant. Pick a question and I will answer it.` }]);
  const [typed, setTyped] = useState(null);
  const box = useRef(null);
  const later = useTimers();
  useEffect(() => { box.current.scrollTop = box.current.scrollHeight; }, [chat, typed]);
  const ask = ([q, a]) => {
    if (typed !== null) return;
    setChat((c) => [...c, { me: true, text: q }]);
    setTyped("");
    const words = a.split(" ");
    words.forEach((_, i) => later(() => setTyped(words.slice(0, i + 1).join(" ")), 600 + i * 55));
    later(() => { setChat((c) => [...c, { me: false, text: a }]); setTyped(null); }, 700 + words.length * 55);
  };
  const bubble = (m, k, busy) => (
    <div key={k} className={`flex items-end gap-2 ${m.me ? "justify-end" : ""}`}>
      {!m.me && <span className="clay-lime grid size-8 flex-none place-items-center rounded-full"><Bot size={16} /></span>}
      <p className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.me ? "clay-lime play" : "clay-inset"}`}>{m.text || "Thinking..."}{busy && <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-[#B7F63B] align-middle" />}</p>
    </div>
  );
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">
      <div ref={box} className="s-scroll flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto pr-1" role="log" aria-label="Conversation">
        {chat.map((m, i) => bubble(m, i))}
        {typed !== null && bubble({ me: false, text: typed }, "now", true)}
      </div>
      <div className="grid flex-none gap-2">
        {answers.map((a) => (
          <button key={a[0]} type="button" disabled={typed !== null} onClick={() => ask(a)} className="btn-press clay-inset flex cursor-pointer items-center justify-between gap-3 rounded-full px-4 py-2 text-left text-sm font-semibold hover:text-[#B7F63B] disabled:opacity-50">{a[0]}<Send size={15} className="flex-none text-[#B7F63B]" /></button>
        ))}
      </div>
    </div>
  );
}

/* Inventory: sell stock, get a low-stock warning, reorder */
export function Stock({ brand }) {
  const [items, setItems] = useState([
    { id: 1, name: "Cotton Tee", left: 18, max: 30, coming: false },
    { id: 2, name: "Canvas Shoes", left: 9, max: 30, coming: false },
    { id: 3, name: "Steel Bottle", left: 24, max: 30, coming: false },
    { id: 4, name: "Desk Lamp", left: 5, max: 30, coming: false },
  ]);
  const later = useTimers();
  const edit = (id, fn) => setItems((l) => l.map((i) => (i.id === id ? { ...i, ...fn(i) } : i)));
  const reorder = (id) => {
    edit(id, () => ({ coming: true }));
    later(() => edit(id, (i) => ({ coming: false, left: i.max })), 1500);
  };
  const low = items.filter((i) => i.left < 8).length;
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">
      <p className="flex items-center justify-between gap-3 text-sm"><b className="truncate">{brand} warehouse</b><span className={`flex flex-none items-center gap-1.5 ${low ? "text-amber-300" : "text-[#B7F63B]"}`} aria-live="polite">{low ? <AlertTriangle size={15} /> : <CheckCircle2 size={15} />}{low ? `${low} running low` : "All in stock"}</span></p>
      <div className="s-scroll grid min-h-0 flex-1 content-start gap-2.5 overflow-y-auto">
        {items.map((i) => (
          <div key={i.id} className={`${row} flex-wrap`}>
            <div className="min-w-0 flex-1 basis-32">
              <p className="flex justify-between gap-2 text-sm font-semibold"><span className="truncate">{i.name}</span><span className={mut}>{i.left} left</span></p>
              <div className="clay-inset mt-2 h-2 overflow-hidden rounded-full"><div className={`h-full rounded-full transition-[width] duration-700 ${i.left < 8 ? "bg-amber-300" : "bg-[#B7F63B]"}`} style={{ width: `${(i.left / i.max) * 100}%` }} /></div>
            </div>
            <button type="button" disabled={i.left < 3} onClick={() => edit(i.id, (x) => ({ left: x.left - 3 }))} className="btn-press clay cursor-pointer rounded-full px-3.5 py-2 text-xs font-bold disabled:opacity-40" aria-label={`Sell 3 ${i.name}`}>Sell 3</button>
            <button type="button" disabled={i.coming || i.left === i.max} onClick={() => reorder(i.id)} className="btn-press clay-lime w-23 cursor-pointer rounded-full px-3 py-2 text-xs font-bold disabled:opacity-50" aria-label={`Reorder ${i.name}`}>{i.coming ? "On the way" : "Reorder"}</button>
          </div>
        ))}
      </div>
      <p className={`text-center text-xs ${mut}`}>Sell until the warning appears, then reorder</p>
    </div>
  );
}

/* Billing: build an invoice and send it */
export function Bill({ brand }) {
  const [lines, setLines] = useState([{ name: "Design service", price: 8000, qty: 1 }, { name: "Support hours", price: 900, qty: 4 }, { name: "Setup", price: 3500, qty: 1 }]);
  const [state, setState] = useState("");
  const later = useTimers();
  const sum = lines.reduce((n, l) => n + l.price * l.qty, 0);
  const qty = (at, by) => { setState(""); setLines((l) => l.map((x, i) => (i === at ? { ...x, qty: Math.max(0, x.qty + by) } : x))); };
  const send = () => { setState("sending"); later(() => setState("paid"), 1300); };
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-3 p-4">
      <div className="flex items-center justify-between gap-3"><p className="min-w-0"><b className="block truncate">{brand}</b><span className={`text-xs ${mut}`}>Invoice #1024</span></p>
        {state === "paid" && <span className="play clay-lime flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold"><PackageCheck size={15} />Paid</span>}
      </div>
      <div className="s-scroll grid min-h-0 flex-1 content-start gap-2.5 overflow-y-auto">
        {lines.map((l, i) => (
          <div key={l.name} className={row}>
            <p className="min-w-0 flex-1 text-sm font-semibold"><span className="block truncate">{l.name}</span><span className={`text-xs font-normal ${mut}`}>{rupees(l.price)} each</span></p>
            <button type="button" className={round} disabled={!l.qty} onClick={() => qty(i, -1)} aria-label={`Less ${l.name}`}>{l.qty === 1 ? <Trash2 size={14} /> : <Minus size={14} />}</button>
            <b className="w-5 text-center">{l.qty}</b>
            <button type="button" className={round} onClick={() => qty(i, 1)} aria-label={`More ${l.name}`}><Plus size={14} /></button>
          </div>
        ))}
      </div>
      <div className="clay-inset flex-none rounded-2xl p-3 text-sm">
        <p className={`flex justify-between ${mut}`}><span>Subtotal</span>{rupees(sum)}</p>
        <p className={`flex justify-between ${mut}`}><span>GST (18%)</span>{rupees(sum * 0.18)}</p>
        <p className="mt-1 flex justify-between text-lg font-bold"><span>Total</span><span key={sum} className="play text-[#B7F63B]">{rupees(sum * 1.18)}</span></p>
      </div>
      <button type="button" className={lime} disabled={!sum || state !== ""} onClick={send}>{state === "sending" ? "Sending..." : state === "paid" ? "Payment received" : "Send invoice"}</button>
    </div>
  );
}
