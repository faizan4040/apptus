import { useState } from "react";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import PickCard from "../mobile/PickCard";
import Head from "./Head";
import { stackData } from "../../data/web";
import { Api, Backend, Cloud, Database, Design, DevOps, Frontend, Responsive } from "./StackDemos";

/* Same order as stackData */
const demos = [
  [Frontend, "Change the button, watch the code"],
  [Backend, "Send a request to the server"],
  [Database, "Add, search and delete records"],
  [DevOps, "Push code and see it go live"],
  [Cloud, "Send more visitors to the site"],
  [Design, "Shape the design yourself"],
  [Api, "Switch on what your site needs"],
  [Responsive, "Drag to resize the website"],
];

export default function Stack({ dream }) {
  const [at, setAt] = useState(0);
  const [demo, hint] = demos[at];
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head before="Perfect Place for" mark="Design & Development" after="Websites" desc="We transform ideas into visually stunning, high-performance websites tailored to your business needs. Our expertise in UI/UX design, web development, and digital strategy ensures every solution is responsive, scalable, and user-friendly." />
        <div className="grid items-stretch gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            {stackData.map((x, i) => <Reveal key={x.title} delay={(i % 4) * 0.05} className="h-full"><PickCard {...x} on={i === at} onPick={() => setAt(i)} /></Reveal>)}
          </div>
          <div data-stage className="clay flex min-w-0 flex-col rounded-[2.5rem] p-5 text-white md:p-7">
            <p className="flex items-center gap-3 text-lg font-semibold"><span className="clay-lime grid size-10 flex-none place-items-center rounded-2xl text-lg"><Ico of={stackData[at].icon} /></span>{hint}</p>
            <div key={at} className="mt-5 flex min-h-[430px] flex-1 flex-col justify-center"><Ico of={demo} dream={dream} /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
