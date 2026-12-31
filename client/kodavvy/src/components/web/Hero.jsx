import { useRef } from "react";
import { Link } from "react-router-dom";
import { Monitor, Moon, Palette, Smartphone, Sun, Tablet } from "lucide-react";
import Browser from "./Browser";
import Ico from "../mobile/Ico";
import { ClayStyles } from "../Clay";
import { siteBrief, webSites } from "../../data/webSites";

const devices = [["desktop", Monitor, "Computer"], ["tablet", Tablet, "Tablet"], ["mobile", Smartphone, "Phone"]];
const looks = [["light", Sun, "Light look"], ["dark", Moon, "Dark look"], ["lime", Palette, "Lime look"]];
const round = "play grid size-10 flex-none place-items-center rounded-2xl";
const tone = (on) => (on ? "clay-lime" : "clay-round text-[#A3A3A3] hover:text-white");

export default function Hero({ dream, set }) {
  const { site, name, look, device } = dream;
  const stage = useRef(null);

  /* Below the desktop layout the browser sits under the text: bring it into view */
  const pick = (s) => {
    set({ site: s });
    if (window.innerWidth < 1024) stage.current.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section className="ac-hero web-hero flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <ClayStyles />
      <div className="ac-clay ac-hero-panel flex w-full min-w-0 items-center">
       <div className="mx-auto grid w-full min-w-0 max-w-425 items-center gap-10 px-4 py-7 sm:px-8 md:px-12 lg:grid-cols-[0.85fr_1.15fr] lg:py-5">
        <div className="relative min-w-0">
          <span className="clay-lime inline-block rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest">Web Development</span>
          <h1 className="mt-2 text-4xl font-extrabold leading-[1.15] xl:text-5xl xl:leading-[1.12]">Custom Web Development Company in <span className="ac-clay ac-hero-pill ac-lime">India</span></h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#4A5040]">
            Our expert team specializes in responsive web development and scalable solutions tailored to your business needs. Whether you need a corporate website, eCommerce platform, or custom web application, we ensure speed, security, and an exceptional user experience.
          </p>
          <div role="group" aria-label="Website type" className="mt-3 grid max-w-2xl grid-cols-2 gap-2.5 sm:grid-cols-4">
            {webSites.map((s) => {
              const on = s.id === site.id;
              return (
                <button key={s.id} type="button" aria-pressed={on} onClick={() => pick(s)} className={`btn-press flex min-w-0 cursor-pointer items-center gap-1.5 rounded-2xl px-2.5 py-2.5 text-[13px] font-semibold ${on ? "clay-lime" : "clay-inset text-white hover:text-[#B7F63B]"}`}>
                  <Ico of={s.icon} size={17} className="flex-none" /><span className="truncate">{s.short}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <input value={name} onChange={(e) => set({ name: e.target.value })} maxLength={18} aria-label="Your website name" placeholder="Type your website name" className="clay-inset min-w-0 flex-1 rounded-full px-6 py-3.5 text-white placeholder:text-[#A3A3A3]" />
            <Link to="/contactus" state={{ message: siteBrief(dream) }} className="clay-lime btn-press whitespace-nowrap rounded-full px-7 py-3.5 text-center font-bold">Contact kodavvy</Link>
          </div>
        </div>

        <div ref={stage} className="relative min-w-0">
          <Browser key={site.id} site={site} name={name} look={look} device={device} className="hero-win" />
          <div className="mt-4 flex items-center justify-center gap-5">
            <div role="group" aria-label="Screen size" className="flex gap-2">
              {devices.map(([id, icon, label]) => <button key={id} type="button" title={label} aria-label={label} aria-pressed={device === id} onClick={() => set({ device: id })} className={`${round} ${tone(device === id)}`}><Ico of={icon} size={18} /></button>)}
            </div>
            <span aria-hidden="true" className="h-7 w-px bg-[#14170F]/20" />
            <div role="group" aria-label="Website look" className="flex gap-2">
              {looks.map(([id, icon, label]) => <button key={id} type="button" title={label} aria-label={label} aria-pressed={look === id} onClick={() => set({ look: id })} className={`${round} ${tone(look === id)}`}><Ico of={icon} size={18} /></button>)}
            </div>
          </div>
        </div>
       </div>
      </div>
    </section>
  );
}
