import { useState } from "react";
import Reveal from "../ecommerce/Reveal";
import PickCard from "../mobile/PickCard";
import Browser from "./Browser";
import Head from "./Head";
import { industries } from "../../data/web";
import { webSites } from "../../data/webSites";

/* Pick an industry, use its website. industries[i] goes with webSites[i]. */
export default function Industries({ dream }) {
  const [at, setAt] = useState(0);
  const site = webSites[at];
  return (
    <section className="dk bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head dark badge="INDUSTRIES WE SERVE" before="Websites Tailored For" mark="Diverse Industry Verticals" desc="At kodavvy Technologies, we design and develop customized websites that cater to a variety of industry-specific needs. Every solution is scalable, user-friendly, and performance-driven." />
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div className="grid gap-5 sm:grid-cols-2">
            {industries.map((x, i) => <Reveal key={x.title} delay={i * 0.05} className="h-full"><PickCard {...x} on={i === at} onPick={() => setAt(i)} /></Reveal>)}
          </div>
          <div data-stage className="min-w-0">
            <Browser key={site.id} site={site} name={dream.name} look={dream.look} device={dream.device === "desktop" ? "tablet" : dream.device} start="play" className="h-[560px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
