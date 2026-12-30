import { motion as Motion } from "framer-motion";

/* Fades its content in once, when it scrolls into view */
export default function Reveal({ children, className = "", delay = 0 }) {
  return (
    <Motion.div
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </Motion.div>
  );
}
