import { useState } from "react";
import { Bug, Check, CreditCard, Database as Db, GitBranch, Mail, MapPin, MessageCircle, Plus, Rocket, Search, Server, Trash2, X } from "lucide-react";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import SitePage from "./SitePage";
import useSite from "./useSite";
import useSize from "../useSize";

const chip = (on) => `btn-press cursor-pointer rounded-full px-4 py-2 text-sm font-semibold ${on ? "clay-lime" : "clay-inset hover:text-[#B7F63B]"}`;
const code = "overflow-x-auto whitespace-pre rounded-3xl bg-black/50 p-4 font-mono text-[12.5px] leading-relaxed text-[#A3A3A3]";
const lime = "text-[#B7F63B]";

function Slider({ label, show, ...rest }) {
  return (
    <label className="block text-sm font-semibold"><span className="mb-2 flex justify-between"><span>{label}</span><span className={lime}>{show}</span></span><input type="range" className="w-full" {...rest} /></label>
  );
}

export function Frontend() {
  const [text, setText] = useState("Buy now");
  const [dark, setDark] = useState(false);
  const [likes, setLikes] = useState(0);
  return (
    <div className="space-y-5">
      <div className="clay-inset grid h-44 place-items-center content-center gap-3 rounded-[2rem]">
        <button type="button" onClick={() => setLikes(likes + 1)} className={`max-w-[90%] cursor-pointer truncate rounded-full px-9 py-4 text-lg font-bold transition active:scale-90 ${dark ? "bg-white text-[#080908]" : "bg-[#B7F63B] text-[#080908]"}`}>{text || "Button"}</button>
        <p className="text-sm text-[#A3A3A3]" aria-live="polite">{likes ? `You clicked it ${likes} time${likes > 1 ? "s" : ""}` : "Click the button"}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <input value={text} maxLength={16} onChange={(e) => setText(e.target.value)} aria-label="Button text" className="clay-inset min-w-0 flex-1 rounded-full px-5 py-2.5" />
        <button type="button" aria-pressed={!dark} onClick={() => setDark(false)} className={chip(!dark)}>Lime</button>
        <button type="button" aria-pressed={dark} onClick={() => setDark(true)} className={chip(dark)}>White</button>
      </div>
      <pre className={code}>{`const [clicks, setClicks] = useState(`}<b className={lime}>{likes}</b>{`);\n\n<Button\n  color="`}<b className={lime}>{dark ? "white" : "lime"}</b>{`"\n  onClick={() => setClicks(clicks + 1)}\n>\n  `}<b className={lime}>{text || "Button"}</b>{`\n</Button>`}</pre>
    </div>
  );
}

const calls = [
  { label: "Get products", line: "GET /api/products", status: 200, body: `[\n  { "id": 1, "name": "Sneakers", "price": 2499 },\n  { "id": 2, "name": "Backpack", "price": 1799 }\n]` },
  { label: "Place order", line: "POST /api/orders", status: 201, body: `{\n  "order": 1042,\n  "status": "confirmed",\n  "total": 2499\n}` },
  { label: "Open admin without login", line: "GET /api/admin", status: 401, body: `{\n  "error": "Please log in first"\n}` },
];
export function Backend() {
  const [at, setAt] = useState(null);
  const [busy, setBusy] = useState(false);
  const later = useTimers();
  const send = (i) => { setAt(i); setBusy(true); later(() => setBusy(false), 700); };
  const call = calls[at];
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-3">{calls.map((c, i) => <button key={c.label} type="button" disabled={busy} aria-pressed={at === i} onClick={() => send(i)} className={chip(at === i)}>{c.label}</button>)}</div>
      <div className="clay-inset flex items-center justify-between rounded-[2rem] px-6 py-5 text-xs font-semibold text-[#A3A3A3]">
        <span className="grid justify-items-center gap-2"><Search size={26} className="text-white" />Website</span>
        <span className="relative mx-4 h-1 flex-1 rounded-full bg-white/10"><i className={`absolute -top-1.5 size-4 rounded-full bg-[#B7F63B] transition-all duration-500 ${busy ? "left-[calc(100%-1rem)]" : "left-0"}`} /></span>
        <span className="grid justify-items-center gap-2"><Server size={26} className={busy ? lime : "text-white"} />Server</span>
      </div>
      <pre aria-live="polite" className={`${code} min-h-44`}>{!call ? "Press a button to send a request." : <><b className="text-white">{call.line}</b>{"\n\n"}{busy ? "Waiting for the server…" : <><b className={call.status < 400 ? lime : "text-white"}>{call.status} {call.status < 400 ? "OK" : "Blocked"}</b>{`\n${call.body}`}</>}</>}</pre>
    </div>
  );
}

