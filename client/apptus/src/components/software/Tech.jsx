import { useState } from "react";
import { Check } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import { layers, stacks, techs } from "../../data/software";
import { chip, mut } from "./ui";

export default function Tech() {
  const [use, setUse] = useState(stacks[0].use);
  const [look, setLook] = useState(techs[1]);
  const same = (s) => s.use.length === use.length && s.use.every((t) => use.includes(t));
  const flip = (t) => { setLook(t); setUse((all) => (all.includes(t.id) ? all.filter((x) => x !== t.id) : [...all, t.id])); };
  const empty = layers.filter(([l]) => !techs.some((t) => t.layer === l && use.includes(t.id))).map(([l]) => l.toLowerCase());
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head badge="Technology" before="Technologies" mark="Powering" after="Your Software"
          desc="We leverage cutting-edge frameworks and scalable architecture to build high-performance and future-ready digital solutions." />
        <Reveal>
          <div role="group" aria-label="Project type" className="mb-8 flex flex-wrap justify-center gap-3">
            {stacks.map((s) => (
              <button key={s.id} type="button" aria-pressed={same(s)} onClick={() => { setUse(s.use); setLook(techs.find((t) => t.id === s.use[0])); }}
                className={same(s) ? chip(true) : "btn-press clay cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold"}>{s.label}</button>
            ))}
          </div>
          <div className="clay rounded-[2.5rem] p-5 md:p-8">
            {layers.map(([layer, text], i) => (
              <div key={layer}>
                {i > 0 && <div aria-hidden="true" className="my-4 h-1 rounded-full bg-white/10"><div className="soft-flow h-full rounded-full" style={{ animationDelay: `${i * 0.4}s` }} /></div>}
                <div className="grid items-center gap-4 lg:grid-cols-[13rem_1fr]">
                  <div><h3 className="text-lg font-bold">{layer}</h3><p className={`text-sm ${mut}`}>{text}</p></div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                    {techs.filter((t) => t.layer === layer).map((t) => {
                      const on = use.includes(t.id);
                      return (
                        <button key={t.id} type="button" aria-pressed={on} onClick={() => flip(t)}
                          className={`btn-press flex min-w-0 cursor-pointer items-center gap-3 rounded-2xl p-3 text-left font-semibold ${on ? "clay-lime" : "clay-inset text-white"}`}>
                          <Ico of={t.icon} className="flex-none text-2xl" /><span className="min-w-0 flex-1 truncate">{t.name}</span>{on && <Check size={16} className="flex-none" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
            <div aria-live="polite" className="clay-inset mt-6 rounded-3xl p-5">
              <p className="flex items-center gap-3 font-bold"><Ico of={look.icon} className="flex-none text-2xl text-[#B7F63B]" />{look.name}</p>
              <p className={`mt-1 ${mut}`}>{look.desc}</p>
              <p className="mt-3 text-sm">{empty.length ? `Still to choose: ${empty.join(", ")}.` : "Every layer is covered. This stack can run a full product."}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
