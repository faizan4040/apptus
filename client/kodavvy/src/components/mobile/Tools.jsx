import { useState } from "react";
import { AnimatePresence, motion as Motion } from "framer-motion";
import { BriefcaseBusiness, Clock3, Headset, IndianRupee, MessagesSquare, Zap } from "lucide-react";
import Reveal from "../ecommerce/Reveal";
import Ico from "./Ico";
import Phone from "./Phone";
import PickCard from "./PickCard";
import { AllDay, Boost, Customers, LiveChat, Payments, Timer } from "./ToolScreens";
import { toolsLeft, toolsRight } from "../../data/mobile";

/* Same order as toolsLeft + toolsRight */
const screens = [[BriefcaseBusiness, Customers], [Clock3, Timer], [IndianRupee, Payments], [Zap, Boost], [Headset, AllDay], [MessagesSquare, LiveChat]];

export default function Tools() {
  const [at, setAt] = useState(0);
  const card = (t, i) => <Reveal key={t.title} delay={(i % 3) * 0.1}><PickCard {...t} icon={screens[i][0]} on={at === i} onPick={() => setAt(i)} /></Reveal>;
  return (
    <section className="dk relative overflow-hidden bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          <h2 className="mb-4 text-4xl font-extrabold md:text-5xl">Powerful Tools for your <span className="text-[#B7F63B]">Customers</span></h2>
          <p className="text-lg text-[#A3A3A3]">At kodavvy Technologies, we equip businesses with mobile-first tools that simplify operations, enhance user engagement, and improve customer satisfaction directly through real-time mobile applications.</p>
        </Reveal>
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_300px_1fr] xl:gap-14">
          <div className="grid gap-5 max-lg:order-2">{toolsLeft.map((t, i) => card(t, i))}</div>
          <div data-stage className="relative mx-auto max-lg:order-1">
            <div aria-hidden="true" className="absolute inset-0 rounded-full bg-[#B7F63B]/20 blur-3xl" />
            <Phone className="h-[600px]" onHome={() => setAt((at + 1) % screens.length)}>
              <AnimatePresence mode="wait" initial={false}>
                <Motion.div key={at} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.2 }} className="flex min-h-0 flex-1 flex-col"><Ico of={screens[at][1]} /></Motion.div>
              </AnimatePresence>
              <nav aria-label="Tools" className="flex flex-none justify-between px-4 pt-2">
                {[...toolsLeft, ...toolsRight].map((t, i) => <button key={t.title} type="button" aria-label={t.title} aria-current={at === i ? "true" : undefined} onClick={() => setAt(i)} className={`grid size-9 place-items-center rounded-xl ${at === i ? "bg-[#B7F63B] text-[#080908]" : "text-(--mut)"}`}><Ico of={screens[i][0]} size={17} /></button>)}
              </nav>
            </Phone>
          </div>
          <div className="grid gap-5 max-lg:order-3">{toolsRight.map((t, i) => card(t, i + 3))}</div>
        </div>
      </div>
    </section>
  );
}
