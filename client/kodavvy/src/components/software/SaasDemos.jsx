import { useState } from "react";
import { Award, Bell, CalendarCheck, Check, Clock3, Database, FileText, LogIn, LogOut, Mail, MessageCircle, Play, RotateCcw, ShoppingCart, UserPlus, X } from "lucide-react";
import Ico from "../mobile/Ico";
import { useClock, useTimers } from "../mobile/usePhone";
import DemoHead from "./DemoHead";
import { chip, field, ghost, lime, mut, rupees } from "./ui";

const plans = [["Starter", 199], ["Growth", 399], ["Scale", 699]];
export function Subscription() {
  const [plan, setPlan] = useState(1);
  const [seats, setSeats] = useState(8);
  const [yearly, setYearly] = useState(false);
  const month = plans[plan][1] * seats;
  const total = yearly ? month * 10 : month;
  return (
    <>
      <DemoHead title="Your customer's plan page" note="Change the plan and the invoice follows.">
        <button type="button" aria-pressed={yearly} onClick={() => setYearly(!yearly)} className={chip(yearly)}>Yearly, 2 months free</button>
      </DemoHead>
      <div className="grid gap-3 sm:grid-cols-3">
        {plans.map(([n, p], i) => (
          <button key={n} type="button" aria-pressed={plan === i} onClick={() => setPlan(i)} className={`btn-press cursor-pointer rounded-3xl p-4 text-left ${plan === i ? "clay-lime" : "clay-inset"}`}>
            <span className="flex items-center justify-between font-bold">{n}{plan === i && <Check size={17} />}</span>
            <b className="mt-2 block text-2xl">{rupees(p)}</b><span className="text-xs opacity-80">per seat / month</span>
          </button>
        ))}
      </div>
      <label className="mt-6 block text-sm"><span className="flex justify-between"><span>Team members</span><b>{seats}</b></span>
        <input type="range" min="1" max="50" value={seats} onChange={(e) => setSeats(+e.target.value)} className="mt-3 w-full" />
      </label>
      <div className="clay-inset mt-6 rounded-3xl p-5">
        <p className={`flex justify-between text-sm ${mut}`}><span>{plans[plan][0]} × {seats} seats{yearly ? " × 12 months" : ""}</span>{rupees(yearly ? month * 12 : month)}</p>
        {yearly && <p className="play mt-1 flex justify-between text-sm text-[#B7F63B]"><span>Yearly saving</span>−{rupees(month * 2)}</p>}
        <p className="mt-3 flex items-end justify-between border-t border-white/10 pt-3"><span>Next invoice</span><b key={total} className="play text-3xl text-[#B7F63B]">{rupees(total)}</b></p>
      </div>
    </>
  );
}

