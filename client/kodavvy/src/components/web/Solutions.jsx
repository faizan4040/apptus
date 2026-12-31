import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Check, Gauge, RotateCw, Search } from "lucide-react";
import Reveal from "../ecommerce/Reveal";
import PickCard from "../mobile/PickCard";
import Ico from "../mobile/Ico";
import { useTimers } from "../mobile/usePhone";
import useSize from "../useSize";
import Browser from "./Browser";
import Head from "./Head";
import SitePage from "./SitePage";
import useSite from "./useSite";
import { solutionCards } from "../../data/web";
import { urlOf } from "../../data/webSites";

/* One website, two layers: grey blocks on the left, the finished design on the right */
function Designs({ dream }) {
  const visit = useSite();
  const [ref, { width, height }] = useSize();
  const [cut, setCut] = useState(45);
  const zoom = width ? Math.min(1, width / 680) : 1;
  const box = { width: width / zoom, height: height / zoom, zoom };
  const page = { site: dream.site, name: dream.name || dream.site.name, look: dream.look, visit };
  return (
    <div>
      <div ref={ref} className="relative h-[270px] overflow-hidden rounded-[1.8rem] sm:h-[440px] bg-white">
        {width > 0 && <>
          <div style={box}><SitePage key={visit.visit} {...page} /></div>
          <div aria-hidden="true" className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - cut}% 0 0)`, pointerEvents: "none" }}>
            <div inert className="wire" style={box}><SitePage key={visit.visit} {...page} /></div>
          </div>
        </>}
        <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-[#B7F63B]" style={{ left: `${cut}%` }} />
      </div>
      <label className="mt-6 block">
        <span className="mb-3 flex justify-between text-sm font-semibold"><span>Plain layout</span><span className="text-[#B7F63B]">Designed website</span></span>
        <input type="range" min="0" max="100" value={cut} onChange={(e) => setCut(+e.target.value)} aria-label="Move between plain layout and designed website" className="w-full" />
      </label>
    </div>
  );
}

function Devices({ dream }) {
  const visit = useSite();
  const all = { ...dream, visit, bar: false };
  return (
    <div>
      <div className="grid grid-cols-[1.65fr_1fr] items-end gap-4 md:grid-cols-[2.6fr_1.45fr_.85fr] md:gap-6">
        <Browser {...all} bar device="desktop" className="col-span-2 h-[300px] md:col-span-1 md:h-[440px]" />
        <Browser {...all} device="tablet" className="h-[300px] md:h-[380px]" />
        <Browser {...all} device="mobile" className="h-[260px] md:h-[330px]" />
      </div>
      <p className="mt-6 text-center text-sm text-[#A3A3A3]">Click on any screen. All three are the same website, so they move together.</p>
    </div>
  );
}

const loads = { fast: 0.8, slow: 5 };
function Race({ dream }) {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState({ fast: true, slow: true });
  const later = useTimers();
  const busy = !done.fast || !done.slow;
  const start = () => {
    setRun(run + 1);
    setDone({ fast: false, slow: false });
    Object.entries(loads).forEach(([k, s]) => later(() => setDone((d) => ({ ...d, [k]: true })), s * 1000));
  };
  return (
    <div>
      <div className="grid gap-6 md:grid-cols-2">
        {[["slow", "Heavy website"], ["fast", "Fast website"]].map(([k, label]) => (
          <div key={k} className={k === "fast" ? "order-first md:order-none" : ""}>
            <p className="mb-3 flex justify-between text-sm font-semibold"><span>{label}</span><span className={k === "fast" ? "text-[#B7F63B]" : "text-[#A3A3A3]"}>opens in {loads[k]} sec</span></p>
            <Browser key={`${k}${run}`} {...dream} device="desktop" bar={false} className="h-[260px] md:h-[380px]">
              {!done[k] && (
                <div className="absolute inset-0 grid content-center justify-items-center gap-5 bg-[#131512] px-10">
                  <p className="text-sm text-[#A3A3A3]">Loading…</p>
                  <span className="h-2 w-full max-w-56 overflow-hidden rounded-full bg-white/10"><i className="grow-x block h-full bg-[#B7F63B]" style={{ animationDuration: `${loads[k]}s` }} /></span>
                </div>
              )}
            </Browser>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
        <button type="button" disabled={busy} onClick={start} className="clay-lime btn-press flex cursor-pointer items-center gap-2 rounded-full px-7 py-3.5 font-bold disabled:cursor-default disabled:opacity-60"><RotateCw size={17} className={busy ? "animate-spin" : ""} />{run ? "Open both again" : "Open both websites"}</button>
        <p className="text-sm text-[#A3A3A3]" aria-live="polite">{busy ? (done.fast ? "The fast one is ready. The other visitor is still waiting." : "Both are opening…") : "Which one would you wait for?"}</p>
      </div>
    </div>
  );
}

const seoSteps = [
  ["Clear page title", "title"],
  ["Helpful description", "desc"],
  ["Fast on mobile", "fast"],
  ["Rich details for Google", "rich"],
];
const others = ["Another business", "An online directory", "An old blog post", "A social media page"];
function Seo({ dream }) {
  const [on, setOn] = useState({});
  const { site } = dream;
  const name = dream.name || site.name;
  const score = seoSteps.filter(([, k]) => on[k]).length;
  const list = [...others.slice(0, 4 - score), "you", ...others.slice(4 - score)];
  return (
    <div className="grid items-start gap-7 lg:grid-cols-[1fr_1.7fr]">
      <div>
        <p className="mb-4 text-sm text-[#A3A3A3]">Switch on each step and watch your website move.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
          {seoSteps.map(([label, k]) => (
            <button key={k} type="button" aria-pressed={!!on[k]} onClick={() => setOn({ ...on, [k]: !on[k] })} className={`btn-press flex cursor-pointer items-center gap-3 rounded-2xl px-5 py-4 text-left font-semibold ${on[k] ? "clay-lime" : "clay-inset"}`}>
              <span className={`grid size-6 flex-none place-items-center rounded-full ${on[k] ? "bg-[#080908] text-[#B7F63B]" : "bg-white/10"}`}>{on[k] && <Check size={14} />}</span>{label}
            </button>
          ))}
        </div>
        <p className="mt-5 text-xs leading-relaxed text-[#A3A3A3]">This is an example. Real search positions depend on many things and take time.</p>
      </div>
      <div className="min-w-0 rounded-[1.8rem] bg-white p-4 text-[#080908] sm:p-6">
        <p className="mb-4 flex items-center gap-3 rounded-full bg-[#F1F2EF] px-5 py-3 text-sm"><Search size={16} className="flex-none" /><span className="truncate">best {site.short.toLowerCase()} website near me</span></p>
        <ol className="space-y-2">
          {list.map((x) => x === "you" ? (
            <Motion.li layout key="you" className="rounded-2xl bg-[#B7F63B]/25 p-4 ring-2 ring-[#B7F63B]">
              <p className="truncate text-xs text-[#5c6057]">{urlOf(dream.name, site)}</p>
              <p className="truncate text-lg font-bold">{on.title ? `${name} | ${site.title}` : "Untitled page"}</p>
              <p className="line-clamp-2 text-sm text-[#5c6057]">{on.desc ? site.sub : "No description was found for this page."}</p>
              {(on.fast || on.rich) && <p className="mt-2 flex flex-wrap gap-2 text-xs font-semibold">{on.fast && <span className="flex items-center gap-1 rounded-full bg-white px-3 py-1"><Gauge size={12} />Opens fast</span>}{on.rich && site.items.slice(0, 2).map(([n]) => <span key={n} className="rounded-full bg-white px-3 py-1">{n}</span>)}</p>}
            </Motion.li>
          ) : (
            <Motion.li layout key={x} className="rounded-2xl px-4 py-2.5"><p className="font-semibold text-[#5c6057]">{x}</p><span className="mt-2 block h-2 w-3/4 rounded-full bg-[#E4E7DF]" /></Motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}

const demos = [
  [Designs, "Drag the line and watch the design appear"],
  [Devices, "One website on every screen"],
  [Race, "Feel the difference speed makes"],
  [Seo, "Help people find your website"],
];

export default function Solutions({ dream }) {
  const [at, setAt] = useState(0);
  const [demo, hint] = demos[at];
  return (
    <section className="px-4 pb-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head before="Powerful" mark="Web Development" after="Solutions" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutionCards.map((x, i) => <Reveal key={x.title} delay={i * 0.06} className="h-full"><PickCard {...x} on={i === at} onPick={() => setAt(i)} /></Reveal>)}
        </div>
        <div data-stage className="clay mt-8 min-w-0 rounded-[2.5rem] p-5 text-white md:p-8">
          <p className="mb-6 flex items-center gap-3 text-lg font-semibold"><span className="clay-lime grid size-10 flex-none place-items-center rounded-2xl"><Ico of={solutionCards[at].icon} /></span>{hint}</p>
          <Ico key={at} of={demo} dream={dream} />
        </div>
      </div>
    </section>
  );
}
