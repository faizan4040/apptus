import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  Banknote, BedDouble, Calculator, Camera, Check, Cloud, CreditCard, DoorOpen, Images, KeyRound, LoaderCircle, Mail, MapPin,
  MessageSquareText, Music, PhoneCall, PhoneOff, Settings, Smartphone, Sofa, Trees, Volleyball, X,
} from "lucide-react";
import { rupee } from "../../data/mobileApps";
import { useTimers } from "./usePhone";
import Ico from "./Ico";

/* Slides up from the bottom of the phone */
function Sheet({ title, onClose, children }) {
  return (
    <Motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex items-end bg-black/60">
      <Motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 320, damping: 32 }}
        className="w-full rounded-t-[1.8rem] bg-(--card) p-4 pb-5">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-[15px] font-bold">{title}</p>
          <button type="button" aria-label="Close" onClick={onClose} className="grid size-8 place-items-center rounded-full bg-(--bg)"><X size={15} /></button>
        </div>
        {children}
      </Motion.div>
    </Motion.div>
  );
}

const ways = [["UPI", Smartphone], ["Card", CreditCard], ["Cash", Banknote]];

export function PaySheet({ order, onClose, onPaid, onBusy }) {
  const [way, setWay] = useState("UPI");
  const [step, setStep] = useState("choose");
  const later = useTimers();
  const pay = () => {
    setStep("busy");
    onBusy("Paying…");
    later(() => { setStep("done"); onBusy("✓ Paid"); }, 1200);
    later(() => onPaid(), 2400);
  };
  return (
    <Sheet title={step === "done" ? "Payment done" : "Checkout"} onClose={onClose}>
      {step === "choose" && (
        <>
          <div className="flex justify-between text-[13px]"><span className="text-(--mut)">{order.item.n}</span><b>{rupee(order.total)}</b></div>
          <div className="my-4 grid grid-cols-3 gap-2">
            {ways.map(([label, Icon]) => (
              <button key={label} type="button" aria-pressed={way === label} onClick={() => setWay(label)}
                className={`flex flex-col items-center gap-1.5 rounded-2xl py-3 text-[12px] font-semibold ${way === label ? "bg-[#B7F63B] text-[#080908]" : "bg-(--bg)"}`}>
                <Ico of={Icon} size={18} />{label}
              </button>
            ))}
          </div>
          <button type="button" onClick={pay} className="w-full rounded-full bg-[#B7F63B] py-3 text-[14px] font-bold text-[#080908]">Pay {rupee(order.total)}</button>
          <p className="mt-2 text-center text-[11px] text-(--mut)">Demo payment, no real money</p>
        </>
      )}
      {step !== "choose" && (
        <div className="grid h-44 place-items-center text-center" role="status">
          <div>
            {step === "busy"
              ? <LoaderCircle size={52} className="mx-auto animate-spin text-(--acc)" />
              : <Motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14 }} className="mx-auto grid size-18 place-items-center rounded-full bg-[#B7F63B] text-[#080908]"><Check size={38} strokeWidth={3} /></Motion.span>}
            <p className="mt-4 text-[14px] font-semibold">{step === "busy" ? `Paying with ${way}` : `${rupee(order.total)} received`}</p>
          </div>
        </div>
      )}
    </Sheet>
  );
}

const services = [["Maps", MapPin], ["Payments", CreditCard], ["Login", KeyRound], ["Cloud", Cloud]];

export function ConnectSheet({ onClose, onReady }) {
  const [done, setDone] = useState(0);
  const later = useTimers();
  useEffect(() => {
    if (done === services.length) { onReady(); return; }
    later(() => setDone((d) => Math.min(services.length, d + 1)), 650);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done]);
  return (
    <Sheet title="Connecting APIs" onClose={onClose}>
      <ul className="space-y-2">
        {services.map(([label, Icon], i) => (
          <li key={label} className="flex items-center gap-3 rounded-2xl bg-(--bg) p-2.5 text-[13px] font-semibold">
            <span className="ph-art alt grid size-9 place-items-center rounded-xl"><Ico of={Icon} size={17} /></span>
            <span className="flex-1">{label}</span>
            {i < done ? <Motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="grid size-6 place-items-center rounded-full bg-[#B7F63B] text-[#080908]"><Check size={14} strokeWidth={3} /></Motion.span>
              : <LoaderCircle size={18} className={`text-(--mut) ${i === done ? "animate-spin" : "opacity-40"}`} />}
          </li>
        ))}
      </ul>
      <button type="button" onClick={onClose} className="mt-3 w-full rounded-full bg-[#B7F63B] py-2.5 text-[13px] font-bold text-[#080908]">{done === services.length ? "All connected" : "Please wait…"}</button>
    </Sheet>
  );
}

