import { useEffect, useState } from "react";
import { AlertTriangle, Ban, Bike, Check, ChefHat, Gift, Home, Link2, MapPin, PackageCheck, RotateCcw, Search, Send, Truck, TrendingDown, TrendingUp, UserCheck, Warehouse } from "lucide-react";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import Bars from "./Bars";
import DemoHead from "./DemoHead";
import { chip, field, ghost, lime, mut, rupees } from "./ui";

function ChatPane({ who, me, list, typing, onType, onSend }) {
  const [text, setText] = useState("");
  const send = (e) => { e.preventDefault(); if (!text.trim()) return; onSend(text.trim()); setText(""); onType(false); };
  return (
    <div className="clay-inset flex min-w-0 flex-col rounded-3xl p-4">
      <p className="flex items-center gap-2 text-sm font-bold"><i className="size-2.5 rounded-full bg-[#B7F63B]" />{who}</p>
      <div className="mt-3 flex h-52 flex-col justify-end gap-2 overflow-hidden text-sm" aria-live="polite">
        {list.map((m) => <p key={m.id} className={`play max-w-[85%] break-words rounded-2xl px-3 py-2 ${m.from === me ? "self-end bg-[#B7F63B] text-[#080908]" : "self-start bg-white/10"}`}>{m.text}</p>)}
        <p className={`h-5 text-xs ${mut}`}>{typing && "typing…"}</p>
      </div>
      <form onSubmit={send} className="mt-2 flex gap-2"><input value={text} maxLength="60" aria-label={`Message from ${who}`} placeholder="Type here" onChange={(e) => { setText(e.target.value); onType(!!e.target.value); }} className={`${field} text-sm`} /><button type="submit" aria-label={`Send from ${who}`} className="btn-press clay-lime grid size-11 flex-none cursor-pointer place-items-center rounded-full"><Send size={17} /></button></form>
    </div>
  );
}
export function Realtime() {
  const [list, setList] = useState([{ id: 1, from: "a", text: "Is my order on the way?" }, { id: 2, from: "b", text: "Yes, it reaches you by 5 pm." }]);
  const [typing, setTyping] = useState({});
  const add = (from) => (text) => setList((l) => [...l, { id: l[l.length - 1].id + 1, from, text }].slice(-5));
  return (
    <>
      <DemoHead title="Two screens, one live chat" note="Type on either side. The other updates at once." />
      <div className="grid gap-4 sm:grid-cols-2">
        <ChatPane who="Customer's phone" me="a" list={list} typing={typing.b} onType={(v) => setTyping((t) => ({ ...t, a: v }))} onSend={add("a")} />
        <ChatPane who="Your support desk" me="b" list={list} typing={typing.a} onType={(v) => setTyping((t) => ({ ...t, b: v }))} onSend={add("b")} />
      </div>
    </>
  );
}

const roles = [["Staff", 5000], ["Manager", 50000], ["Director", Infinity]];
export function Enterprise() {
  const [amount, setAmount] = useState(32000);
  const [step, setStep] = useState(0);
  const [ok, setOk] = useState(false);
  const need = roles.findIndex((r) => amount <= r[1]);
  const change = (v) => { setAmount(v); setStep(0); setOk(false); };
  const approve = () => (step === need ? setOk(true) : setStep(step + 1));
  return (
    <>
      <DemoHead title="Purchase approval" note="A bigger amount needs a more senior approval." />
      <label className="block text-sm"><span className="flex justify-between"><span>New laptops for the team</span><b>{rupees(amount)}</b></span><input type="range" min="1000" max="150000" step="1000" value={amount} onChange={(e) => change(+e.target.value)} className="mt-3 w-full" /></label>
      <ol className="mt-6 grid gap-3">
        {roles.map(([r, limit], i) => {
          const done = i < step || (ok && i <= need);
          return (
            <li key={r} className={`flex min-h-20 items-center gap-3 rounded-3xl p-4 transition-opacity ${i > need ? "opacity-60" : ""} clay-inset`}>
              <span className={`grid size-11 flex-none place-items-center rounded-full font-bold ${done ? "clay-lime" : "clay"}`}>{done ? <Check size={18} /> : i + 1}</span>
              <p className="min-w-0 flex-1 text-sm"><b className="block text-base">{r}</b><span className={mut}>{limit === Infinity ? "Any amount" : `Up to ${rupees(limit)}`}</span></p>
              {i > need ? <span className={`text-sm ${mut}`}>Not needed</span> : done ? <span className="play text-sm font-bold text-[#B7F63B]">Approved</span> : i === step ? <button type="button" onClick={approve} className={lime}>Approve</button> : <span className={`text-sm ${mut}`}>Waiting</span>}
            </li>
          );
        })}
      </ol>
      <div className="mt-5 min-h-12" aria-live="polite">{ok && <div className="play flex flex-wrap items-center justify-between gap-3"><b className="flex items-center gap-2 text-[#B7F63B]"><Check size={18} />Purchase order created</b><button type="button" onClick={() => change(amount)} className={ghost}><RotateCcw size={16} />Reset</button></div>}</div>
    </>
  );
}