export function Database() {
  const [rows, setRows] = useState([{ id: 1, name: "Aarav", city: "Delhi" }, { id: 2, name: "Meera", city: "Pune" }, { id: 3, name: "Kabir", city: "Jaipur" }]);
  const [form, setForm] = useState({ name: "", city: "" });
  const [find, setFind] = useState("");
  const shown = rows.filter((r) => `${r.name} ${r.city}`.toLowerCase().includes(find.trim().toLowerCase()));
  const add = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setRows([...rows, { id: Math.max(0, ...rows.map((r) => r.id)) + 1, name: form.name.trim(), city: form.city.trim() || "—" }]);
    setForm({ name: "", city: "" });
    setFind("");
  };
  return (
    <div className="space-y-4">
      <form onSubmit={add} className="flex gap-2.5">
        <input required value={form.name} maxLength={14} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Name" aria-label="Name" className="clay-inset w-0 flex-1 rounded-full px-5 py-3" />
        <input value={form.city} maxLength={14} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City" aria-label="City" className="clay-inset w-0 flex-1 rounded-full px-5 py-3" />
        <button type="submit" aria-label="Add record" className="clay-lime btn-press grid size-12 flex-none cursor-pointer place-items-center rounded-full"><Plus size={20} /></button>
      </form>
      <label className="clay-inset flex items-center gap-3 rounded-full px-5 py-3"><Search size={17} className={lime} /><input value={find} onChange={(e) => setFind(e.target.value)} placeholder="Search" aria-label="Search records" className="min-w-0 flex-1 bg-transparent outline-none" /></label>
      <ul className="noscroll h-56 space-y-2 overflow-y-auto">
        {shown.map((r) => (
          <li key={r.id} className="flex items-center gap-3 rounded-2xl bg-black/35 px-4 py-2.5"><span className="w-6 font-mono text-xs text-[#A3A3A3]">{r.id}</span><b className="w-0 flex-1 truncate">{r.name}</b><span className="w-0 flex-1 truncate text-[#A3A3A3]">{r.city}</span>
            <button type="button" aria-label={`Delete ${r.name}`} onClick={() => setRows(rows.filter((x) => x.id !== r.id))} className="grid size-8 cursor-pointer place-items-center rounded-full text-[#A3A3A3] hover:bg-white/10 hover:text-white"><Trash2 size={15} /></button></li>
        ))}
        {!shown.length && <li className="py-10 text-center text-[#A3A3A3]">Nothing found</li>}
      </ul>
      <p className="flex items-center gap-2 text-sm text-[#A3A3A3]"><Db size={15} className={lime} />{shown.length} of {rows.length} records</p>
    </div>
  );
}

