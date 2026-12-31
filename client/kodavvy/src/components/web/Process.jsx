import { useState } from "react";
import { ArrowRight, Bug, CalendarDays, Check, FileText, Image, Phone, Play, Rocket, RotateCw, ShieldCheck, ShoppingBag } from "lucide-react";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import showPhone from "../mobile/showPhone";
import { useTimers } from "../mobile/usePhone";
import Browser from "./Browser";
import Head from "./Head";
import { count } from "./siteTools";
import useSite from "./useSite";
import { processSteps } from "../../data/web";
import { urlOf } from "../../data/webSites";

const chip = (on) => `btn-press cursor-pointer rounded-full px-4 py-2.5 text-sm font-semibold ${on ? "clay-lime" : "clay-inset text-white"}`;
const lime = "btn-press clay-lime inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 font-bold disabled:cursor-default disabled:opacity-50";

const goals = [
  { id: "calls", icon: Phone, label: "Get more calls", page: "Contact", part: "Call button on every page" },
  { id: "sell", icon: ShoppingBag, label: "Sell online", page: "Shop", part: "Cart and safe payment" },
  { id: "book", icon: CalendarDays, label: "Take bookings", page: "Book", part: "Calendar with free times" },
  { id: "show", icon: Image, label: "Show my work", page: "Gallery", part: "Photos and projects" },
  { id: "trust", icon: ShieldCheck, label: "Build trust", page: "About", part: "Team, story and reviews" },
];
const pagesOf = (picked) => goals.filter((g) => picked.includes(g.id));

