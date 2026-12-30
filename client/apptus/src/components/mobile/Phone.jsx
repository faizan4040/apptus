import { AnimatePresence, motion as Motion } from "framer-motion";
import { BatteryFull, Circle, Signal, Square, Triangle, Wifi } from "lucide-react";
import { useClock } from "./usePhone";

/* Only the device: frame, status bar, island or punch-hole, home bar.
   island = short text shown in the Dynamic Island (iOS) */
export default function Phone({ platform = "ios", light = false, island, onHome, onBack, className = "h-[620px]", children }) {
  const time = useClock();
  const ios = platform === "ios";
  return (
    <div className={`ph ${className}`} data-light={light} style={{ borderRadius: ios ? 46 : 30 }}>
      <div className="ph-screen" style={{ borderRadius: ios ? 38 : 22 }}>
        <div className="relative z-40 flex h-10 flex-none items-center justify-between px-6 text-[12px] font-semibold">
          <span>{time}</span>
          <span className="flex items-center gap-1"><Signal size={12} /><Wifi size={12} /><BatteryFull size={15} /></span>
          {ios ? (
            <Motion.div layout transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="absolute left-1/2 top-2 -translate-x-1/2 flex h-6.5 items-center justify-center overflow-hidden rounded-full bg-black px-3 text-[11px] text-[#B7F63B] ring-1 ring-white/10"
              style={{ minWidth: 82, x: "-50%", translate: "none" }}>
              <AnimatePresence>
                {island && <Motion.span layout="position" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">{island}</Motion.span>}
              </AnimatePresence>
            </Motion.div>
          ) : (
            <span className="absolute left-1/2 top-3 size-3.5 -translate-x-1/2 rounded-full bg-black ring-1 ring-white/20" />
          )}
        </div>
        <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
        {ios ? (
          <button type="button" aria-label="Go to home screen" onClick={onHome} disabled={!onHome} className="relative z-40 flex h-6 flex-none items-center justify-center">
            <span className="h-1 w-28 rounded-full bg-(--tx)" />
          </button>
        ) : (
          <div className="relative z-40 flex h-9 flex-none items-center justify-around px-8 text-(--mut)">
            <button type="button" aria-label="Back" onClick={onBack} disabled={!onBack} className="p-2"><Triangle size={13} className="-rotate-90" /></button>
            <button type="button" aria-label="Home screen" onClick={onHome} disabled={!onHome} className="p-2"><Circle size={13} /></button>
            <button type="button" aria-label="Recent apps" onClick={onHome} disabled={!onHome} className="p-2"><Square size={12} /></button>
          </div>
        )}
      </div>
    </div>
  );
}
