import { useEffect, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Check } from "lucide-react";
import Reveal from "../ecommerce/Reveal";
import DreamApp from "./DreamApp";
import Ico from "./Ico";
import showPhone from "./showPhone";
import Phone from "./Phone";
import { processSteps } from "../../data/mobile";

/* What the phone shows at each step of building the app */
const flow = ["Open app", "Find it", "Pay", "Get it"];
function Plan({ app, name }) {
  const [on, setOn] = useState(1);
  return (
    <div className="flex flex-1 flex-col px-5 pt-3">
      <p className="truncate text-[20px] font-extrabold">{name || app.name}</p><p className="text-[13px] text-(--mut)">The path of your user</p>
      <div className="relative mt-6 flex flex-1 flex-col justify-around pb-6">
        <span className="absolute bottom-16 left-6 top-10 w-1 rounded-full bg-(--card)"><Motion.i initial={{ height: 0 }} animate={{ height: `${((on - 1) / 3) * 100}%` }} className="block w-full rounded-full bg-[#B7F63B]" /></span>
        {flow.map((f, i) => <button key={f} type="button" aria-pressed={i < on} onClick={() => setOn(i + 1)} className="relative flex items-center gap-4 text-left"><span className={`grid size-13 flex-none place-items-center rounded-2xl text-lg font-extrabold transition-colors ${i < on ? "bg-[#B7F63B] text-[#080908]" : "bg-(--card)"}`}>{i + 1}</span><b className="flex-1 rounded-2xl bg-(--card) px-4 py-3.5 text-[14px]">{f}</b></button>)}
      </div>
    </div>
  );
}

function Design({ app, name }) {
  const [full, setFull] = useState(false);
  const b = full ? "border-transparent" : "border-dashed border-(--mut)";
  return (
    <div className="flex flex-1 flex-col gap-3 px-4 pb-3 pt-2">
      <p className={`truncate rounded-xl border-2 px-2 py-1 text-[18px] font-extrabold ${b}`}>{full ? name || app.name : "Title"}</p>
      <div className={`grid h-32 place-items-center rounded-3xl border-2 text-center transition-colors duration-500 ${b} ${full ? "ph-art" : "text-(--mut)"}`}>{full ? <span><Ico of={app.icon} size={34} className="mx-auto" /><b className="mt-2 block text-[15px]">{app.banner[0]}</b></span> : "Banner"}</div>
      <div className="grid flex-1 grid-cols-2 gap-3">{app.items.slice(0, 4).map((x, i) => <div key={x.n} className={`grid place-items-center rounded-2xl border-2 p-2 text-center text-[12px] transition-colors duration-500 ${b} ${full ? "bg-(--card) font-bold" : "text-(--mut)"}`} style={{ transitionDelay: `${i * 80}ms` }}>{full ? <span><Ico of={x.icon} size={24} className="mx-auto mb-1.5 text-[#B7F63B]" />{x.n}</span> : "Card"}</div>)}</div>
      <button type="button" onClick={() => setFull(!full)} className="rounded-full bg-[#B7F63B] py-3 text-[14px] font-bold text-[#080908]">{full ? "See the sketch" : "Add the colours"}</button>
    </div>
  );
}

function Code({ app, name }) {
  const code = `const app = {\n  name: "${name || app.name}",\n  type: "${app.short}",\n  push: true,\n  pay: true,\n};\n\ntest(app);\nlaunch(app);`;
  const [n, setN] = useState(0);
  const done = n >= code.length;
  useEffect(() => {
    if (done) return;
    const id = setTimeout(() => setN((v) => v + 2), 28);
    return () => clearTimeout(id);
  }, [n, done]);
  return (
    <div className="flex flex-1 flex-col px-4 pb-3 pt-2">
      <pre className="h-60 overflow-hidden whitespace-pre-wrap wrap-break-word rounded-3xl bg-black/50 p-4 font-mono text-[12.5px] leading-relaxed text-[#B7F63B]">{code.slice(0, n)}<span className="animate-pulse">▍</span></pre>
      <ul className="mt-4 space-y-2">{["Screens", "Payments", "Notifications"].map((t, i) => { const ok = n > (code.length / 4) * (i + 2) - 6; return <li key={t} className="flex items-center gap-3 rounded-2xl bg-(--card) px-4 py-3 text-[14px] font-semibold"><span className={`grid size-6 place-items-center rounded-full ${ok ? "bg-[#B7F63B] text-[#080908]" : "bg-white/10"}`}>{ok && <Check size={14} />}</span>{t}</li>; })}</ul>
      <button type="button" disabled={!done} onClick={() => setN(0)} className="mt-auto rounded-full bg-[#B7F63B] py-3 text-[14px] font-bold text-[#080908] disabled:opacity-50">{done ? "Run again" : "Building…"}</button>
    </div>
  );
}
const views = [Plan, Design, Code];

export default function Process({ dream }) {
  const [at, setAt] = useState(0);
  const { app, name, platform } = dream;
  return (
    <section className="dk relative overflow-hidden bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-14 max-w-4xl text-center">
          <span className="clay-lime inline-block rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest">App Development Process</span>
          <h2 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl">How We Build <span className="text-[#B7F63B]">High-Performance</span> Mobile Apps</h2>
        </Reveal>
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_300px] xl:gap-24">
          <ol className="grid gap-5 max-lg:order-2">
            {processSteps.map((s, i) => {
              const on = at === i;
              return (
                <li key={s.title}>
                  <div className={`btn-press relative flex items-start gap-5 rounded-[2rem] p-5 md:p-6 ${on ? "clay-lime" : "clay"}`}>
                    <span className={`grid size-14 flex-none place-items-center rounded-full text-xl font-extrabold ${on ? "bg-[#080908] text-[#B7F63B]" : "clay-inset text-[#B7F63B]"}`}>{i < at ? <Check /> : i + 1}</span>
                    <div className="min-w-0"><h3 className="text-xl font-semibold"><button type="button" aria-pressed={on} onClick={(e) => { setAt(i); showPhone(e); }} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[2rem]">{s.title}</button></h3><p className={`mt-1.5 text-[15px] leading-relaxed ${on ? "text-[#080908]/80" : "text-[#A3A3A3]"}`}>{s.desc}</p></div>
                  </div>
                </li>
              );
            })}
          </ol>
          <div data-stage className="relative mx-auto max-lg:order-1">
            <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[#B7F63B]/20 blur-3xl" />
            <AnimatePresence mode="wait" initial={false}>
              <Motion.div key={at} initial={{ opacity: 0, rotateY: 50 }} animate={{ opacity: 1, rotateY: 0 }} exit={{ opacity: 0, rotateY: -50 }} transition={{ duration: 0.22 }} style={{ transformPerspective: 1200 }}>
                {at === 3 ? <DreamApp app={app} name={name} platform={platform} start="launcher" className="h-[600px]" /> : <Phone platform={platform} className="h-[600px]" onHome={() => setAt(at + 1)}><Ico of={views[at]} app={app} name={name} /></Phone>}
              </Motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
