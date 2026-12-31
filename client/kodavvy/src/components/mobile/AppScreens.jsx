import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Bell, Bike, Car, Check, ChevronLeft, Heart, MapPin, Minus, Moon, Plus, Search, Send, Star, Video } from "lucide-react";
import { rupee } from "../../data/mobileApps";
import { Tour } from "./AppExtras";
import { useTimers } from "./usePhone";
import Ico from "./Ico";

const scroll = "noscroll min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-4";
const price = (it) => (it.lakh ? `₹${it.lakh} lakh` : rupee(it.p));

function Like({ on, onClick, label }) {
  return (
    <Motion.button type="button" aria-label={label} aria-pressed={on} onClick={onClick} whileTap={{ scale: 1.4 }}
      className="grid size-8 place-items-center rounded-full bg-black/65 text-white"><Heart size={15} fill={on ? "#B7F63B" : "none"} color={on ? "#B7F63B" : "#fff"} /></Motion.button>
  );
}

export function Home({ app, name, likes, onLike, onOpen, onBanner, onBell }) {
  const [find, setFind] = useState("");
  const list = app.items.filter((it) => (it.n + it.s).toLowerCase().includes(find.trim().toLowerCase()));
  return (
    <div className={scroll}>
      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="min-w-0"><p className="text-[12px] text-(--mut)">{app.hello}</p><p className="truncate text-[21px] font-extrabold leading-tight">{name}</p></div>
        <button type="button" aria-label="Show a notification" onClick={onBell} className="relative grid size-10 flex-none place-items-center rounded-full bg-(--card)"><Bell size={17} /><span className="absolute right-2.5 top-2.5 size-2 rounded-full bg-[#B7F63B]" /></button>
      </div>
      <label className="mt-3 flex items-center gap-2 rounded-2xl bg-(--card) px-3 text-[13px]">
        <Search size={15} className="text-(--mut)" /><input value={find} onChange={(e) => setFind(e.target.value)} placeholder={app.search} aria-label={app.search} className="h-10 w-full min-w-0 bg-transparent outline-none! placeholder:text-(--mut)" />
      </label>
      {!find && (
        <button type="button" onClick={onBanner} className="ph-art relative mt-3 block w-full overflow-hidden rounded-3xl p-4 text-left">
          <span className="block text-[17px] font-extrabold">{app.banner[0]}</span><span className="block text-[12px] font-medium">{app.banner[1]}</span>
          <span className="mt-3 inline-block rounded-full bg-[#080908] px-3.5 py-1.5 text-[11px] font-bold text-white">{app.game ? "Play" : "Open"}</span>
          <Ico of={app.icon} size={88} className="absolute -bottom-4 -right-3 opacity-25" />
        </button>
      )}
      {app.feed ? list.map((it, i) => (
        <article key={it.n} className="mt-3 overflow-hidden rounded-3xl bg-(--card)">
          <div className="flex items-center gap-2.5 p-3"><span className="ph-art grid size-9 place-items-center rounded-full"><it.icon size={16} /></span><span className="text-[13px] font-bold">{it.n}</span>
            <button type="button" onClick={() => onOpen(it)} className="ml-auto rounded-full bg-[#B7F63B] px-3.5 py-1.5 text-[11px] font-bold text-[#080908]">Join</button></div>
          <div onDoubleClick={() => !likes.includes(it.n) && onLike(it.n)} className={`ph-art ${i % 2 ? "" : "alt"} grid h-32 place-items-center`}><it.icon size={54} /></div>
          <div className="flex items-center gap-2.5 p-3 text-[12px]"><Like on={likes.includes(it.n)} label={`Like ${it.n}`} onClick={() => onLike(it.n)} /><span className="text-(--mut)">{likes.includes(it.n) ? "Liked by you" : it.s}</span></div>
        </article>
      )) : (
        <div className="mt-3 grid grid-cols-2 gap-3">
          {list.map((it, i) => (
            <div key={it.n} className="relative">
              <button type="button" onClick={() => onOpen(it)} className="flex h-full w-full flex-col justify-start rounded-3xl bg-(--card) p-2 text-left">
                <span className={`ph-art ${i % 3 ? "alt" : ""} grid h-20 place-items-center rounded-[1.1rem]`}><it.icon size={34} /></span>
                <span className="block px-1 pt-2 text-[12.5px] font-bold leading-tight">{it.n}</span><span className="block px-1 pt-0.5 text-[11px] leading-tight text-(--mut)">{it.s}</span>
                <span className="block px-1 pb-1 pt-1.5 text-[13px] font-extrabold">{price(it)}</span>
              </button>
              <span className="absolute right-3 top-3"><Like on={likes.includes(it.n)} label={`Save ${it.n}`} onClick={() => onLike(it.n)} /></span>
            </div>
          ))}
        </div>
      )}
      {!list.length && <p className="py-10 text-center text-[13px] text-(--mut)">Nothing found for “{find}”</p>}
    </div>
  );
}

