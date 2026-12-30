import { useState } from "react";
import { AlertTriangle, Bot, Check, FileText, Frown, Meh, Package, PackageX, RotateCcw, ScanLine, Send, Smile, X } from "lucide-react";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import Bars from "./Bars";
import DemoHead from "./DemoHead";
import { chip, field, ghost, lime, mut, rupees } from "./ui";

const handbook = [
  "Every full-time employee gets 18 paid leaves a year. Unused leaves can be carried to the next year, up to 6 days.",
  "Travel bills must be submitted within 15 days of the trip. Bills above ₹5,000 need the manager's approval.",
  "Office hours are 10 am to 7 pm. Working from home is allowed two days a week with the team lead's consent.",
];
const questions = [
  { q: "How many leaves do I get?", a: "You get 18 paid leaves a year, and up to 6 unused days move to the next year.", at: 0 },
  { q: "Who approves a ₹8,000 travel bill?", a: "Your manager, because it is above ₹5,000. Submit it within 15 days of the trip.", at: 1 },
  { q: "Can I work from home?", a: "Yes, two days a week, if your team lead agrees.", at: 2 },
];
export function Docs() {
  const later = useTimers();
  const [at, setAt] = useState(null);
  const [busy, setBusy] = useState(false);
  const ask = (i) => { setAt(i); setBusy(true); later(() => setBusy(false), 900); };
  const found = at !== null && !busy;
  return (
    <>
      <DemoHead title="Ask the employee handbook" note="Pick a question. The answer points to its source." />
      <div className="flex flex-wrap gap-2.5">{questions.map((q, i) => <button key={q.q} type="button" disabled={busy} aria-pressed={at === i} onClick={() => ask(i)} className={`${chip(at === i)} text-left`}>{q.q}</button>)}</div>
      <div className="mt-5 flex min-h-28 items-start gap-3" aria-live="polite">
        <span className="clay-lime grid size-11 flex-none place-items-center rounded-full"><Bot size={20} /></span>
        <div className="clay-inset min-w-0 flex-1 rounded-3xl rounded-tl-lg p-4 text-sm leading-relaxed">
          {at === null ? "Hi! I have read the handbook. What would you like to know?" : busy ? <span className="animate-pulse">Reading 3 sections…</span> : <span key={at} className="play block">{questions[at].a}<b className="mt-2 block text-xs text-[#B7F63B]">Source: Section {at + 1}</b></span>}
        </div>
      </div>
      <p className="mb-3 mt-3 flex items-center gap-2 text-sm font-bold"><FileText size={17} />Employee-Handbook.pdf</p>
      <ol className="grid gap-2.5">
        {handbook.map((t, i) => (
          <li key={t} className={`rounded-2xl p-4 text-sm leading-relaxed transition-colors duration-500 ${found && questions[at].at === i ? "bg-[#B7F63B] font-semibold text-[#080908]" : `clay-inset ${mut}`}`}><b>Section {i + 1}. </b>{t}</li>
        ))}
      </ol>
    </>
  );
}

const bill = [["Shop", "Sharma Traders"], ["Bill no.", "ST-1048"], ["Date", "12 March 2026"], ["Total", "4720"]];
export function Invoice() {
  const later = useTimers();
  const [step, setStep] = useState("new");
  const [form, setForm] = useState([]);
  const read = () => {
    setStep("scan"); setForm([]);
    bill.forEach((b, i) => later(() => setForm((f) => [...f, b[1]]), 700 + i * 500));
    later(() => setStep("check"), 2500);
  };
  return (
    <>
      <DemoHead title="Bill to data" note="Scan the bill, correct anything, then save." />
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="relative overflow-hidden rounded-3xl bg-white p-5 text-sm text-[#080908]">
          <p className="text-lg font-extrabold">Sharma Traders</p>
          <p className="text-xs text-[#5c6057]">Bill ST-1048 · 12 March 2026</p>
          <table className="mt-5 w-full text-left"><tbody>
            <tr className="border-y border-black/15"><td className="py-2">Office chairs × 2</td><td className="text-right">₹3,600</td></tr>
            <tr className="border-b border-black/15"><td className="py-2">Delivery</td><td className="text-right">₹400</td></tr>
            <tr><td className="py-2">GST 18%</td><td className="text-right">₹720</td></tr>
          </tbody></table>
          <p className="mt-3 flex justify-between border-t-2 border-black pt-3 text-lg font-extrabold"><span>Total</span>₹4,720</p>
          {step === "scan" && <span className="soft-scan" />}
        </div>
        <div className="grid content-start gap-2.5" aria-live="polite">
          {bill.map(([l], i) => (
            <label key={l} className={`text-xs ${mut}`}>{l}
              <input value={form[i] ?? ""} disabled={step !== "check"} placeholder={step === "scan" ? "Reading…" : "Empty"} onChange={(e) => setForm((f) => f.map((v, j) => (j === i ? e.target.value : v)))} className={`${field} mt-1 text-sm ${form[i] ? "play" : ""}`} />
            </label>
          ))}
        </div>
      </div>
      <div className="mt-5 flex min-h-12 flex-wrap items-center gap-3">
        {step === "check" ? <button type="button" onClick={() => setStep("saved")} className={lime}><Check size={17} />Save to accounts</button>
          : step === "saved" ? <><span className="play flex items-center gap-2 font-bold text-[#B7F63B]"><Check size={18} />{form[1] || "Bill"} saved</span><button type="button" onClick={() => { setStep("new"); setForm([]); }} className={ghost}><RotateCcw size={16} />Scan again</button></>
            : <button type="button" disabled={step === "scan"} onClick={read} className={lime}><ScanLine size={17} />{step === "scan" ? "Reading the bill…" : "Scan the bill"}</button>}
      </div>
    </>
  );
}

