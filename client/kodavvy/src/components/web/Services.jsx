import { useState } from "react";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import PickCard from "../mobile/PickCard";
import Head from "./Head";
import { Admin, Board, Business, Quiz, Saas, Store } from "./ServiceDemos";
import { realtimeServices } from "../../data/web";

/* Same order as realtimeServices in data/web.js */
const serviceDemos = [
  [Board, "Add a task, then move it to Done"],
  [Quiz, "Answer three questions and get real advice"],
  [Business, "A business website. Book a slot in it"],
  [Saas, "Switch company, add members, upgrade the plan"],
  [Store, "Add something to the cart"],
  [Admin, "Edit the offer, press Publish, watch the page"],
];

export default function Services({ dream }) {
  const [at, setAt] = useState(0);
  const [demo, hint] = serviceDemos[at];
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head before="Real-Time" mark="Website Development" after="Services" desc="At kodavvy Technologies, we specialize in real-time, high-performance website development for scalable and secure digital solutions." />
        <div className="grid gap-8 lg:grid-cols-2">
          <div data-stage className="clay order-last min-w-0 rounded-[2.5rem] p-5 text-white md:p-8 lg:order-none">
            <p className="mb-6 flex items-center gap-3 text-lg font-semibold"><span className="clay-lime grid size-10 flex-none place-items-center rounded-2xl"><Ico of={realtimeServices[at].icon} size={20} /></span>{hint}</p>
            <div className="lg:min-h-[540px]"><Ico key={at} of={demo} dream={dream} /></div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {realtimeServices.map((s, i) => <Reveal key={s.title} delay={i * 0.06} className="h-full"><PickCard {...s} on={i === at} onPick={() => setAt(i)} /></Reveal>)}
          </div>
        </div>
      </div>
    </section>
  );
}
