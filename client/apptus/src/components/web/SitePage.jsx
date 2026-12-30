import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Menu, X } from "lucide-react";
import Ico from "../mobile/Ico";
import { SiteWidget } from "./SiteWidgets";
import { count, money } from "./siteTools";

function Home({ site, visit }) {
  const priced = site.widget === "cart";
  const cart = visit.mem.cart || {};
  const pick = (i) => {
    if (priced) visit.keep((m) => ({ cart: { ...m.cart, [i]: (m.cart?.[i] || 0) + 1 }, done: false }));
    else { visit.keep({ pick: i, done: false }); visit.go(site.tab.toLowerCase().replace(" ", "-")); }
  };
  return (
    <>
      <div className="grid items-center gap-5 px-5 py-8 @md:grid-cols-[1.4fr_1fr] @md:px-8 @2xl:py-12" style={{ background: "var(--hero)", color: "var(--htx)" }}>
        <div>
          <p className="text-2xl font-extrabold leading-tight @2xl:text-4xl">{site.title}</p>
          <p className="mt-3 text-sm @2xl:text-base" style={{ color: "var(--hmut)" }}>{site.sub}</p>
          <button type="button" onClick={() => visit.go(site.tab.toLowerCase().replace(" ", "-"))} className="mt-5 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold" style={{ background: "var(--hbtn)", color: "var(--hbtx)" }}>{site.cta} <ArrowRight size={15} /></button>
        </div>
        <div className="mx-auto hidden size-36 rotate-6 place-items-center rounded-[2.2rem] @md:grid @2xl:size-44" style={{ background: "var(--hbtn)", color: "var(--hbtx)" }}><Ico of={site.icon} size={74} strokeWidth={1.4} /></div>
      </div>
      <div className="grid grid-cols-2 gap-3 p-5 @md:px-8 @2xl:grid-cols-4">
        {site.items.map(([title, desc, price, art], i) => (
          <button key={title} type="button" onClick={() => pick(i)} className="s-card flex flex-col p-4 text-left hover:-translate-y-1">
            {art && <span className="mb-2 text-4xl">{art}</span>}
            <b className="text-sm leading-snug">{title}</b><span className="s-mut mt-0.5 text-xs">{desc}</span>
            <span className="mt-3 flex items-center justify-between gap-1 text-xs font-bold">{price ? money(price) : "Open"}<span className="s-btn px-2.5 py-1">{price ? (cart[i] ? `Added ${cart[i]}` : "Add") : "→"}</span></span>
          </button>
        ))}
      </div>
    </>
  );
}

function Contact({ name, visit }) {
  const [who, setWho] = useState("");
  const [text, setText] = useState("");
  if (visit.mem.sent) return (
    <div className="p-8 text-center">
      <span className="s-btn mx-auto grid size-16 place-items-center"><Check size={30} /></span>
      <p className="mt-4 text-xl font-extrabold">Thank you, {visit.mem.sent}!</p>
      <p className="s-mut mt-1 text-sm">On your real website this message would reach your inbox. This is a demo, so nothing was sent.</p>
      <button type="button" onClick={() => visit.keep({ sent: "" })} className="s-btn mt-5 px-5 py-2.5 text-sm">Write another</button>
    </div>
  );
  return (
    <form className="mx-auto grid max-w-md gap-3 p-6" onSubmit={(e) => { e.preventDefault(); if (who.trim()) visit.keep({ sent: who.trim() }); }}>
      <p className="text-2xl font-extrabold">Talk to {name}</p>
      <input required aria-label="Demo form: your name" placeholder="Your name" value={who} maxLength={30} onChange={(e) => setWho(e.target.value)} className="s-in px-4 py-2.5 text-sm" />
      <input required aria-label="Demo form: your message" placeholder="How can we help?" value={text} maxLength={120} onChange={(e) => setText(e.target.value)} className="s-in px-4 py-2.5 text-sm" />
      <button className="s-btn py-2.5 text-sm">Send message</button>
    </form>
  );
}

export default function SitePage({ site, name, look, visit }) {
  const [menu, setMenu] = useState(false);
  const scroller = useRef(null);
  const play = site.tab.toLowerCase().replace(" ", "-");
  const items = count(visit.mem.cart);
  const page = visit.page === "play" ? play : visit.page;
  useEffect(() => { scroller.current.scrollTop = 0; }, [page]);
  const go = (to) => { setMenu(false); visit.go(to); };
  const links = [["home", "Home"], [play, site.tab], ["contact", "Contact"]];
  return (
    <div data-look={look} className="site @container relative flex h-full flex-col">
      <div className="relative z-10 flex h-14 flex-none items-center justify-between gap-3 border-b px-4 @md:px-8" style={{ borderColor: "var(--line)" }}>
        <button type="button" onClick={() => go("home")} className="flex min-w-0 items-center gap-2 font-extrabold"><span className="s-btn grid size-8 flex-none place-items-center !rounded-xl"><Ico of={site.icon} size={17} /></span><span className="truncate">{name}</span></button>
        <div className="hidden gap-1 text-sm @md:flex">
          {links.map(([id, label]) => <button key={id} type="button" aria-current={page === id ? "page" : undefined} onClick={() => go(id)} className={`whitespace-nowrap px-3 py-1.5 ${page === id ? "s-btn" : "s-mut font-semibold"}`}>{label}{id === play && items > 0 && ` (${items})`}</button>)}
        </div>
        <button type="button" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)} className="s-card relative grid size-9 flex-none place-items-center @md:hidden">{menu ? <X size={18} /> : <Menu size={18} />}{items > 0 && <i className="s-btn absolute -right-1.5 -top-1.5 grid size-5 place-items-center text-[10px] not-italic">{items}</i>}</button>
        {menu && (
          <div className="absolute inset-x-3 top-16 grid gap-1 rounded-3xl p-3 shadow-2xl @md:hidden" style={{ background: "var(--bg)", border: "1px solid var(--line)" }}>
            {links.map(([id, label]) => <button key={id} type="button" onClick={() => go(id)} className={`px-4 py-2.5 text-left text-sm font-semibold ${page === id ? "s-btn" : ""}`}>{label}</button>)}
          </div>
        )}
      </div>
      <div ref={scroller} className="s-scroll min-h-0 flex-1 overflow-y-auto">
        {page === "home" && <Home site={site} visit={visit} />}
        {page === play && <SiteWidget site={site} visit={visit} />}
        {page === "contact" && <Contact name={name} visit={visit} />}
      </div>
    </div>
  );
}