const jobs = ["Read the customer's message", "Look up order #2043", "Check the return policy", "Prepare the refund and reply"];
export function Agent() {
  const later = useTimers();
  const [n, setN] = useState(-1);
  const [end, setEnd] = useState("");
  const run = () => { setEnd(""); setN(0); jobs.forEach((_, i) => later(() => setN(i + 1), (i + 1) * 800)); };
  const ready = n === jobs.length;
  return (
    <>
      <DemoHead title="Support agent at work" note="It does the steps. You keep the final say." />
      <div className="clay-inset rounded-3xl p-4 text-sm"><b className="text-[#B7F63B]">Riya, order #2043</b><p className="mt-1">“The lamp arrived broken. Can I get my money back?”</p></div>
      <ol className="mt-4 grid gap-2.5">
        {jobs.map((j, i) => (
          <li key={j} className={`flex items-center gap-3 rounded-2xl p-3 text-sm transition-colors ${n > i ? "text-white" : mut}`}>
            <span className={`grid size-8 flex-none place-items-center rounded-full font-bold ${n > i ? "clay-lime" : "clay-inset"} ${n === i ? "animate-pulse" : ""}`}>{n > i ? <Check size={16} /> : i + 1}</span>{j}{n === i && "…"}
          </li>
        ))}
      </ol>
      <div className="mt-4 min-h-40" aria-live="polite">
        {!ready && <button type="button" disabled={n >= 0} onClick={run} className={lime}><Bot size={18} />{n >= 0 ? "Working…" : "Give the agent this task"}</button>}
        {ready && !end && (
          <div className="play clay-inset rounded-3xl p-4"><b>Refund {rupees(1299)} and send this reply?</b><p className={`mt-1 text-sm ${mut}`}>“Sorry about the lamp, Riya. Your refund has been started.”</p>
            <div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={() => setEnd("yes")} className={lime}><Send size={16} />Approve</button><button type="button" onClick={() => setEnd("no")} className={ghost}><X size={16} />Stop</button></div></div>
        )}
        {end && <div className="play"><p className="mb-4 flex items-center gap-2 font-bold">{end === "yes" ? <Check size={18} className="text-[#B7F63B]" /> : <X size={18} />}{end === "yes" ? "Refund started and reply sent." : "Stopped. Nothing was sent or refunded."}</p><button type="button" onClick={() => { setN(-1); setEnd(""); }} className={ghost}><RotateCcw size={16} />Start over</button></div>}
      </div>
    </>
  );
}

const past = [["Jan", 42], ["Feb", 45], ["Mar", 51], ["Apr", 49], ["May", 56], ["Jun", 60]];
export function Forecast() {
  const [ads, setAds] = useState(10);
  const [festive, setFestive] = useState(false);
  const next = ["Jul", "Aug", "Sep"].map((label, i) => ({ label, soft: true, value: Math.round((64 + i * 4) * (1 + ads / 200) * (festive ? 1 + (i + 1) * 0.08 : 1)) }));
  const sum = next.reduce((t, m) => t + m.value, 0);
  const lakh = (v) => `₹${v / 10} lakh`;
  return (
    <>
      <DemoHead title="The next three months" note="Change the plan and the estimate moves.">
        <button type="button" aria-pressed={festive} onClick={() => setFestive(!festive)} className={chip(festive)}>Festive season</button>
      </DemoHead>
      <Bars data={[...past.map(([label, value]) => ({ label, value })), ...next]} format={lakh} label="Monthly sales" height="h-60" />
      <div className={`mt-3 flex flex-wrap gap-5 text-xs ${mut}`}><span className="flex items-center gap-2"><i className="size-3 rounded-sm bg-[#B7F63B]" />Past sales</span><span className="flex items-center gap-2"><i className="size-3 rounded-sm border-2 border-dashed border-[#B7F63B]" />Estimate</span></div>
      <label className="mt-6 block text-sm"><span className="flex justify-between"><span>Extra marketing budget</span><b>{ads}%</b></span><input type="range" min="0" max="50" step="5" value={ads} onChange={(e) => setAds(+e.target.value)} className="mt-3 w-full" /></label>
      <div className="clay-inset mt-6 rounded-3xl p-5"><p className={`text-sm ${mut}`}>Expected July to September</p><b className="text-3xl text-[#B7F63B]">{lakh(sum)}</b><p className="mt-2 text-sm">{sum > 230 ? "Order stock early and plan extra hands for packing." : "Your current stock and team should be enough."}</p></div>
    </>
  );
}