export function Hr({ name }) {
  const time = useClock();
  const [inAt, setIn] = useState("");
  const [log, setLog] = useState([]);
  const [leaves, setLeaves] = useState([{ who: "Aman", what: "2 days, family function", ok: null }, { who: "Neha", what: "1 day, medical", ok: null }, { who: "Kabir", what: "5 days, holiday", ok: null }]);
  const mark = () => {
    if (inAt) { setLog((l) => [`Out at ${time}`, ...l].slice(0, 4)); setIn(""); } else { setLog((l) => [`In at ${time}`, ...l].slice(0, 4)); setIn(time); }
  };
  const decide = (who, ok) => setLeaves((l) => l.map((x) => (x.who === who ? { ...x, ok } : x)));
  return (
    <>
      <DemoHead title={`${name} team`} note="Mark attendance, then handle the leave requests." />
      <div className="clay-inset flex flex-wrap items-center justify-between gap-4 rounded-3xl p-5">
        <div><b className="text-4xl tabular-nums">{time}</b><p className={`mt-1 text-sm ${inAt ? "text-[#B7F63B]" : mut}`} aria-live="polite">{inAt ? `Working since ${inAt}` : "You are not checked in"}</p></div>
        <button type="button" onClick={mark} className={inAt ? ghost : lime}>{inAt ? <LogOut size={17} /> : <LogIn size={17} />}{inAt ? "Check out" : "Check in"}</button>
      </div>
      <div className={`mt-3 flex min-h-6 flex-wrap gap-x-4 text-xs ${mut}`}>{log.map((l, i) => <span key={log.length - i} className="play">{l}</span>)}</div>
      <p className="mb-3 mt-3 font-bold">Leave requests</p>
      <div className="grid gap-3">
        {leaves.map((l) => (
          <div key={l.who} className="clay-inset flex min-h-17 items-center gap-3 rounded-2xl p-3">
            <span className="clay grid size-10 flex-none place-items-center rounded-full font-bold">{l.who[0]}</span>
            <p className="min-w-0 flex-1 text-sm"><b className="block">{l.who}</b><span className={mut}>{l.what}</span></p>
            {l.ok === null ? (
              <><button type="button" onClick={() => decide(l.who, true)} aria-label={`Approve ${l.who}`} className="btn-press clay-lime grid size-10 flex-none cursor-pointer place-items-center rounded-full"><Check size={17} /></button>
                <button type="button" onClick={() => decide(l.who, false)} aria-label={`Decline ${l.who}`} className="btn-press clay grid size-10 flex-none cursor-pointer place-items-center rounded-full"><X size={17} /></button></>
            ) : <span className={`play flex flex-none items-center gap-1.5 text-sm font-bold ${l.ok ? "text-[#B7F63B]" : mut}`}>{l.ok ? <Check size={16} /> : <X size={16} />}{l.ok ? "Approved" : "Declined"}</span>}
          </div>
        ))}
      </div>
    </>
  );
}

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const slots = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
export function Booking() {
  const [day, setDay] = useState("Mon");
  const [slot, setSlot] = useState("");
  const [taken, setTaken] = useState(["Mon 11:30", "Mon 16:00", "Tue 10:00", "Wed 13:00", "Thu 17:30", "Fri 14:30"]);
  const [mine, setMine] = useState([]);
  const book = () => { const key = `${day} ${slot}`; setTaken((t) => [...t, key]); setMine((m) => [...m, key]); setSlot(""); };
  const cancel = (key) => { setTaken((t) => t.filter((x) => x !== key)); setMine((m) => m.filter((x) => x !== key)); };
  return (
    <>
      <DemoHead title="Book an appointment" note="A booked slot locks for everybody at once." />
      <div className="grid grid-cols-5 gap-2" role="group" aria-label="Day">{days.map((d) => <button key={d} type="button" aria-pressed={d === day} onClick={() => { setDay(d); setSlot(""); }} className={`btn-press cursor-pointer rounded-2xl py-3 text-sm font-bold ${d === day ? "clay-lime" : "clay-inset"}`}>{d}</button>)}</div>
      <div key={day} className="play mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3" role="group" aria-label="Time">
        {slots.map((s) => {
          const key = `${day} ${s}`;
          const off = taken.includes(key);
          return <button key={s} type="button" disabled={off} aria-pressed={slot === s} onClick={() => setSlot(s)} className={`btn-press rounded-2xl py-3.5 font-bold ${slot === s ? "clay-lime cursor-pointer" : off ? "border border-dashed border-white/20 text-[#A3A3A3]" : "clay-inset cursor-pointer"}`}>{s}<span className="block text-xs font-normal">{mine.includes(key) ? "Yours" : off ? "Booked" : "Free"}</span></button>;
        })}
      </div>
      <button type="button" disabled={!slot} onClick={book} className={`${lime} mt-5`}><CalendarCheck size={17} />{slot ? `Book ${day}, ${slot}` : "Pick a free slot"}</button>
      <div className="mt-5 grid gap-2" aria-live="polite">
        {mine.map((m) => <p key={m} className="play clay-inset flex items-center gap-3 rounded-2xl py-2 pl-4 pr-2 text-sm"><Bell size={16} className="flex-none text-[#B7F63B]" /><span className="flex-1"><b>{m}</b> confirmed, reminder set</span><button type="button" onClick={() => cancel(m)} className="btn-press clay cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold">Cancel</button></p>)}
      </div>
    </>
  );
}

