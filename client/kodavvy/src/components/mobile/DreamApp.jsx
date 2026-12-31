import { useEffect, useImperativeHandle, useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { Check, CircleUserRound, House, MessageCircle, Zap } from "lucide-react";
import Phone from "./Phone";
import Ico from "./Ico";
import { CallScreen, ConnectSheet, Launcher, PaySheet, Penalty } from "./AppExtras";
import { Chat, Detail, Home, Orders, Profile } from "./AppScreens";
import { useTimers } from "./usePhone";

const tabs = [["home", "Home", House], ["orders", "Activity", Zap], ["chat", "Chat", MessageCircle], ["me", "Profile", CircleUserRound]];

/* A phone with a sample app that really works. A new app starts fresh.
   ref gives: push(), connect(), pay(), home() */
export default function DreamApp(props) {
  return <Running key={props.app.id} {...props} />;
}

function Running({ app, name: typed, platform = "ios", light: lightProp = false, onLight, start = "app", className, ref }) {
  const name = typed?.trim() || app.name;
  const [stage, setStage] = useState(start); // launcher | splash | app
  const [tab, setTab] = useState("home");
  const [item, setItem] = useState(null);
  const [game, setGame] = useState(false);
  const [sheet, setSheet] = useState(null); // { pay } | { connect } | { call }
  const [order, setOrder] = useState(null);
  const [likes, setLikes] = useState([]);
  const [log, setLog] = useState([["app", `Welcome! ${app.hello}`]]);
  const [alerts, setAlerts] = useState(true);
  const [toast, setToast] = useState(null);
  const [island, setIsland] = useState("");
  const [own, setOwn] = useState(lightProp);
  const later = useTimers();
  const light = onLight ? lightProp : own;
  const flip = onLight ?? (() => setOwn((v) => !v));
  const ios = platform === "ios";

  const notify = (text, force) => {
    if (!alerts && !force) return;
    const id = Math.random();
    setToast({ id, text });
    later(() => setToast((t) => (t?.id === id ? null : t)), 3200);
  };
  const open = (it) => { setGame(false); setItem(it); };
  const goTab = (t) => { setGame(false); setItem(null); setTab(t); };
  const banner = () => (app.game ? setGame(true) : open(app.items[0]));
  const like = (n) => setLikes((l) => (l.includes(n) ? l.filter((x) => x !== n) : [...l, n]));
  const back = () => { if (sheet) setSheet(null); else if (item || game) { setItem(null); setGame(false); } else setTab("home"); };
  const launch = () => { setStage("splash"); later(() => setStage("app"), 950); };
  const paid = () => { setOrder({ ...sheet.pay, stage: 0 }); setSheet(null); goTab("orders"); setIsland(""); notify(app.stages[0]); };

  useImperativeHandle(ref, () => ({
    push: () => { setStage("app"); notify(`${app.banner[0]}: ${app.banner[1]}`, true); },
    connect: () => { setStage("app"); setSheet({ connect: true }); },
    pay: () => { setStage("app"); setSheet({ pay: { item: app.items[0], total: app.items[0].p, pick: app.opt.type === "chips" ? app.opt.list[0] : "", seats: 1 } }); },
    home: () => { setSheet(null); setStage("launcher"); },
  }));

  /* The order moves on by itself, whatever screen is open */
  useEffect(() => {
    if (!order || order.stage > 2) return;
    const id = setTimeout(() => { setOrder((o) => ({ ...o, stage: o.stage + 1 })); notify(app.stages[order.stage + 1]); }, 3800);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [order?.stage, order?.item]);

  const view = game ? "game" : item ? item.n : tab;
  return (
    <Phone platform={platform} light={light && stage === "app"} island={island} className={className}
      onHome={() => (stage === "app" ? (setSheet(null), setIsland(""), setStage("launcher")) : stage === "launcher" && launch())} onBack={back}>
      {stage === "launcher" && <Launcher app={app} name={name} platform={platform} onOpen={launch} />}
      {stage === "splash" && (
        <Motion.div initial={{ scale: 0.2, opacity: 0, borderRadius: 80 }} animate={{ scale: 1, opacity: 1, borderRadius: 0 }} transition={{ duration: 0.35 }} className="ph-art absolute inset-0 -top-10 grid place-items-center">
          <Motion.div initial={{ scale: 0.6 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }} className="max-w-full px-4 text-center"><Ico of={app.icon} size={74} className="mx-auto" /><p className="mt-3 truncate text-2xl font-extrabold">{name}</p></Motion.div>
        </Motion.div>
      )}
      {stage === "app" && (
        <>
          <AnimatePresence mode="wait" initial={false}>
            <Motion.div key={view} initial={{ opacity: 0, x: item ? 40 : 0, y: item ? 0 : 10 }} animate={{ opacity: 1, x: 0, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }} className="flex min-h-0 flex-1 flex-col">
              {game ? <Penalty onBack={() => setGame(false)} />
                : item ? <Detail app={app} item={item} liked={likes.includes(item.n)} onLike={() => like(item.n)} onBack={() => setItem(null)} onPay={(pay) => setSheet({ pay })} />
                : tab === "home" ? <Home app={app} name={name} likes={likes} onLike={like} onOpen={open} onBanner={banner} onBell={() => notify(`${app.banner[0]}: ${app.banner[1]}`, true)} />
                : tab === "orders" ? <Orders app={app} order={order} onExplore={() => goTab("home")} onTime={(pick) => { setOrder((o) => ({ ...o, pick })); notify(`Changed to ${pick}`); }} />
                : tab === "chat" ? <Chat app={app} name={name} log={log} setLog={setLog} onCall={() => setSheet({ call: true })} />
                : <Profile app={app} name={name} light={light} onLight={flip} alerts={alerts} onAlerts={() => setAlerts((a) => !a)} likes={likes} onOpen={open} />}
            </Motion.div>
          </AnimatePresence>
          <nav aria-label="App tabs" className="flex flex-none justify-around border-t border-(--line) px-2 pt-1.5">
            {tabs.map(([id, label, Icon]) => {
              const on = tab === id && !item && !game;
              return (
                <button key={id} type="button" aria-current={on ? "page" : undefined} onClick={() => goTab(id)} className={`relative flex w-15 flex-col items-center gap-0.5 py-1 text-[11px] font-semibold ${on ? "text-(--tx)" : "text-(--mut)"}`}>
                  <span className={`grid h-7 place-items-center ${on ? `bg-[#B7F63B] text-[#080908] ${ios ? "w-7 rounded-[0.65rem]" : "w-13 rounded-full"}` : "w-7"}`}><Ico of={Icon} size={17} /></span>{label}
                  {id === "orders" && order && order.stage < 3 && <span className="absolute right-3 top-1 size-2 rounded-full bg-[#B7F63B] ring-2 ring-(--bg)" />}
                </button>
              );
            })}
          </nav>
          <AnimatePresence>
            {sheet?.pay && <PaySheet key="pay" order={sheet.pay} onClose={() => { setSheet(null); setIsland(""); }} onPaid={paid} onBusy={setIsland} />}
            {sheet?.connect && <ConnectSheet key="connect" onClose={() => { setSheet(null); setIsland(""); }} onReady={() => setIsland("✓ Connected")} />}
            {sheet?.call && <CallScreen key="call" app={app} title={name} onEnd={() => setSheet(null)} />}
          </AnimatePresence>
        </>
      )}
      <AnimatePresence>
        {toast && (
          <Motion.button key={toast.id} type="button" role="status" onClick={() => { setToast(null); if (order) goTab("orders"); }}
            initial={{ y: -90, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -90, opacity: 0 }} transition={{ type: "spring", stiffness: 340, damping: 26 }}
            className={`absolute inset-x-2.5 top-1 z-50 flex items-center gap-3 bg-white p-2.5 text-left text-[#080908] shadow-2xl ring-1 ring-black/10 ${ios ? "rounded-[1.4rem]" : "rounded-2xl"}`}>
            <span className="ph-art grid size-9 flex-none place-items-center rounded-xl"><Ico of={app.icon} size={18} /></span>
            <span className="min-w-0 flex-1"><span className="block truncate text-[12.5px] font-bold">{name}</span><span className="block text-[12px] leading-tight text-[#5c6057]">{toast.text}</span></span><Check size={15} className="flex-none" />
          </Motion.button>
        )}
      </AnimatePresence>
    </Phone>
  );
}
