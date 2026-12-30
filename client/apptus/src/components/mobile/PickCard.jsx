import Ico from "./Ico";
import showPhone from "./showPhone";

/* A clay card that is one big button. Turns lime when picked. */
export default function PickCard({ on, onPick, icon, title, desc, className = "" }) {
  return (
    <div className={`btn-press relative flex h-full items-start gap-4 rounded-[2rem] p-5 text-left ${on ? "clay-lime" : "clay"} ${className}`}>
      <span className={`grid size-12 flex-none place-items-center rounded-full text-xl ${on ? "bg-[#080908] text-[#B7F63B]" : "clay-inset text-[#B7F63B]"}`}><Ico of={icon} /></span>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold leading-snug">
          <button type="button" aria-pressed={on} onClick={(e) => { onPick(); showPhone(e); }} className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[2rem]">{title}</button>
        </h3>
        <p className={`mt-1 text-sm leading-relaxed ${on ? "text-[#080908]/80" : "text-[#A3A3A3]"}`}>{desc}</p>
      </div>
    </div>
  );
}
