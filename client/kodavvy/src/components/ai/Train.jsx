import { useMemo, useState } from "react";
import { Play, RotateCcw, Undo2 } from "lucide-react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import { useTimers } from "../mobile/usePhone";
import { chip, lime, mut } from "../software/ui";
import { cases, fresh, learn, score } from "./tiny";

const N = 20;
const cells = Array.from({ length: N * N }, (_, i) => [((i % N) + 0.5) / N, (Math.floor(i / N) + 0.5) / N]);

export default function Train() {
  const later = useTimers();
  const [id, setId] = useState(cases[0].id);
  const [dots, setDots] = useState(cases[0].dots);
  const [paint, setPaint] = useState(1);
  const [brain, setBrain] = useState(fresh);
  const [round, setRound] = useState(0);
  const [busy, setBusy] = useState(false);
  const now = cases.find((c) => c.id === id);

  const right = useMemo(() => dots.filter(([x, y, k]) => (score(brain, x, y) > 0.5 ? 1 : 0) === k).length, [dots, brain]);

  const reset = (nextDots) => { setDots(nextDots); setBrain(fresh()); setRound(0); };
  const pick = (c) => { if (!busy) { setId(c.id); reset(c.dots); } };
  const train = () => {
    if (busy) return;
    setBusy(true);
    let w = fresh();
    for (let i = 1; i <= 20; i++) {
      later(() => {
        w = learn(w, dots, 120);
        setBrain(w);
        setRound(i);
        if (i === 20) setBusy(false);
      }, i * 110);
    }
  };
  const add = (e) => {
    if (busy || dots.length >= 60) return;
    const box = e.currentTarget.getBoundingClientRect();
    setDots([...dots, [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height, paint]]);
  };

  return (
    <section id="ml" className="dk bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head
          dark
          badge="AI / ML"
          before="Train a small"
          mark="ML model"
          after="yourself"
          desc="This one is not a simulation. A tiny model really learns in your browser from the dots you place."
        />
        <Reveal className="mt-12">
          <div className="clay grid gap-8 rounded-[2.5rem] p-5 md:p-8 lg:grid-cols-[1.1fr_.9fr]">
            <div className="min-w-0">
              <svg
                viewBox="0 0 100 100"
                role="img"
                aria-label={`${dots.length} sample dots. ${round ? `Model gets ${right} right.` : "Model not trained yet."}`}
                onClick={add}
                className="clay-inset aspect-square max-h-120 w-full cursor-crosshair rounded-3xl"
                preserveAspectRatio="none"
              >
                {round > 0 && cells.map(([x, y]) => {
                  const p = score(brain, x, y);
                  return <rect key={`${x}-${y}`} x={x * 100 - 50 / N} y={y * 100 - 50 / N} width={100 / N + 0.1} height={100 / N + 0.1} fill={p > 0.5 ? "#B7F63B" : "#FFFFFF"} opacity={Math.abs(p - 0.5) * 0.5} />;
                })}
                {dots.map(([x, y, k], i) => k
                  ? <circle key={i} cx={x * 100} cy={y * 100} r="1.9" fill="#B7F63B" stroke="#080908" strokeWidth=".6" />
                  : <rect key={i} x={x * 100 - 1.6} y={y * 100 - 1.6} width="3.2" height="3.2" fill="#fff" stroke="#080908" strokeWidth=".6" />)}
              </svg>
              <div className={`mt-3 flex justify-between gap-4 text-xs ${mut}`}><span>Left to right: {now.x}</span><span className="text-right">Bottom to top: {now.y}</span></div>
            </div>

            <div className="flex min-w-0 flex-col gap-5">
              <div>
                <p className="font-bold">1. What should it learn?</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {cases.map((c) => <button key={c.id} type="button" aria-pressed={id === c.id} onClick={() => pick(c)} className={chip(id === c.id)}>{c.title}</button>)}
                </div>
              </div>
              <div>
                <p className="font-bold">2. Tap the board to add examples</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button type="button" aria-pressed={paint === 1} onClick={() => setPaint(1)} className={chip(paint === 1)}>● {now.yes}</button>
                  <button type="button" aria-pressed={paint === 0} onClick={() => setPaint(0)} className={chip(paint === 0)}>■ {now.no}</button>
                </div>
              </div>
              <div>
                <p className="font-bold">3. Train it</p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <button type="button" onClick={train} disabled={busy} className={`${lime} inline-flex items-center gap-2`}><Play size={16} />{busy ? "Training..." : "Train model"}</button>
                  <button type="button" aria-label="Remove last dot" disabled={busy || dots.length < 3} onClick={() => setDots(dots.slice(0, -1))} className={chip(false)}><Undo2 size={16} /></button>
                  <button type="button" aria-label="Start again" disabled={busy} onClick={() => reset(now.dots)} className={chip(false)}><RotateCcw size={16} /></button>
                </div>
              </div>
              <div aria-live="polite" className="clay-inset mt-auto rounded-3xl p-5">
                {round === 0 ? (
                  <p className={`text-sm ${mut}`}>Not trained yet. Press Train and the board will colour in with what the model thinks.</p>
                ) : (
                  <>
                    <p className="text-sm">Correct on these examples</p>
                    <p className="mt-1 text-4xl font-extrabold text-[#B7F63B]">{right}<span className="text-lg text-white"> of {dots.length}</span></p>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#B7F63B] transition-all" style={{ width: `${round * 5}%` }} /></div>
                    <p className={`mt-3 text-sm ${mut}`}>{busy ? `Learning round ${round} of 20` : "Add a dot in the wrong area and train again. Better data makes a better model."}</p>
                  </>
                )}
              </div>
              <p className={`text-sm ${mut}`}>For your project we use the same idea with your real data: clean it, train, test on data it has never seen, launch, then keep checking it.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
