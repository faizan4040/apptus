import Reveal from "../ecommerce/Reveal";
import Ico from "./Ico";
import { ApiDemo, CustomerDemo, DesignDemo, PrototypeDemo, QaDemo, RevampDemo } from "./ExpertiseDemos";
import { expertise } from "../../data/mobile";

const demos = [CustomerDemo, DesignDemo, RevampDemo, PrototypeDemo, ApiDemo, QaDemo];

export default function Expertise({ dream }) {
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <span className="clay-lime inline-block rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest">kodavvy EXPERTISE</span>
          <h2 className="mb-4 mt-6 text-4xl font-extrabold leading-tight md:text-5xl">Real-Time Mobile <span className="rounded-2xl bg-[#B7F63B] box-decoration-clone px-3">App Development</span> Services</h2>
          <p className="text-lg text-[#5c6057]">From live chats and notifications to real-time tracking and data syncing, we specialize in building apps that operate in real time to keep your users engaged and informed.</p>
        </Reveal>
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {expertise.map((x, i) => (
            <Reveal key={x.title} delay={(i % 3) * 0.1} className="h-full">
              <article className="clay flex h-full flex-col rounded-[2.5rem] p-5">
                <Ico of={demos[i]} app={dream.app} />
                <div className="mt-5 flex items-center gap-3 px-1"><span className="clay-lime grid size-11 flex-none place-items-center rounded-2xl text-lg"><Ico of={x.icon} /></span><h3 className="text-xl font-semibold">{x.title}</h3></div>
                <p className="mt-3 px-1 pb-1 text-[15px] leading-relaxed text-[#A3A3A3]">{x.desc}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
