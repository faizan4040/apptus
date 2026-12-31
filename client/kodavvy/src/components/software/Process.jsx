import { useState } from "react";
import { ArrowRight, Bug, Check, LoaderCircle, Play, RotateCcw, Rocket, Wrench } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import PickCard from "../mobile/PickCard";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import { steps } from "../../data/software";
import DemoHead from "./DemoHead";
import { ghost, lime, mut } from "./ui";

const wishes = ["Customer login", "Order list", "Online payments", "Reports", "Staff roles", "Mobile app", "AI assistant", "Dark mode"];

function Plan() {
  const [first, setFirst] = useState(["Customer login", "Order list"]);
  const flip = (w) => setFirst((all) => (all.includes(w) ? all.filter((x) => x !== w) : [...all, w]));
  const n = first.length;
  const verdict = n === 0 ? "Pick at least one feature to launch with."
    : n <= 4 ? "Good plan. A small first version reaches real users sooner."
    : n <= 6 ? "Getting bigger. Could one of these wait until people ask for it?"
    : "That is nearly everything. It will take longer before anyone can use it.";
  const list = (title, items, on) => (
    <div className="clay-inset min-w-0 rounded-3xl p-4">
      <p className="mb-3 flex justify-between text-sm font-bold">{title}<span className={mut}>{items.length}</span></p>
      <div className="flex min-h-24 flex-wrap content-start gap-2">
        {items.map((w) => (
          <button key={w} type="button" onClick={() => flip(w)} aria-label={`Move ${w} to ${on ? "later" : "first version"}`}
            className={`play btn-press cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold ${on ? "clay-lime" : "clay text-white"}`}>{w}</button>
        ))}
      </div>
    </div>
  );
  return (
    <>
      <DemoHead title="What goes in version one?" note="Tap a feature to move it across." />
      <div className="grid gap-4 md:grid-cols-2">
        {list("First version", first, true)}
        {list("Later", wishes.filter((w) => !first.includes(w)), false)}
      </div>
      <div className="mt-5">
        <div className="clay-inset h-3 overflow-hidden rounded-full"><div className="h-full rounded-full bg-[#B7F63B] transition-[width] duration-500" style={{ width: `${(n / wishes.length) * 100}%` }} /></div>
        <p aria-live="polite" className="mt-3 text-sm leading-relaxed">{verdict}</p>
      </div>
    </>
  );
}

const sprints = [
  ["Login and home screen", "You can sign in and look around."],
  ["Orders", "Your team starts testing with real orders."],
  ["Payments", "Customers can pay. You ask for a small change and we add it."],
  ["Reports", "You see the numbers. Ready to launch."],
];

function Agile() {
  const [done, setDone] = useState(0);
  const [busy, setBusy] = useState(false);
  const later = useTimers();
  const go = () => { setBusy(true); later(() => { setDone((d) => d + 1); setBusy(false); }, 900); };
  const full = done === sprints.length;
  return (
    <>
      <DemoHead title="Software that grows every sprint" note={full ? "All four sprints are finished." : `Next: ${sprints[done][0]}`}>
        {full
          ? <button type="button" className={ghost} onClick={() => setDone(0)}><RotateCcw size={16} />Play again</button>
          : <button type="button" className={lime} disabled={busy} onClick={go}>{busy ? <LoaderCircle size={16} className="animate-spin" /> : <Play size={16} />}{busy ? "Building…" : `Finish sprint ${done + 1}`}</button>}
      </DemoHead>
      <div className="grid gap-5 md:grid-cols-2">
        <ol className="space-y-3">
          {sprints.map(([t, d], i) => (
            <li key={t} className={`flex gap-3 rounded-2xl p-3 transition-colors ${i < done ? "clay-inset" : ""}`}>
              <span className={`grid size-8 flex-none place-items-center rounded-full text-sm font-bold ${i < done ? "bg-[#B7F63B] text-[#080908]" : "clay-inset"}`}>{i < done ? <Check size={16} /> : i + 1}</span>
              <span className="min-w-0"><b className="block text-sm">{t}</b><span className={`text-sm ${mut}`}>{i < done ? d : "Waiting"}</span></span>
            </li>
          ))}
        </ol>
        <div aria-hidden="true" className="clay-inset flex min-h-72 flex-col gap-3 rounded-3xl p-4 text-xs">
          <div className="flex gap-1.5">{[0, 1, 2].map((i) => <i key={i} className="size-2.5 rounded-full bg-white/20" />)}</div>
          {done === 0 && <p className={`m-auto text-center text-sm ${mut}`}>Your software appears here</p>}
          {done > 0 && <div className="play flex items-center justify-between rounded-xl bg-white/10 p-3"><b>Welcome back</b><i className="size-6 rounded-full bg-[#B7F63B]" /></div>}
          {done > 1 && <div className="play space-y-2 rounded-xl bg-white/10 p-3">{["Order 101", "Order 102"].map((o) => <p key={o} className="flex justify-between">{o}<span className="text-[#B7F63B]">Packed</span></p>)}</div>}
          {done > 2 && <div className="play flex items-center justify-between rounded-xl bg-white/10 p-3">Payment received<Check size={16} className="text-[#B7F63B]" /></div>}
          {done > 3 && <div className="play flex h-20 items-end gap-2 rounded-xl bg-white/10 p-3">{[35, 55, 45, 75, 95].map((h) => <i key={h} className="flex-1 rounded-t bg-[#B7F63B]" style={{ height: `${h}%` }} />)}</div>}
        </div>
      </div>
    </>
  );
}

