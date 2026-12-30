import { useState, useEffect, useRef } from "react";

// ── Minimal animation hook (no framer-motion dependency assumed) ──
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

// ── Reusable reveal wrapper ──
function Reveal({ children, delay = 0, dir = "up", className = "" }) {
  const [ref, vis] = useInView();
  const translate = dir === "left" ? "translateX(-60px)" : dir === "right" ? "translateX(60px)" : "translateY(40px)";
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "none" : translate,
        transition: `opacity 0.75s ease ${delay}s, transform 0.75s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

// ════════════════════════════════════════════════════════════
//  Claymorphism styles shared by the About and Blogs pages
// ════════════════════════════════════════════════════════════
export function ClayStyles() {
  return (
    <style>{`
      .ac-root { background: #E4ECD4; color: #14170F; overflow-x: clip; }

      /* Clay = soft drop shadow outside + light/dark rim inside */
      .ac-clay {
        --face: #F5F9EB; --lit: rgba(255,255,255,.95); --dim: rgba(104,128,60,.20); --drop: rgba(84,106,44,.26);
        background: var(--face);
        border-radius: 36px;
        box-shadow:
          16px 20px 40px var(--drop),
          -10px -10px 26px rgba(255,255,255,.65),
          inset 5px 6px 12px var(--lit),
          inset -8px -10px 18px var(--dim);
      }
      .ac-lime  { --face: #B7F63B; --lit: rgba(245,255,214,.9);  --dim: rgba(86,132,0,.34);  --drop: rgba(98,140,18,.34); }
      .ac-sage  { --face: #CFE0AE; --lit: rgba(250,255,238,.85); --dim: rgba(84,112,40,.28); }
      .ac-mint  { --face: #C4E6D0; --lit: rgba(246,255,249,.85); --dim: rgba(48,110,76,.24); }
      .ac-butter{ --face: #F6EDB4; --lit: rgba(255,254,240,.9);  --dim: rgba(150,130,30,.24); }
      .ac-ink   { --face: #20271A; --lit: rgba(214,240,160,.20); --dim: rgba(0,0,0,.55);     --drop: rgba(34,46,16,.42); color: #fff; }

      .ac-ball { border-radius: 9999px; box-shadow:
          8px 10px 20px var(--drop), inset 4px 5px 9px var(--lit), inset -6px -7px 12px var(--dim); }
      .ac-chip { border-radius: 9999px; box-shadow:
          5px 7px 14px var(--drop), inset 2px 3px 5px var(--lit), inset -3px -4px 7px var(--dim); }
      /* On dark panels the white halo would glow, so drop it */
      .ac-flat { box-shadow: 10px 14px 28px rgba(0,0,0,.35), inset 4px 5px 10px var(--lit), inset -6px -8px 14px var(--dim); }

      /* Black backdrop. Each curve = the one inside it + the gap, so the corners stay parallel */
      .ac-hero { position: relative; isolation: isolate; background: #E4ECD4; }
      .ac-hero::before { content: ""; position: absolute; inset: 0; z-index: -1; background: #000; border-radius: 0 0 76px 76px; }
      .ac-hero-panel { border-radius: 56px; box-shadow: inset 5px 6px 12px var(--lit), inset -8px -10px 18px var(--dim); }
      .ac-hero-photo { border-radius: 40px; }
      .ac-hero-pill { display: inline-block; border-radius: 9999px; padding: .06em .34em .14em;
        /* no white halo: it would wash out the headline next to it */
        box-shadow: 12px 16px 32px var(--drop), inset 5px 6px 12px var(--lit), inset -8px -10px 18px var(--dim); }
      .ac-hero-note { border-radius: 30px; }
      @keyframes ac-spin { to { transform: rotate(360deg); } }
      .ac-spin { animation: ac-spin 18s linear infinite; }

      .ac-well { background: #DAE4C6; border-radius: 48px; box-shadow:
          inset 10px 12px 26px rgba(84,106,44,.30), inset -10px -12px 24px rgba(255,255,255,.75); }

      .ac-lift { transition: transform .35s cubic-bezier(.2,.8,.3,1.2); }
      .ac-lift:hover { transform: translateY(-8px); }
      .ac-lift .ac-ball { transition: transform .35s cubic-bezier(.2,.8,.3,1.2); }
      .ac-lift:hover .ac-ball { transform: scale(1.08) rotate(-6deg); }

      .ac-btn { border-radius: 9999px; transition: transform .2s ease, box-shadow .2s ease; }
      .ac-btn:hover { transform: translateY(-3px); }
      .ac-btn:active { transform: translateY(2px) scale(.98);
        box-shadow: 3px 4px 8px var(--drop), inset 6px 7px 14px var(--dim), inset -3px -3px 8px var(--lit); }
      /* Pressed-in text field */
      .ac-field { background: #DAE4C6; border-radius: 9999px; box-shadow:
          inset 6px 7px 14px rgba(84,106,44,.34), inset -5px -6px 12px rgba(255,255,255,.8); }
      /* Clay sitting inside a well: shadow without the white halo */
      .ac-stat { box-shadow: 10px 12px 22px var(--drop), inset 5px 6px 12px var(--lit), inset -8px -10px 18px var(--dim); }

      .ac-btn, .ac-root button { cursor: pointer; }
      .ac-hero button:focus-visible, .ac-hero a:focus-visible, .ac-root button:focus-visible, .ac-root input:focus-visible, .ac-root textarea:focus-visible,
      .ac-root a:focus-visible { outline: 3px solid #14170F; outline-offset: 4px; }
      .ac-ink a:focus-visible, .ac-ink button:focus-visible { outline-color: #B7F63B; }

      .ac-h2 { font-weight: 900; font-size: clamp(2.1rem, 4.6vw, 3.75rem); line-height: 1.05; letter-spacing: -.03em; text-wrap: balance; }

      @keyframes ac-marquee { to { transform: translateX(-50%); } }
      .ac-marquee { width: max-content; animation: ac-marquee 48s linear infinite; }
      .ac-marquee:hover { animation-play-state: paused; }
      @keyframes ac-float { 50% { transform: translateY(-10px); } }
      .ac-float { animation: ac-float 5s ease-in-out infinite; }

      @media (max-width: 640px) { .ac-clay { border-radius: 28px; } .ac-well { border-radius: 34px; }
        .ac-hero::before { border-radius: 0 0 48px 48px; } .ac-hero-panel { border-radius: 36px; } .ac-hero-photo { border-radius: 24px; } .ac-ball, .ac-chip, .ac-hero-pill { border-radius: 9999px; } }
      @media (prefers-reduced-motion: reduce) {
        .ac-marquee, .ac-float, .ac-spin { animation: none; }
        .ac-rv { opacity: 1 !important; transform: none !important; transition: none !important; }
        .ac-lift, .ac-lift:hover, .ac-btn, .ac-btn:hover { transform: none; transition: none; }
      }
    `}</style>
  );
}

export function Rise({ className = "", ...props }) {
  return <Reveal className={`ac-rv ${className}`} {...props} />;
}
