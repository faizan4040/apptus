import { useState } from "react";
import { Check, Play, Power, Server } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import { chip, lime, mut } from "../software/ui";
import { apps, models } from "../../data/ai";

/* 0 idle, 1 message in, 2 model thinking, 3 apps acting, 4 done */
export default function Models({ dream, set, name }) {
  const later = useTimers();
  const [at, setAt] = useState(0);
  const [down, setDown] = useState(false);
  const main = models.find((m) => m.id === dream.model);
  const backup = models.find((m) => m.id === (dream.model === "claude" ? "openai" : "claude"));
  const brain = down ? backup : main;
  const used = apps.filter((a) => dream.apps.includes(a.id));
  const busy = at > 0 && at < 4;

  const send = () => {
    if (busy) return;
    setAt(1);
    later(() => setAt(2), 900);
    later(() => setAt(3), 2200);
    later(() => setAt(4), 3200);
  };
  const toggle = (id) => {
    if (busy) return;
    setAt(0);
    set({ apps: dream.apps.includes(id) ? dream.apps.filter((a) => a !== id) : [...dream.apps, id].slice(-3) });
  };

  return (
    <section id="models" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head
          badge="AI integrations"
          before="Every top AI,"
          mark="connected"
          after="to your business"
          desc="Pick the AI you like and the apps you use. Then send a test message and watch it travel."
        />

        <div className="ai-strip mt-10" aria-hidden="true">
          <div>
            {[...models, ...models].map((m, i) => (
              <span key={m.id + i} className="mr-3 flex items-center gap-2 rounded-full bg-[#080908] px-5 py-2.5 text-sm font-semibold text-white">
                <Ico of={m.icon} size={16} className="text-[#B7F63B]" />{m.title}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 text-white lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="min-w-0">
            <div className="clay flex h-full flex-col rounded-[2.5rem] p-5 md:p-8">
              <p className="font-bold">1. Choose the AI model</p>
              <div className="mt-4 grid flex-1 grid-cols-2 gap-2.5">
                {models.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-pressed={dream.model === m.id}
                    onClick={() => { if (!busy) { set({ model: m.id }); setDown(false); setAt(0); } }}
                    className={`btn-press flex min-w-0 cursor-pointer items-center gap-2.5 rounded-2xl px-3 py-3 text-left text-[13px] font-semibold leading-tight ${dream.model === m.id ? "clay-lime" : "clay-inset hover:text-[#B7F63B]"}`}
                  >
                    <Ico of={m.icon} size={20} className="flex-none" />{m.title}
                  </button>
                ))}
              </div>
              <div key={main.id} className="play clay-inset mt-4 rounded-3xl p-5">
                <p className="text-sm">{main.good}</p>
                <p className={`mt-2 text-sm ${mut}`}>Best for: <span className="text-[#B7F63B]">{main.fit}</span></p>
              </div>
            </div>
          </Reveal>

          <Reveal className="min-w-0" delay={0.1}>
            <div className="clay flex h-full flex-col rounded-[2.5rem] p-5 md:p-8">
              <p className="font-bold">2. Connect up to 3 of your apps</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {apps.map((a) => (
                  <button key={a.id} type="button" aria-pressed={dream.apps.includes(a.id)} onClick={() => toggle(a.id)} className={`${chip(dream.apps.includes(a.id))} inline-flex items-center gap-2`}>
                    <Ico of={a.icon} size={14} />{a.title}
                  </button>
                ))}
              </div>

              <div className="clay-inset mt-5 flex flex-1 flex-col justify-center rounded-3xl p-4 md:p-6">
                <div className="flex items-center gap-2">
                  <Node on={at >= 1} icon={Server} label={name} />
                  <span className={`ai-link ${at === 1 ? "ai-link-on" : ""}`} />
                  <Node on={at >= 2} icon={brain.icon} label={brain.title} big />
                  <span className={`ai-link ${at === 2 || at === 3 ? "ai-link-on" : ""}`} />
                  <div className="flex flex-none flex-col gap-2">
                    {used.map((a) => (
                      <span key={a.id} title={a.title} className={`grid size-10 place-items-center rounded-xl transition-colors ${at >= 3 ? "clay-lime" : "bg-white/8"}`}><Ico of={a.icon} size={18} /></span>
                    ))}
                    {used.length === 0 && <span className={`w-16 text-center text-xs ${mut}`}>Pick an app</span>}
                  </div>
                </div>

                <div aria-live="polite" className="mt-6 min-h-32 space-y-2 text-sm">
                  {at === 0 && <p className={`text-center ${mut}`}>Sample message: “Is the blue shirt in stock in size L?”</p>}
                  {at >= 1 && <Line>Message reached {name}</Line>}
                  {at >= 2 && <Line>{brain.title} understood it and wrote a reply{down ? " (backup model)" : ""}</Line>}
                  {at >= 3 && used.map((a) => <Line key={a.id}>{a.does}</Line>)}
                  {at === 4 && used.length === 0 && <Line>Reply shown on your website</Line>}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button type="button" onClick={send} disabled={busy} className={`${lime} inline-flex items-center gap-2`}><Play size={16} />Send test message</button>
                <button type="button" aria-pressed={down} disabled={busy} onClick={() => { setDown(!down); setAt(0); }} className={`${chip(down)} inline-flex items-center gap-2`}>
                  <Power size={14} />{down ? "Main model is off" : "Turn main model off"}
                </button>
              </div>
              <p className={`mt-4 text-xs ${mut}`}>
                {down ? `${main.title} is off, so ${backup.title} takes over.` : "Turn the main model off to see a backup take over."} Simulation: no real message is sent.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Node({ on, icon, label, big }) {
  return (
    <div className="flex w-20 flex-none flex-col items-center gap-2 text-center sm:w-24">
      <span className={`grid place-items-center rounded-2xl transition-colors ${big ? "size-16" : "size-12"} ${on ? "clay-lime" : "bg-white/8"}`}><Ico of={icon} size={big ? 28 : 20} /></span>
      <span className="w-full break-words text-xs font-semibold leading-tight">{label}</span>
    </div>
  );
}

function Line({ children }) {
  return <p className="play flex items-start gap-2"><Check size={16} className="mt-0.5 flex-none text-[#B7F63B]" /><span className="min-w-0">{children}</span></p>;
}