const taken = [3, 8, 9, 14, 20, 27];
const loan = (lakh, down, years) => {
  const p = lakh * 1e5 * (1 - down / 100), r = 0.085 / 12, n = years * 12;
  return (p * r * (1 + r) ** n) / ((1 + r) ** n - 1);
};

function Slide({ label, value, unit = "", ...rest }) {
  return <label className="mt-3 block text-[12px]"><span className="flex justify-between"><span className="text-(--mut)">{label}</span><b>{value}{unit}</b></span><input type="range" value={value} className="mt-1.5 w-full" {...rest} /></label>;
}

export function Detail({ app, item, onBack, onPay, liked, onLike }) {
  const { type, label, list } = app.opt;
  const [pick, setPick] = useState(type === "chips" ? list[0] : "");
  const [many, setMany] = useState(type === "seats" ? [15, 16] : []);
  const [qty, setQty] = useState(1);
  const [down, setDown] = useState(20);
  const [years, setYears] = useState(20);
  const toggle = (v) => setMany((m) => (m.includes(v) ? m.filter((x) => x !== v) : [...m, v]));
  const total = type === "seats" ? item.p * many.length : type === "addons" ? qty * (item.p + list.reduce((s, [n, p]) => s + (many.includes(n) ? p : 0), 0)) : item.p;
  return (
    <>
      <div className={scroll}>
        <div className="relative">
          {item.lakh ? <Tour /> : <div className="ph-art grid h-40 place-items-center rounded-3xl"><Motion.span initial={{ scale: 0.4, rotate: -25 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 200, damping: 12 }}><item.icon size={84} /></Motion.span></div>}
          <button type="button" aria-label="Go back" onClick={onBack} className="absolute left-3 top-3 grid size-8 place-items-center rounded-full bg-black/65 text-white"><ChevronLeft size={17} /></button>
          <span className="absolute right-3 top-3"><Like on={liked} label={`Save ${item.n}`} onClick={onLike} /></span>
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <div><p className="text-[17px] font-extrabold leading-tight">{item.n}</p><p className="text-[12px] text-(--mut)">{item.s}</p></div>
          <p className="flex-none text-[15px] font-extrabold">{price(item)}</p>
        </div>
        <div className="mt-3 rounded-3xl bg-(--card) p-3.5">
          <p className="text-[13px] font-bold">{label}</p>
          {type === "chips" && <div className="mt-2.5 flex flex-wrap gap-2">{list.map((c) => <button key={c} type="button" aria-pressed={pick === c} onClick={() => setPick(c)} className={`rounded-full px-3.5 py-2 text-[12px] font-semibold ${pick === c ? "bg-[#B7F63B] text-[#080908]" : "bg-(--bg)"}`}>{c}</button>)}</div>}
          {type === "seats" && (
            <>
              <div className="mx-auto mt-2.5 h-1.5 w-3/4 rounded-full bg-[#B7F63B]" /><p className="mb-2 mt-1 text-center text-[11px] text-(--mut)">Stage</p>
              <div className="grid grid-cols-6 gap-1.5">{Array.from({ length: 30 }, (_, n) => {
                const id = "ABCDE"[Math.floor(n / 6)] + ((n % 6) + 1), no = taken.includes(n), on = many.includes(n);
                return <button key={n} type="button" disabled={no} aria-pressed={on} aria-label={`Seat ${id}${no ? ", taken" : ""}`} onClick={() => toggle(n)} className={`h-7 rounded-lg rounded-b-sm text-[11px] font-semibold ${no ? "opacity-25 bg-(--mut)" : on ? "bg-[#B7F63B] text-[#080908]" : "bg-(--bg)"}`}>{id}</button>;
              })}</div>
            </>
          )}
          {type === "addons" && (
            <>
              {list.map(([n, p]) => <button key={n} type="button" aria-pressed={many.includes(n)} onClick={() => toggle(n)} className="mt-2 flex w-full items-center gap-2.5 text-[12.5px]">
                <span className={`grid size-5 place-items-center rounded-md ${many.includes(n) ? "bg-[#B7F63B] text-[#080908]" : "bg-(--bg)"}`}>{many.includes(n) && <Check size={13} strokeWidth={3} />}</span>{n}<span className="ml-auto text-(--mut)">+{rupee(p)}</span></button>)}
              <div className="mt-3 flex items-center justify-between border-t border-(--line) pt-3 text-[12.5px]">Quantity
                <span className="flex items-center gap-3 font-bold"><button type="button" aria-label="One less" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-7 place-items-center rounded-full bg-(--bg)"><Minus size={13} /></button>{qty}<button type="button" aria-label="One more" onClick={() => setQty((q) => Math.min(9, q + 1))} className="grid size-7 place-items-center rounded-full bg-[#B7F63B] text-[#080908]"><Plus size={13} /></button></span></div>
            </>
          )}
          {type === "emi" && (
            <>
              <p className="mt-1 text-[22px] font-extrabold" role="status">{rupee(loan(item.lakh, down, years))}<span className="text-[12px] font-medium text-(--mut)"> / month at 8.5%</span></p>
              <Slide label="Down payment" value={down} unit="%" min={10} max={70} step={5} aria-label="Down payment" onChange={(e) => setDown(+e.target.value)} />
              <Slide label="Years" value={years} min={5} max={30} aria-label="Years" onChange={(e) => setYears(+e.target.value)} />
            </>
          )}
        </div>
      </div>
      <div className="flex-none px-4 pb-3 pt-2">
        <button type="button" disabled={!total} onClick={() => onPay({ item, total, pick, seats: many.length })} className="flex w-full items-center justify-between rounded-full bg-[#B7F63B] px-5 py-3 text-[13px] font-bold text-[#080908] disabled:opacity-40"><span>{total ? app.action : "Pick a seat"}</span><span>{rupee(total)}</span></button>
      </div>
    </>
  );
}

const stops = [[28, 118], [92, 78], [178, 96], [226, 34]];

function Map({ stage, homes }) {
  const Icon = homes ? Car : Bike;
  const d = "M28 118 C50 80 70 78 92 78 S150 110 178 96 S200 40 226 34";
  return (
    <div className="relative h-[150px] overflow-hidden rounded-3xl bg-(--card)">
      <svg viewBox="0 0 250 150" className="size-full" aria-hidden="true">
        <g stroke="var(--line)" strokeWidth="9">{[30, 75, 125].map((y) => <path key={y} d={`M0 ${y}H250`} />)}{[45, 120, 200].map((x) => <path key={x} d={`M${x} 0V150`} />)}</g>
        <path d={d} fill="none" stroke="var(--mut)" strokeWidth="4" strokeDasharray="2 8" strokeLinecap="round" />
        <Motion.path d={d} fill="none" stroke="var(--acc)" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: [0.02, 0.35, 0.72, 1][stage] }} transition={{ duration: 1.8 }} />
      </svg>
      <MapPin size={24} className="absolute text-(--acc)" style={{ left: "86%", top: "4%" }} fill="var(--card)" />
      <Motion.span className="absolute grid size-9 place-items-center rounded-full bg-[#B7F63B] text-[#080908] shadow-lg" initial={false} style={{ x: "-50%", y: "-50%" }}
        animate={{ left: `${stops[stage][0] / 2.5}%`, top: `${stops[stage][1] / 1.5}%` }} transition={{ duration: 1.8 }}><Ico of={Icon} size={17} /></Motion.span>
    </div>
  );
}

