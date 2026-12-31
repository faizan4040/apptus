import { useRef } from "react";
import { Link } from "react-router-dom";
import { products, softwareBrief } from "../../data/software";
import { ClayStyles } from "../Clay";
import Ico from "../mobile/Ico";
import { Assistant, Bill, Crm, Stock } from "./HeroApps";

const apps = { crm: Crm, ai: Assistant, stock: Stock, bill: Bill };

export default function Hero({ dream, set }) {
  const stage = useRef(null);
  const { product, name } = dream;
  const brand = name.trim() || "Your Company";
  const pick = (p) => {
    set({ product: p });
    if (window.innerWidth < 1024) stage.current.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  return (
    <section className="ac-hero soft-hero-sec flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <ClayStyles />
      <div className="ac-clay ac-hero-panel flex w-full min-w-0 items-center">
        <div className="mx-auto grid w-full min-w-0 max-w-425 items-center gap-10 px-4 py-7 sm:px-8 md:px-12 lg:grid-cols-[0.85fr_1.15fr] lg:py-5">
          <div className="soft-hero relative min-w-0">
            <span className="clay-lime inline-block rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest">Software Application Development</span>
            <h1 className="mt-2 text-4xl font-extrabold leading-[1.15] xl:text-5xl xl:leading-[1.12]">Leading Software Development Company in <span className="ac-clay ac-hero-pill ac-lime">India</span></h1>
            <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#4A5040]">Our expert software development team creates secure, user-friendly, and innovative solutions using the latest technologies. We serve both startups and enterprises by delivering custom Software development that drives growth and efficiency.</p>
            <div role="group" aria-label="Pick a software to try" className="mt-4 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 xl:gap-2">
              {products.map((p) => (
                <button key={p.id} type="button" aria-pressed={p.id === product.id} onClick={() => pick(p)} className={`btn-press flex min-w-0 cursor-pointer items-center gap-2 rounded-2xl px-3 py-3 text-[13px] xl:gap-1.5 xl:px-2.5 xl:max-[1360px]:text-xs font-semibold ${p.id === product.id ? "clay-lime" : "clay-inset text-white hover:text-[#B7F63B]"}`}>
                  <Ico of={p.icon} size={17} className="flex-none" /><span className="truncate">{p.short}</span>
                </button>
              ))}
            </div>
            <div className="mt-4 flex max-w-2xl flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <input value={name} onChange={(e) => set({ name: e.target.value })} maxLength={18} placeholder="Type your company name" aria-label="Your company name" className="clay-inset min-w-0 flex-1 rounded-full px-6 py-3.5 text-white placeholder:text-[#A3A3A3]" />
              <Link to="/contactus" state={{ message: softwareBrief(dream) }} className="clay-lime btn-press whitespace-nowrap rounded-full px-7 py-3.5 text-center font-bold">Contact kodavvy</Link>
            </div>
          </div>
          <div ref={stage} className="relative min-w-0">
            <div className="win soft-win text-white">
              <div className="flex flex-none items-center gap-3 border-b border-white/8 px-4 py-3">
                <span className="clay-lime grid size-9 flex-none place-items-center rounded-xl"><Ico of={product.icon} size={18} /></span>
                <p className="min-w-0 flex-1 truncate font-bold">{brand} <span className="font-normal text-[#A3A3A3]">{product.short}</span></p>
                <span className="flex flex-none items-center gap-2 text-xs text-[#A3A3A3]"><i className="web-beat size-2 rounded-full bg-[#B7F63B]" />Live demo</span>
              </div>
              <Ico key={product.id} of={apps[product.id]} brand={brand} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
