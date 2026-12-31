import { useRef, useState } from "react";
import { AnimatePresence, motion as Motion, useInView } from "framer-motion";
import { Lock, Menu, Monitor, ShoppingBag, Smartphone, Star } from "lucide-react";
import { stores } from "../../data/ecommerce";
import Reveal from "./Reveal";

function Tile({ store, i, className = "", size = 34 }) {
  const Icon = store.icons[i];
  return (
    <div className={`rounded-xl grid place-items-center text-white min-h-0 ${className}`} style={{ background: `linear-gradient(${135 + i * 40}deg, ${store.from}, ${store.to})` }}>
      <Icon size={size} strokeWidth={1.4} />
    </div>
  );
}

/* A small drawn storefront. Each store has its own page layout. */
function Mock({ store, phone }) {
  const { layout } = store;
  const cols = layout === "plans" ? 3 : 4;
  return (
    <div className="h-full bg-white text-gray-900 flex flex-col">
      <div className="flex items-center gap-4 px-4 py-3 text-xs">
        {phone && <Menu size={16} />}
        <b className="text-sm whitespace-nowrap">{store.name}</b>
        {!phone && <span className="ml-auto flex gap-4 text-gray-600 max-sm:hidden">{store.nav.map((n) => <span key={n}>{n}</span>)}</span>}
        <ShoppingBag size={16} className={phone ? "ml-auto" : "max-sm:ml-auto"} />
      </div>

      <div className={`relative overflow-hidden text-white flex ${phone ? "p-5 h-44" : "p-7 h-46"} ${layout === "grid" ? "items-end" : "items-center"}`} style={{ background: `linear-gradient(120deg, ${store.from}, ${store.to})` }}>
        <div className={`relative z-10 ${phone ? "max-w-44" : "max-w-64"}`}>
          <p className={`font-bold leading-tight ${phone ? "text-xl" : "text-2xl"}`}>{store.headline}</p>
          <span className="inline-block mt-3 text-xs font-semibold bg-white text-gray-900 rounded-full px-3 py-1.5">{store.cta}</span>
        </div>
        {store.icons.slice(0, 1).map((Icon, k) => (
          <Motion.div key={k} className={`absolute ${phone ? "-right-6 bottom-0" : "right-8 top-4 hidden sm:block"}`} animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
            <Icon size={phone ? 110 : 150} strokeWidth={0.8} className="opacity-60" />
          </Motion.div>
        ))}
      </div>

      <div className="flex-1 min-h-0 p-4">
        {layout === "gallery" ? (
          <div className={`h-full grid gap-3 ${phone ? "grid-cols-2 grid-rows-2" : "grid-cols-4 grid-rows-2"}`}>
            <Tile store={store} i={0} className={phone ? "" : "col-span-2 row-span-2"} size={phone ? 34 : 56} />
            <Tile store={store} i={1} className={phone ? "" : "col-span-2"} />
            <Tile store={store} i={2} />
            <Tile store={store} i={3} />
          </div>
        ) : (
          <div className={`h-full grid gap-3 ${phone ? "grid-cols-2 grid-rows-1" : ""}`} style={phone ? undefined : { gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
            {store.items.slice(0, phone ? 2 : cols).map((item, i) => (
              <div key={item} className={`min-h-0 flex flex-col ${layout === "plans" ? "border border-gray-200 rounded-xl p-2" : ""}`}>
                <Tile store={store} i={i} className={layout === "split" ? "flex-1 rounded-t-full" : "flex-1"} />
                <span className="mt-2 text-xs font-semibold truncate">{item}</span>
                {layout === "plans"
                  ? <span className="flex gap-0.5 text-[#4f7a00] mt-1">{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={10} fill="currentColor" />)}</span>
                  : <span className="mt-1.5 h-1.5 w-10 rounded bg-gray-200" />}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Stores() {
  const [active, setActive] = useState(0);
  const [phone, setPhone] = useState(() => window.innerWidth < 640);
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.3 });
  const store = stores[active];
  const paused = hovered || !inView;

  return (
    <section className="bg-[#080908] text-white pt-16 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-[#b7f63b] uppercase text-sm mb-2">E-Commerce Services</p>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight text-balance">We Empower Clients To Be Loved</h2>
          <p className="mt-5 text-lg text-gray-300 max-w-3xl">
            We create shopping platforms that build trust, drive loyalty, and deliver exceptional user experiences through
            design, performance & customer-first strategies.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div
            ref={ref}
            className="grid lg:grid-cols-[360px_1fr] gap-10"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
          >
            <div className="flex flex-col">
              {stores.map((s, i) => {
                const on = i === active;
                return (
                  <button key={s.name} type="button" onClick={() => setActive(i)} aria-pressed={on} className={`relative text-left py-5 cursor-pointer transition-opacity ${on ? "" : "opacity-70 hover:opacity-100"}`}>
                    <span className="block text-2xl font-bold">{s.name}</span>
                    <span className="block text-gray-300">{s.text}</span>
                    <AnimatePresence initial={false}>
                      {on && (
                        <Motion.span initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="block overflow-hidden">
                          <span className="flex flex-wrap gap-2 pt-3">
                            {s.tags.map((t) => <span key={t} className="text-sm rounded-full bg-[#2c3a14] text-[#e3ffa6] px-3 py-1">{t}</span>)}
                          </span>
                        </Motion.span>
                      )}
                    </AnimatePresence>
                    <span className="absolute inset-x-0 bottom-0 h-0.5 bg-[#3a4330] overflow-hidden">
                      {on && <span onAnimationEnd={() => setActive((active + 1) % stores.length)} className={`ecom-fill block h-full bg-[#b7f63b] ${paused ? "is-paused" : ""}`} />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-4 mb-4">
                <p className="text-sm text-gray-300">Design preview</p>
                <div className="ml-auto flex rounded-xl bg-[#1a1d18] p-1">
                  {[[false, <Monitor size={16} aria-hidden="true" />, "Desktop"], [true, <Smartphone size={16} aria-hidden="true" />, "Mobile"]].map(([value, icon, label]) => (
                    <button key={label} type="button" onClick={() => setPhone(value)} aria-pressed={phone === value} className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium cursor-pointer transition-colors ${phone === value ? "bg-[#b7f63b] text-black" : "text-gray-300 hover:text-white"}`}>
                      {icon} {label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="h-120 flex justify-center">
                <Motion.div
                  data-mock
                  aria-hidden="true"
                  animate={{ maxWidth: phone ? 270 : 900 }}
                  initial={false}
                  transition={{ type: "spring", stiffness: 160, damping: 24 }}
                  className={`w-full h-full overflow-hidden bg-[#1a1d18] border border-[#48523a] shadow-[0_30px_80px_rgba(183,246,59,0.14)] flex flex-col ${phone ? "rounded-4xl p-2" : "rounded-2xl"}`}
                >
                  {!phone && (
                    <div className="flex items-center gap-2 px-4 py-2.5 text-xs text-gray-300">
                      <i className="w-2.5 h-2.5 rounded-full bg-[#b7f63b]" /><i className="w-2.5 h-2.5 rounded-full bg-[#6f9a14]" /><i className="w-2.5 h-2.5 rounded-full bg-[#5c6057]" />
                      <span className="mx-auto flex items-center gap-1.5 bg-[#080908] rounded-md px-4 py-1 truncate"><Lock size={11} /> {store.slug}</span>
                    </div>
                  )}
                  <div className={`relative flex-1 min-h-0 overflow-hidden ${phone ? "rounded-3xl" : ""}`}>
                    <AnimatePresence initial={false}>
                      <Motion.div key={store.name} className="absolute inset-0" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-30%", opacity: 0 }} transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}>
                        <Mock store={store} phone={phone} />
                      </Motion.div>
                    </AnimatePresence>
                  </div>
                </Motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
