import { useRef, useState } from "react";
import { Check, Heart, Minus, Plus } from "lucide-react";
import { useTimers } from "../mobile/usePhone";
import { count, emi, money, nextDays, randomSpot } from "./siteTools";

const Title = ({ children, note }) => <div className="mb-4"><p className="text-xl font-extrabold">{children}</p>{note && <p className="s-mut text-xs">{note}</p>}</div>;

function Done({ title, lines, again, onAgain }) {
  return (
    <div className="mx-auto max-w-sm text-center">
      <span className="s-btn mx-auto grid size-16 place-items-center"><Check size={30} /></span>
      <p className="mt-4 text-xl font-extrabold">{title}</p>
      <div className="s-card mt-4 grid gap-1 p-4 text-sm">{lines.map((l) => <span key={l}>{l}</span>)}</div>
      <p className="s-mut mt-3 text-xs">This is a demo: nothing was booked or paid.</p>
      <button type="button" onClick={onAgain} className="s-btn mt-4 px-5 py-2.5 text-sm">{again}</button>
    </div>
  );
}

function Cart({ site, visit }) {
  const cart = visit.mem.cart || {};
  const add = (i, by) => visit.keep((m) => ({ cart: { ...m.cart, [i]: Math.max(0, Math.min(9, (m.cart?.[i] || 0) + by)) } }));
  const total = site.items.reduce((sum, item, i) => sum + item[2] * (cart[i] || 0), 0);
  if (visit.mem.done) return <Done title="Order placed!" lines={[visit.mem.done]} again="Order again" onAgain={() => visit.keep({ done: false })} />;
  return (
    <>
      <Title>{site.tab === "Menu" ? "Today's menu" : "New in the shop"}</Title>
      <div className="grid gap-3 @md:grid-cols-2">
        {site.items.map(([title, desc, price, art], i) => (
          <div key={title} className="s-card flex items-center gap-3 p-3">
            <span className="text-4xl">{art}</span>
            <div className="min-w-0 flex-1"><b className="block text-sm leading-snug">{title}</b><span className="s-mut block text-xs">{desc}</span><b className="text-sm">{money(price)}</b></div>
            {cart[i] ? (
              <span className="flex items-center gap-1.5 text-sm font-bold"><button type="button" aria-label={`One ${title} less`} onClick={() => add(i, -1)} className="s-btn grid size-7 place-items-center"><Minus size={13} /></button><span className="w-4 text-center">{cart[i]}</span><button type="button" aria-label={`One ${title} more`} onClick={() => add(i, 1)} className="s-btn grid size-7 place-items-center"><Plus size={13} /></button></span>
            ) : <button type="button" aria-label={`Add ${title}`} onClick={() => add(i, 1)} className="s-btn px-3.5 py-1.5 text-xs">Add</button>}
          </div>
        ))}
      </div>
      <button type="button" disabled={!total} onClick={() => visit.keep({ done: `${count(cart)} item${count(cart) > 1 ? "s" : ""} · ${money(total)}`, cart: {} })} className="s-btn sticky bottom-0 mt-4 w-full py-3 text-sm">{total ? `Place order · ${money(total)}` : "Your cart is empty"}</button>
    </>
  );
}

