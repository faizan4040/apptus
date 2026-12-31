import Reveal from "../ecommerce/Reveal";
import DreamApp from "./DreamApp";
import PickCard from "./PickCard";
import { industries } from "../../data/mobile";
import { demoApps } from "../../data/mobileApps";

export default function Industries({ dream, set }) {
  return (
    <section className="relative overflow-hidden bg-white px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-14 text-center text-4xl font-extrabold md:text-5xl">Industries <span className="rounded-2xl bg-[#B7F63B] box-decoration-clone px-3">We Serve</span></h2>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_300px] xl:gap-16">
          <div className="grid gap-5 max-lg:order-2 sm:grid-cols-2">
            {industries.map((x, i) => <Reveal key={x.title} className="h-full" delay={(i % 2) * 0.1}><PickCard {...x} on={dream.app.id === demoApps[i].id} onPick={() => set({ app: demoApps[i] })} /></Reveal>)}
          </div>
          <Reveal className="mx-auto"><div data-stage className="relative">
            <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[#B7F63B]/50 blur-3xl" />
            <DreamApp app={dream.app} name={dream.name} platform={dream.platform} light={dream.light} onLight={() => set({ light: !dream.light })} className="h-[620px]" />
          </div></Reveal>
        </div>
      </div>
    </section>
  );
}
