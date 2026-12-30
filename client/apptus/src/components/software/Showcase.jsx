import { useState } from "react";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import PickCard from "../mobile/PickCard";
import Ico from "../mobile/Ico";

/* A list of cards on one side, a working demo of the picked one on the other */
export default function Showcase({ items, demos, head, dark, flip, name, id }) {
  const [at, setAt] = useState(items[0].id);
  return (
    <section id={id} className={`px-4 py-24 md:px-8 ${dark ? "dk bg-[#080908] text-white" : ""}`}>
      <div className="mx-auto max-w-7xl">
        <Head {...head} dark={dark} />
        <div className={`grid items-start gap-8 lg:gap-10 ${flip ? "lg:grid-cols-[1.2fr_.8fr]" : "lg:grid-cols-[.8fr_1.2fr]"}`}>
          <Reveal className={`grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-1 ${flip ? "lg:order-2" : ""}`}>
            {items.map((s) => <PickCard key={s.id} on={at === s.id} onPick={() => setAt(s.id)} icon={s.icon} title={s.title} desc={s.desc} />)}
          </Reveal>
          <Reveal delay={0.1} className="min-w-0 lg:sticky lg:top-28">
            <div data-stage className="clay flex min-h-136 min-w-0 scroll-mt-28 flex-col rounded-[2.5rem] p-5 md:p-8">
              <Ico key={at} of={demos[at]} name={name} />
              <p className="mt-auto pt-6 text-xs text-[#A3A3A3]">Interactive demo with sample data.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