/* 1. Goals become the pages of the website */
function Discover({ project, change }) {
  const pages = pagesOf(project.goals);
  const flip = (id) => change({ goals: project.goals.includes(id) ? project.goals.filter((g) => g !== id) : [...project.goals, id] });
  return (
    <div>
      <p className="mb-4 font-semibold">What should your website do for you?</p>
      <div className="flex flex-wrap gap-3">
        {goals.map((g) => <button key={g.id} type="button" aria-pressed={project.goals.includes(g.id)} onClick={() => flip(g.id)} className={`${chip(project.goals.includes(g.id))} inline-flex items-center gap-2`}><Ico of={g.icon} size={16} />{g.label}</button>)}
      </div>
      <p className="mb-3 mt-8 text-sm font-semibold text-[#A3A3A3]" aria-live="polite">Your website plan: {pages.length + 1} {pages.length ? "pages" : "page"}</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {[{ id: "home", icon: FileText, page: "Home", part: "Who you are, in five seconds" }, ...pages].map((p) => (
          <li key={p.id} className="clay-inset flex items-center gap-3 rounded-2xl p-4">
            <span className="grid size-10 flex-none place-items-center rounded-xl bg-[#B7F63B] text-[#080908]"><Ico of={p.icon} size={18} /></span>
            <span className="min-w-0"><b className="block">{p.page}</b><span className="block text-sm text-[#A3A3A3]">{p.part}</span></span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const layouts = [["left", "Text left"], ["center", "Centred"], ["right", "Text right"]];
const looks = [["light", "Light"], ["dark", "Dark"], ["lime", "Lime"]];

/* 2. The plan gets a layout, then a look */
function Design({ dream, project, change }) {
  const { site } = dream;
  const { layout, look } = project;
  const centre = layout === "center";
  return (
    <div>
      <div className="flex flex-wrap gap-x-8 gap-y-4">
        <div><p className="mb-2 text-sm text-[#A3A3A3]">Layout</p><div className="flex flex-wrap gap-2">{layouts.map(([id, l]) => <button key={id} type="button" aria-pressed={layout === id} onClick={() => change({ layout: id })} className={chip(layout === id)}>{l}</button>)}</div></div>
        <div><p className="mb-2 text-sm text-[#A3A3A3]">Look</p><div className="flex flex-wrap gap-2">{looks.map(([id, l]) => <button key={id} type="button" aria-pressed={look === id} onClick={() => change({ look: look === id ? "" : id })} className={chip(look === id)}>{l}</button>)}</div></div>
      </div>
      <div className={`mt-6 overflow-hidden rounded-3xl ${look ? "" : "wire"}`}>
        <div data-look={look || "light"} className="site" inert>
          <div className="flex items-center justify-between gap-3 px-5 py-4 text-sm"><b className="truncate">{dream.name || site.name}</b><span className="flex min-w-0 gap-3 overflow-hidden font-semibold">{pagesOf(project.goals).slice(0, 3).map((p) => <small key={p.id} className="s-mut">{p.page}</small>)}</span></div>
          <div className={`flex items-center gap-6 px-5 py-9 sm:px-8 ${centre ? "flex-col text-center" : layout === "right" ? "flex-row-reverse" : ""}`} style={{ background: "var(--hero)", color: "var(--htx)" }}>
            <div className="min-w-0 flex-1"><p className="text-2xl font-extrabold leading-tight">{site.title}</p><p className="mt-3 text-sm" style={{ color: "var(--hmut)" }}>{site.sub}</p><b className="mt-5 inline-block rounded-full px-5 py-2.5 text-sm" style={{ background: "var(--hbtn)", color: "var(--hbtx)" }}>{site.cta}</b></div>
            <span className={`size-28 flex-none place-items-center rounded-[1.8rem] ${centre ? "hidden" : "hidden sm:grid"}`} style={{ background: "var(--hbtn)", color: "var(--hbtx)" }}><Ico of={site.icon} size={54} /></span>
          </div>
          <div className="grid grid-cols-2 gap-3 p-5 sm:grid-cols-4">{site.items.map(([t, d]) => <div key={t} className="s-card p-3 text-sm"><b className="block leading-snug">{t}</b><small className="s-mut mt-1 block">{d}</small></div>)}</div>
        </div>
      </div>
      <p className="mt-4 text-sm text-[#A3A3A3]" aria-live="polite">{look ? "Grey boxes are now a design. Press the same look again to see the bare layout." : "This is the bare layout. Pick a look to bring it to life."}</p>
    </div>
  );
}

const tests = ["Page opens", "Works on a phone", "Main button opens the right page", "Contact form checks the name"];

/* 3. Code with one bug in it: a test catches it, the visitor fixes it */
function Build({ dream, project, change }) {
  const later = useTimers();
  const { built, fixed } = project;
  const [lines, setLines] = useState(built ? 6 : 0);
  const [done, setDone] = useState(built && fixed ? tests.length : 0);
  const [busy, setBusy] = useState(false);
  const play = dream.site.tab.toLowerCase().replace(" ", "-");
  const code = [
    "export default function Home() {",
    `  return <Page title="${dream.name || dream.site.name}">`,
    `    <Hero text="${dream.site.title}" />`,
    `    <Button to="/${fixed ? play : `${play}x`}">${dream.site.cta}</Button>`,
    "  </Page>;",
    "}",
  ];
  const failed = !fixed && done === 2 && !busy && built;
  const test = (ok) => {
    setBusy(true); setDone(0);
    const last = ok ? tests.length : 2;
    for (let i = 1; i <= last; i++) later(() => setDone(i), i * 450);
    later(() => setBusy(false), (last + 1) * 450);
  };
  const write = () => {
    setBusy(true);
    for (let i = 1; i <= code.length; i++) later(() => setLines(i), i * 260);
    later(() => { change({ built: true }); test(false); }, 1900);
  };
  const fix = () => { change({ fixed: true }); test(true); };
  return (
    <div className="grid gap-6">
      <div className="clay-inset min-h-52 overflow-x-auto rounded-3xl p-5 font-mono text-[13px] leading-7">
        {!lines && <p className="text-[#A3A3A3]">The editor is empty. Press the button below.</p>}
        {code.slice(0, lines).map((l, i) => failed && i === 3
          ? <button key={i} type="button" onClick={fix} aria-label="Fix the wrong link in this line" className="block w-max min-w-full cursor-pointer whitespace-pre rounded-lg bg-white px-1 text-left font-bold text-[#080908]">{l}</button>
          : <p key={i} className={`w-max whitespace-pre px-1 ${i === 3 ? "text-[#B7F63B]" : ""}`}>{l}</p>)}
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {tests.map((t, i) => {
          const bad = failed && i === 2;
          return <li key={t} className={`flex items-center gap-3 text-sm ${i < done || bad ? "text-white" : "text-[#A3A3A3]"}`}><span className={`grid size-7 flex-none place-items-center rounded-full ${i < done ? "bg-[#B7F63B] text-[#080908]" : bad ? "bg-white text-[#080908]" : "clay-inset"}`}>{i < done ? <Check size={15} /> : bad ? <Bug size={15} /> : null}</span>{t}</li>;
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-4">
        {!built && <button type="button" disabled={busy} onClick={write} className={lime}><Play size={17} />{busy ? "Writing…" : "Write the code"}</button>}
        {failed && <button type="button" onClick={fix} className={lime}><Bug size={17} />Fix the link</button>}
        <p className="text-sm text-[#A3A3A3]" aria-live="polite">{failed ? "A test found a wrong link before any customer could. Fix it." : built && fixed && !busy ? "All tests pass. Ready to launch." : busy && built ? "Testing…" : ""}</p>
      </div>
    </div>
  );
}

/* 4. Launch, then watch the visitor's own visit */
function LiveSite({ dream, project, again }) {
  const visit = useSite();
  const [clicks, setClicks] = useState(0);
  const facts = [["Clicks", clicks], ["Pages opened", visit.opened]];
  if (dream.site.widget === "cart") facts.push(["In the cart", count(visit.mem.cart)]);
  return (
    <div>
      <div onClickCapture={() => setClicks((c) => c + 1)}><Browser {...dream} look={project.look || dream.look} visit={visit} className="h-[400px]" /></div>
      <div className={`mt-5 grid gap-3 text-center ${facts.length > 2 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`}>
        {facts.map(([l, n]) => <p key={l} className="clay-inset rounded-2xl px-2 py-3"><b className="block text-2xl text-[#B7F63B]">{n}</b><span className="text-xs text-[#A3A3A3]">{l}</span></p>)}
        <button type="button" onClick={again} className="clay-inset btn-press cursor-pointer rounded-2xl px-2 py-3 text-xs"><RotateCw size={20} className="mx-auto mb-1.5 text-[#B7F63B]" />Launch again</button>
      </div>
      <p className="mt-4 text-sm text-[#A3A3A3]">It is live. These numbers count your own visit, so click around and watch them.</p>
    </div>
  );
}

function Launch({ dream, project, change }) {
  const later = useTimers();
  const [left, setLeft] = useState(0);
  const go = () => {
    setLeft(3);
    later(() => setLeft(2), 700); later(() => setLeft(1), 1400);
    later(() => { setLeft(0); change({ live: true }); }, 2100);
  };
  if (project.live) return <LiveSite key={dream.site.id} dream={dream} project={project} again={() => change({ live: false })} />;
  return (
    <div className="grid min-h-[430px] place-items-center text-center">
      <div>
        <button type="button" disabled={left > 0} onClick={go} className="btn-press clay-lime mx-auto grid size-44 cursor-pointer place-items-center rounded-full text-6xl font-extrabold disabled:cursor-default" aria-label="Launch the website">{left || <Rocket size={64} strokeWidth={1.6} />}</button>
        <p className="mt-6 text-xl font-bold" aria-live="polite">{left ? `Going live in ${left}` : "Press to launch"}</p>
        <p className="mt-1 break-all text-sm text-[#A3A3A3]">{urlOf(dream.name, dream.site)}</p>
      </div>
    </div>
  );
}

const demos = [Discover, Design, Build, Launch];
const fresh = { goals: ["calls", "trust"], layout: "left", look: "", built: false, fixed: false, live: false };

export default function Process({ dream }) {
  const [at, setAt] = useState(0);
  const [project, setProject] = useState(fresh);
  const change = (c) => setProject((p) => ({ ...p, ...c }));
  const last = at === demos.length - 1;
  return (
    <section className="dk bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head dark badge="Our Process" before="How We Turn" mark="Ideas Into Scalable Web Apps" />
        <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-10">
          <ol className="grid gap-4">
            {processSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.06} className="h-full">
                <li className={`btn-press relative flex h-full items-start gap-4 rounded-[2rem] p-5 ${i === at ? "clay-lime" : "clay"}`}>
                  <span className={`grid size-12 flex-none place-items-center rounded-full text-lg font-extrabold ${i === at ? "bg-[#080908] text-[#B7F63B]" : "clay-inset text-[#B7F63B]"}`}>{i < at ? <Check size={20} /> : <Ico of={s.icon} />}</span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-semibold leading-snug"><button type="button" aria-current={i === at ? "step" : undefined} onClick={(e) => { setAt(i); showPhone(e); }} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[2rem]">{s.title}</button></h3>
                    <p className={`mt-1 text-sm leading-relaxed ${i === at ? "text-[#080908]/80" : "text-[#A3A3A3]"}`}>{s.desc}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <div data-stage className="clay flex min-w-0 flex-col rounded-[2.5rem] p-5 md:p-8">
            <div className="min-h-[540px] flex-1"><Ico key={at} of={demos[at]} dream={dream} project={project} change={change} /></div>
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
              <span className="text-sm text-[#A3A3A3]">Step {at + 1} of {demos.length}</span>
              <button type="button" onClick={() => { if (last) setProject(fresh); setAt(last ? 0 : at + 1); }} className={lime}>{last ? "Start over" : "Next step"}{last ? <RotateCw size={17} /> : <ArrowRight size={17} />}</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
