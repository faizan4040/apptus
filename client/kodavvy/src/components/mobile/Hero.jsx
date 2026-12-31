import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { FaAndroid, FaApple } from "react-icons/fa";
import { Bell, CreditCard, Moon, PlugZap, Smartphone, Sun } from "lucide-react";
import DreamApp from "./DreamApp";
import Ico from "./Ico";
import { brief, demoApps } from "../../data/mobileApps";
import { heroFeatures } from "../../data/mobile";

const icons = [Bell, Smartphone, PlugZap, CreditCard];

export default function Hero({ dream, set }) {
  const { app, name, platform, light } = dream;
  const phone = useRef(null);
  const stage = useRef(null);
  const ios = platform === "ios";

  /* One notification soon after load, so the phone feels alive */
  useEffect(() => {
    const id = setTimeout(() => phone.current?.push(), 1800);
    return () => clearTimeout(id);
  }, []);

  /* Each feature plays itself on the phone */
  const play = (i) => {
    if (i === 0) phone.current.push();
    if (i === 1) set({ platform: ios ? "android" : "ios" });
    if (i === 2) phone.current.connect();
    if (i === 3) phone.current.pay();
    if (window.innerWidth < 1024) stage.current.scrollIntoView({ behavior: "smooth", block: "center" });
  };
  const round = "play grid size-11 flex-none sm:size-12 place-items-center rounded-2xl text-lg";
  const tone = (on) => (on ? "clay-lime" : "clay-round text-[#A3A3A3] hover:text-white");

  return (
    <section className="px-4 pb-12 md:px-8">
      <div className="clay relative mx-auto grid max-w-375 items-center gap-10 overflow-hidden rounded-[3rem] px-6 py-8 md:rounded-[4rem] md:px-14 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:py-5">
        <div aria-hidden="true" className="absolute -right-40 top-1/2 size-160 -translate-y-1/2 rounded-full bg-[#B7F63B]/12 blur-3xl" />
        <div className="relative min-w-0">
          <span className="clay-lime inline-block rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest">App Development</span>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight xl:text-5xl">Real-Time Mobile <span className="block text-[#B7F63B]">App Development Services</span></h1>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#A3A3A3]">
            From live streaming and instant messaging to real-time order tracking and stock updates, modern users expect instant app experiences. Our real-time mobile app development solutions deliver ultra-fast synchronization, low latency, and secure performance to keep users connected at every moment.
          </p>
          <ul className="mt-5 grid max-w-2xl gap-3 sm:grid-cols-2">
            {heroFeatures.map((text, i) => (
              <li key={text}>
                <button type="button" onClick={() => play(i)} className="btn-press clay-inset group flex w-full cursor-pointer items-center gap-3 rounded-2xl p-2.5 text-left text-sm font-semibold hover:text-[#B7F63B]">
                  <span className="clay-lime grid size-9 flex-none place-items-center rounded-xl transition-transform group-hover:rotate-12 group-hover:scale-110"><Ico of={icons[i]} size={17} /></span>{text}
                </button>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex max-w-2xl flex-col gap-3 sm:flex-row">
            <input value={name} onChange={(e) => set({ name: e.target.value })} maxLength={18} aria-label="Your app name" placeholder="Type your app name" className="clay-inset min-w-0 flex-1 rounded-full px-6 py-3.5 text-white placeholder:text-[#A3A3A3]" />
            <Link to="/contactus" state={{ message: brief(dream) }} className="clay-lime btn-press rounded-full px-8 py-3.5 text-center font-bold">Contact kodavvy</Link>
          </div>
        </div>

        <div ref={stage} className="relative flex min-w-0 flex-col items-center justify-center gap-5 sm:flex-row sm:gap-4 xl:gap-7">
          <div role="group" aria-label="App type" className="noscroll flex max-w-full gap-1.5 sm:gap-2.5 overflow-x-auto p-1.5 sm:flex-col">
            {demoApps.map((a) => (
              <button key={a.id} type="button" title={a.short} aria-label={a.short} aria-pressed={a.id === app.id} onClick={() => set({ app: a })} className={`${round} ${tone(a.id === app.id)}`}><Ico of={a.icon} size={20} /></button>
            ))}
          </div>
          <DreamApp ref={phone} app={app} name={name} platform={platform} light={light} onLight={() => set({ light: !light })} className="hero-ph" />
          <div className="flex gap-2.5 p-1.5 sm:flex-col">
            <button type="button" title="iPhone" aria-label="iPhone" aria-pressed={ios} onClick={() => set({ platform: "ios" })} className={`${round} ${tone(ios)}`}><FaApple /></button>
            <button type="button" title="Android" aria-label="Android" aria-pressed={!ios} onClick={() => set({ platform: "android" })} className={`${round} ${tone(!ios)}`}><FaAndroid /></button>
            <button type="button" title="Light or dark" aria-label="Light or dark" onClick={() => set({ light: !light })} className={`${round} ${tone(false)}`}>{light ? <Moon size={19} /> : <Sun size={19} />}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
