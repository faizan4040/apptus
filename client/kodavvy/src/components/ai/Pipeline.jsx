import { useState } from "react";
import { Play } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import { chip, lime, mut } from "../software/ui";
import { pipelines } from "../../data/ai";

export default function Pipeline() {
  const later = useTimers();
  const [mode, setMode] = useState("decision");
  const [at, setAt] = useState(0);
  const [busy, setBusy] = useState(false);
  const { title, layers } = pipelines[mode];
  const layer = layers[at];

  const play = () => {
    if (busy) return;
    setBusy(true);
    setAt(0);
    layers.forEach((_, i) => later(() => {
      if (i < layers.length - 1) setAt(i + 1);
      else setBusy(false);
    }, 1300 * (i + 1)));
  };

  return (
    <section id="system" className="dk bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head
          dark
          badge="Inside the system"
          before="See what happens"
          mark="layer by layer"
          after=""
          desc="AI Decision Intelligence System and Generative AI, opened up. Tap a layer or play the full run."
        />
        <Reveal className="mt-12">
          <div className="clay rounded-[2.5rem] p-5 md:p-8" data-pipe>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div role="group" aria-label="System" className="flex flex-wrap gap-2">
                {Object.entries(pipelines).map(([id, p]) => (
                  <button key={id} type="button" aria-pressed={mode === id} disabled={busy} onClick={() => { setMode(id); setAt(0); }} className={chip(mode === id)}>{p.tab}</button>
                ))}
              </div>
              <button type="button" onClick={play} disabled={busy} className={`${lime} inline-flex items-center gap-2`}><Play size={16} />{busy ? "Running..." : "Play full run"}</button>
            </div>
            <h3 className="mt-6 text-2xl font-extrabold">{title}</h3>

            <div className={`mt-6 grid gap-3 sm:grid-cols-2 ${layers.length === 6 ? "lg:grid-cols-6" : "lg:grid-cols-5"}`}>
              {layers.map((l, i) => (
                <button
                  key={l.title}
                  type="button"
                  aria-pressed={i === at}
                  onClick={() => !busy && setAt(i)}
                  className={`btn-press flex cursor-pointer items-center gap-3 rounded-3xl p-4 text-left lg:flex-col lg:items-start lg:py-6 ${i === at ? "clay-lime" : i < at ? "clay-inset text-[#B7F63B]" : "clay-inset"}`}
                >
                  <Ico of={l.icon} size={24} className="flex-none" />
                  <span className="text-sm font-bold leading-tight">{i + 1}. {l.title}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#B7F63B] transition-all duration-700" style={{ width: `${((at + 1) / layers.length) * 100}%` }} /></div>

            <div key={mode + at} aria-live="polite" className="play clay-inset mt-5 grid gap-4 rounded-3xl p-5 md:grid-cols-2 md:p-7">
              <div><p className={`text-sm ${mut}`}>Intelligence Layer Activated</p><p className="mt-1 text-lg font-bold">{layer.state}</p></div>
              <div><p className={`text-sm ${mut}`}>Sample result of this layer</p><p className="mt-1 text-lg font-bold text-[#B7F63B]">{layer.out}</p></div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