export function CallScreen({ app, title, onEnd }) {
  const [secs, setSecs] = useState(-2);
  useEffect(() => { const id = setInterval(() => setSecs((s) => s + 1), 1000); return () => clearInterval(id); }, []);
  return (
    <Motion.div initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "tween", duration: 0.3 }}
      className="absolute inset-0 z-30 flex flex-col items-center justify-between bg-[#131512] py-12 text-white">
      <div className="text-center">
        <p className="text-lg font-bold">{title}</p>
        <p className="text-[13px] text-[#A3A3A3]">{secs < 0 ? "Ringing…" : `00:${String(secs % 60).padStart(2, "0")} · demo call`}</p>
      </div>
      <span className="ping ph-art relative grid size-28 place-items-center rounded-full"><Ico of={app.icon} size={48} /></span>
      <button type="button" aria-label="End call" onClick={onEnd} className="grid size-14 place-items-center rounded-full bg-white text-[#080908]"><PhoneOff size={22} /></button>
    </Motion.div>
  );
}

/* Five penalties. The keeper really guesses, the score is the visitor's own */
const zones = [[18, 26], [50, 26], [82, 26], [18, 66], [50, 66], [82, 66]];

const guess = (n) => Math.floor(Math.random() * n);

export function Penalty({ onBack }) {
  const [shot, setShot] = useState(null);
  const [score, setScore] = useState([]);
  const later = useTimers();
  const over = score.length === 5;
  const goals = score.filter(Boolean).length;
  const kick = (i) => {
    if (shot || over) return;
    const keeper = guess(zones.length);
    setShot({ i, keeper });
    later(() => setScore((s) => [...s, keeper !== i]), 550);
    later(() => setShot(null), 1300);
  };
  const landed = shot && score.length && shot;
  return (
    <div className="flex min-h-0 flex-1 flex-col p-4">
      <div className="flex items-center justify-between">
        <button type="button" onClick={onBack} className="rounded-full bg-(--card) px-3.5 py-2 text-[12px] font-semibold">Back</button>
        <p className="text-[14px] font-bold" role="status">Goals {goals}</p>
      </div>
      <div className="mt-3 flex justify-center gap-2">
        {[0, 1, 2, 3, 4].map((n) => <span key={n} className={`grid size-6 place-items-center rounded-full text-[11px] ${score[n] === undefined ? "bg-(--card)" : score[n] ? "bg-[#B7F63B] text-[#080908]" : "bg-(--mut) text-(--bg)"}`}>{score[n] === undefined ? "" : score[n] ? "✓" : "✕"}</span>)}
      </div>
      <div className="relative mt-4 min-h-64 flex-1 overflow-hidden rounded-3xl bg-linear-to-b from-[#262b21] from-55% to-[#86bd1c] to-55%">
        <div className="absolute inset-x-4 top-6 h-[46%] border-4 border-b-0 border-white" style={{ backgroundImage: "linear-gradient(#ffffff22 1px,transparent 1px),linear-gradient(90deg,#ffffff22 1px,transparent 1px)", backgroundSize: "14px 14px" }}>
          {zones.map(([x, y], i) => (
            <button key={i} type="button" aria-label={`Shoot ${["top left", "top middle", "top right", "bottom left", "bottom middle", "bottom right"][i]}`} onClick={() => kick(i)}
              className="absolute grid size-13 -translate-1/2 place-items-center rounded-full border border-dashed border-white/45 hover:bg-white/15" style={{ left: `${x}%`, top: `${y}%` }} />
          ))}
          <Motion.div className="pointer-events-none absolute text-[44px] leading-none" initial={false}
            animate={shot ? { left: `${zones[shot.keeper][0]}%`, top: `${zones[shot.keeper][1]}%`, rotate: (zones[shot.keeper][0] - 50) * 1.4 } : { left: "50%", top: "72%", rotate: 0 }}
            transition={{ duration: 0.4 }} style={{ x: "-50%", y: "-50%" }}>
            <Keeper />
          </Motion.div>
        </div>
        <Motion.span className="pointer-events-none absolute z-10 text-white" initial={false}
          animate={shot ? { left: `${8 + zones[shot.i][0] * 0.84}%`, top: `${9 + zones[shot.i][1] * 0.46}%`, scale: 0.65, rotate: 420 } : { left: "50%", top: "84%", scale: 1.3, rotate: 0 }}
          transition={{ duration: shot ? 0.45 : 0.25 }} style={{ x: "-50%", y: "-50%" }}><Volleyball size={34} className="rounded-full bg-[#080908]" /></Motion.span>
        <AnimatePresence>
          {landed && <Motion.p key={score.length} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1, transition: { delay: 0.45 } }} exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-x-0 top-[62%] text-center text-2xl font-extrabold text-[#080908]">{shot.i === shot.keeper ? "Saved!" : "GOAL!"}</Motion.p>}
        </AnimatePresence>
        {over && !shot && (
          <div className="absolute inset-0 z-20 grid place-items-center bg-black/70 text-center text-white">
            <div><p className="text-3xl font-extrabold text-[#B7F63B]">{goals} / 5</p><p className="mt-1 text-[13px]">{goals > 3 ? "What a striker!" : goals > 1 ? "Good shooting" : "The keeper was lucky"}</p>
              <button type="button" onClick={() => setScore([])} className="mt-4 rounded-full bg-[#B7F63B] px-6 py-2.5 text-[13px] font-bold text-[#080908]">Play again</button></div>
          </div>
        )}
      </div>
      <p className="mt-3 text-center text-[12px] text-(--mut)">Tap a circle to shoot</p>
    </div>
  );
}