function Booking({ site, visit }) {
  const [days] = useState(() => nextDays(5));
  const { pick = 0, day = 0, time = "", done } = visit.mem;
  const chip = (on) => `px-3.5 py-2 text-xs font-semibold ${on ? "s-btn" : "s-card !rounded-full"}`;
  if (done) return <Done title="You are booked!" lines={[site.items[pick][0], `${days[day].day}, ${days[day].date} at ${time}`]} again="Book another" onAgain={() => visit.keep({ done: false, time: "" })} />;
  return (
    <>
      <Title note="Times shown are examples">{site.cta}</Title>
      <div className="flex flex-wrap gap-2">{site.items.map(([t], i) => <button key={t} type="button" aria-pressed={pick === i} onClick={() => visit.keep({ pick: i })} className={chip(pick === i)}>{t}</button>)}</div>
      <div className="mt-4 grid grid-cols-5 gap-2">{days.map((d, i) => <button key={d.date} type="button" aria-pressed={day === i} onClick={() => visit.keep({ day: i })} className={`rounded-2xl py-2.5 text-center text-xs ${day === i ? "s-btn !rounded-2xl" : "s-card"}`}><b className="block text-sm">{d.day}</b>{d.date}</button>)}</div>
      <div className="mt-4 grid grid-cols-3 gap-2 @2xl:grid-cols-6">{["10:00", "11:30", "13:00", "15:00", "16:30", "18:00"].map((t) => <button key={t} type="button" aria-pressed={time === t} onClick={() => visit.keep({ time: t })} className={chip(time === t)}>{t}</button>)}</div>
      <button type="button" disabled={!time} onClick={() => visit.keep({ done: true })} className="s-btn mt-5 w-full py-3 text-sm">{time ? `Book ${days[day].day}, ${time}` : "Choose a time"}</button>
    </>
  );
}

const taken = new Set(["A3", "A4", "B6", "C1", "C2", "D5", "E7", "E8"]);
const priceOf = (seat) => ({ A: 1500, B: 1500, C: 900, D: 900, E: 500 })[seat[0]];

function Seats({ site, visit }) {
  const { seats = [], pick = 0, done } = visit.mem;
  const total = seats.reduce((a, s) => a + priceOf(s), 0);
  const flip = (s) => visit.keep({ seats: seats.includes(s) ? seats.filter((x) => x !== s) : [...seats, s].sort() });
  if (done) return <Done title="See you there!" lines={[site.items[pick][0], `Seat ${seats.join(", ")}`, money(total)]} again="Choose again" onAgain={() => visit.keep({ done: false, seats: [] })} />;
  return (
    <div className="mx-auto max-w-md">
      <Title note={site.items[pick][0]}>Pick your seats</Title>
      <div className="mx-auto mb-4 w-4/5 rounded-b-[50%] py-1.5 text-center text-xs font-bold" style={{ background: "var(--btn)", color: "var(--btx)" }}>STAGE</div>
      {["A", "B", "C", "D", "E"].map((row) => (
        <div key={row} className="mb-1.5 flex items-center justify-center gap-1.5">
          <span className="s-mut w-4 text-xs font-bold">{row}</span>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
            const s = row + n;
            const on = seats.includes(s);
            return <button key={s} type="button" disabled={taken.has(s)} aria-pressed={on} aria-label={`Seat ${s}${taken.has(s) ? ", taken" : `, ${money(priceOf(s))}`}`} onClick={() => flip(s)} className={`grid aspect-square w-[9%] place-items-center rounded-b-lg rounded-t-md text-[10px] font-bold ${n === 4 ? "mr-2" : ""} ${on ? "s-btn !rounded-b-lg !rounded-t-md" : taken.has(s) ? "opacity-25" : ""}`} style={on ? undefined : { background: "var(--card)", border: "1px solid var(--line)" }}>{taken.has(s) ? "×" : n}</button>;
          })}
        </div>
      ))}
      <p className="s-mut mt-3 text-center text-xs">A–B ₹1,500 · C–D ₹900 · E ₹500 · × is taken</p>
      <button type="button" disabled={!total} onClick={() => visit.keep({ done: true })} className="s-btn mt-3 w-full py-3 text-sm">{total ? `Get ${seats.length} ticket${seats.length > 1 ? "s" : ""} · ${money(total)}` : "Tap a seat"}</button>
    </div>
  );
}

const spots = [[14, 26], [50, 20], [86, 26], [14, 68], [50, 72], [86, 68]];
const spotNames = ["top left", "top middle", "top right", "bottom left", "bottom middle", "bottom right"];

