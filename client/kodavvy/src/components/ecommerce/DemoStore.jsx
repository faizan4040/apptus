import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import {
  Check, CreditCard, Landmark, LayoutGrid, List, Minus, Paintbrush, Plus, Rocket, Search,
  ShieldCheck, ShoppingBag, ShoppingCart, Smartphone, Zap,
} from "lucide-react";
import { products } from "../../data/ecommerce";
import Reveal from "./Reveal";

const features = [
  { view: "custom", icon: Paintbrush, title: "Custom eCommerce Solutions", text: "Platforms aligned with your business goals and customer needs.", hint: "Change the store's color and layout" },
  { view: "scale", icon: Rocket, title: "Scalable Platforms", text: "Solutions that grow with your startup or enterprise business.", hint: "Open the bigger catalogue and search it" },
  { view: "pay", icon: ShieldCheck, title: "Safe Payment Gateways", text: "Reliable and secure payment integrations for safe checkout.", hint: "Go to the payment step" },
  { view: "cart", icon: Zap, title: "Seamless Shopping Experience", text: "Smooth navigation, fast load time & frictionless checkout.", hint: "Edit the cart and see the total move" },
];
const accents = [
  { name: "Green", value: "#4f7a00" },
  { name: "Forest", value: "#166534" },
  { name: "Olive", value: "#5c6b2f" },
  { name: "Black", value: "#080908" },
];
const methods = [
  { id: "upi", label: "UPI", icon: Smartphone },
  { id: "card", label: "Card", icon: CreditCard },
  { id: "bank", label: "Net banking", icon: Landmark },
];
const startCart = { watch: 1, phones: 1 };
const rupees = (n) => `₹${n.toLocaleString("en-IN")}`;

function Product({ product, row, accent, count, onAdd }) {
  const Icon = product.icon;
  return (
    <Motion.li layout className={`rounded-2xl border border-gray-200 bg-white p-3 flex gap-3 ${row ? "items-center" : "flex-col"}`}>
      <span className={`grid place-items-center rounded-xl shrink-0 transition-colors ${row ? "w-14 h-14" : "h-20"}`} style={{ backgroundColor: `${accent}18`, color: accent }}>
        <Icon size={row ? 24 : 34} strokeWidth={1.6} aria-hidden="true" />
      </span>
      <span className="flex items-center gap-2 flex-1 min-w-0">
        <span className="flex-1 min-w-0">
          <span className="block text-sm font-semibold text-gray-900 leading-tight">{product.name}</span>
          <span className="block text-sm text-gray-600 mt-0.5">{rupees(product.price)}</span>
        </span>
        <button
          type="button"
          onClick={onAdd}
          aria-label={`Add ${product.name} to cart${count ? `, ${count} in cart` : ""}`}
          className="w-9 h-9 shrink-0 rounded-full grid place-items-center text-white text-sm font-bold cursor-pointer active:scale-90 transition"
          style={{ backgroundColor: accent }}
        >
          {count || <Plus size={16} aria-hidden="true" />}
        </button>
      </span>
    </Motion.li>
  );
}

