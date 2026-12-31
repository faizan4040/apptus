import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { ClayStyles } from "../Clay";
import { projectsData } from "../../pages/projectsData";

/* Our own store projects, by their id in projectsData. Add an id here to show another one. */
const images = [18, 17, 8, 15]
  .map((id) => projectsData.find((p) => p.id === id))
  .filter(Boolean)
  .map((p) => ({ src: p.image, title: p.title, type: p.type, alt: `${p.title} website` }));

/* Black shows the photo as it is, the other colors tint it */
const colors = [
  { name: "Black", value: "#000000" },
  { name: "Blue", value: "#2563eb" },
  { name: "Red", value: "#dc2626" },
  { name: "Green", value: "#16a34a" },
];

const rise = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };

export default function Hero() {
  const [active, setActive] = useState(0);
  const [color, setColor] = useState(colors[0]);
  const [picked, setPicked] = useState(false); // the visitor chose an image, so stop the slideshow
  const [hovered, setHovered] = useState(false);
  const reduced = useReducedMotion();
  const tinted = color !== colors[0];

  useEffect(() => {
    if (picked || hovered || reduced) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % images.length), 5000);
    return () => clearInterval(timer);
  }, [picked, hovered, reduced]);

  return (
    <section className="ac-hero ecom-hero flex min-h-[min(100svh,820px)] px-3 pb-3 pt-22 text-[#14170F] sm:px-5 sm:pb-5 sm:pt-26">
      <ClayStyles />
      <div className="ac-clay ac-hero-panel flex w-full min-w-0 items-center">
        <div className="mx-auto grid w-full min-w-0 max-w-425 items-center gap-10 px-4 py-7 sm:px-8 md:px-12 lg:grid-cols-2 lg:gap-12 lg:py-5">
          <Motion.div
            className="flex min-w-0 gap-3 sm:gap-4"
            variants={stagger}
            initial="hidden"
            animate="show"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
          >
            <div className="flex flex-col justify-between gap-3">
              {images.map((image, i) => (
                <Motion.button
                  key={image.src}
                  type="button"
                  variants={rise}
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => { setActive(i); setPicked(true); }}
                  aria-label={`Show image ${i + 1}: ${image.alt}`}
                  aria-pressed={i === active}
                  className={`w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 shrink-0 rounded-2xl overflow-hidden cursor-pointer border-3 hover:border-[#b7f63b] transition-colors shadow-[0_8px_18px_rgba(84,106,44,0.3)] ${i === active ? "border-[#b7f63b] outline-2 outline-[#14170F]" : "border-white"}`}
                >
                  <img src={image.src} alt="" className="w-full h-full object-cover" />
                </Motion.button>
              ))}
            </div>
            <Motion.div variants={rise} className="flex-1 min-w-0">
              <div
                className="relative ecom-stage w-full @container rounded-3xl overflow-hidden isolate bg-[#12150f] transition-shadow duration-700"
                style={{ boxShadow: tinted ? `0 24px 70px -12px ${color.value}` : "0 0 0 0 transparent" }}
              >
                <AnimatePresence initial={false}>
                  <Motion.div key={active} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.7 }}>
                    {/* Wide box: the whole screenshot over a blurred copy. Narrow box: the screenshot fills it. */}
                    <img src={images[active].src} alt="" className="absolute inset-0 w-full h-full object-cover scale-125 blur-2xl brightness-50" />
                    <Motion.img
                      src={images[active].src}
                      alt={images[active].alt}
                      className="absolute inset-0 w-full h-full object-cover @2xs:inset-auto @2xs:left-4 @2xs:top-[44%] @2xs:-translate-y-1/2 @2xs:w-[calc(100%-2rem)] @2xs:h-auto @2xs:rounded-xl @2xs:shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
                      initial={{ scale: 1.08 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.7 }}
                    />
                  </Motion.div>
                </AnimatePresence>
                <span
                  aria-hidden="true"
                  data-tint
                  className="absolute inset-0 z-10 mix-blend-color transition-all duration-500"
                  style={{ backgroundColor: color.value, opacity: tinted ? 0.85 : 0 }}
                />
                <p className="absolute inset-x-0 bottom-0 z-20 px-4 pb-4 pt-12 text-white bg-linear-to-t from-black/85 to-transparent">
                  <span className="block font-semibold">{images[active].title}</span>
                  <span className="block text-sm text-gray-300">{images[active].type}</span>
                </p>
              </div>
            </Motion.div>
          </Motion.div>

          <Motion.div variants={stagger} initial="hidden" animate="show" className="min-w-0">
            <Motion.p variants={rise} className="ac-clay ac-chip ac-lime inline-block px-5 py-2 text-xs font-bold uppercase tracking-widest">E-Commerce Development</Motion.p>
            <Motion.h1 variants={rise} className="mt-3 text-4xl font-extrabold leading-[1.15] xl:text-5xl xl:leading-[1.12]">The Best Online <span className="ac-clay ac-hero-pill ac-lime">eCommerce</span> Development Company!</Motion.h1>
            <Motion.p variants={rise} className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#4A5040]">
              We don't just develop eCommerce websites; we create digital shopping experiences that engage, convert, and
              retain customers. As one of the leading online eCommerce development companies, we specialize in crafting
              customized eCommerce solutions that are both functional and visually appealing.
            </Motion.p>
            <Motion.div variants={rise} className="mt-4 flex flex-wrap items-end gap-x-12 gap-y-3">
              <p className="text-4xl font-extrabold leading-none">₹65000</p>
              <div>
                <p className="mb-2 font-semibold" id="hero-color">Select Color</p>
                <div className="flex gap-3" role="group" aria-labelledby="hero-color">
                  {colors.map((c) => (
                    <Motion.button
                      key={c.value}
                      type="button"
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setColor(c)}
                      aria-label={c.name}
                      aria-pressed={c === color}
                      className={`w-8 h-8 rounded-full cursor-pointer border-3 border-[#F5F9EB] transition-shadow ${c === color ? "ring-2 ring-[#14170F]" : "ring-1 ring-black/15"}`}
                      style={{ backgroundColor: c.value }}
                    />
                  ))}
                </div>
              </div>
            </Motion.div>
            <Motion.div variants={rise} className="mt-5">
              <Link to="/contactus" className="ac-clay ac-chip ac-lime ac-btn inline-block px-8 py-3.5 font-bold">Contact kodavvy</Link>
            </Motion.div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
}
