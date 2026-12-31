import { useEffect, useState } from "react";
import { Check, Heart, Play, RotateCcw, Send, Square } from "lucide-react";
import DemoHead from "../software/DemoHead";
import Bars from "../software/Bars";
import { chip, field, ghost, lime, mut, rupees } from "../software/ui";
import { useTimers } from "../mobile/usePhone";
import {
  copyFor, copyTones, copyTypes, chatLangs, chatQuestions, products, shelf, flowSteps, months,
} from "./samples";

export function Slide({ label, value, show, ...rest }) {
  return (
    <label className="block text-sm font-semibold">
      <span className="mb-2 flex justify-between gap-3">
        {label} <span className="text-[#B7F63B]">{show ?? value}</span>
      </span>
      <input type="range" className="ai-range w-full" value={value} aria-label={label} {...rest} />
    </label>
  );
}

export function Generate({ name }) {
  const [type, setType] = useState(copyTypes[0]);
  const [tone, setTone] = useState(copyTones[0]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const later = useTimers();
  const write = () => {
    if (busy) return;
    const words = copyFor(type, tone, name).split(" ");
    setBusy(true);
    setText("");
    words.forEach((_, i) =>
      later(() => {
        setText(words.slice(0, i + 1).join(" "));
        if (i === words.length - 1) setBusy(false);
      }, 300 + i * 50),
    );
  };
  return (
    <>
      <DemoHead title="AI content writer" note="Pick a format and a tone, then write." />
      <div role="group" aria-label="Content type" className="flex flex-wrap gap-2">
        {copyTypes.map((t) => (
          <button key={t} type="button" aria-pressed={t === type} disabled={busy} onClick={() => setType(t)} className={chip(t === type)}>{t}</button>
        ))}
      </div>
      <div role="group" aria-label="Tone" className="mt-3 flex flex-wrap gap-2">
        {copyTones.map((t) => (
          <button key={t} type="button" aria-pressed={t === tone} disabled={busy} onClick={() => setTone(t)} className={chip(t === tone)}>{t}</button>
        ))}
      </div>
      <div className="clay-inset my-5 min-h-44 flex-1 rounded-3xl p-5 text-sm leading-relaxed" aria-live="polite" aria-busy={busy}>
        {text || <span className={mut}>{busy ? "Thinking…" : "Your draft will appear here."}</span>}
      </div>
      <button type="button" onClick={write} disabled={busy} className={lime}>{busy ? "Writing…" : text ? "Write again" : "Write it"}</button>
    </>
  );
}

export function Predict() {
  const [growth, setGrowth] = useState(6);
  const [season, setSeason] = useState(30);
  const past = [42, 45, 44, 49, 52, 55];
  const next = [1, 2, 3].map((i) => Math.round(55 * (1 + growth / 100) ** i * (i === 2 ? 1 + season / 100 : 1)));
  const data = [...past, ...next].map((value, i) => ({ label: months[i], value, soft: i > 5 }));
  return (
    <>
      <DemoHead title="Demand forecast" note="Units a day. Dashed bars are the forecast." />
      <Bars data={data} label="Units sold a day by month, with a three month forecast" />
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Slide label="Monthly growth" min={-10} max={20} value={growth} show={`${growth}%`} onChange={(e) => setGrowth(+e.target.value)} />
        <Slide label="Festival lift in August" min={0} max={80} value={season} show={`${season}%`} onChange={(e) => setSeason(+e.target.value)} />
      </div>
      <p className="clay-inset mt-6 rounded-3xl p-5 text-sm leading-relaxed" aria-live="polite">
        Keep about <b className="text-[#B7F63B]">{Math.ceil(next[1] * 1.1)} units a day</b> ready for August. That is the forecast plus a 10% safety margin.
      </p>
    </>
  );
}

export function Chatbot({ name }) {
  const [lang, setLang] = useState(chatLangs[0]);
  const [log, setLog] = useState([]);
  const [busy, setBusy] = useState(false);
  const later = useTimers();
  const ask = (q) => {
    if (busy) return;
    setBusy(true);
    setLog((l) => [...l, { me: true, text: q.ask[lang] }]);
    later(() => {
      setLog((l) => [...l, { text: q.answer[lang].replace("{name}", name) }]);
      setBusy(false);
    }, 900);
  };
  return (
    <>
      <DemoHead title={`${name} assistant`} note="Same bot, three languages." />
      <div role="group" aria-label="Language" className="flex flex-wrap gap-2">
        {chatLangs.map((l) => (
          <button key={l} type="button" aria-pressed={l === lang} onClick={() => setLang(l)} className={chip(l === lang)}>{l}</button>
        ))}
      </div>
      <div role="log" aria-label="Chat" className="s-scroll clay-inset my-5 flex h-64 flex-col gap-3 overflow-y-auto rounded-3xl p-4 text-sm">
        {!log.length && <p className={mut}>Tap a question below.</p>}
        {log.slice(-8).map((m, i) => (
          <p key={i} className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${m.me ? "clay-lime self-end" : "self-start bg-white/10"}`}>{m.text}</p>
        ))}
        {busy && <p className={`self-start ${mut}`}>typing…</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        {chatQuestions.map((q) => (
          <button key={q.id} type="button" disabled={busy} onClick={() => ask(q)} className={ghost}>{q.ask[lang]}</button>
        ))}
      </div>
    </>
  );
}

export function Recommend() {
  const [likes, setLikes] = useState(["shoes"]);
  const flip = (id) => setLikes((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id]));
  const taste = products.filter((p) => likes.includes(p.id)).flatMap((p) => p.tags);
  const ranked = products
    .filter((p) => !likes.includes(p.id))
    .map((p) => ({ ...p, why: p.tags.filter((t) => taste.includes(t)), score: p.tags.reduce((s, t) => s + taste.filter((x) => x === t).length, 0) }))
    .filter((p) => p.score)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  return (
    <>
      <DemoHead title="Recommendation engine" note="Like a few products. The list re-ranks." />
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {products.map((p) => {
          const on = likes.includes(p.id);
          return (
            <button key={p.id} type="button" aria-pressed={on} onClick={() => flip(p.id)} className={`btn-press flex cursor-pointer flex-col gap-3 rounded-2xl p-4 text-left text-sm font-bold ${on ? "clay-lime" : "clay-inset text-white"}`}>
              <Heart size={18} fill={on ? "currentColor" : "none"} />{p.title}
            </button>
          );
        })}
      </div>
      <h4 className="mb-3 mt-6 font-bold">Shown next to this visitor</h4>
      <ol className="space-y-3" aria-live="polite">
        {ranked.map((p, i) => (
          <li key={p.id} className="clay-inset flex items-center gap-4 rounded-2xl p-4 text-sm">
            <b className="text-xl text-[#B7F63B]">{i + 1}</b>
            <span className="min-w-0 flex-1"><b>{p.title}</b><br /><span className={mut}>Matches: {p.why.join(", ")}</span></span>
          </li>
        ))}
        {!ranked.length && <li className={mut}>{likes.length ? "Nothing left that matches these likes." : "Like something to get suggestions."}</li>}
      </ol>
    </>
  );
}

export function Vision() {
  const [min, setMin] = useState(60);
  const [run, setRun] = useState("idle");
  const later = useTimers();
  const seen = shelf.filter((s) => s.sure >= min);
  const scan = () => {
    if (run === "scan") return;
    setRun("scan");
    later(() => setRun("done"), 1500);
  };
  return (
    <>
      <DemoHead title="Shelf camera" note="Finds products and empty spots." />
      <div className="relative overflow-hidden rounded-3xl bg-[#e9ece6]">
        <svg viewBox="0 0 400 210" className="block w-full" role="img" aria-label="Drawn store shelf with bottles, boxes and an empty spot">
          <rect y="96" width="400" height="9" fill="#a5aba0" /><rect y="192" width="400" height="9" fill="#a5aba0" />
          {shelf.map((s) => (
            <g key={s.id}>
              {s.kind === "bottle" && <><rect x={s.x + s.w / 2 - 6} y={s.y} width="12" height="16" rx="3" fill="#1A1D18" /><rect x={s.x} y={s.y + 14} width={s.w} height={s.h - 14} rx="8" fill="#5d6b4b" /><rect x={s.x} y={s.y + 34} width={s.w} height="16" fill="#fff" /></>}
              {s.kind === "box" && <><rect x={s.x} y={s.y} width={s.w} height={s.h} rx="4" fill="#1A1D18" /><circle cx={s.x + s.w / 2} cy={s.y + s.h / 2} r="10" fill="#B7F63B" /></>}
            </g>
          ))}
          {run === "done" && seen.map((s) => (
            <g key={s.id}>
              <rect x={s.x - 5} y={s.y - 4} width={s.w + 10} height={s.h + 6} rx="4" fill="none" stroke="#080908" strokeWidth="2.5" strokeDasharray={s.kind === "gap" ? "6 5" : undefined} />
              <rect x={s.x - 5} y={s.y - 4} width="34" height="15" rx="3" fill="#080908" />
              <text x={s.x} y={s.y + 7} fontSize="10" fontWeight="700" fill="#B7F63B">{s.sure}%</text>
            </g>
          ))}
        </svg>
        {run === "scan" && <span className="soft-scan" />}
      </div>
      <div className="mt-5">
        <Slide label="Only show when at least this sure" min={40} max={98} value={min} show={`${min}%`} onChange={(e) => setMin(+e.target.value)} />
      </div>
      <p className="clay-inset my-5 rounded-3xl p-5 text-sm" aria-live="polite">
        {run === "done"
          ? `${seen.filter((s) => s.kind !== "gap").length} products found, ${seen.filter((s) => s.kind === "gap").length} empty spot. ${shelf.length - seen.length} unsure results hidden.`
          : run === "scan" ? "Looking at the shelf…" : "Press scan to run detection on this shelf."}
      </p>
      <button type="button" onClick={scan} className={lime}>{run === "done" ? "Scan again" : "Scan shelf"}</button>
    </>
  );
}

const calm = Array.from({ length: 30 }, (_, i) => 50 + Math.sin(i / 2) * 6);
export function Stream() {
  const [on, setOn] = useState(false);
  const [data, setData] = useState(() => calm.map((v, i) => ({ v, i, odd: false })));
  const push = (jump) =>
    setData((d) => {
      const i = d[d.length - 1].i + 1;
      const v = jump ? 92 : 50 + Math.sin(i / 2) * 6 + (Math.random() - 0.5) * 5;
      const past = d.slice(-12).filter((p) => !p.odd);
      const mean = past.reduce((s, p) => s + p.v, 0) / (past.length || 1);
      return [...d.slice(1), { v, i, odd: Math.abs(v - mean) > 18 }];
    });
  useEffect(() => {
    if (!on) return;
    const t = setInterval(() => push(false), 450);
    return () => clearInterval(t);
  }, [on]);
  const at = (p, i) => [i * (400 / 29), 170 - p.v * 1.6];
  const odd = data.filter((p) => p.odd).length;
  return (
    <>
      <DemoHead title="Live sensor feed" note="Learns normal, flags what is not." />
      <svg viewBox="-6 0 412 180" className="clay-inset w-full rounded-3xl" role="img" aria-label={`Live readings, ${odd} unusual`}>
        <line x1="0" x2="400" y1="90" y2="90" stroke="#fff" strokeOpacity=".12" />
        <polyline points={data.map((p, i) => at(p, i).join(",")).join(" ")} fill="none" stroke="#B7F63B" strokeWidth="2" strokeLinejoin="round" />
        {data.map((p, i) => p.odd && <circle key={p.i} cx={at(p, i)[0]} cy={at(p, i)[1]} r="6" fill="#fff" stroke="#080908" strokeWidth="2" />)}
      </svg>
      <p className="clay-inset my-5 rounded-3xl p-5 text-sm" aria-live="polite">
        {odd ? `Alert: ${odd} unusual reading${odd > 1 ? "s" : ""} on screen (white dots). The team would get a message now.` : on ? "Everything looks normal." : "Start the feed, then send a spike."}
      </p>
      <div className="mt-auto flex flex-wrap gap-3">
        <button type="button" onClick={() => setOn(!on)} className={lime}>{on ? <Square size={16} /> : <Play size={16} />}{on ? "Stop feed" : "Start feed"}</button>
        <button type="button" onClick={() => push(true)} className={ghost}>Send a spike</button>
      </div>
    </>
  );
}

const signs = [
  ["device", "New device", 22],
  ["night", "After midnight", 14],
  ["city", "Unusual city", 24],
  ["fast", "Third payment in 5 minutes", 20],
];
export function Fraud() {
  const [amount, setAmount] = useState(12000);
  const [on, setOn] = useState(["device"]);
  const parts = [["Amount", Math.round((amount / 100000) * 30)], ...signs.filter(([id]) => on.includes(id)).map(([, l, n]) => [l, n])];
  const risk = Math.min(99, parts.reduce((s, [, n]) => s + n, 0));
  const say = risk < 35 ? "Approve" : risk < 65 ? "Ask for OTP" : "Hold and call the customer";
  return (
    <>
      <DemoHead title="Payment risk check" note="Change the payment, watch the score." />
      <Slide label="Amount" min={500} max={100000} step={500} value={amount} show={rupees(amount)} onChange={(e) => setAmount(+e.target.value)} />
      <div role="group" aria-label="Signals" className="mt-5 flex flex-wrap gap-2">
        {signs.map(([id, l]) => (
          <button key={id} type="button" aria-pressed={on.includes(id)} onClick={() => setOn((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))} className={chip(on.includes(id))}>{l}</button>
        ))}
      </div>
      <div className="clay-inset mt-6 rounded-3xl p-6" aria-live="polite">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <p><span className="text-5xl font-extrabold text-[#B7F63B]">{risk}</span> <span className={mut}>/ 100 risk</span></p>
          <p className="font-bold">{say}</p>
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-[#B7F63B] transition-[width] duration-500" style={{ width: `${risk}%` }} /></div>
        <ul className="mt-5 space-y-2 text-sm">
          {parts.map(([l, n]) => <li key={l} className="flex justify-between gap-4"><span className={mut}>{l}</span><b>+{n}</b></li>)}
        </ul>
      </div>
    </>
  );
}

export function Automate() {
  const [on, setOn] = useState(flowSteps.map((s) => s.id));
  const [at, setAt] = useState(-1);
  const later = useTimers();
  const list = flowSteps.filter((s) => on.includes(s.id));
  const busy = at >= 0 && at < list.length;
  const run = () => {
    if (busy || !list.length) return;
    setAt(0);
    list.forEach((_, i) => later(() => setAt(i + 1), (i + 1) * 800));
  };
  return (
    <>
      <DemoHead title="Invoice arrives by email" note="Switch steps on or off, then run." />
      <ol className="space-y-3">
        {flowSteps.map((s) => {
          const used = on.includes(s.id);
          const i = list.indexOf(s);
          const done = used && at > i;
          return (
            <li key={s.id}>
              <button type="button" role="switch" aria-checked={used} disabled={busy} onClick={() => { setAt(-1); setOn((o) => (used ? o.filter((x) => x !== s.id) : [...o, s.id])); }}
                className={`btn-press clay-inset flex w-full cursor-pointer items-center gap-4 rounded-2xl p-4 text-left text-sm ${busy && at === i ? "ring-2 ring-[#B7F63B]" : ""} ${used ? "" : "opacity-60"}`}>
                <span className={`grid size-8 shrink-0 place-items-center rounded-full ${done ? "bg-[#B7F63B] text-[#080908]" : "bg-white/10"}`}>{done ? <Check size={16} /> : used ? i + 1 : "–"}</span>
                <span className="min-w-0 flex-1"><b>{s.title}</b><br /><span className={mut}>{done ? s.done : s.desc}</span></span>
                <span className="text-xs font-bold">{used ? "On" : "Off"}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className={`my-5 text-sm ${mut}`} aria-live="polite">{!list.length ? "Switch on at least one step." : at >= list.length ? `Done. ${list.length} steps ran without copy and paste.` : busy ? `Running: ${list[at].title}` : "Ready."}</p>
      <button type="button" onClick={run} disabled={busy || !list.length} className={lime}><Play size={16} />{busy ? "Running…" : "Run workflow"}</button>
    </>
  );
}

export function Decide() {
  const [stock, setStock] = useState(120);
  const [sale, setSale] = useState(18);
  const [days, setDays] = useState(7);
  const left = Math.floor(stock / sale);
  const buy = left <= days + 2;
  const qty = Math.max(0, Math.ceil((days + 14) * sale - stock));
  return (
    <>
      <DemoHead title="Should we reorder stock?" note="An answer, with the reasons." />
      <div className="space-y-5">
        <Slide label="Stock in hand" min={0} max={500} step={10} value={stock} onChange={(e) => setStock(+e.target.value)} />
        <Slide label="Sold a day" min={1} max={60} value={sale} onChange={(e) => setSale(+e.target.value)} />
        <Slide label="Supplier delivery time" min={1} max={30} value={days} show={`${days} days`} onChange={(e) => setDays(+e.target.value)} />
      </div>
      <div className="clay-inset mt-6 rounded-3xl p-6" aria-live="polite">
        <p className="text-2xl font-extrabold text-[#B7F63B]">{buy ? `Order ${qty} units today` : "No order needed yet"}</p>
        <ul className={`mt-4 list-disc space-y-2 pl-5 text-sm ${mut}`}>
          <li>Stock lasts about {left} days at this pace.</li>
          <li>New stock needs {days} days to arrive.</li>
          <li>{buy ? "That leaves less than two spare days, so waiting risks running out." : `You can wait about ${left - days - 2} more days before ordering.`}</li>
        </ul>
      </div>
    </>
  );
}

const stop = new Set("the a an is are was do does you your we our i to of in on at for and or it can what when where how much many have any me my with be will".split(" "));
const words = (t) => (t.toLowerCase().match(/[\p{L}\p{M}\p{N}+#.]+/gu) || []).map((w) => w.replace(/^\.+|\.+$/g, "").replace(/(?<=.{3})(ing|ed|es|s)$/, "")).filter((w) => w && !stop.has(w));

export function Resume() {
  const [skills, setSkills] = useState("React, Node.js, MongoDB, REST API, Git, Docker");
  const [cv, setCv] = useState("Frontend developer with 3 years of React and Git. Built REST API dashboards with Node.js.");
  const need = [...new Set(skills.split(",").map((s) => s.trim()).filter(Boolean))].slice(0, 12);
  const have = words(cv);
  const hit = need.filter((s) => { const w = words(s); return w.length && w.every((x) => have.includes(x)); });
  const score = need.length ? Math.round((hit.length / need.length) * 100) : 0;
  return (
    <>
      <DemoHead title="Resume and job match" note="Type your own. The score is worked out live." />
      <label className="block text-sm font-semibold">Skills the job needs, separated by commas
        <input className={`${field} mt-2`} value={skills} maxLength={200} onChange={(e) => setSkills(e.target.value)} />
      </label>
      <label className="mt-4 block text-sm font-semibold">Resume text
        <textarea className={`${field} mt-2 min-h-28 resize-y`} value={cv} maxLength={2000} onChange={(e) => setCv(e.target.value)} />
      </label>
      <div className="clay-inset mt-5 rounded-3xl p-5" aria-live="polite">
        <p><span className="text-4xl font-extrabold text-[#B7F63B]">{score}%</span> <span className={mut}>{hit.length} of {need.length} skills found</span></p>
        <ul className="mt-4 flex flex-wrap gap-2 text-xs font-bold">
          {need.map((s) => <li key={s} className={`max-w-full break-words rounded-full px-3 py-1.5 ${hit.includes(s) ? "bg-[#B7F63B] text-[#080908]" : "border border-dashed border-white/40"}`}>{hit.includes(s) ? "Found: " : "Missing: "}{s}</li>)}
        </ul>
      </div>
    </>
  );
}

export function Health() {
  const [age, setAge] = useState(42);
  const [bp, setBp] = useState(128);
  const [sugar, setSugar] = useState(105);
  const rows = [
    ["Age", age, 20, 80, setAge, `${age} years`, Math.max(0, age - 35) * 0.6],
    ["Upper blood pressure", bp, 90, 190, setBp, `${bp} mmHg`, Math.max(0, bp - 120) * 0.6],
    ["Fasting sugar", sugar, 70, 220, setSugar, `${sugar} mg/dL`, Math.max(0, sugar - 100) * 0.4],
  ];
  const score = Math.min(100, Math.round(rows.reduce((s, r) => s + r[6], 0)));
  const top = [...rows].sort((a, b) => b[6] - a[6])[0];
  return (
    <>
      <DemoHead title="Patient triage helper" note="Sorts who a doctor should see first." />
      <div className="space-y-5">
        {rows.map(([l, v, min, max, set, show]) => <Slide key={l} label={l} min={min} max={max} value={v} show={show} onChange={(e) => set(+e.target.value)} />)}
      </div>
      <div className="clay-inset mt-6 rounded-3xl p-6" aria-live="polite">
        <p className="text-2xl font-extrabold text-[#B7F63B]">{score < 20 ? "Routine queue" : score < 45 ? "See this week" : "See first today"}</p>
        <p className={`mt-3 text-sm ${mut}`}>Sample priority score {score} of 100. {top[6] ? `Biggest reason: ${top[0].toLowerCase()}.` : "Nothing raised the score."}</p>
      </div>
      <p className={`mt-4 text-xs ${mut}`}>Made-up scoring for this demo. Not medical advice. In a real project a doctor always decides.</p>
    </>
  );
}

export function Sales() {
  const [nums, setNums] = useState([40, 44, 41, 48, 53, 55]);
  const n = nums.length;
  const mx = (n - 1) / 2;
  const my = nums.reduce((a, b) => a + b, 0) / n;
  const slope = nums.reduce((s, y, x) => s + (x - mx) * (y - my), 0) / nums.reduce((s, _, x) => s + (x - mx) ** 2, 0);
  const next = [0, 1, 2].map((i) => Math.max(0, Math.round(my + slope * (n + i - mx))));
  const way = Math.abs(slope) < 0.05 ? "Sales are flat." : `Sales are ${slope > 0 ? "rising" : "falling"} by about ${Math.abs(slope).toFixed(1)} a month.`;
  return (
    <>
      <DemoHead title="Sales trend forecast" note="Enter your last six months." >
        <button type="button" onClick={() => setNums([40, 44, 41, 48, 53, 55])} className={ghost}><RotateCcw size={15} />Reset</button>
      </DemoHead>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {nums.map((v, i) => (
          <label key={i} className="text-xs font-semibold">{months[i]}
            <input type="number" min="0" max="9999" className={`${field} mt-1 !px-3`} value={v} onChange={(e) => setNums((o) => o.map((x, j) => (j === i ? Math.min(9999, Math.max(0, Math.round(+e.target.value) || 0)) : x)))} />
          </label>
        ))}
      </div>
      <div className="mt-6"><Bars label="Six months of sales and a three month forecast" data={[...nums, ...next].map((value, i) => ({ label: months[i], value, soft: i > 5 }))} /></div>
      <p className="clay-inset mt-6 rounded-3xl p-5 text-sm" aria-live="polite">{way} Dashed bars continue the same straight trend line. Real projects also use season, price and offers.</p>
    </>
  );
}

export function FactBot({ name }) {
  const [facts, setFacts] = useState("We are open 10 am to 7 pm, Monday to Saturday.\nDelivery takes 3 days in Delhi.\nReturns are accepted within 7 days.");
  const [q, setQ] = useState("");
  const [log, setLog] = useState([]);
  const ask = (e) => {
    e.preventDefault();
    const text = q.trim();
    if (!text) return;
    const asked = words(text);
    const best = facts.split("\n").map((f) => f.trim()).filter(Boolean)
      .map((f) => ({ f, n: words(f).filter((w) => asked.includes(w)).length })).sort((a, b) => b.n - a.n)[0];
    setLog((l) => [...l.slice(-6), { me: true, text }, { text: best?.n ? best.f : "I don't have that information, so I will pass this to a person." }]);
    setQ("");
  };
  return (
    <>
      <DemoHead title={`Teach the ${name} bot`} note="It answers only from your lines." />
      <label className="block text-sm font-semibold">What the bot knows, one fact a line
        <textarea className={`${field} mt-2 min-h-28 resize-y`} maxLength={1000} value={facts} onChange={(e) => setFacts(e.target.value)} />
      </label>
      <div role="log" aria-label="Chat" className="s-scroll clay-inset my-4 flex h-52 flex-col gap-3 overflow-y-auto rounded-3xl p-4 text-sm">
        {!log.length && <p className={mut}>Try "When is delivery?" or "Do you have parking?"</p>}
        {log.map((m, i) => <p key={i} className={`max-w-[85%] break-words rounded-2xl px-4 py-2.5 ${m.me ? "clay-lime self-end" : "self-start bg-white/10"}`}>{m.text}</p>)}
      </div>
      <form onSubmit={ask} className="flex gap-3">
        <input className={`${field} min-w-0 flex-1`} value={q} maxLength={120} onChange={(e) => setQ(e.target.value)} aria-label="Your question" placeholder="Ask a question" />
        <button type="submit" aria-label="Send question" className={`${lime} shrink-0`}><Send size={18} /></button>
      </form>
    </>
  );
}
