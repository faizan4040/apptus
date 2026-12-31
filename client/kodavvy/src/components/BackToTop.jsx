import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

/* Round arrow in the bottom right corner; appears once the page is scrolled */
export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const check = () => setShow(window.scrollY > 400);
    check();
    window.addEventListener("scroll", check, { passive: true });
    return () => window.removeEventListener("scroll", check);
  }, []);

  const goUp = () => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={goUp}
      aria-label="Back to top"
      className={`group fixed bottom-5 right-5 z-40 grid size-12 cursor-pointer place-items-center rounded-full border-2 border-[#080908] bg-[#B7F63B] text-[#080908] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:bottom-7 sm:right-7 sm:size-14 ${show ? "opacity-100" : "invisible translate-y-4 opacity-0"}`}
    >
      <ArrowUp size={24} strokeWidth={2.5} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}