function Penalty({ visit }) {
  const { shots = [] } = visit.mem;
  const [shot, setShot] = useState(null);
  const later = useTimers();
  const goals = shots.filter(Boolean).length;
  const over = shots.length === 5;
  const kick = (i) => {
    const keeper = randomSpot(6);
    setShot({ ball: i, keeper });
    later(() => visit.keep((m) => ({ shots: [...(m.shots || []), keeper !== i] })), 450);
    later(() => setShot(null), 1300);
  };
  const [bx, by] = shot ? spots[shot.ball] : [50, 122];
  const [kx, ky] = shot ? spots[shot.keeper] : [50, 60];
  return (
    <div className="mx-auto max-w-md text-center">
      <Title note={over ? "Good game!" : "Tap where you want to shoot"}>{over ? `You scored ${goals} of 5` : shot && shots.length && shot.ball !== undefined ? (shot.ball === shot.keeper ? "Saved!" : "Goooal!") : `Shot ${shots.length + 1} of 5`}</Title>
      <div className="relative mx-auto mb-16 h-44 rounded-t-xl border-[6px] border-b-0" style={{ borderColor: "var(--tx)", backgroundImage: "linear-gradient(var(--line) 1px,transparent 1px),linear-gradient(90deg,var(--line) 1px,transparent 1px)", backgroundSize: "16px 16px" }}>
        <span aria-hidden="true" className="absolute -translate-x-1/2 -translate-y-1/2 text-5xl transition-all duration-300" style={{ left: `${kx}%`, top: `${ky}%`, rotate: shot ? `${(kx - 50) * 1.2}deg` : "0deg" }}>🧤</span>
        {!over && spots.map(([x, y], i) => <button key={i} type="button" aria-label={`Shoot ${spotNames[i]}`} disabled={!!shot} onClick={() => kick(i)} className="absolute size-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed opacity-50 hover:opacity-100 disabled:opacity-0" style={{ left: `${x}%`, top: `${y}%`, borderColor: "var(--tx)" }} />)}
        <span aria-hidden="true" className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-4xl transition-all duration-[400ms] ease-out" style={{ left: `${bx}%`, top: `${by}%`, scale: shot ? ".7" : "1", rotate: shot ? "540deg" : "0deg" }}>⚽</span>
      </div>
      <div className="flex items-center justify-center gap-2">{[0, 1, 2, 3, 4].map((i) => <span key={i} className={`grid size-8 place-items-center rounded-full text-sm font-bold ${shots[i] ? "s-btn" : "s-card !rounded-full"}`}>{shots[i] === undefined ? "" : shots[i] ? "✓" : "×"}</span>)}</div>
      {over && <button type="button" onClick={() => visit.keep({ shots: [] })} className="s-btn mt-4 px-6 py-2.5 text-sm">Play again</button>}
    </div>
  );
}

const rooms = {
  Living: ["🛋️", "🖼️", "📺", "🪴"],
  Kitchen: ["🍳", "🧊", "🍽️", "🪟"],
  Bedroom: ["🛏️", "🪞", "🧸", "🚪"],
};
const walls = ["#B7F63B", "#e9ebe4", "#cfe39a", "#d5d8cf"];

