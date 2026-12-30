import { useCallback, useEffect, useRef, useState } from "react";

const now = () => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

/* The visitor's real time, for the status bar */
export function useClock() {
  const [time, setTime] = useState(now);
  useEffect(() => {
    const id = setInterval(() => setTime(now()), 10000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* setTimeout that cleans up after itself when the component goes away */
export function useTimers() {
  const ids = useRef(new Set());
  useEffect(() => {
    const all = ids.current;
    return () => { all.forEach(clearTimeout); all.clear(); };
  }, []);
  return useCallback((fn, ms) => {
    const id = setTimeout(() => { ids.current.delete(id); fn(); }, ms);
    ids.current.add(id);
    return id;
  }, []);
}
