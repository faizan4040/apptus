import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import { extras, kinds, softwareBrief, stages } from "../../data/software";
import { chip, field, lime, mut } from "./ui";

export default function Planner({ dream, set }) {
  const go = useNavigate();
  const [kind, setKind] = useState("saas");
  const [picked, setPicked] = useState(["Admin panel"]);
  const [stage, setStage] = useState("idea");
  const flip = (x) => setPicked((all) => (all.includes(x) ? all.filter((y) => y !== x) : [...all, x]));
  const message = softwareBrief({ ...dream, name: dream.name.trim(), kind, picked, stage });
  const title = "mb-3 text-lg font-bold";
  return (
    <section id="plan" className="scroll-mt-20 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head badge="Your turn" before="Plan Your" mark="Software" after="In A Minute" desc="Choose what you need. We write the brief for you, and you only have to send it." />
        <div className="grid items-start gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <Reveal className="clay min-w-0 space-y-8 rounded-[2.5rem] p-5 md:p-8">
            <div role="group" aria-label="What are we building">
              <h3 className={title}>1. What are we building?</h3>
              <div className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 md:grid-cols-4">
                {kinds.map((k) => (
                  <button key={k.id} type="button" aria-pressed={kind === k.id} onClick={() => setKind(k.id)} className={`btn-press flex cursor-pointer flex-col items-start gap-4 rounded-3xl p-4 text-left text-sm font-bold ${kind === k.id ? "clay-lime" : "clay-inset text-white"}`}><Ico of={k.icon} size={24} />{k.title}</button>
                ))}
              </div>
            </div>
            <div role="group" aria-label="Features">
              <h3 className={title}>2. What should it have?</h3>
              <div className="flex flex-wrap gap-3">{extras.map((x) => <button key={x} type="button" aria-pressed={picked.includes(x)} onClick={() => flip(x)} className={chip(picked.includes(x))}>{x}</button>)}</div>
            </div>
            <div role="group" aria-label="Where are you now">
              <h3 className={title}>3. Where are you now?</h3>
              <div className="flex flex-wrap gap-3">{stages.map(([id, label]) => <button key={id} type="button" aria-pressed={stage === id} onClick={() => setStage(id)} className={chip(stage === id)}>{label}</button>)}</div>
              <p aria-live="polite" className={`mt-3 text-sm ${mut}`}>{stages.find((s) => s[0] === stage)[2]}</p>
            </div>
            <label className="block"><span className={`block ${title}`}>4. Company or product name</span>
              <input className={field} maxLength={24} value={dream.name} placeholder="Optional" onChange={(e) => set({ name: e.target.value })} />
            </label>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 lg:sticky lg:top-28">
            <div className="clay rounded-[2.5rem] p-5 md:p-8">
              <h3 className="text-xl font-bold">Your brief</h3>
              <p className={`mt-1 text-sm ${mut}`}>Updates as you choose.</p>
              <p data-brief className="clay-inset mt-5 min-h-44 whitespace-pre-line break-words rounded-3xl p-5 text-sm leading-relaxed">{message}</p>
              {dream.modules.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {dream.modules.map((m) => <button key={m} type="button" aria-label={`Remove ${m}`} onClick={() => set({ modules: dream.modules.filter((x) => x !== m) })} className="btn-press clay-inset flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold">{m}<X size={13} /></button>)}
                </div>
              )}
              <button type="button" onClick={() => go("/contactus", { state: { message } })} className={`${lime} mt-6 w-full !py-4 !text-base`}>Send this brief<ArrowRight size={18} /></button>
              <p className={`mt-3 text-center text-xs ${mut}`}>You can edit it on the next page before sending.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