function Tour({ visit }) {
  const [turn, setTurn] = useState(20);
  const drag = useRef(null);
  const { room = "Living", price = 60, years = 20 } = visit.mem;
  const nudge = (by) => setTurn((t) => t + by);
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><p className="text-xl font-extrabold">Look around</p><div className="flex gap-1.5">{Object.keys(rooms).map((r) => <button key={r} type="button" aria-pressed={room === r} onClick={() => visit.keep({ room: r })} className={`px-3 py-1.5 text-xs font-semibold ${room === r ? "s-btn" : "s-card !rounded-full"}`}>{r}</button>)}</div></div>
      <div
        className="room relative h-52 overflow-hidden rounded-3xl bg-[#5c6057]" role="group" tabIndex={0} aria-label={`${room} room. Drag, or use the arrow keys, to look around`}
        onKeyDown={(e) => { if (e.key === "ArrowLeft") nudge(-15); if (e.key === "ArrowRight") nudge(15); }}
        onPointerDown={(e) => { drag.current = { x: e.clientX, turn }; e.currentTarget.setPointerCapture(e.pointerId); }}
        onPointerMove={(e) => { if (drag.current) setTurn(drag.current.turn - (e.clientX - drag.current.x) * 0.35); }}
        onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
      >
        <div className="room-in" style={{ transform: `translateZ(330px) rotateY(${turn}deg)` }}>
          {rooms[room].map((art, i) => <div key={i} className="wall text-[110px]" style={{ background: `linear-gradient(${walls[i]}, ${walls[i]} 82%, #8b9180 82%)`, transform: `rotateY(${i * 90}deg) translateZ(-219px)` }}>{art}</div>)}
          <div className="absolute" style={{ width: 440, height: 440, left: -220, top: -220, background: "repeating-linear-gradient(90deg,#3a4034 0 38px,#444b3d 38px 40px)", transform: "translateY(129px) rotateX(90deg)" }} />
          <div className="absolute" style={{ width: 440, height: 440, left: -220, top: -220, background: "#fff", transform: "translateY(-129px) rotateX(90deg)" }} />
        </div>
        <span className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#080908]/80 px-3 py-1 text-xs font-semibold text-white">↔ Drag to look around</span>
      </div>
      <div className="s-card mt-3 grid gap-3 p-4 text-sm @md:grid-cols-[1fr_1fr_auto] @md:items-center">
        <label>Loan: <b>₹{price} lakh</b><input type="range" min="10" max="200" step="5" value={price} onChange={(e) => visit.keep({ price: +e.target.value })} className="block w-full" /></label>
        <label>Time: <b>{years} years</b><input type="range" min="5" max="30" value={years} onChange={(e) => visit.keep({ years: +e.target.value })} className="block w-full" /></label>
        <p><span className="s-mut block text-xs">EMI at 8.5% (example)</span><b className="text-lg">{money(emi(price * 100000, years, 8.5))}</b></p>
      </div>
    </>
  );
}

const firstPosts = [{ id: 1, by: "Circle team", text: "Welcome! Say hello to everyone 👋" }, { id: 2, by: "Circle team", text: "What are you building this week?" }];

function Feed({ visit }) {
  const { posts = firstPosts, liked = {} } = visit.mem;
  const [text, setText] = useState("");
  const send = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    visit.keep({ posts: [{ id: posts.length + 1, by: "You", text: text.trim() }, ...posts] });
    setText("");
  };
  return (
    <div className="mx-auto max-w-lg">
      <Title>Feed</Title>
      <form onSubmit={send} className="mb-4 flex gap-2"><input aria-label="Demo post" placeholder="Share something…" value={text} maxLength={100} onChange={(e) => setText(e.target.value)} className="s-in flex-1 px-4 py-2.5 text-sm" /><button className="s-btn px-5 text-sm">Post</button></form>
      <div className="grid gap-3">
        {posts.map((p) => (
          <div key={p.id} className="s-card flex items-start gap-3 p-4 text-sm">
            <span className="s-btn grid size-9 flex-none place-items-center">{p.by[0]}</span>
            <div className="min-w-0 flex-1"><b>{p.by}</b><p className="break-words">{p.text}</p></div>
            <button type="button" aria-label={`Like: ${p.text}`} aria-pressed={!!liked[p.id]} onClick={() => visit.keep({ liked: { ...liked, [p.id]: !liked[p.id] } })} className="flex items-center gap-1 text-xs font-bold"><Heart size={18} fill={liked[p.id] ? "currentColor" : "none"} />{liked[p.id] ? 1 : 0}</button>
          </div>
        ))}
      </div>
    </div>
  );
}

const widgets = { cart: Cart, booking: Booking, seats: Seats, penalty: Penalty, tour: Tour, feed: Feed };

export function SiteWidget({ site, visit }) {
  const Widget = widgets[site.widget];
  return <div className="p-5 @md:px-8"><Widget site={site} visit={visit} /></div>;
}