const steps = [[GitBranch, "Code pushed"], [Db, "Build the website"], [Check, "Run the tests"], [Rocket, "Go live"]];
export function DevOps() {
  const [bug, setBug] = useState(false);
  const [run, setRun] = useState({ at: -1, state: "idle" });
  const [live, setLive] = useState(1);
  const later = useTimers();
  const start = () => {
    setRun({ at: 0, state: "run" });
    steps.forEach((_, i) => later(() => {
      if (bug && i > 2) return;
      if (bug && i === 2) return setRun({ at: 2, state: "failed" });
      if (i === 3) { setLive((v) => v + 1); return setRun({ at: 4, state: "live" }); }
      setRun({ at: i + 1, state: "run" });
    }, 750 * (i + 1)));
  };
  return (
    <div className="space-y-5">
      <ol className="space-y-3">
        {steps.map(([icon, label], i) => {
          const failed = run.state === "failed" && i === run.at;
          const done = i < run.at;
          const now = run.state === "run" && i === run.at;
          return (
            <li key={label} className={`flex items-center gap-4 rounded-2xl px-4 py-3 transition ${done ? "bg-[#B7F63B] text-[#080908]" : failed ? "bg-white text-[#080908]" : "bg-black/35"}`}>
              <Ico of={failed ? X : icon} size={20} className={now ? "animate-spin text-[#B7F63B]" : ""} /><b className="flex-1">{label}</b><span className="text-sm">{failed ? "Bug found" : done ? "Done" : now ? "Working…" : ""}</span>
            </li>
          );
        })}
      </ol>
      <div className="flex flex-wrap gap-3">
        <button type="button" disabled={run.state === "run"} onClick={start} className={`${chip(true)} flex items-center gap-2 disabled:opacity-50`}><Rocket size={16} />Push code</button>
        <button type="button" aria-pressed={bug} disabled={run.state === "run"} onClick={() => setBug(!bug)} className={`${chip(bug)} flex items-center gap-2`}><Bug size={16} />{bug ? "Bug added" : "Add a bug"}</button>
      </div>
      <p aria-live="polite" className="text-sm leading-relaxed text-[#A3A3A3]">{run.state === "failed" ? `The tests caught the bug. Visitors still see version ${live}, nothing broke.` : `Live website: version ${live}`}</p>
    </div>
  );
}

export function Cloud() {
  const [people, setPeople] = useState(400);
  const servers = Math.ceil(people / 1000);
  const load = Math.round((people / (servers * 1000)) * 100);
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-4 gap-3" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className={`grid h-24 place-items-center rounded-2xl transition duration-300 ${i < servers ? "bg-[#B7F63B] text-[#080908]" : "scale-90 bg-black/35 text-[#5c6057]"}`}><Server size={28} /></div>
        ))}
      </div>
      <Slider label="Visitors right now" show={people.toLocaleString("en-IN")} min={100} max={8000} step={100} value={people} onChange={(e) => setPeople(+e.target.value)} />
      <div className="clay-inset rounded-3xl p-5" aria-live="polite">
        <p className="text-xl font-bold">{servers} server{servers > 1 ? "s" : ""} running</p>
        <p className="mt-1 text-sm text-[#A3A3A3]">Each one is {load}% busy. More visitors, more servers, by themselves.</p>
        <div className="mt-4 h-2.5 rounded-full bg-white/10"><div className="h-full rounded-full bg-[#B7F63B] transition-all" style={{ width: `${load}%` }} /></div>
      </div>
    </div>
  );
}

export function Design() {
  const [d, setD] = useState({ round: 24, space: 20, size: 22, dark: false });
  const put = (key) => (e) => setD({ ...d, [key]: +e.target.value });
  return (
    <div className="space-y-5">
      <div className="clay-inset grid h-60 place-items-center overflow-hidden rounded-[2rem] p-3">
        <div className={`flex w-60 flex-col transition-colors ${d.dark ? "bg-[#080908] text-white" : "bg-white text-[#080908]"}`} style={{ borderRadius: d.round, padding: d.space, gap: d.space / 2 }}>
          <span className="h-9 bg-[#B7F63B]" style={{ borderRadius: d.round / 2 }} />
          <b className="leading-tight" style={{ fontSize: d.size }}>Hello, visitor</b>
          <button type="button" onClick={() => setD({ ...d, dark: !d.dark })} className={`cursor-pointer py-2 text-sm font-bold ${d.dark ? "bg-[#B7F63B] text-[#080908]" : "bg-[#080908] text-[#B7F63B]"}`} style={{ borderRadius: d.round / 1.5 }}>{d.dark ? "Make it light" : "Make it dark"}</button>
        </div>
      </div>
      <Slider label="Roundness" show={`${d.round}px`} min={0} max={40} value={d.round} onChange={put("round")} />
      <Slider label="Spacing" show={`${d.space}px`} min={8} max={32} value={d.space} onChange={put("space")} />
      <Slider label="Text size" show={`${d.size}px`} min={14} max={28} value={d.size} onChange={put("size")} />
    </div>
  );
}