const people = [["Aarav Mehta", "Delhi"], ["Sana Khan", "Lucknow"], ["Vikram Rao", "Bengaluru"], ["Isha Patel", "Surat"], ["Dev Nair", "Kochi"]];
export function Admin() {
  const [q, setQ] = useState("");
  const [off, setOff] = useState(["Vikram Rao"]);
  const [tab, setTab] = useState("All");
  const rows = people.filter(([n, c]) => `${n} ${c}`.toLowerCase().includes(q.trim().toLowerCase()) && (tab === "All" || (tab === "Blocked") === off.includes(n)));
  const flip = (n) => setOff((o) => (o.includes(n) ? o.filter((x) => x !== n) : [...o, n]));
  return (
    <>
      <DemoHead title="Users" note={`${people.length - off.length} active, ${off.length} blocked`} />
      <label className="relative block"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A3A3A3]" /><input value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search users" placeholder="Search by name or city" className={`${field} !pl-11`} /></label>
      <div className="mt-4 flex flex-wrap gap-2.5">{["All", "Active", "Blocked"].map((t) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={chip(tab === t)}>{t}</button>)}</div>
      <ul className="mt-5 grid gap-2.5">
        {rows.map(([n, c]) => (
          <li key={n} className="play clay-inset flex items-center gap-3 rounded-2xl p-3">
            <span className="clay grid size-10 flex-none place-items-center rounded-full font-bold">{n[0]}</span>
            <p className="min-w-0 flex-1 text-sm"><b className="block truncate">{n}</b><span className={mut}>{c} · {off.includes(n) ? "Blocked" : "Active"}</span></p>
            <button type="button" onClick={() => flip(n)} aria-label={`${off.includes(n) ? "Unblock" : "Block"} ${n}`} className={`${chip(false)} flex items-center gap-2`}>{off.includes(n) ? <UserCheck size={16} /> : <Ban size={16} />}<span className="hidden sm:inline">{off.includes(n) ? "Unblock" : "Block"}</span></button>
          </li>
        ))}
        {!rows.length && <li className={`py-6 text-center ${mut}`}>No user matches this.</li>}
      </ul>
    </>
  );
}

const track = [["Confirmed", Check], ["Cooking", ChefHat], ["On the way", Bike], ["Delivered", Home]];
export function Customer({ name }) {
  const later = useTimers();
  const [at, setAt] = useState(-1);
  const [points, setPoints] = useState(180);
  const busy = at >= 0 && at < 3;
  const order = () => { setAt(0); [1, 2, 3].forEach((i) => later(() => { setAt(i); if (i === 3) setPoints((p) => p + 40); }, i * 1100)); };
  return (
    <>
      <DemoHead title={`${name} app`} note="Order, follow it live and earn points." />
      <div className="clay-inset flex items-center gap-4 rounded-3xl p-4"><span className="clay-lime grid size-14 flex-none place-items-center rounded-2xl"><ChefHat size={26} /></span><p className="min-w-0 flex-1"><b className="block">Paneer thali</b><span className={`text-sm ${mut}`}>{rupees(249)}, earns 40 points</span></p></div>
      <button type="button" disabled={busy} onClick={order} className={`${lime} mt-4 w-full`}>{busy ? "Order is moving…" : at === 3 ? "Order again" : "Place the order"}</button>
      <div className="relative mt-7">
        <span className="absolute left-[12.5%] right-[12.5%] top-6 h-1 rounded bg-white/15"><i className="block h-full rounded bg-[#B7F63B] transition-[width] duration-1000" style={{ width: `${Math.max(0, at) * 33.34}%` }} /></span>
        <ol className="relative grid grid-cols-4 gap-2 text-center text-xs" aria-live="polite">{track.map(([l, icon], i) => <li key={l} className={at >= i ? "font-bold" : mut}><span className={`mx-auto mb-2 grid size-12 place-items-center rounded-full ${at >= i ? "clay-lime" : "clay"}`}><Ico of={icon} size={20} /></span>{l}</li>)}</ol>
      </div>
      <div className="clay-inset mt-7 flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5"><p><span className={`text-sm ${mut}`}>Reward points</span><b key={points} className="play block text-3xl text-[#B7F63B]">{points}</b></p><button type="button" disabled={points < 200} onClick={() => setPoints(points - 200)} className={ghost}><Gift size={17} />{points < 200 ? `${200 - points} more for a dessert` : "Claim free dessert"}</button></div>
    </>
  );
}

