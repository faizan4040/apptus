import { useState } from "react";

/* One visit to a demo website: its history and what the visitor did there.
   Several browsers can share one visit, so they stay in step. */
export default function useSite(start = "home") {
  const [trail, setTrail] = useState([start]);
  const [mem, setMem] = useState({});
  const [visit, setVisit] = useState(0);
  const [opened, setOpened] = useState(1);
  const page = trail[trail.length - 1];
  return {
    page, mem, visit, opened,
    canBack: trail.length > 1,
    go: (to) => {
      if (to === page) return;
      setTrail((t) => [...t, to]);
      setOpened((n) => n + 1);
    },
    back: () => setTrail((t) => (t.length > 1 ? t.slice(0, -1) : t)),
    keep: (change) => setMem((m) => ({ ...m, ...(typeof change === "function" ? change(m) : change) })),
    reload: () => { setMem({}); setVisit((v) => v + 1); },
  };
}
