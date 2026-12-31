import Reveal from "../ecommerce/Reveal";

/* Section heading: lime text on black, a lime marker on white */
export default function Head({ badge, before, mark, after, desc, dark }) {
  return (
    <Reveal className="mx-auto mb-14 max-w-4xl text-center">
      {badge && <span className="clay-lime mb-5 inline-block rounded-full px-5 py-2 text-xs font-bold uppercase tracking-widest">{badge}</span>}
      <h2 className="text-3xl font-extrabold leading-tight sm:text-5xl">
        {before} <span className={dark ? "text-[#B7F63B]" : "box-decoration-clone rounded-xl bg-[#B7F63B] px-3"}>{mark}</span> {after}
      </h2>
      {desc && <p className={`mx-auto mt-5 max-w-3xl text-balance text-lg leading-relaxed ${dark ? "text-[#A3A3A3]" : "text-[#5c6057]"}`}>{desc}</p>}
    </Reveal>
  );
}