const route = [["Factory", Warehouse], ["Hub", MapPin], ["Truck", Truck], ["Store", PackageCheck]];
export function Supply() {
  const [at, setAt] = useState(1);
  const [late, setLate] = useState(false);
  const [stock, setStock] = useState(34);
  const move = () => {
    if (at === 3) { setAt(0); setLate(false); return; }
    if (at === 2) setStock((s) => s + 60);
    setAt(at + 1);
  };
  return (
    <>
      <DemoHead title="Shipment KD-118" note="Move it along, or see what a delay does.">
        <button type="button" aria-pressed={late} disabled={at === 3} onClick={() => setLate(!late)} className={chip(late)}>Road blocked</button>
      </DemoHead>
      <div className="clay-inset rounded-3xl px-3 py-7">
        <div className="relative">
          <span className="absolute left-[12.5%] right-[12.5%] top-6 h-1 overflow-hidden rounded bg-white/15"><i className="block h-full bg-[#B7F63B] transition-[width] duration-700" style={{ width: `${at * 33.34}%` }} /></span>
          <ol className="relative grid grid-cols-4 text-center text-xs">{route.map(([l, icon], i) => <li key={l} className={i <= at ? "font-bold" : mut}><span className={`mx-auto mb-2 grid size-12 place-items-center rounded-full ${i <= at ? "clay-lime" : "clay"}`}><Ico of={icon} size={20} /></span>{l}</li>)}</ol>
        </div>
      </div>
      <p className="mt-4 flex min-h-12 items-center gap-2 text-sm" aria-live="polite">{late ? <><AlertTriangle size={18} className="flex-none" />Arrives 1 day late. The store has been told, and a second route is ready.</> : at === 3 ? <><Check size={18} className="flex-none text-[#B7F63B]" />Delivered. Store stock is updated.</> : <><Check size={18} className="flex-none text-[#B7F63B]" />On time.</>}</p>
      <button type="button" onClick={move} className={`${lime} mt-2`}>{at === 3 ? <RotateCcw size={17} /> : <Truck size={17} />}{at === 3 ? "Send the next one" : `Move to ${route[at + 1][0].toLowerCase()}`}</button>
      <div className="clay-inset mt-6 rounded-3xl p-5"><p className="flex justify-between text-sm"><span>Stock at the store</span><b>{stock} units</b></p><span className="mt-3 block h-3 overflow-hidden rounded-full bg-white/10"><i className="block h-full rounded-full bg-[#B7F63B] transition-[width] duration-700" style={{ width: `${Math.min(100, stock / 2)}%` }} /></span>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span className={`text-sm ${mut}`}>{stock < 30 ? "Running low" : "Enough for now"}</span><button type="button" disabled={stock < 20} onClick={() => setStock(stock - 20)} className={ghost}>Sell 20 units</button></div></div>
    </>
  );
}

