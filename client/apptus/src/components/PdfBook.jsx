import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Download, X, ZoomIn, ZoomOut } from "lucide-react";
import useSize from "./useSize";

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

/* One PDF page drawn at the given CSS width. It is drawn only when it comes near the screen. */
export function PdfPage({ doc, number, width, ratio, label, className = "" }) {
  const holder = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        watcher.disconnect();
      },
      { rootMargin: "300px" },
    );
    watcher.observe(holder.current);
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!doc || !near || !width) return;
    let stale = false;
    let task;
    (async () => {
      try {
        const page = await doc.getPage(number);
        if (stale) return;
        const sharpness = Math.min(window.devicePixelRatio || 1, 2);
        const viewport = page.getViewport({ scale: (width * sharpness) / page.getViewport({ scale: 1 }).width });
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);
        canvas.style.cssText = "display:block;width:100%;height:100%;object-fit:contain";
        task = page.render({ canvas, viewport });
        await task.promise;
        if (!stale) holder.current?.replaceChildren(canvas);
      } catch (error) {
        if (!stale && error?.name !== "RenderingCancelledException") console.error(error);
      }
    })();
    return () => {
      stale = true;
      task?.cancel();
    };
  }, [doc, near, number, width]);

  return (
    <div
      ref={holder}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`overflow-hidden bg-[#F5F9EB] ${className}`}
      style={{ aspectRatio: ratio }}
    />
  );
}

const tool =
  "inline-flex h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#2C3524] px-3 text-sm font-bold text-[#F5F9EB] transition-colors hover:bg-[#3B4730] disabled:cursor-default disabled:opacity-35 disabled:hover:bg-[#2C3524] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#B7F63B]";

/* Full-screen reader. Arrow keys, Home/End and swipe turn the page, Esc closes it. */
export function PdfReader({ doc, ratio, startAt, onClose, fileUrl, fileName }) {
  const dialog = useRef(null);
  const swipeFrom = useRef(null);
  const [stage, size] = useSize();
  const [page, setPage] = useState(startAt);
  const [zoomed, setZoomed] = useState(false);
  const total = doc.numPages;

  useEffect(() => {
    const node = dialog.current;
    const root = document.documentElement;
    const before = root.style.overflow;
    const opener = document.activeElement;
    node.showModal();
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = before;
      node.close();
      opener?.focus?.({ preventScroll: true });
    };
  }, []);

  const goTo = (n) => {
    setPage(clamp(n, 1, total));
    stage.current?.scrollTo(0, 0);
  };

  const onKeyDown = (event) => {
    const next = { ArrowRight: page + 1, PageDown: page + 1, ArrowLeft: page - 1, PageUp: page - 1, Home: 1, End: total }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    goTo(next);
  };

  const onTouchEnd = (event) => {
    if (zoomed || swipeFrom.current === null) return;
    const moved = event.changedTouches[0].clientX - swipeFrom.current;
    swipeFrom.current = null;
    if (Math.abs(moved) > 50) goTo(page + (moved < 0 ? 1 : -1));
  };

  const fit = Math.floor(Math.min(size.width, size.height * ratio));
  const width = zoomed ? Math.max(fit * 1.8, Math.min(size.width, 900)) : fit;

  return (
    <dialog
      ref={dialog}
      aria-label="Brochure reader"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={onKeyDown}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-[#10130C] p-0 text-[#F5F9EB]"
      style={{ fontFamily: "'Syne', sans-serif" }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between gap-3 px-3 py-3 sm:px-5">
          <p className="text-sm font-bold tabular-nums sm:text-base" aria-live="polite">
            Page {page} of {total}
          </p>
          <div className="flex gap-2">
            <button type="button" className={tool} onClick={() => setZoomed(!zoomed)} aria-label={zoomed ? "Fit page to screen" : "Zoom in"}>
              {zoomed ? <ZoomOut className="h-5 w-5" /> : <ZoomIn className="h-5 w-5" />}
            </button>
            <a className={tool} href={fileUrl} download={fileName} aria-label="Download PDF">
              <Download className="h-5 w-5" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button type="button" className={tool} onClick={onClose} aria-label="Close reader">
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={stage}
          className="flex min-h-0 flex-1 overflow-auto"
          onTouchStart={(event) => {
            swipeFrom.current = event.touches.length === 1 ? event.touches[0].clientX : null;
          }}
          onTouchEnd={onTouchEnd}
        >
          <div className="m-auto shrink-0" style={{ width }}>
            <PdfPage doc={doc} number={page} width={width} ratio={ratio} label={`Brochure page ${page} of ${total}`} className="rounded-lg" />
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 px-3 py-3">
          <button type="button" className={tool} onClick={() => goTo(page - 1)} disabled={page === 1}>
            <ChevronLeft className="h-5 w-5" /> Previous
          </button>
          <button type="button" className={tool} onClick={() => goTo(page + 1)} disabled={page === total}>
            Next <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </dialog>
  );
}
