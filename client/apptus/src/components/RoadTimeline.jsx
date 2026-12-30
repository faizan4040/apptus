import { Rise } from "./Clay";

function Tags({ tags, className }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {tags.map((t) => <li key={t} className="ac-clay ac-chip px-5 py-2.5 text-sm font-bold">{t}</li>)}
    </ul>
  );
}

/** Winding clay road with numbered stops. Cards alternate left and right on desktop.
 *  steps: [{ title, desc, tags: string[], tone: "ac-lime" | "ac-mint" | ... }]
 *  Needs <ClayStyles /> and an .ac-root parent. */
export default function RoadTimeline({ steps, className = "" }) {
  return (
    <ol className={className}>
      {steps.map((s, i) => {
        const left = i % 2 === 0; // card side on desktop; the path bends towards it
        const bend = left ? 30 : 130;
        const d = `M80 0 C80 25 ${bend} 25 ${bend} 50 S80 75 80 100`;
        return (
          <li key={s.title} className="relative grid grid-cols-[64px_1fr] gap-4 md:grid-cols-[1fr_160px_1fr] md:gap-6">
            {/* path */}
            <div className="relative md:col-start-2 md:row-start-1" aria-hidden="true">
              <span className={`absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 bg-[#CBD8B1] md:hidden ${i === 0 ? "rounded-t-full" : ""} ${i === steps.length - 1 ? "rounded-b-full" : ""}`} />
              {/* rounded ends of the path */}
              {i === 0 && <span className="absolute left-1/2 top-0 -translate-y-1/2 hidden h-[26px] w-[26px] -translate-x-1/2 rounded-full border-4 border-[#BCCB9E] bg-[#D3DFBC] md:block" />}
              {i === steps.length - 1 && <span className="absolute bottom-0 left-1/2 translate-y-1/2 hidden h-[26px] w-[26px] -translate-x-1/2 rounded-full border-4 border-[#BCCB9E] bg-[#D3DFBC] md:block" />}
              <svg viewBox="0 0 160 100" preserveAspectRatio="none" className="absolute inset-0 hidden h-full w-full overflow-visible md:block" fill="none">
                <path d={d} stroke="#BCCB9E" strokeWidth="26" vectorEffect="non-scaling-stroke" />
                <path d={d} stroke="#D3DFBC" strokeWidth="18" vectorEffect="non-scaling-stroke" />
                <path d={d} stroke="#F5F9EB" strokeWidth="3" strokeDasharray="10 12" vectorEffect="non-scaling-stroke" />
              </svg>
              <span className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 ${left ? "md:left-[18.75%]" : "md:left-[81.25%]"}`}>
                <span className={`ac-clay ac-ball ${s.tone} flex h-16 w-16 items-center justify-center text-2xl font-black md:h-20 md:w-20 md:text-3xl`}>{i + 1}</span>
              </span>
            </div>

            {/* card */}
            <Rise dir="up" className={`py-5 md:row-start-1 md:py-8 ${left ? "md:col-start-1" : "md:col-start-3"}`}>
              <article className="ac-clay p-7 md:p-9">
                <h3 className="text-2xl font-black leading-tight tracking-tight">{s.title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-[#48523A]">{s.desc}</p>
                <Tags tags={s.tags} className="mt-6 md:hidden" />
              </article>
            </Rise>

            {/* tags fill the opposite side on desktop */}
            <Rise delay={0.15} className={`hidden self-center md:row-start-1 md:block ${left ? "md:col-start-3" : "md:col-start-1"}`}>
              <Tags tags={s.tags} className={left ? "" : "justify-end"} />
            </Rise>
          </li>
        );
      })}
    </ol>
  );
}
