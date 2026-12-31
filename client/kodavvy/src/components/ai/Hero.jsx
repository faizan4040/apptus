import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BrainCircuit, Check, Loader2, Play } from "lucide-react";
import { ClayStyles } from "../Clay";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import { aiBrief, heroGoals, kindOf, models, pipelines, planFor, plans } from "../../data/ai";

const steps = pipelines.decision.layers;
const brains = models.slice(0, 4);

export default function Hero({ dream, set, name }) {
  const later = useTimers();
  const stage = useRef(null);
  const [text, setText] = useState(plans.support.problem);
  const [goal, setGoal] = useState("support");
  const [at, setAt] = useState(steps.length);
  const [asked, setAsked] = useState(plans.support.problem);
  const busy = at < steps.length;
  const plan = plans[goal];
  const brain = models.find((m) => m.id === dream.model);

  const run = (problem) => {
    const said = problem.trim();
    if (!said || busy) return;
    const id = planFor(said);
    setGoal(id);
    setAsked(said);
    set({ kind: kindOf[id] });
    setAt(0);
    steps.forEach((_, i) => later(() => setAt(i + 1), 520 * (i + 1)));
  };

  const pick = (id) => {
    if (busy) return;
    setText(plans[id].problem);
    run(plans[id].problem);
    if (window.innerWidth < 1024) stage.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="ac-hero soft-hero-sec flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <ClayStyles />
      <div className="ac-clay ac-hero-panel flex w-full min-w-0 items-center">
        <div className="mx-auto grid w-full min-w-0 max-w-425 items-center gap-10 px-4 py-7 sm:px-8 md:px-12 lg:grid-cols-[0.85fr_1.15fr] lg:py-5">
          <div className="soft-hero relative min-w-0">
            <span className="clay-lime inline-block rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest">
              AI Application Development
            </span>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.15] xl:text-5xl xl:leading-[1.12]">
              Leading AI Development Company in <span className="ac-clay ac-hero-pill ac-lime">India</span>
            </h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#4A5040]">
              We build intelligent AI systems that automate operations, extract insights from complex data, and drive
              smarter business decisions. Our AI engineers design and deploy machine learning models, generative AI
              solutions, and predictive systems tailored to real-world business challenges.
            </p>
            <div role="group" aria-label="Pick a business problem" className="mt-4 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 xl:gap-2">
              {heroGoals.map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={goal === id}
                  onClick={() => pick(id)}
                  className={`btn-press flex min-w-0 cursor-pointer items-center gap-2 rounded-2xl px-3 py-3 text-[13px] font-semibold xl:gap-1.5 xl:px-2.5 xl:max-[1360px]:text-xs ${goal === id ? "clay-lime" : "clay-inset text-white hover:text-[#B7F63B]"}`}
                >
                  <Ico of={plans[id].icon} size={16} className="flex-none" />
                  {plans[id].label}
                </button>
              ))}
            </div>
            <div className="mt-4 flex max-w-2xl flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <input
                value={dream.name}
                onChange={(e) => set({ name: e.target.value })}
                maxLength={18}
                aria-label="Your company name"
                placeholder="Type your company name"
                className="clay-inset min-w-0 flex-1 rounded-full px-6 py-3.5 text-white placeholder:text-[#A3A3A3]"
              />
              <Link to="/contactus" state={{ message: aiBrief(dream) }} className="clay-lime btn-press whitespace-nowrap rounded-full px-7 py-3.5 text-center font-bold">
                Contact kodavvy
              </Link>
            </div>
          </div>

          <div ref={stage} className="relative min-w-0">
            <div className="win soft-win ai-win text-white">
              <div className="flex flex-none items-center gap-3 border-b border-white/8 px-4 py-3">
                <span className="clay-lime grid size-9 flex-none place-items-center rounded-xl"><BrainCircuit size={18} /></span>
                <p className="min-w-0 flex-1 truncate font-bold">{name} AI</p>
                <span className="flex flex-none items-center gap-2 text-xs text-[#A3A3A3]"><span className="web-beat" />Demo</span>
              </div>

              <div className="s-scroll flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto p-3.5">
                <form onSubmit={(e) => { e.preventDefault(); run(text); }} className="flex flex-none gap-2">
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    maxLength={90}
                    aria-label="Your business problem"
                    placeholder="Enter business problem..."
                    className="clay-inset min-w-0 flex-1 rounded-2xl px-4 py-3 text-sm placeholder:text-[#A3A3A3]"
                  />
                  <button type="submit" disabled={busy} className="clay-lime btn-press flex flex-none cursor-pointer items-center gap-2 rounded-2xl px-4 text-sm font-bold">
                    <Ico of={busy ? Loader2 : Play} size={16} className={busy ? "animate-spin" : ""} />
                    <span className="hidden sm:inline">Run AI Model</span>
                    <span className="sm:hidden">Run</span>
                  </button>
                </form>

                <div role="group" aria-label="AI model" className="grid flex-none grid-cols-4 gap-2">
                  {brains.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      aria-pressed={dream.model === m.id}
                      onClick={() => set({ model: m.id })}
                      className={`btn-press flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl px-1 py-2 text-xs font-semibold ${dream.model === m.id ? "clay-lime" : "clay-inset hover:text-[#B7F63B]"}`}
                    >
                      <Ico of={m.icon} size={14} className="flex-none" />
                      <span className="truncate max-[420px]:hidden">{m.title.split(" ").at(m.id === "openai" ? 0 : -1)}</span>
                    </button>
                  ))}
                </div>

                <div className="relative grid flex-1 shrink-0 basis-auto grid-cols-[auto_1fr] items-center gap-4 sm:gap-6">
                  <div className={`ai-core ${busy ? "ai-core-on" : ""}`} aria-hidden="true">
                    <i /><i /><i />
                    <span className="clay-lime"><Ico of={brain.icon} size={30} /></span>
                  </div>
                  <ol className="min-w-0 space-y-0.5 text-[13px]">
                    {steps.map((s, i) => (
                      <li key={s.title} className={`flex items-center gap-2 rounded-xl px-2.5 py-1 [@media(max-height:700px)]:py-0.5 transition-colors ${i === at ? "bg-[#B7F63B] font-bold text-black" : i < at ? "text-white" : "text-[#A3A3A3]"}`}>
                        <Ico of={i < at ? Check : s.icon} size={14} className={`flex-none ${i < at ? "text-[#B7F63B]" : ""}`} />
                        <span className="truncate">{s.title}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div aria-live="polite" className="clay-inset flex min-h-40 flex-none flex-col justify-center rounded-3xl px-4 py-3">
                  {busy ? (
                    <p className="text-center text-sm text-[#A3A3A3]">{steps[at].state}...</p>
                  ) : (
                    <div key={asked + goal} className="play">
                      <p className="truncate text-xs text-[#A3A3A3]">“{asked}”</p>
                      <p className="mt-1 text-lg font-extrabold leading-tight text-[#B7F63B]">{plan.build}</p>
                      <p className="mt-1 text-[13px] leading-snug">{plan.does}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {plan.parts.map((p) => <span key={p} className="rounded-full bg-white/8 px-3 py-1 text-xs">{p}</span>)}
                      </div>
                      <p className="mt-2 text-xs text-[#A3A3A3]">First step: <b className="text-white">{plan.first}</b></p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