const parts = [["pay", CreditCard, "Payments"], ["map", MapPin, "Maps"], ["chat", MessageCircle, "WhatsApp"], ["mail", Mail, "Email"]];
export function Api() {
  const [on, setOn] = useState({ pay: true });
  const [said, setSaid] = useState("");
  const flip = (id) => { setOn({ ...on, [id]: !on[id] }); setSaid(""); };
  const none = parts.every(([id]) => !on[id]);
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3">
        {parts.map(([id, icon, label]) => (
          <button key={id} type="button" role="switch" aria-checked={!!on[id]} onClick={() => flip(id)} className={`${chip(on[id])} flex items-center justify-center gap-2 py-3`}><Ico of={icon} size={17} />{label}</button>
        ))}
      </div>
      <div className="relative flex h-72 flex-col gap-3 overflow-hidden rounded-[2rem] bg-white p-5 text-[#080908]">
        <b className="text-lg">Your website</b>
        {none && <p className="text-sm text-[#5c6057]">Switch something on above.</p>}
        {on.map && <button type="button" onClick={() => setSaid("The map opens with the way to your shop")} aria-label="Open map" className="web-map relative h-20 cursor-pointer rounded-2xl"><MapPin size={26} className="absolute left-1/2 top-4 -translate-x-1/2" fill="#B7F63B" /></button>}
        {on.pay && <button type="button" onClick={() => setSaid("₹499 paid. Money goes to your account")} className="cursor-pointer rounded-full bg-[#080908] py-2.5 text-sm font-bold text-[#B7F63B]">Pay ₹499</button>}
        {on.mail && <button type="button" onClick={() => setSaid("Thank-you email sent to the customer")} className="cursor-pointer rounded-full border-2 border-[#080908] py-2 text-sm font-bold">Send me an email</button>}
        {on.chat && <button type="button" aria-label="Chat on WhatsApp" onClick={() => setSaid("WhatsApp opens with your number ready")} className="absolute right-4 top-3 grid size-10 cursor-pointer place-items-center rounded-full bg-[#B7F63B]"><MessageCircle size={20} /></button>}
        <p aria-live="polite" className="mt-auto text-sm font-semibold">{said && `✓ ${said}`}</p>
      </div>
      <p className="text-xs text-[#A3A3A3]">A demo: no money is taken and no message is sent.</p>
    </div>
  );
}

export function Responsive({ dream }) {
  const visit = useSite();
  const [ref, { width }] = useSize();
  const [share, setShare] = useState(45);
  const px = Math.round(300 + share * 7);
  const zoom = width ? Math.min(1, width / 1000) : 0.5;
  const device = px < 500 ? "Phone" : px < 760 ? "Tablet" : "Computer";
  return (
    <div className="space-y-5">
      <div ref={ref} className="h-[330px] overflow-hidden">
        <div className="mx-auto overflow-hidden rounded-[1.5rem] border-4 border-black" style={{ width: px, height: 330 / zoom, zoom }}><SitePage key={visit.visit} site={dream.site} name={dream.name || dream.site.name} look={dream.look} visit={visit} /></div>
      </div>
      <Slider label={device} show={`${px}px wide`} min={0} max={100} value={share} onChange={(e) => setShare(+e.target.value)} />
    </div>
  );
}
