import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Plus, RotateCw, Trash2, Upload, Users } from "lucide-react";
import Ico from "../mobile/Ico";
import Browser from "./Browser";
import { webPlans } from "../../data/web";
import { siteById, urlOf } from "../../data/webSites";

const lime = "btn-press clay-lime inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 font-bold disabled:cursor-default disabled:opacity-50";
const field = "clay-inset w-full min-w-0 rounded-2xl px-4 py-3 text-white outline-none placeholder:text-[#A3A3A3] focus-visible:ring-2 focus-visible:ring-[#B7F63B]";
const chip = (on) => `btn-press cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold ${on ? "clay-lime" : "clay-inset text-white"}`;

/* Custom web app: a small task board */
const columns = ["To do", "Doing", "Done"];
export function Board() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Call the new client", col: 0 },
    { id: 2, text: "Send the quote", col: 0 },
    { id: 3, text: "Prepare the order", col: 1 },
  ]);
  const [text, setText] = useState("");
  const move = (id, by) => setTasks((all) => all.map((t) => (t.id === id ? { ...t, col: t.col + by } : t)));
  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTasks((all) => [...all, { id: Math.max(0, ...all.map((t) => t.id)) + 1, text: text.trim(), col: 0 }]);
    setText("");
  };
  const done = tasks.filter((t) => t.col === 2).length;
  return (
    <div>
      <form onSubmit={add} className="flex gap-3"><input value={text} onChange={(e) => setText(e.target.value)} maxLength={40} aria-label="New task" placeholder="Add a task from your day" className={field} /><button type="submit" className={lime} aria-label="Add task"><Plus size={18} /></button></form>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {columns.map((c, i) => (
          <div key={c} className="clay-inset min-w-0 rounded-3xl p-3 sm:min-h-72">
            <p className="px-1 pb-3 text-sm font-semibold text-[#A3A3A3]">{c} ({tasks.filter((t) => t.col === i).length})</p>
            <ul className="grid gap-3">
              {tasks.filter((t) => t.col === i).map((t) => (
                <li key={t.id} className="rounded-2xl bg-white p-3 text-sm font-semibold text-[#080908]">
                  <span className="break-words">{t.text}</span>
                  <span className="mt-2 flex justify-between">
                    {i > 0 ? <button type="button" aria-label={`Move ${t.text} back`} onClick={() => move(t.id, -1)} className="grid size-8 cursor-pointer place-items-center rounded-full bg-[#080908]/10"><ArrowLeft size={15} /></button> : <span />}
                    {i < 2 ? <button type="button" aria-label={`Move ${t.text} on`} onClick={() => move(t.id, 1)} className="grid size-8 cursor-pointer place-items-center rounded-full bg-[#B7F63B]"><ArrowRight size={15} /></button>
                      : <button type="button" aria-label={`Remove ${t.text}`} onClick={() => setTasks((all) => all.filter((x) => x.id !== t.id))} className="grid size-8 cursor-pointer place-items-center rounded-full bg-[#080908]/10"><Trash2 size={14} /></button>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm text-[#A3A3A3]" aria-live="polite">{done} of {tasks.length} tasks done</p>
    </div>
  );
}

/* Strategy: three answers become a recommendation */
const questions = [
  { ask: "What should visitors do on your website?", options: ["Contact me", "Read and explore", "Book or log in", "Buy online"] },
  { ask: "How often will the content change?", options: ["Hardly ever", "Every month", "Every day"] },
  { ask: "How many pages do you need?", options: ["Just one", "Around five", "Ten or more"] },
];
const advise = ([goal, change, size]) => {
  if (goal === 3) return ["eCommerce Website", "You want to sell, so you need a cart, payments and order handling."];
  if (goal === 2) return ["Dynamic Website", "Bookings and logins need a database behind the pages."];
  if (change === 2) return ["Dynamic Website", "With daily changes, you will want an admin panel to edit things yourself."];
  if (size === 0) return ["Landing Page", "One strong page with one clear action is all you need."];
  if (size === 2) return ["Dynamic Website", "Ten or more pages are far easier to manage from an admin panel."];
  return ["Static Website", "A few fast pages that rarely change. Simple and good value."];
};
export function Quiz() {
  const [answers, setAnswers] = useState([]);
  const at = answers.length;
  if (at === questions.length) {
    const [name, why] = advise(answers);
    const plan = webPlans.find((p) => p.name === name);
    return (
      <div>
        <p className="text-sm text-[#A3A3A3]">Our advice for you</p>
        <p className="mt-1 text-3xl font-extrabold text-[#B7F63B]">{name}</p>
        <p className="mt-3 leading-relaxed">{why}</p>
        <ul className="clay-inset mt-5 grid gap-3 rounded-3xl p-5 text-sm sm:grid-cols-2">{plan.features.map((f) => <li key={f} className="flex gap-2"><Check size={17} className="flex-none text-[#B7F63B]" />{f}</li>)}</ul>
        <p className="mt-5 text-lg font-bold">Starts at {plan.price}</p>
        <button type="button" onClick={() => setAnswers([])} className={`${lime} mt-5`}><RotateCw size={17} />Try other answers</button>
      </div>
    );
  }
  return (
    <div>
      <div className="mb-6 flex gap-2" aria-hidden="true">{questions.map((q, i) => <span key={q.ask} className={`h-2 flex-1 rounded-full ${i <= at ? "bg-[#B7F63B]" : "clay-inset"}`} />)}</div>
      <p className="text-sm text-[#A3A3A3]">Question {at + 1} of {questions.length}</p>
      <p className="mt-1 text-2xl font-bold">{questions[at].ask}</p>
      <div className="mt-6 grid gap-3">{questions[at].options.map((o, i) => <button key={o} type="button" onClick={() => setAnswers([...answers, i])} className="btn-press clay-inset flex cursor-pointer items-center justify-between rounded-2xl px-5 py-4 text-left font-semibold hover:text-[#B7F63B]">{o}<ArrowRight size={17} /></button>)}</div>
      {at > 0 && <button type="button" onClick={() => setAnswers(answers.slice(0, -1))} className="mt-5 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-[#A3A3A3] hover:text-white"><ArrowLeft size={16} />Back</button>}
    </div>
  );
}

function Live({ id, start, dream }) {
  const site = siteById(id);
  return <Browser site={site} name={dream.name} look={dream.look} device={dream.device === "mobile" ? "mobile" : "desktop"} start={start} className="h-[500px]" />;
}
export const Business = ({ dream }) => <Live id="business" start="home" dream={dream} />;
export const Store = ({ dream }) => <Live id="shop" start="play" dream={dream} />;

/* SaaS: one product, two customers, separate data */
const limits = { Free: 3, Pro: 6 };
export function Saas() {
  const [at, setAt] = useState(0);
  const [firms, setFirms] = useState([
    { name: "Green Cafe", plan: "Free", team: ["Owner", "Manager"] },
    { name: "City Gym", plan: "Pro", team: ["Owner", "Trainer", "Front desk", "Accountant"] },
  ]);
  const [role, setRole] = useState("");
  const firm = firms[at];
  const limit = limits[firm.plan];
  const full = firm.team.length >= limit;
  const save = (c) => setFirms((all) => all.map((f, i) => (i === at ? { ...f, ...c } : f)));
  const add = (e) => {
    e.preventDefault();
    if (full || !role.trim()) return;
    save({ team: [...firm.team, role.trim()] });
    setRole("");
  };
  return (
    <div>
      <div className="flex flex-wrap items-center gap-2"><span className="mr-2 text-sm text-[#A3A3A3]">Signed in as</span>{firms.map((f, i) => <button key={f.name} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setRole(""); }} className={chip(i === at)}>{f.name}</button>)}</div>
      <div className="mt-5 rounded-3xl bg-white p-5 text-[#080908]">
        <div className="flex flex-wrap items-center justify-between gap-3"><b className="text-xl">{firm.name}</b><span className="rounded-full bg-[#B7F63B] px-3 py-1 text-xs font-bold">{firm.plan} plan</span></div>
        <p className="mt-4 flex items-center gap-2 text-sm font-semibold" aria-live="polite"><Users size={16} />{firm.team.length} of {limit} members</p>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#080908]/10"><div className="h-full rounded-full bg-[#080908] transition-[width] duration-500" style={{ width: `${(firm.team.length / limit) * 100}%` }} /></div>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">{firm.team.map((m, i) => <li key={i} className="flex min-w-0 items-center justify-between gap-2 rounded-xl bg-[#080908]/5 px-4 py-2.5 text-sm font-semibold"><span className="truncate">{m}</span>{i > 0 && <button type="button" aria-label={`Remove ${m}`} onClick={() => save({ team: firm.team.filter((_, x) => x !== i) })} className="grid size-7 flex-none cursor-pointer place-items-center"><Trash2 size={14} /></button>}</li>)}</ul>
      </div>
      <form onSubmit={add} className="mt-5 flex gap-3"><input value={role} disabled={full} onChange={(e) => setRole(e.target.value)} maxLength={24} aria-label="New member" placeholder={full ? "This plan is full" : "Add a member"} className={field} /><button type="submit" disabled={full} className={lime} aria-label="Add member"><Plus size={18} /></button></form>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#A3A3A3]">Each company only ever sees its own team.</p>
        {firm.plan === "Free" ? <button type="button" onClick={() => save({ plan: "Pro" })} className={lime}>Upgrade to Pro</button>
          : <button type="button" disabled={firm.team.length > limits.Free} title={firm.team.length > limits.Free ? "Remove members first" : undefined} onClick={() => save({ plan: "Free" })} className={`${chip(false)} disabled:opacity-50`}>Switch to Free</button>}
      </div>
    </div>
  );
}

/* PHP and MySQL: type in the admin panel, publish, the page changes */
const first = { title: "Weekend offer", price: "999", text: "Book before Sunday and save." };
export function Admin({ dream }) {
  const [draft, setDraft] = useState(first);
  const [live, setLive] = useState(first);
  const [times, setTimes] = useState(0);
  const same = Object.keys(first).every((k) => draft[k] === live[k]);
  const ready = draft.title.trim() && draft.price && !same;
  const publish = (e) => { e.preventDefault(); if (ready) { setLive(draft); setTimes(times + 1); } };
  const set = (k) => (e) => setDraft({ ...draft, [k]: k === "price" ? e.target.value.replace(/\D/g, "").slice(0, 6) : e.target.value });
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <form onSubmit={publish} className="grid content-start gap-4">
        <p className="font-semibold">Admin panel</p>
        <label className="text-sm text-[#A3A3A3]">Title<input value={draft.title} onChange={set("title")} maxLength={40} className={`${field} mt-2`} /></label>
        <label className="text-sm text-[#A3A3A3]">Price in rupees<input value={draft.price} onChange={set("price")} inputMode="numeric" className={`${field} mt-2`} /></label>
        <label className="text-sm text-[#A3A3A3]">Text<textarea value={draft.text} onChange={set("text")} maxLength={90} rows={3} className={`${field} mt-2 resize-none`} /></label>
        <button type="submit" disabled={!ready} className={lime}><Upload size={17} />Publish</button>
        <p className="text-sm text-[#A3A3A3]" aria-live="polite">{!same ? "Not published yet. Visitors still see the old page." : times ? "Published. No developer needed." : "Change something, then publish."}</p>
      </form>
      <div className="min-w-0">
        <p className="mb-4 font-semibold">Your website</p>
        <div data-look={dream.look} className="site overflow-hidden rounded-3xl">
          <p className="truncate px-5 py-3 text-xs font-semibold">{urlOf(dream.name, dream.site)}/offers</p>
          <div className="px-5 py-10" style={{ background: "var(--hero)", color: "var(--htx)" }}><Ico of={dream.site.icon} size={36} /><p key={`t${times}`} className="web-beat mt-4 break-words text-2xl font-extrabold leading-tight">{live.title}</p></div>
          <div className="p-5"><p className="text-3xl font-extrabold">₹{Number(live.price).toLocaleString("en-IN")}</p><p className="s-mut mt-2 min-h-12 break-words text-sm">{live.text}</p></div>
        </div>
      </div>
    </div>
  );
}
