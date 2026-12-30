import { useState } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import Reveal from "../ecommerce/Reveal";
import Head from "./Head";
import { webPlans } from "../../data/web";
import { siteBrief } from "../../data/webSites";

export default function Pricing({ dream }) {
  const [plan, setPlan] = useState("Static Website");
  return (
    <section className="px-4 py-24 md:px-8">
      <div className="mx-auto max-w-7xl">
        <Head before="Web Development" mark="Pricing Plans" desc="Flexible and affordable website development packages designed for startups, businesses, and enterprises." />
        <div className="grid gap-7 pt-3 md:grid-cols-2 xl:grid-cols-4">
          {webPlans.map((p, i) => {
            const on = p.name === plan;
            return (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <article className={`clay relative flex h-full flex-col rounded-[2.5rem] p-7 transition-transform duration-300 ${on ? "clay-popular ring-2 ring-[#B7F63B] xl:-translate-y-3" : ""}`}>
                  {p.popular && <span className="clay-lime absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-5 py-1.5 text-xs font-bold">Most Popular</span>}
                  <h3 className="text-xl font-bold"><button type="button" aria-pressed={on} onClick={() => setPlan(p.name)} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[2.5rem]">{p.name}</button></h3>
                  <p className="mt-5 text-4xl font-extrabold text-[#B7F63B]">{p.price}</p>
                  <p className="mt-1 text-sm text-[#A3A3A3]">Starting Price</p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#A3A3A3]">{p.desc}</p>
                  <ul className="mb-7 mt-6 space-y-3 text-[15px]">
                    {p.features.map((f) => <li key={f} className="flex items-start gap-3"><FaCheckCircle className="mt-1 flex-none text-[#B7F63B]" />{f}</li>)}
                  </ul>
                  <Link to="/contactus" state={{ message: siteBrief({ ...dream, plan: p.name }) }} className={`btn-press relative z-10 mt-auto rounded-full py-3.5 text-center font-bold ${on ? "clay-lime" : "clay-inset hover:text-[#B7F63B]"}`}>Get Started Now</Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
