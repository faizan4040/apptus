import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Head from "../web/Head";
import Ico from "../mobile/Ico";
import Reveal from "../ecommerce/Reveal";
import { chip, field, lime, mut } from "../software/ui";
import { aiBrief, apps, extras, kinds, models, stages } from "../../data/ai";

const flip = (list, x) => (list.includes(x) ? list.filter((i) => i !== x) : [...list, x]);

function Group({ title, children, className = "flex flex-wrap gap-2" }) {
  return (
    <div role="group" aria-label={title}>
      <h3 className="mb-3 text-lg font-bold">{title}</h3>
      <div className={className}>{children}</div>
    </div>
  );
}

export default function Planner({ dream, set }) {
  const go = useNavigate();
  const message = aiBrief(dream);
  return (
    <section id="plan" className="dk scroll-mt-20 bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head dark badge="Hire AI Developer" before="Ready to Build " mark="AI Solutions?" desc="From LLM applications to ML automation pipelines. Pick what you need and send us a ready brief." />
        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <Reveal className="clay min-w-0 space-y-8 rounded-[2.5rem] p-5 md:p-8">
            <Group title="1. What should the AI do?" className="grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 md:grid-cols-3">
              {kinds.map((k) => (
                <button key={k.id} type="button" aria-pressed={dream.kind === k.id} onClick={() => set({ kind: k.id })} className={`btn-press flex cursor-pointer flex-col items-start gap-4 rounded-3xl p-4 text-left text-sm font-bold ${dream.kind === k.id ? "clay-lime" : "clay-inset text-white"}`}>
                  <Ico of={k.icon} size={22} />{k.title}
                </button>
              ))}
            </Group>
            <Group title="2. Which AI model?">
              {models.map((m) => <button key={m.id} type="button" aria-pressed={dream.model === m.id} onClick={() => set({ model: m.id })} className={chip(dream.model === m.id)}>{m.title}</button>)}
            </Group>
            <Group title="3. Connect it to">
              {apps.map((a) => <button key={a.id} type="button" aria-pressed={dream.apps.includes(a.id)} onClick={() => set({ apps: flip(dream.apps, a.id) })} className={chip(dream.apps.includes(a.id))}>{a.title}</button>)}
            </Group>
            <Group title="4. Add extras">
              {extras.map((x) => <button key={x} type="button" aria-pressed={dream.extras.includes(x)} onClick={() => set({ extras: flip(dream.extras, x) })} className={chip(dream.extras.includes(x))}>{x}</button>)}
            </Group>
            <div>
              <Group title="5. Where are you now?">
                {stages.map(([id, label]) => <button key={id} type="button" aria-pressed={dream.stage === id} onClick={() => set({ stage: id })} className={chip(dream.stage === id)}>{label}</button>)}
              </Group>
              <p aria-live="polite" className={`mt-3 text-sm ${mut}`}>{stages.find(([id]) => id === dream.stage)?.[2]}</p>
            </div>
            <label className="block text-lg font-bold">6. Business name
              <input className={`${field} mt-3 text-base font-normal`} maxLength={24} placeholder="Optional" value={dream.name} onChange={(e) => set({ name: e.target.value })} />
            </label>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 lg:sticky lg:top-28">
            <div className="clay rounded-[2.5rem] p-5 md:p-8">
              <h3 className="text-2xl font-extrabold">Your brief</h3>
              <p className={`mt-1 text-sm ${mut}`}>Updates as you choose.</p>
              <p data-brief className="clay-inset mt-5 min-h-44 whitespace-pre-line break-words rounded-3xl p-5 text-sm leading-relaxed">{message}</p>
              <button type="button" onClick={() => go("/contactus", { state: { message } })} className={`${lime} mt-6 w-full !py-4 !text-base`}>Send this brief <ArrowRight size={18} /></button>
              <p className={`mt-4 text-center text-xs ${mut}`}>You can edit it on the next page before sending.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
