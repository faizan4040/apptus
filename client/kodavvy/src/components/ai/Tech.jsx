import { useState } from "react";
import Head from "../web/Head";
import Ico from "../mobile/Ico";
import Reveal from "../ecommerce/Reveal";
import { chip } from "../software/ui";
import { tech } from "../../data/ai";

export default function Tech() {
  const [group, setGroup] = useState(tech[0].id);
  const [pick, setPick] = useState(0);
  const now = tech.find((g) => g.id === group);
  const item = now.items[pick];
  return (
    <section id="tech" className="scroll-mt-20 px-4 pt-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head badge="Our AI toolkit" before="AI Solutions & " mark="Generative Intelligence" desc="Building scalable AI systems, LLM applications, automation pipelines, and enterprise-grade GenAI solutions." />
        <Reveal className="clay mt-12 rounded-[2.5rem] p-5 text-white md:p-8">
          <div role="group" aria-label="Technology groups" className="flex flex-wrap gap-2">
            {tech.map((g) => (
              <button key={g.id} type="button" aria-pressed={g.id === group} onClick={() => { setGroup(g.id); setPick(0); }} className={chip(g.id === group)}>{g.title}</button>
            ))}
          </div>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="grid grid-cols-2 content-start gap-3 sm:grid-cols-3">
              {now.items.map((t, i) => (
                <button key={t.name} type="button" aria-pressed={i === pick} onClick={() => setPick(i)} className={`btn-press flex min-w-0 cursor-pointer flex-col items-start gap-4 rounded-3xl p-4 text-left text-sm font-bold ${i === pick ? "clay-lime" : "clay-inset text-white"}`}>
                  <Ico of={t.icon} size={26} /><span className="max-w-full break-words">{t.name}</span>
                </button>
              ))}
            </div>
            <div data-tech className="clay-inset flex min-h-56 flex-col justify-center rounded-3xl p-6 md:p-8" aria-live="polite">
              <Ico of={item.icon} size={52} className="text-[#B7F63B]" />
              <h3 className="mt-6 text-2xl font-extrabold">{item.name}</h3>
              <p className="mt-3 leading-relaxed text-white/75">{item.about}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