/* Sample QR squares, always the same for one name */
function qrCells(text) {
  let seed = [...text].reduce((s, c) => s * 31 + c.charCodeAt(0), 7) % 99991;
  const eye = (x, y) => [[0, 0], [10, 0], [0, 10]].some(([a, b]) => x >= a && x < a + 5 && y >= b && y < b + 5);
  return Array.from({ length: 225 }, (_, i) => {
    const x = i % 15, y = Math.floor(i / 15);
    seed = (seed * 137 + 71) % 99991;
    if (eye(x, y)) { const a = x % 10, b = y % 10; return a === 0 || a === 4 || b === 0 || b === 4 || (a === 2 && b === 2); }
    return seed % 2 === 0;
  });
}

function Pass({ order }) {
  const cells = qrCells(order.item.n);
  return (
    <div className="flex items-center gap-3 rounded-3xl bg-[#B7F63B] p-3 text-[#080908]">
      <div className="grid w-24 flex-none grid-cols-15 rounded-xl bg-white p-1.5" role="img" aria-label="Sample QR pass">{cells.map((on, i) => <span key={i} className={`aspect-square ${on ? "bg-[#080908]" : ""}`} />)}</div>
      <div className="min-w-0"><p className="text-[14px] font-extrabold leading-tight">{order.item.n}</p><p className="mt-1 text-[12px]">{order.item.s}</p><p className="mt-1 text-[12px] font-bold">{order.seats} {order.seats === 1 ? "seat" : "seats"}</p></div>
    </div>
  );
}