const bad = [2, 7];
export function Vision() {
  const later = useTimers();
  const [step, setStep] = useState("new");
  const [out, setOut] = useState([]);
  const scan = () => { setStep("scan"); later(() => setStep("done"), 1800); };
  const left = bad.filter((b) => !out.includes(b)).length;
  return (
    <>
      <DemoHead title="Packing line camera" note="Scan the tray, then remove what is damaged." />
      <div className="relative grid grid-cols-3 gap-3 overflow-hidden rounded-3xl bg-black/40 p-4">
        {Array.from({ length: 9 }, (_, i) => {
          const hit = step === "done" && bad.includes(i) && !out.includes(i);
          return (
            <button key={i} type="button" disabled={!hit} aria-label={hit ? `Remove damaged box ${i + 1}` : `Box ${i + 1}`} onClick={() => setOut((o) => [...o, i])}
              className={`grid h-24 place-items-center content-center gap-1.5 rounded-2xl text-xs font-bold ${hit ? "cursor-pointer border-2 border-white bg-white/15" : "clay-inset"}`}>
              {out.includes(i) ? <span className={`play ${mut}`}>Removed</span> : <>{bad.includes(i) ? <PackageX size={30} /> : <Package size={30} className="text-[#B7F63B]" />}{step === "done" && <span className="play flex items-center gap-1">{hit ? <AlertTriangle size={13} /> : <Check size={13} />}{hit ? "Damaged" : "Good"}</span>}</>}
            </button>
          );
        })}
        {step === "scan" && <span className="soft-scan" />}
      </div>
      <div className="mt-5 flex min-h-12 flex-wrap items-center gap-4" aria-live="polite">
        {step !== "done" ? <button type="button" disabled={step === "scan"} onClick={scan} className={lime}><ScanLine size={17} />{step === "scan" ? "Checking 9 boxes…" : "Scan the tray"}</button>
          : <><p className="font-bold">{left ? `${left} damaged. Tap to remove.` : "Tray is clean. Ready to ship."}</p>{!left && <button type="button" onClick={() => { setStep("new"); setOut([]); }} className={ghost}><RotateCcw size={16} />New tray</button>}</>}
      </div>
    </>
  );
}

const samples = ["Delivery was late and the box was damaged", "Love the app, very easy to use!", "I was charged twice, please refund"];
const good = /\b(love|great|good|easy|fast|best|nice|amazing|happy|thanks|excellent|perfect)\b/g;
const poor = /\b(late|damaged|broken|bad|slow|worst|charged twice|refund|crash|crashes|crashed|crashing|terrible|horrible|awful|useless|hate|missing|wrong|angry|rude|poor|never)\b/g;
const teams = [["Payments team", /refund|charged|payment|money|price|bill/], ["Delivery team", /deliver|late|box|courier|damaged|broken/], ["App team", /app|login|crash|slow|screen|website/]];
export function Review() {
  const [text, setText] = useState(samples[0]);
  const t = text.toLowerCase();
  const not = (t.match(/\b(not|isn't|don't|no) (very |so )?(good|great|easy|fast|nice|happy|love)\b/g) || []).length;
  const score = (t.match(good) || []).length - (t.match(poor) || []).length - not * 2;
  const mood = score > 0 ? ["Happy", Smile, "Send a thank-you note"] : score < 0 ? ["Unhappy", Frown, "Reply first, today"] : ["Neutral", Meh, "Reply as usual"];
  const team = teams.find((x) => x[1].test(t))?.[0] || "Support team";
  return (
    <>
      <DemoHead title="What is this customer saying?" note="Try a sample or write your own review." />
      <div className="flex flex-wrap gap-2.5">{samples.map((s, i) => <button key={s} type="button" aria-pressed={text === s} onClick={() => setText(s)} className={chip(text === s)}>{["Late order", "Happy user", "Double charge"][i]}</button>)}</div>
      <label className={`mt-5 block text-sm ${mut}`}>Customer review<textarea rows="4" maxLength="200" value={text} onChange={(e) => setText(e.target.value)} className={`${field} mt-2 resize-none`} /></label>
      <div className="mt-5 grid gap-3 sm:grid-cols-3" aria-live="polite">
        {text.trim() ? [["Mood", mood[0]], ["Goes to", team], ["Next step", mood[2]]].map(([l, v], i) => (
          <div key={l + v} className="play clay-inset rounded-3xl p-4"><p className={`text-xs ${mut}`}>{l}</p><b className="mt-2 flex items-center gap-2">{i === 0 && <Ico of={mood[1]} size={24} className="text-[#B7F63B]" />}{v}</b></div>
        )) : <p className={mut}>Write a few words to see the result.</p>}
      </div>
      <p className={`mt-4 text-xs ${mut}`}>This demo matches keywords. The real build uses a language model chosen for the job.</p>
    </>
  );
}