const sales = { Delhi: [32, 38, 35, 46, 52, 58], Mumbai: [44, 41, 49, 53, 50, 62], Online: [18, 26, 34, 41, 55, 71] };
export function Analytics() {
  const [on, setOn] = useState(["Delhi", "Mumbai", "Online"]);
  const [months, setMonths] = useState(6);
  const data = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((label, i) => ({ label, value: on.reduce((t, k) => t + sales[k][i], 0) })).slice(-months);
  const total = data.reduce((t, d) => t + d.value, 0);
  const best = data.reduce((a, b) => (b.value > a.value ? b : a));
  const flip = (k) => setOn((o) => (o.includes(k) ? (o.length > 1 ? o.filter((x) => x !== k) : o) : [...o, k]));
  return (
    <>
      <DemoHead title="Sales report" note="Choose the branches and the period." />
      <div className="mb-5 flex flex-wrap gap-2.5">{Object.keys(sales).map((k) => <button key={k} type="button" aria-pressed={on.includes(k)} onClick={() => flip(k)} className={chip(on.includes(k))}>{k}</button>)}<button type="button" onClick={() => setMonths(months === 6 ? 3 : 6)} className={`${chip(false)} sm:ml-auto`}>Last {months} months</button></div>
      <Bars data={data} format={(v) => rupees(v * 1000)} label="Sales by month" height="h-60" />
      <dl className="mt-6 grid gap-3 sm:grid-cols-3">{[["Total sales", rupees(total * 1000)], ["Best month", best.label], ["Monthly average", rupees((total / data.length) * 1000)]].map(([l, v]) => <div key={l} className="clay-inset rounded-3xl p-4"><dt className={`text-xs ${mut}`}>{l}</dt><dd key={v} className="play mt-1 text-xl font-bold">{v}</dd></div>)}</dl>
    </>
  );
}

