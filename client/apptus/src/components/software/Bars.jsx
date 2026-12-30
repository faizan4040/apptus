import { useState } from "react";

/* Simple bar chart. Hover, tap or focus a bar to read its value. `soft` bars are estimates. */
export default function Bars({ data, format = (n) => n, label, height = "h-44" }) {
  const [at, setAt] = useState(null);
  const top = Math.max(1, ...data.map((d) => d.value));
  return (
    <div role="group" aria-label={label} className={`flex ${height} items-stretch gap-1.5`}>
      {data.map((d, i) => (
        <button
          key={d.label} type="button" aria-label={`${d.label}: ${format(d.value)}${d.soft ? " (estimate)" : ""}`}
          onMouseEnter={() => setAt(i)} onMouseLeave={() => setAt(null)} onFocus={() => setAt(i)} onBlur={() => setAt(null)} onClick={() => setAt(i)}
          className="relative flex min-w-0 flex-1 cursor-pointer flex-col rounded-lg"
        >
          <span className="relative mt-7 flex w-full flex-1 items-end justify-center border-b border-white/20">
            <span className={`block w-full max-w-6 rounded-t transition-[height,background-color] duration-500 ${d.soft ? "border-2 border-b-0 border-dashed border-[#B7F63B] bg-[#B7F63B]/20" : at === i ? "bg-white" : "bg-[#B7F63B]"}`} style={{ height: `${(d.value / top) * 100}%` }} />
          </span>
          <span className="mt-1.5 block w-full truncate text-center text-[11px] text-[#A3A3A3]">{d.label}</span>
          {at === i && <span className={`pointer-events-none absolute top-0 z-10 whitespace-nowrap rounded-full bg-white px-2.5 py-1 text-xs font-bold text-[#080908] ${i > data.length / 2 ? "right-0" : "left-0"}`}>{format(d.value)}</span>}
        </button>
      ))}
    </div>
  );
}