export default function DemoStore() {
  const [view, setView] = useState("cart"); // custom | scale | cart | pay | done
  const [accent, setAccent] = useState(accents[0].value);
  const [row, setRow] = useState(false);
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState(startCart);
  const [method, setMethod] = useState("upi");

  const lines = products.filter((p) => cart[p.id]);
  const count = lines.reduce((sum, p) => sum + cart[p.id], 0);
  const total = lines.reduce((sum, p) => sum + p.price * cart[p.id], 0);
  const change = (id, by) => setCart((c) => ({ ...c, [id]: Math.max(0, (c[id] || 0) + by) }));
  const restart = () => { setCart(startCart); setView("custom"); };

  const shop = view === "custom" || view === "scale";
  const screen = shop ? "shop" : view === "pay" && !count ? "cart" : view;
  const found = view === "scale"
    ? products.filter((p) => p.name.toLowerCase().includes(query.trim().toLowerCase()))
    : products.slice(0, 4);
  const main = "w-full py-3.5 rounded-xl text-white font-semibold cursor-pointer active:scale-[0.98] transition disabled:opacity-40 disabled:cursor-not-allowed";

  return (
    <section className="relative bg-[#f9fafc] py-24 px-6 overflow-hidden">
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -translate-x-1/2 w-175 h-100 bg-[#b7f63b]/25 blur-3xl rounded-full" />
      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1fr_460px] gap-14 items-center">
        <Reveal className="min-w-0">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight text-balance">
            Redefine Shopping Experience with <span className="text-[#4f7a00]">eCommerce Development</span>
          </h2>
          <p className="mt-5 text-lg text-gray-600 max-w-2xl">
            Our mission is to redefine the eCommerce experience by delivering powerful, innovative, and seamless digital
            solutions that empower businesses to grow and thrive in the competitive online marketplace.
          </p>
          <div className="mt-10 border-t border-gray-200">
            {features.map((f) => {
              const on = f.view === view;
              return (
                <button
                  key={f.view}
                  type="button"
                  onClick={() => setView(f.view)}
                  aria-pressed={on}
                  className="group relative w-full flex gap-5 items-start text-left py-5 border-b border-gray-200 cursor-pointer"
                >
                  {on && <Motion.span layoutId="demo-feature" className="absolute inset-0 rounded-2xl bg-white shadow-[0_12px_40px_rgba(8,9,8,0.12)]" />}
                  <span className={`relative ml-4 w-11 h-11 shrink-0 rounded-xl grid place-items-center transition-colors ${on ? "bg-[#b7f63b] text-black" : "bg-[#080908] text-[#b7f63b]"}`}>
                    <f.icon size={20} aria-hidden="true" />
                  </span>
                  <span className="relative pr-4">
                    <span className="block text-lg font-semibold text-gray-900">{f.title}</span>
                    <span className="block text-gray-600">{f.text}</span>
                    <span className="block text-sm font-medium text-[#4f7a00] mt-1">{f.hint}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="min-w-0">
          <div data-demo className="rounded-4xl bg-white border border-gray-200 shadow-[0_30px_80px_rgba(8,9,8,0.18)] overflow-hidden h-155 flex flex-col">
            <div className="flex items-center gap-2 px-5 py-4 border-b border-gray-200">
              <button type="button" onClick={() => setView("custom")} className="flex items-center gap-2 font-bold text-gray-900 whitespace-nowrap cursor-pointer">
                <ShoppingBag size={20} style={{ color: accent }} aria-hidden="true" /> Demo store
              </button>
              <span className="text-xs text-gray-600 bg-gray-100 rounded-full px-2.5 py-1 whitespace-nowrap"><span className="hidden sm:inline">Try it, nothing is charged</span><span className="sm:hidden">No real payment</span></span>
              <button type="button" onClick={() => setView("cart")} aria-label={`Open cart, ${count} items`} className="relative ml-auto w-10 h-10 grid place-items-center rounded-full text-gray-900 hover:bg-gray-100 cursor-pointer">
                <ShoppingCart size={20} aria-hidden="true" />
                <Motion.span key={count} initial={{ scale: 1.5 }} animate={{ scale: 1 }} className="absolute top-0 right-0 min-w-5 h-5 px-1 rounded-full text-[11px] font-bold text-white grid place-items-center" style={{ backgroundColor: accent }}>
                  {count}
                </Motion.span>
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <Motion.div key={screen} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.22 }} className="flex-1 min-h-0 flex flex-col p-5">
                {screen === "shop" && (
                  <>
                    {view === "custom" ? (
                      <div className="flex items-center gap-2 mb-4">
                        {accents.map((a) => (
                          <button key={a.value} type="button" onClick={() => setAccent(a.value)} aria-label={`${a.name} store color`} aria-pressed={a.value === accent}
                            className={`w-8 h-8 rounded-full cursor-pointer ring-offset-2 transition ${a.value === accent ? "ring-2 ring-gray-900" : "hover:ring-2 hover:ring-gray-300"}`} style={{ backgroundColor: a.value }} />
                        ))}
                        <span className="ml-auto flex rounded-xl bg-gray-100 p-1">
                          {[[false, <LayoutGrid size={16} aria-hidden="true" />, "Grid"], [true, <List size={16} aria-hidden="true" />, "List"]].map(([value, icon, label]) => (
                            <button key={label} type="button" onClick={() => setRow(value)} aria-label={`${label} layout`} aria-pressed={row === value}
                              className={`w-9 h-8 grid place-items-center rounded-lg cursor-pointer transition ${row === value ? "bg-white shadow text-gray-900" : "text-gray-600"}`}>
                              {icon}
                            </button>
                          ))}
                        </span>
                      </div>
                    ) : (
                      <label className="flex items-center gap-2 mb-4 rounded-xl bg-gray-100 px-3 text-gray-600 focus-within:ring-2 focus-within:ring-[#6f9a14]">
                        <Search size={16} aria-hidden="true" />
                        <input value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Search demo products" placeholder="Search products" className="flex-1 min-w-0 py-2.5 bg-transparent outline-none text-gray-900 placeholder:text-gray-500" />
                      </label>
                    )}
                    <ul className={`flex-1 min-h-0 overflow-y-auto ecom-hide-scroll grid gap-3 content-start ${row ? "" : "grid-cols-2"}`}>
                      {found.map((p) => <Product key={p.id} product={p} row={row} accent={accent} count={cart[p.id]} onAdd={() => change(p.id, 1)} />)}
                      {!found.length && <li className="col-span-full text-center text-gray-600 py-10">No product called “{query}”. Try “watch” or “shoes”.</li>}
                    </ul>
                    <button type="button" onClick={() => setView("cart")} className={`${main} mt-4`} style={{ backgroundColor: accent }}>View cart · {rupees(total)}</button>
                  </>
                )}

                {screen === "cart" && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Your cart</h3>
                    <ul className="flex-1 min-h-0 overflow-y-auto ecom-hide-scroll space-y-3">
                      <AnimatePresence initial={false}>
                        {lines.map((p) => (
                          <Motion.li key={p.id} layout exit={{ opacity: 0, x: 40 }} className="flex items-center gap-3 rounded-2xl border border-gray-200 p-3">
                            <span className="w-13 h-13 shrink-0 grid place-items-center rounded-xl" style={{ backgroundColor: `${accent}18`, color: accent }}><p.icon size={24} strokeWidth={1.6} aria-hidden="true" /></span>
                            <span className="flex-1 min-w-0">
                              <span className="block text-sm font-semibold text-gray-900 leading-tight">{p.name}</span>
                              <span className="block text-sm text-gray-600">{rupees(p.price * cart[p.id])}</span>
                            </span>
                            <span className="flex items-center rounded-full bg-gray-100 text-gray-900">
                              <button type="button" onClick={() => change(p.id, -1)} aria-label={`Remove one ${p.name}`} className="w-9 h-9 grid place-items-center cursor-pointer active:scale-90"><Minus size={14} aria-hidden="true" /></button>
                              <span className="w-4 text-center text-sm font-bold tabular-nums">{cart[p.id]}</span>
                              <button type="button" onClick={() => change(p.id, 1)} aria-label={`Add one ${p.name}`} className="w-9 h-9 grid place-items-center cursor-pointer active:scale-90"><Plus size={14} aria-hidden="true" /></button>
                            </span>
                          </Motion.li>
                        ))}
                      </AnimatePresence>
                      {!count && (
                        <li className="text-center py-14 text-gray-600">
                          <ShoppingCart size={36} className="mx-auto mb-3 text-gray-400" aria-hidden="true" />
                          Your cart is empty.
                          <button type="button" onClick={() => setView("custom")} className="block mx-auto mt-3 font-semibold text-[#4f7a00] underline underline-offset-4 cursor-pointer">Add some products</button>
                        </li>
                      )}
                    </ul>
                    <p className="flex justify-between items-baseline pt-4 text-gray-600" aria-live="polite">
                      Cart Total <span className="text-2xl font-bold text-gray-900 tabular-nums">{rupees(total)}</span>
                    </p>
                    <button type="button" disabled={!count} onClick={() => setView("pay")} className={`${main} mt-4`} style={{ backgroundColor: accent }}>Secure Checkout</button>
                  </>
                )}

                {screen === "pay" && (
                  <>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">How would you like to pay?</h3>
                    <div className="flex-1 space-y-3" role="group" aria-label="Payment method">
                      {methods.map((m) => {
                        const on = m.id === method;
                        return (
                          <button key={m.id} type="button" onClick={() => setMethod(m.id)} aria-pressed={on} className="w-full flex items-center gap-3 rounded-2xl border-2 p-4 font-semibold text-gray-900 cursor-pointer transition-colors" style={{ borderColor: on ? accent : "#e5e7eb", backgroundColor: on ? `${accent}0d` : "#fff" }}>
                            <m.icon size={20} style={{ color: accent }} aria-hidden="true" /> {m.label}
                            <span className="ml-auto w-5 h-5 rounded-full border-2 grid place-items-center text-white" style={{ borderColor: on ? accent : "#9ca3af", backgroundColor: on ? accent : "transparent" }}>{on && <Check size={12} strokeWidth={4} aria-hidden="true" />}</span>
                          </button>
                        );
                      })}
                      <p className="flex gap-2 text-sm text-gray-600 pt-2"><ShieldCheck size={18} className="shrink-0" aria-hidden="true" /> In a real store this step opens the payment gateway, so card details stay with the provider.</p>
                    </div>
                    <button type="button" onClick={() => setView("done")} className={`${main} mt-4`} style={{ backgroundColor: accent }}>Pay {rupees(total)} (demo)</button>
                    <button type="button" onClick={() => setView("cart")} className="mt-2 py-2 text-gray-700 font-medium cursor-pointer hover:underline">Back to cart</button>
                  </>
                )}

                {screen === "done" && (
                  <div className="flex-1 flex flex-col items-center justify-center text-center" role="status">
                    <Motion.span initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 220, damping: 14 }} className="w-24 h-24 rounded-full grid place-items-center text-white" style={{ backgroundColor: accent }}>
                      <Check size={44} strokeWidth={3} aria-hidden="true" />
                    </Motion.span>
                    <h3 className="mt-6 text-2xl font-bold text-gray-900">Demo order placed</h3>
                    <p className="mt-2 text-gray-600 max-w-xs">{count} {count === 1 ? "item" : "items"}, {rupees(total)} by {methods.find((m) => m.id === method).label}. Your customers would see this after three clicks.</p>
                    <button type="button" onClick={restart} className={`${main} mt-8`} style={{ backgroundColor: accent }}>Shop again</button>
                  </div>
                )}
              </Motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