const Keeper = () => (
  <svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true">
    <g stroke="#B7F63B" strokeWidth="7" strokeLinecap="round"><path d="M27 24 10 10M27 24 44 10M27 36 19 50M27 36 35 50" /></g>
    <rect x="19" y="18" width="16" height="22" rx="7" fill="#B7F63B" /><circle cx="27" cy="11" r="6.5" fill="#fff" />
  </svg>
);

/* Drag to look around the inside of a home */
const walls = [["Living room", Sofa], ["Garden view", Trees], ["Bedroom", BedDouble], ["Front door", DoorOpen]];

export function Tour() {
  const [angle, setAngle] = useState(0);
  const from = useRef(null);
  return (
    <div role="slider" tabIndex={0} aria-label="Look around the home" aria-valuemin={0} aria-valuemax={360} aria-valuenow={((Math.round(angle) % 360) + 360) % 360}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") setAngle((a) => a - 15); if (e.key === "ArrowRight") setAngle((a) => a + 15); }}
      onPointerDown={(e) => { from.current = [e.clientX, angle]; e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={(e) => { if (from.current) setAngle(from.current[1] - (e.clientX - from.current[0]) * 0.5); }}
      onPointerUp={() => { from.current = null; }} onPointerCancel={() => { from.current = null; }}
      className="relative h-40 w-full cursor-grab touch-none select-none overflow-hidden rounded-3xl bg-[#080908] active:cursor-grabbing" style={{ perspective: 150 }}>
      <div className="absolute inset-0" style={{ transformStyle: "preserve-3d", transform: `translateZ(90px) rotateY(${angle}deg)` }}>
        {walls.map(([label, Icon], i) => (
          <div key={label} className={`ph-art ${i % 2 ? "alt" : ""} absolute left-1/2 top-0 flex h-full w-60 flex-col items-center justify-center gap-1 border-x-2 border-black/30`}
            style={{ marginLeft: -120, transform: `rotateY(${i * 90}deg) translateZ(-120px)`, backfaceVisibility: "hidden" }}>
            <Ico of={Icon} size={46} /><span className="text-[11px] font-bold">{label}</span>
          </div>
        ))}
      </div>
      <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-black/70 px-3 py-1 text-[11px] font-semibold text-white">Drag to look around</span>
    </div>
  );
}

const others = [[Mail, "Mail"], [Images, "Photos"], [Camera, "Camera"], [MapPin, "Maps"], [Music, "Music"], [Calculator, "Calculator"], [Settings, "Settings"]];

export function Launcher({ app, name, platform, onOpen }) {
  const shape = platform === "ios" ? "rounded-[1.1rem]" : "rounded-full";
  return (
    <div className="absolute inset-0 -top-10 flex flex-col bg-[radial-gradient(circle_at_80%_10%,rgba(183,246,59,.55),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(183,246,59,.28),transparent_45%),#131512] px-5 pb-3 pt-16 text-white">
      <div className="grid grid-cols-4 gap-x-3 gap-y-5">
        <Motion.button type="button" onClick={onOpen} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.15 }} className="min-w-0 text-center" aria-label={`Open ${name}`}>
          <span className={`ping ph-art relative mx-auto grid size-13 place-items-center ${shape}`}><Ico of={app.icon} size={26} /></span>
          <span className="mt-1.5 block truncate text-[11px] font-semibold">{name}</span>
        </Motion.button>
        {others.map(([Icon, label]) => (
          <span key={label} className="min-w-0 text-center opacity-75">
            <span className={`mx-auto grid size-13 place-items-center bg-[#2b2f28] ${shape}`}><Ico of={Icon} size={22} /></span>
            <span className="mt-1.5 block truncate text-[11px]">{label}</span>
          </span>
        ))}
      </div>
      <p className="mt-8 self-center rounded-full bg-black/50 px-4 py-2 text-[12px] font-semibold">Tap your app to open it</p>
      <div className="mt-auto flex justify-around rounded-[1.6rem] bg-white/10 p-3">
        {[PhoneCall, MessageSquareText, Camera, Music].map((Icon, i) => <span key={i} className={`grid size-11 place-items-center bg-[#2b2f28] ${shape}`}><Ico of={Icon} size={19} /></span>)}
      </div>
    </div>
  );
}