function Ring({ stage, icon: Icon }) {
  return (
    <div className="relative mx-auto grid size-36 place-items-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90"><circle cx="50" cy="50" r="43" fill="none" stroke="var(--card)" strokeWidth="9" />
        <Motion.circle cx="50" cy="50" r="43" fill="none" stroke="var(--acc)" strokeWidth="9" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: (stage + 1) / 4 }} transition={{ duration: 0.9 }} /></svg>
      <Ico of={Icon} size={46} />
    </div>
  );
}

export function Orders({ app, order, onExplore, onTime }) {
  const [stars, setStars] = useState(0);
  if (!order) return (
    <div className="grid flex-1 place-items-center p-6 text-center"><div>
      <span className="ph-art mx-auto grid size-20 place-items-center rounded-full"><Ico of={app.icon} size={36} /></span>
      <p className="mt-4 text-[15px] font-bold">Nothing here yet</p><p className="mt-1 text-[12px] text-(--mut)">Your {app.word} will show up here, live.</p>
      <button type="button" onClick={onExplore} className="mt-4 rounded-full bg-[#B7F63B] px-5 py-2.5 text-[13px] font-bold text-[#080908]">Explore</button></div></div>
  );
  return (
    <div className={scroll}>
      <p className="pb-3 pt-1 text-[19px] font-extrabold">Your {app.word}</p>
      {app.map ? <Map stage={order.stage} homes={app.id === "homes"} /> : app.pass ? <Pass order={order} /> : <Ring stage={order.stage} icon={order.item.icon} />}
      <p className="mt-3 text-[14px] font-bold" role="status">{app.stages[order.stage]}</p>
      <p className="text-[12px] text-(--mut)">{order.item.n}{order.pick && ` · ${order.pick}`} · {rupee(order.total)}</p>
      <ol className="mt-3 space-y-2.5 rounded-3xl bg-(--card) p-3.5">
        {app.stages.map((s, i) => <li key={s} className={`flex items-center gap-2.5 text-[12.5px] ${i <= order.stage ? "font-semibold" : "text-(--mut)"}`}><span className={`grid size-5 flex-none place-items-center rounded-full ${i <= order.stage ? "bg-[#B7F63B] text-[#080908]" : "bg-(--bg)"}`}>{i <= order.stage && <Check size={12} strokeWidth={3} />}</span>{s}</li>)}
      </ol>
      {app.opt.type === "chips" && order.stage < 3 && (
        <div className="mt-3"><p className="text-[12px] text-(--mut)">Change it</p><div className="mt-1.5 flex flex-wrap gap-1.5">{app.opt.list.map((c) => <button key={c} type="button" aria-pressed={order.pick === c} onClick={() => onTime(c)} className={`rounded-full px-3 py-1.5 text-[11.5px] font-semibold ${order.pick === c ? "bg-[#B7F63B] text-[#080908]" : "bg-(--card)"}`}>{c}</button>)}</div></div>
      )}
      {order.stage === 3 && (
        <div className="mt-3 rounded-3xl bg-(--card) p-3 text-center"><p className="text-[12.5px] font-semibold">{stars ? "Thank you!" : "How was it?"}</p>
          <div className="mt-1.5 flex justify-center gap-1">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => setStars(n)} className="p-1"><Star size={21} color={n <= stars ? "var(--acc)" : "var(--mut)"} fill={n <= stars ? "var(--acc)" : "none"} /></button>)}</div>
          <button type="button" onClick={onExplore} className="mt-2 rounded-full bg-[#B7F63B] px-5 py-2 text-[12px] font-bold text-[#080908]">Try another</button></div>
      )}
    </div>
  );
}

