import { useState } from "react";
import { Check, Play, Plus } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import PickCard from "../mobile/PickCard";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import { industries } from "../../data/software";
import { lime, mut } from "./ui";

/* One day with the software, played step by step */
function Day({ list }) {
  const [at, setAt] = useState(-1);
  const later = useTimers();
  const busy = at >= 0 && at < list.length;
  const play = () => { setAt(0); list.forEach((_, i) => later(() => setAt(i + 1), (i + 1) * 900)); };
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-bold">How it works in practice</h4>
        <button type="button" disabled={busy} onClick={play} className={lime}><Play size={16} />{busy ? "Playing…" : at < 0 ? "Play it" : "Play again"}</button>
      </div>
      <ol className="space-y-3">
        {list.map((d, i) => {
          const done = i < at;
          return (
            <li key={d} className={`clay-inset flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-shadow ${i === at ? "ring-2 ring-[#B7F63B]" : ""}`}>
              <span className={`grid size-7 flex-none place-items-center rounded-full text-xs font-bold ${done ? "bg-[#B7F63B] text-[#080908]" : "bg-white/10"}`}>{done ? <Check size={15} /> : i + 1}</span>
              <span className={done || i === at || at < 0 ? "" : mut}>{d}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Industries({ modules, setModules }) {
  const [at, setAt] = useState(industries[0]);
  const flip = (m) => setModules(modules.includes(m) ? modules.filter((x) => x !== m) : [...modules, m]);
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head badge="Industries" before="Industry-Specific" mark="Software" after="Solutions"
          desc="We develop digital platforms tailored to meet the operational demands of diverse industry verticals." />
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((s) => <PickCard key={s.id} on={at.id === s.id} onPick={() => setAt(s)} icon={s.icon} title={s.title} desc={s.desc} />)}
        </Reveal>
        <Reveal className="mt-8">
          <div data-stage className="clay scroll-mt-28 rounded-[2.5rem] p-5 md:p-8">
            <div key={at.id} className="play grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="min-w-0">
                <span className="clay-lime grid size-14 place-items-center rounded-full text-2xl"><Ico of={at.icon} /></span>
                <h3 className="mt-5 text-2xl font-bold">{at.title}</h3>
                <p className={`mt-2 ${mut}`}>Pick the parts you need. They are added to your brief at the bottom of this page.</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {at.modules.map((m) => {
                    const on = modules.includes(m);
                    return <button key={m} type="button" aria-pressed={on} onClick={() => flip(m)} className={`btn-press flex cursor-pointer items-center justify-between gap-3 rounded-2xl p-4 text-left text-sm font-semibold ${on ? "clay-lime" : "clay-inset text-white"}`}>{m}{on ? <Check size={16} /> : <Plus size={16} />}</button>;
                  })}
                </div>
              </div>
              <Day list={at.day} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
