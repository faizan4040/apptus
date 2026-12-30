import { ArrowUpRight } from "lucide-react";
import shot from "../../assets/images/portfolio/savingkaro-admin.webp";
import Head from "../web/Head";
import Reveal from "../ecommerce/Reveal";
import Ico from "../mobile/Ico";
import { realWork } from "../../data/software";
import { lime, mut } from "./ui";

export default function Work() {
  return (
    <section className="dk bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head dark badge="Our work" before="Software We Have" mark="Already Built" desc="Not a demo this time. Open it and look around." />
        <Reveal className="clay grid items-center gap-8 rounded-[2.5rem] p-5 md:p-8 lg:grid-cols-[1.3fr_.7fr] lg:gap-12">
          <a href={realWork.link} target="_blank" rel="noreferrer" aria-label={`Open ${realWork.title}`} className="group block overflow-hidden rounded-3xl">
            <img src={shot} alt={`${realWork.title} screen`} loading="lazy" className="w-full transition-transform duration-700 group-hover:scale-105" />
          </a>
          <div className="min-w-0">
            <h3 className="text-2xl font-bold sm:text-3xl">{realWork.title}</h3>
            <p className={`mt-4 leading-relaxed ${mut}`}>{realWork.text}</p>
            <ul className="mt-6 space-y-3">
              {realWork.points.map(([icon, label]) => <li key={label} className="clay-inset flex items-center gap-3 rounded-2xl px-4 py-3 font-semibold"><Ico of={icon} className="text-[#B7F63B]" size={18} />{label}</li>)}
            </ul>
            <a href={realWork.link} target="_blank" rel="noreferrer" className={`${lime} mt-7`}>Open live project<ArrowUpRight size={16} /></a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