const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(16).padStart(8, "0"); };
const seal = (texts) => texts.reduce((l, t) => [...l, hash((l[l.length - 1] || "start") + t)], []);
const firstBlocks = ["Aman pays Riya ₹500", "Riya pays Kabir ₹200", "Kabir pays Neha ₹150"];
export function Chain() {
  const [texts, setTexts] = useState(firstBlocks);
  const [seals, setSeals] = useState(() => seal(firstBlocks));
  const now = seal(texts);
  const broken = now.findIndex((h, i) => h !== seals[i]);
  return (
    <>
      <DemoHead title="Try to cheat the ledger" note="Edit any record and see which seals break." />
      <ol className="grid gap-2">
        {texts.map((t, i) => {
          const bad = broken >= 0 && i >= broken;
          return (
            <li key={i}>
              <div className={`clay-inset rounded-3xl border-2 p-4 ${bad ? "border-dashed !border-white" : "!border-[#B7F63B]/60"}`}>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-sm"><b>Block {i + 1}</b><span className={`flex items-center gap-1.5 font-bold ${bad ? "" : "text-[#B7F63B]"}`}>{bad ? <AlertTriangle size={15} /> : <Check size={15} />}{bad ? "Seal broken" : "Valid"}</span></div>
                <input value={t} maxLength="50" aria-label={`Record in block ${i + 1}`} onChange={(e) => setTexts(texts.map((x, j) => (j === i ? e.target.value : x)))} className={`${field} text-sm`} />
                <p className={`mt-2 font-mono text-xs ${mut}`}>Seal {now[i]}</p>
              </div>
              {i < 2 && <Link2 size={18} className={`mx-auto mt-2 rotate-90 ${broken >= 0 && i + 1 >= broken ? "opacity-40" : "text-[#B7F63B]"}`} />}
            </li>
          );
        })}
      </ol>
      <div className="mt-4 flex min-h-12 flex-wrap items-center justify-between gap-3" aria-live="polite"><p className="text-sm">{broken >= 0 ? "Everyone can see that a record was changed." : "All records match their seals."}</p>{broken >= 0 && <button type="button" onClick={() => { setTexts(firstBlocks); setSeals(seal(firstBlocks)); }} className={ghost}><RotateCcw size={16} />Restore</button>}</div>
    </>
  );
}

const walk = (l) => { const last = l[l.length - 1]; return [...l.slice(1), Math.max(60, Math.min(160, last + (Math.random() - 0.48) * 9))]; };
const opening = [98, 101, 99, 104, 108, 105, 110, 107, 112, 116, 113, 118, 115, 120, 117, 121, 119, 124, 122, 120];
export function Market() {
  const [line, setLine] = useState(opening);
  const [live, setLive] = useState(true);
  const [cash, setCash] = useState(10000);
  const [held, setHeld] = useState(0);
  useEffect(() => {
    if (!live) return undefined;
    const id = setInterval(() => setLine(walk), 1000);
    return () => clearInterval(id);
  }, [live]);
  const price = Math.round(line[19]);
  const up = line[19] >= line[18];
  const y = (v) => 150 - (v - 50) * 1.25;
  const pts = line.map((v, i) => `${i * (400 / 19)},${y(v)}`).join(" ");
  const trade = (n) => { setCash(cash - n * price); setHeld(held + n); };
  return (
    <>
      <DemoHead title="Trading screen" note="Prices are made up. Practise with sample money.">
        <button type="button" aria-pressed={live} onClick={() => setLive(!live)} className={chip(live)}>{live ? "Live" : "Paused"}</button>
      </DemoHead>
      <p className="flex items-center gap-3"><b className="text-4xl tabular-nums">{rupees(price)}</b><span className={`flex items-center gap-1 text-sm font-bold ${up ? "text-[#B7F63B]" : ""}`}><Ico of={up ? TrendingUp : TrendingDown} size={18} />{up ? "Rising" : "Falling"}</span></p>
      <svg viewBox="0 0 400 150" role="img" aria-label={`Sample price, now ${price} rupees`} preserveAspectRatio="none" className="mt-4 h-44 w-full">
        {[40, 80, 120].map((g) => <line key={g} x1="0" x2="400" y1={g} y2={g} stroke="#fff" strokeOpacity=".1" vectorEffect="non-scaling-stroke" />)}
        <polygon points={`0,150 ${pts} 400,150`} fill="#B7F63B" fillOpacity=".12" /><polyline points={pts} fill="none" stroke="#B7F63B" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="mt-5 grid grid-cols-2 gap-3"><button type="button" disabled={cash < price * 10} onClick={() => trade(10)} className={lime}>Buy 10</button><button type="button" disabled={held < 10} onClick={() => trade(-10)} className={ghost}>Sell 10</button></div>
      <dl className="mt-5 grid gap-3 sm:grid-cols-3">{[["Cash", rupees(cash)], ["You hold", `${held} units`], ["Total value", rupees(cash + held * price)]].map(([l, v]) => <div key={l} className="clay-inset rounded-3xl p-4"><dt className={`text-xs ${mut}`}>{l}</dt><dd className="mt-1 text-lg font-bold tabular-nums">{v}</dd></div>)}</dl>
    </>
  );
}

const streams = [["Subscriptions", "5% of users pay ₹199", 0.05 * 199], ["Ads", "₹4 from each user", 4], ["Paid features", "8% of users spend ₹99", 0.08 * 99], ["Partner offers", "2% of users, ₹150 each", 0.02 * 150]];
export function Revenue() {
  const [on, setOn] = useState([0]);
  const [users, setUsers] = useState(5000);
  const total = on.reduce((t, i) => t + streams[i][2] * users, 0);
  return (
    <>
      <DemoHead title="Ways your platform can earn" note="Turn them on and move the number of users." />
      <div className="grid gap-3">
        {streams.map(([l, d, per], i) => (
          <button key={l} type="button" aria-pressed={on.includes(i)} onClick={() => setOn((o) => (o.includes(i) ? o.filter((x) => x !== i) : [...o, i]))} className="btn-press clay-inset cursor-pointer rounded-3xl p-4 text-left">
            <span className="flex items-center gap-3"><span className={`grid size-9 flex-none place-items-center rounded-full ${on.includes(i) ? "clay-lime" : "clay"}`}>{on.includes(i) && <Check size={16} />}</span><span className="min-w-0 flex-1"><b className="block">{l}</b><span className={`text-xs ${mut}`}>{d}</span></span><b className="tabular-nums">{on.includes(i) ? rupees(per * users) : "Off"}</b></span>
            <span className="mt-3 block h-2 overflow-hidden rounded-full bg-white/10"><i className="block h-full rounded-full bg-[#B7F63B] transition-[width] duration-500" style={{ width: on.includes(i) && total ? `${((per * users) / total) * 100}%` : 0 }} /></span>
          </button>
        ))}
      </div>
      <label className="mt-5 block text-sm"><span className="flex justify-between"><span>Monthly users</span><b>{users.toLocaleString("en-IN")}</b></span><input type="range" min="500" max="50000" step="500" value={users} onChange={(e) => setUsers(+e.target.value)} className="mt-3 w-full" /></label>
      <p className="mt-5 flex flex-wrap items-end justify-between gap-2"><span className={`text-sm ${mut}`}>Example income a month</span><b className="text-3xl text-[#B7F63B] tabular-nums">{rupees(total)}</b></p>
      <p className={`mt-2 text-xs ${mut}`}>An example sum, not a promise. Your real numbers depend on your business.</p>
    </>
  );
}
