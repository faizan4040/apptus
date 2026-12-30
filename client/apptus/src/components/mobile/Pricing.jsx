import { useState } from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import Reveal from "../ecommerce/Reveal";
import { appPlans } from "../../data/mobile";
import { brief } from "../../data/mobileApps";

export default function Pricing({ dream }) {
  const [pick, setPick] = useState("Standard App");
  return (
    <section className="dk relative overflow-hidden bg-[#080908] px-4 py-24 text-white md:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-4 text-4xl font-extrabold leading-tight sm:text-5xl">Mobile App Development <span className="text-[#B7F63B]">Pricing</span></h2>
          <p className="text-lg text-[#A3A3A3]">Flexible mobile application development packages designed for startups, businesses and enterprise solutions.</p>
        </Reveal>
        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-4">
          {appPlans.map((p, i) => {
            const on = pick === p.name;
            return (
              <Reveal key={p.name} delay={i * 0.08} className="h-full">
                <div className={`clay relative flex h-full flex-col rounded-[2.5rem] p-7 transition-transform duration-300 ${on ? "clay-popular ring-2 ring-[#B7F63B] xl:-translate-y-3" : ""}`}>
                  {p.popular && <span className="clay-lime absolute -top-4 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-5 py-1.5 text-xs font-bold">Most Popular</span>}
                  <h3 className="text-xl font-semibold"><button type="button" aria-pressed={on} onClick={() => setPick(p.name)} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[2.5rem]">{p.name}</button></h3>
                  <p className="mt-1 text-sm text-[#A3A3A3]">{p.desc}</p>
                  <p className="mt-5 text-4xl font-extrabold text-[#B7F63B]">{p.price}</p><p className="mt-1 text-sm text-[#A3A3A3]">Starting Price</p>
                  <ul className="mb-7 mt-6 space-y-3 text-[15px]">{p.features.map((f) => <li key={f} className="flex gap-3"><FaCheckCircle className="mt-1 flex-none text-[#B7F63B]" />{f}</li>)}</ul>
                  <Link to="/contactus" state={{ message: brief({ ...dream, plan: p.name }) }} className={`btn-press relative z-10 mt-auto rounded-full py-3.5 text-center font-bold ${on ? "clay-lime" : "clay-inset hover:text-[#B7F63B]"}`}>Get Started Now</Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
