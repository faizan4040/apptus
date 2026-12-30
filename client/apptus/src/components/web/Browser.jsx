import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Lock, Maximize2, RotateCw, X } from "lucide-react";
import useSize from "../useSize";
import SitePage from "./SitePage";
import useSite from "./useSite";
import { urlOf } from "../../data/webSites";

const widths = { desktop: 680, tablet: 500, mobile: 300 };

function Bar({ visit, url, right }) {
  const icon = "grid size-8 flex-none cursor-pointer place-items-center rounded-full text-[#A3A3A3] transition hover:bg-white/10 hover:text-white disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent";
  return (
    <div className="flex h-12 flex-none items-center gap-1.5 px-3">
      <span aria-hidden="true" className="mr-1 hidden gap-1.5 sm:flex"><i className="size-3 rounded-full bg-[#B7F63B]" /><i className="size-3 rounded-full bg-white/70" /><i className="size-3 rounded-full bg-[#5c6057]" /></span>
      <button type="button" aria-label="Back" title="Back" disabled={!visit.canBack} onClick={visit.back} className={icon}><ArrowLeft size={16} /></button>
      <button type="button" aria-label="Reload" title="Reload" onClick={visit.reload} className={icon}><RotateCw size={14} /></button>
      <span className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-full bg-black/45 px-3 text-xs text-[#A3A3A3]"><Lock size={11} className="flex-none text-[#B7F63B]" /><span className="truncate"><b className="font-semibold text-white">{url}</b>{visit.page !== "home" && `/${visit.page}`}</span></span>
      {right(icon)}
    </div>
  );
}

/* A browser window with a real, clickable demo website in it.
   A layout wider than the window is shrunk to fit, like a photo of a big screen. */
export default function Browser({ site, name = "", look = "light", device = "desktop", start = "home", visit: shared, className = "", bar = true, children }) {
  const own = useSite(start);
  const visit = shared || own;
  const [ref, { width, height }] = useSize();
  const [full, setFull] = useState(false);
  const dialog = useRef(null);
  const want = device === "desktop" ? Math.max(width, widths.desktop) : widths[device];
  const zoom = width ? Math.min(1, width / want) : 1;
  const url = urlOf(name, site);
  const page = { site, name: name || site.name, look, visit };

  useEffect(() => {
    if (!full) return;
    dialog.current.showModal();
    const root = document.documentElement;
    const before = root.style.overflow;
    root.style.overflow = "hidden";
    return () => { root.style.overflow = before; };
  }, [full]);

  return (
    <div className={`win ${className}`}>
      {bar && <Bar visit={visit} url={url} right={(cls) => <button type="button" aria-label="Open full screen" title="Full screen" onClick={() => setFull(true)} className={cls}><Maximize2 size={15} /></button>} />}
      <div ref={ref} className="relative min-h-0 flex-1 overflow-hidden bg-[#131512]">
        {width > 0 && (
          <div className="mx-auto overflow-hidden transition-[width] duration-500" style={{ width: want, height: height / zoom, zoom }}>
            <SitePage key={visit.visit} {...page} />
          </div>
        )}
        {children}
      </div>
      {full && (
        <dialog ref={dialog} aria-label={`${page.name} website, full screen`} className="site-full" onClose={() => setFull(false)}>
          <div className="flex h-full flex-col">
            <Bar visit={visit} url={url} right={(cls) => <button type="button" aria-label="Close full screen" title="Close" onClick={() => dialog.current.close()} className={`${cls} bg-white/10 text-white`}><X size={17} /></button>} />
            <div className="min-h-0 flex-1"><SitePage key={visit.visit} {...page} /></div>
          </div>
        </dialog>
      )}
    </div>
  );
}