const replies = ["We are on it, thank you for telling us.", "Please update the app and try again.", "Fixed! Can you check it now?"];
export function Helpdesk() {
  const [tickets, setTickets] = useState([
    { id: 201, who: "Riya", text: "I cannot reset my password", tag: "Account", done: false, sent: [] },
    { id: 202, who: "Arjun", text: "Payment went twice", tag: "Billing", done: false, sent: [] },
    { id: 203, who: "Sana", text: "How do I add a team member?", tag: "How-to", done: false, sent: [] },
  ]);
  const [at, setAt] = useState(201);
  const t = tickets.find((x) => x.id === at);
  const edit = (change) => setTickets((l) => l.map((x) => (x.id === at ? { ...x, ...change } : x)));
  const open = tickets.filter((x) => !x.done).length;
  return (
    <>
      <DemoHead title="Support inbox" note="Reply to a ticket and close it."><span className="text-sm font-bold text-[#B7F63B]" aria-live="polite">{open ? `${open} open` : "Inbox zero!"}</span></DemoHead>
      <div className="grid gap-4 sm:grid-cols-[.8fr_1.2fr]">
        <div className="grid content-start gap-2.5">
          {tickets.map((x) => <button key={x.id} type="button" aria-pressed={x.id === at} onClick={() => setAt(x.id)} className={`btn-press cursor-pointer rounded-2xl p-3 text-left text-sm ${x.id === at ? "clay-lime" : "clay-inset"}`}><span className="flex items-center justify-between"><b>{x.who}</b><span className="flex items-center gap-1 text-xs">{x.done ? <><Check size={13} />Solved</> : x.tag}</span></span><span className="mt-1 block truncate text-xs">{x.text}</span></button>)}
        </div>
        <div key={at} className="play clay-inset flex min-h-72 flex-col gap-3 rounded-3xl p-4 text-sm">
          <p className="clay w-fit max-w-[90%] rounded-2xl px-4 py-2.5">{t.text}</p>
          {t.sent.map((s) => <p key={s} className="play clay-lime ml-auto w-fit max-w-[90%] rounded-2xl px-4 py-2.5">{s}</p>)}
          {t.done ? <p className="m-auto flex items-center gap-2 font-bold text-[#B7F63B]"><Check size={18} />Ticket solved</p> : (
            <div className="mt-auto grid gap-2">
              {replies.filter((r) => !t.sent.includes(r)).map((r) => <button key={r} type="button" onClick={() => edit({ sent: [...t.sent, r] })} className="btn-press clay cursor-pointer rounded-xl px-3 py-2.5 text-left text-xs">{r}</button>)}
              <button type="button" disabled={!t.sent.length} onClick={() => edit({ done: true })} className={lime}>{t.sent.length ? "Mark as solved" : "Reply first"}</button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

const lessons = ["Welcome", "First steps", "Real project", "Final quiz"];
export function Learning({ name }) {
  const [done, setDone] = useState([]);
  const [who, setWho] = useState("");
  const all = done.length === lessons.length;
  const pct = done.length / lessons.length;
  const flip = (l) => setDone((d) => (d.includes(l) ? d.filter((x) => x !== l) : [...d, l]));
  return (
    <>
      <DemoHead title="Online course" note="Finish every lesson to earn the certificate." />
      <div className="flex items-center gap-5">
        <svg viewBox="0 0 100 100" className="size-24 flex-none -rotate-90" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="none" stroke="#080908" strokeWidth="11" /><circle cx="50" cy="50" r="42" fill="none" stroke="#B7F63B" strokeWidth="11" strokeLinecap="round" pathLength="1" strokeDasharray={`${pct} 1`} opacity={pct ? 1 : 0} className="transition-all duration-700" /></svg>
        <p aria-live="polite"><b className="text-3xl">{pct * 100}%</b><span className={`block text-sm ${mut}`}>{done.length} of {lessons.length} lessons done</span></p>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {lessons.map((l) => { const on = done.includes(l); return <button key={l} type="button" aria-pressed={on} onClick={() => flip(l)} className={`btn-press flex cursor-pointer items-center gap-3 rounded-2xl p-3.5 text-left font-semibold ${on ? "clay-lime" : "clay-inset"}`}>{on ? <Check size={18} /> : <Play size={18} className="text-[#B7F63B]" />}{l}</button>; })}
      </div>
      {all ? (
        <div className="play mt-5">
          <input value={who} onChange={(e) => setWho(e.target.value)} maxLength={24} placeholder="Student name" aria-label="Student name" className={field} />
          <div className="mt-4 rounded-3xl bg-white p-6 text-center text-[#080908]"><Award size={36} className="mx-auto" /><p className="mt-2 text-xs font-bold uppercase tracking-widest">Certificate</p><p className="mt-1 wrap-break-word text-2xl font-extrabold">{who.trim() || "Your Student"}</p><p className="mt-1 text-sm text-[#5c6057]">completed the {name} course</p></div>
        </div>
      ) : <p className="mt-5 rounded-3xl border border-dashed border-white/20 p-6 text-center text-sm text-[#A3A3A3]">The certificate unlocks here</p>}
    </>
  );
}

const starts = [["New order", ShoppingCart], ["New lead", UserPlus], ["Form filled", FileText]];
const actions = [["Send WhatsApp", MessageCircle], ["Send email", Mail], ["Wait 1 day", Clock3], ["Save to CRM", Database]];
export function Automation() {
  const [start, setStart] = useState(0);
  const [flow, setFlow] = useState([0, 3]);
  const [at, setAt] = useState(-1);
  const later = useTimers();
  const busy = at >= 0 && at <= flow.length;
  const run = () => { setAt(0); for (let i = 1; i <= flow.length + 1; i++) later(() => setAt(i), i * 750); };
  const nodes = [starts[start], ...flow.map((f) => actions[f])];
  return (
    <>
      <DemoHead title="Automation builder" note="Build a flow once, let it run every time." />
      <p className="mb-2 text-sm font-bold">When this happens</p>
      <div className="flex flex-wrap gap-2">{starts.map(([n], i) => <button key={n} type="button" disabled={busy} aria-pressed={start === i} onClick={() => { setStart(i); setAt(-1); }} className={chip(start === i)}>{n}</button>)}</div>
      <p className="mb-2 mt-5 text-sm font-bold">Do this (tap to add)</p>
      <div className="flex flex-wrap gap-2">{actions.map(([n], i) => <button key={n} type="button" disabled={busy || flow.length > 3} onClick={() => { setFlow((f) => [...f, i]); setAt(-1); }} className={`${chip(false)} disabled:opacity-50`}>+ {n}</button>)}</div>
      <ol className="mt-6">
        {nodes.map(([n, icon], i) => (
          <li key={i} className="play">
            {i > 0 && <span className={`ml-7 block h-4 w-0.5 transition-colors duration-500 ${at >= i ? "bg-[#B7F63B]" : "bg-white/20"}`} />}
            <div className={`flex items-center gap-3 rounded-2xl p-3 transition-transform duration-300 ${at >= i && at >= 0 ? "clay-lime" : "clay-inset"} ${at === i ? "scale-[1.02]" : ""}`}>
              <Ico of={icon} size={19} className="flex-none" /><b className="flex-1 text-sm">{n}</b>
              {at > i && <Check size={17} />}
              {i > 0 && !busy && <button type="button" onClick={() => { setFlow((f) => f.filter((_, k) => k !== i - 1)); setAt(-1); }} aria-label={`Remove ${n}`} className="cursor-pointer p-1"><X size={16} /></button>}
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="button" disabled={busy || !flow.length} onClick={run} className={lime}>{at > flow.length ? <RotateCcw size={17} /> : <Play size={17} />}{busy ? "Running..." : at > flow.length ? "Run again" : "Run the flow"}</button>
        <span className="text-sm text-[#B7F63B]" aria-live="polite">{at > flow.length ? "Done, without any manual work." : ""}</span>
      </div>
    </>
  );
}
