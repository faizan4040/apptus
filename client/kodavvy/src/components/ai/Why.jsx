import { useState } from "react";
import { Code2, Lock, MessageCircleQuestion, UserCheck } from "lucide-react";
import Head from "../web/Head";
import Ico from "../mobile/Ico";
import Reveal from "../ecommerce/Reveal";

const promises = [
  [Lock, "Your data stays yours", "We agree in writing what the AI may read, where it is stored and who can open it."],
  [UserCheck, "A person has the last word", "Payments, deletions and sensitive replies wait for someone on your team to approve."],
  [Code2, "You own the code", "Code, prompts and accounts are handed over to you. No lock-in to us or to one AI model."],
  [MessageCircleQuestion, "Honest advice", "If a simple rule or a normal form does the job, we will tell you to skip the AI."],
];
const steps = [
  ["Talk", "You explain the problem. We find where AI helps and where it does not.", "You get: a short written scope"],
  ["Prototype", "We build one small working part using your real questions and data.", "You get: a link to try yourself"],
  ["Test", "We check answers against examples you agree with, and fix the wrong ones.", "You get: test results you can read"],
  ["Launch", "It goes live inside your website, app or WhatsApp, with limits and logs.", "You get: a live system and training"],
  ["Improve", "We look at missed questions and costs, then tune the system.", "You get: a clear list of changes"],
];

export default function Why() {
  const [at, setAt] = useState(0);
  return (
    <section id="why" className="scroll-mt-20 px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head badge="Why Kodavvy" before="AI you can " mark="trust with your business" desc="From startups to large enterprises, we create scalable AI applications that improve efficiency, reduce operational costs, and unlock measurable growth." />
        <div className="mt-12 grid gap-5 text-white sm:grid-cols-2 lg:grid-cols-4">
          {promises.map(([icon, title, desc], i) => (
            <Reveal key={title} delay={i * 0.07} className="clay rounded-[2rem] p-6">
              <span className="clay-lime grid size-12 place-items-center rounded-2xl"><Ico of={icon} size={22} /></span>
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{desc}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="clay mt-6 rounded-[2.5rem] p-5 text-white md:p-8">
          <h3 className="text-xl font-bold">How your project moves</h3>
          <div role="group" aria-label="Project steps" className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-5">
            {steps.map(([t], i) => (
              <button key={t} type="button" aria-pressed={i === at} onClick={() => setAt(i)} className={`btn-press cursor-pointer rounded-2xl p-4 text-left font-bold last:col-span-2 md:last:col-span-1 ${i === at ? "clay-lime" : "clay-inset text-white"}`}>
                <span className="block text-xs opacity-75">Step {i + 1}</span>{t}
              </button>
            ))}
          </div>
          <div data-step className="clay-inset mt-4 rounded-3xl p-6" aria-live="polite">
            <p className="text-lg leading-relaxed">{steps[at][1]}</p>
            <p className="mt-3 font-bold text-[#B7F63B]">{steps[at][2]}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