const tests = ["Customer can sign in", "Order total is correct", "Payment cannot be taken twice", "Staff only see their own data", "Page opens fast on a phone", "Backup can be restored"];
const BAD = 2;

function Qa() {
  const [ran, setRan] = useState(0);
  const [mode, setMode] = useState("idle"); /* idle, run, fail, fixing, pass */
  const [fixed, setFixed] = useState(false);
  const later = useTimers();
  const run = (from, ok) => {
    setMode("run");
    const next = (i) => later(() => {
      if (i === BAD && !ok) { setRan(i); setMode("fail"); return; }
      setRan(i + 1);
      if (i + 1 === tests.length) setMode("pass"); else next(i + 1);
    }, 450);
    next(from);
  };
  const fix = () => { setMode("fixing"); later(() => { setFixed(true); run(BAD, true); }, 1100); };
  const reset = () => { setRan(0); setFixed(false); setMode("idle"); };
  const note = { idle: "Six checks before anything goes live.", run: "Testing…", fail: "One check failed. Good thing we looked.", fixing: "Fixing the double payment…", pass: "Everything passed. Safe to launch." }[mode];
  return (
    <>
      <DemoHead title="Test before launch" note={<span aria-live="polite">{note}</span>}>
        {mode === "idle" && <button type="button" className={lime} onClick={() => run(0, false)}><Play size={16} />Run tests</button>}
        {mode === "run" && <button type="button" className={lime} disabled><LoaderCircle size={16} className="animate-spin" />Running…</button>}
        {(mode === "fail" || mode === "fixing") && <button type="button" className={lime} disabled={mode === "fixing"} onClick={fix}><Wrench size={16} />{mode === "fixing" ? "Fixing…" : "Fix the bug"}</button>}
        {mode === "pass" && <button type="button" className={ghost} onClick={reset}><RotateCcw size={16} />Run again</button>}
      </DemoHead>
      <ul className="space-y-3">
        {tests.map((t, i) => {
          const bad = i === BAD && (mode === "fail" || mode === "fixing");
          const ok = i < ran;
          return (
            <li key={t} className={`clay-inset flex items-center gap-3 rounded-2xl px-4 py-3 text-sm ${bad ? "ring-2 ring-red-400" : ""}`}>
              <span className={`grid size-7 flex-none place-items-center rounded-full ${ok ? "bg-[#B7F63B] text-[#080908]" : bad ? "bg-red-400 text-[#080908]" : "bg-white/10"}`}>{ok ? <Check size={15} /> : bad ? <Bug size={15} /> : null}</span>
              <span className="min-w-0 flex-1">{t}</span>
              <span className={mut}>{ok ? (i === BAD && fixed ? "Fixed, passed" : "Passed") : bad ? "Failed" : "Waiting"}</span>
            </li>
          );
        })}
      </ul>
      {mode === "pass" && <p className="play mt-5 flex items-center gap-2 font-bold text-[#B7F63B]"><Rocket size={18} />Ready to go live</p>}
    </>
  );
}

const demos = { plan: Plan, agile: Agile, qa: Qa };

export default function Process() {
  const [at, setAt] = useState(0);
  const step = steps[at];
  const last = at === steps.length - 1;
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head badge="How we work" before="Our End-to-End" mark="Development" after="Process"
          desc="End-to-end custom Software development covers everything from planning and design to development, testing, and deployment. It ensures businesses get a fully tailored, high performing Software that meets their needs." />
        <Reveal className="grid gap-4 md:grid-cols-3">
          {steps.map((s, i) => <PickCard key={s.id} on={at === i} onPick={() => setAt(i)} icon={s.icon} title={`${i + 1}. ${s.title}`} desc={s.hint} />)}
        </Reveal>
        <Reveal className="mt-8">
          <div data-stage className="clay grid scroll-mt-28 gap-8 rounded-[2.5rem] p-5 md:p-8 lg:grid-cols-[.7fr_1.3fr] lg:gap-12">
            <div key={step.id} className="play flex flex-col items-start">
              <span className="clay-lime grid size-14 place-items-center rounded-full text-2xl"><Ico of={step.icon} /></span>
              <h3 className="mt-6 text-2xl font-bold">{step.title}</h3>
              <p className={`mt-3 leading-relaxed ${mut}`}>{step.desc}</p>
              <button type="button" onClick={() => setAt(last ? 0 : at + 1)} className={`${ghost} mt-6 lg:mt-auto`}>{last ? <><RotateCcw size={16} />Start over</> : <>Next step<ArrowRight size={16} /></>}</button>
            </div>
            <div className="min-w-0 lg:min-h-112"><Ico key={step.id} of={demos[step.id]} /></div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