export function Chat({ app, name, log, setLog, onCall }) {
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const later = useTimers();
  const end = useRef(null);
  useEffect(() => { if (end.current) end.current.scrollTop = end.current.scrollHeight; }, [log, typing]);
  const send = (q) => {
    if (!q.trim() || typing) return;
    const hit = app.chat.find(([a]) => a === q);
    setLog((l) => [...l, ["me", q.trim()]]); setText(""); setTyping(true);
    later(() => { setTyping(false); setLog((l) => [...l, ["app", hit ? hit[1] : "This is a demo chat. In your real app, your team answers here."]]); }, 1100);
  };
  return (
    <>
      <div className="flex flex-none items-center gap-2.5 px-4 pb-2 pt-1"><span className="ph-art grid size-9 flex-none place-items-center rounded-full"><Ico of={app.icon} size={17} /></span><div className="min-w-0"><p className="truncate text-[14px] font-bold">{name}</p><p className="text-[11px] text-(--mut)">{typing ? "typing…" : "Online"}</p></div>
        <button type="button" aria-label="Start a video call" onClick={onCall} className="ml-auto grid size-9 flex-none place-items-center rounded-full bg-(--card)"><Video size={17} /></button></div>
      <div ref={end} className="noscroll min-h-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-4 py-2 text-[13px]" aria-live="polite">
        {log.map(([who, t], i) => <Motion.p key={i} initial={{ opacity: 0, y: 12, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} className={`w-fit max-w-[82%] break-words rounded-2xl px-3.5 py-2.5 ${who === "me" ? "ml-auto rounded-br-md bg-[#B7F63B] text-[#080908]" : "rounded-bl-md bg-(--card)"}`}>{t}</Motion.p>)}
        {typing && <p className="flex w-fit gap-1 rounded-2xl bg-(--card) px-4 py-3.5" aria-hidden="true">{[0, 1, 2].map((d) => <Motion.span key={d} animate={{ y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 0.7, delay: d * 0.14 }} className="size-1.5 rounded-full bg-(--mut)" />)}</p>}
      </div>
      <div className="flex-none px-4 pb-2">
        <div className="noscroll flex gap-2 overflow-x-auto pb-2">{app.chat.map(([q]) => <button key={q} type="button" onClick={() => send(q)} className="flex-none rounded-full border border-(--line) px-3 py-1.5 text-[11.5px] font-semibold">{q}</button>)}</div>
        <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex items-center gap-2 rounded-full bg-(--card) p-1 pl-4 text-[13px]"><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message" aria-label="Type a message" className="h-9 w-full min-w-0 bg-transparent outline-none! placeholder:text-(--mut)" /><button type="submit" aria-label="Send" className="grid size-9 flex-none place-items-center rounded-full bg-[#B7F63B] text-[#080908]"><Send size={15} /></button></form>
      </div>
    </>
  );
}

function Switch({ icon: Icon, label, on, onClick }) {
  return <button type="button" role="switch" aria-checked={on} onClick={onClick} className="flex w-full items-center gap-3 py-2.5 text-[13px] font-semibold"><Ico of={Icon} size={17} />{label}<span className={`ml-auto flex h-6 w-11 rounded-full p-0.5 ${on ? "justify-end bg-[#B7F63B]" : "bg-(--mut)"}`}><Motion.span layout className="size-5 rounded-full bg-[#080908]" /></span></button>;
}

export function Profile({ app, name, light, onLight, alerts, onAlerts, likes, onOpen }) {
  const saved = app.items.filter((it) => likes.includes(it.n));
  return (
    <div className={scroll}>
      <div className="flex flex-col items-center pt-3"><span className="ph-art grid size-18 place-items-center rounded-full text-2xl font-extrabold">You</span><p className="mt-2 text-[16px] font-bold">Hello there</p><p className="max-w-full truncate text-[12px] text-(--mut)">Member of {name}</p></div>
      <div className="mt-4 divide-y divide-(--line) rounded-3xl bg-(--card) px-4 py-1"><Switch icon={Moon} label="Dark mode" on={!light} onClick={onLight} /><Switch icon={Bell} label="Notifications" on={alerts} onClick={onAlerts} /></div>
      <p className="mt-4 text-[14px] font-bold">Saved</p>
      {!saved.length && <p className="mt-1 text-[12px] text-(--mut)">Tap a heart and it lands here.</p>}
      <AnimatePresence>{saved.map((it) => <Motion.button key={it.n} type="button" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} onClick={() => onOpen(it)} className="mt-2 flex w-full items-center gap-3 rounded-2xl bg-(--card) p-2 text-left text-[13px] font-semibold"><span className="ph-art alt grid size-10 place-items-center rounded-xl"><it.icon size={19} /></span>{it.n}</Motion.button>)}</AnimatePresence>
    </div>
  );
}
