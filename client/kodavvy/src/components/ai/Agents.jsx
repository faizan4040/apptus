import { useState } from "react";
import { Check, Play, ShieldCheck, Target, X } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import PickCard from "../mobile/PickCard";
import { useTimers } from "../mobile/usePhone";
import { chip, field, ghost, lime, mut } from "../software/ui";
import { agents } from "../../data/ai";

export default function Agents({ name }) {
  const [id, setId] = useState(agents[0].id);
  const agent = agents.find((a) => a.id === id);

  return (
    <section id="agents" className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head
          badge="Agentic AI"
          before="AI that does the work,"
          mark="not just talks"
          after=""
          desc="An agent gets a goal, makes a plan, uses your tools and asks you before anything important. Run one."
        />
        <div className="mt-12 grid items-start gap-6 text-white lg:grid-cols-[.8fr_1.2fr]">
          <Reveal className="min-w-0">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {agents.map((a) => <PickCard key={a.id} on={a.id === id} onPick={() => setId(a.id)} icon={a.icon} title={a.title} desc={a.desc} />)}
            </div>
          </Reveal>
          <Reveal className="min-w-0" delay={0.1}><Run key={id} agent={agent} name={name} /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Run({ agent, name }) {
  const later = useTimers();
  const [goal, setGoal] = useState(agent.goal);
  const [auto, setAuto] = useState(false);
  const [at, setAt] = useState(-1);
  const [answer, setAnswer] = useState(null);
  const total = agent.steps.length;
  const waiting = at === total && !answer;
  const busy = at >= 0 && at < total;

  const run = () => {
    if (busy) return;
    setAnswer(null);
    setAt(0);
    agent.steps.forEach((_, i) => later(() => {
      setAt(i + 1);
      if (i === total - 1 && auto) setAnswer("yes");
    }, 1000 * (i + 1)));
  };

  return (
    <div className="clay rounded-[2.5rem] p-5 md:p-8" data-agent>
      <div className="flex items-center gap-3">
        <span className="clay-lime grid size-12 flex-none place-items-center rounded-2xl"><Ico of={agent.icon} size={22} /></span>
        <div className="min-w-0">
          <p className="truncate text-lg font-extrabold">{name} {agent.title.toLowerCase()}</p>
          <p className={`text-sm ${mut}`}>{busy ? "Working..." : waiting ? "Waiting for you" : answer ? "Finished" : "Ready"}</p>
        </div>
      </div>

      <label className="mt-6 block text-sm font-bold" htmlFor="agent-goal"><Target size={15} className="mr-2 inline text-[#B7F63B]" />Goal</label>
      <input id="agent-goal" value={goal} onChange={(e) => setGoal(e.target.value)} maxLength={70} disabled={busy} className={`${field} mt-2 w-full`} />

      <div role="group" aria-label="How much freedom" className="mt-4 flex flex-wrap gap-2">
        <button type="button" aria-pressed={!auto} disabled={busy} onClick={() => setAuto(false)} className={chip(!auto)}>Ask me first</button>
        <button type="button" aria-pressed={auto} disabled={busy} onClick={() => setAuto(true)} className={chip(auto)}>Run on its own</button>
      </div>

      <div aria-live="polite" className="clay-inset relative mt-5 min-h-88 overflow-hidden rounded-3xl p-5">
        {busy && <span className="soft-scan" />}
        {at < 0 && <p className={`grid min-h-72 place-items-center text-center text-sm ${mut}`}>Press Run agent to see every step it takes.</p>}
        <ol className="space-y-4">
          {agent.steps.slice(0, Math.max(0, at)).map(([label, text]) => (
            <li key={label} className="play flex gap-3">
              <span className="grid size-7 flex-none place-items-center rounded-full bg-[#B7F63B] text-black"><Check size={15} /></span>
              <div className="min-w-0"><p className="text-xs font-bold text-[#B7F63B]">{label}</p><p className="text-sm">{text}</p></div>
            </li>
          ))}
        </ol>
        {busy && <p className={`mt-4 pl-10 text-sm ${mut}`}>{agent.steps[at][0]}...</p>}
        {waiting && (
          <div className="play mt-5 rounded-2xl border border-[#B7F63B]/50 p-4">
            <p className="flex items-center gap-2 text-sm font-bold"><ShieldCheck size={17} className="flex-none text-[#B7F63B]" />{agent.ask}</p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <button type="button" onClick={() => setAnswer("yes")} className={lime}>Approve</button>
              <button type="button" onClick={() => setAnswer("no")} className={ghost}>Not now</button>
            </div>
          </div>
        )}
        {answer && (
          <p className="play mt-5 flex items-start gap-2 rounded-2xl bg-white/8 p-4 text-sm font-semibold">
            <Ico of={answer === "yes" ? Check : X} size={17} className="mt-0.5 flex-none text-[#B7F63B]" />{answer === "yes" ? agent.yes : agent.no}
          </p>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="button" onClick={run} disabled={busy} className={`${lime} inline-flex items-center gap-2`}><Play size={16} />{answer ? "Run again" : "Run agent"}</button>
        <p className={`text-xs ${mut}`}>Interactive demo with a fixed sample run.</p>
      </div>
    </div>
  );
}
