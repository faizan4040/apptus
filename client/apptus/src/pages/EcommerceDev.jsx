import { useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Hero from "../components/ecommerce/Hero";
import DemoStore from "../components/ecommerce/DemoStore";
import Platforms from "../components/ecommerce/Platforms";
import Stores from "../components/ecommerce/Stores";
import Modules from "../components/ecommerce/Modules";
import PlanBuilder from "../components/ecommerce/PlanBuilder";
import "../components/ecommerce/ecommerce.css";

const EcommerceDev = () => {
  /* The visitor's plan: filled from the platform and module sections, sent from the last one */
  const [platform, setPlatform] = useState("");
  const [chosen, setChosen] = useState([]);
  const plan = useRef(null);

  const toggle = (id) => setChosen((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));
  const showPlan = () => {
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // wait a frame, so an open dialog has released the page scroll first
    requestAnimationFrame(() => plan.current.scrollIntoView({ behavior: smooth ? "smooth" : "auto" }));
  };

  return (
    <MotionConfig reducedMotion="user">
      <Hero />
      <DemoStore />
      <Platforms onChoose={(id) => { setPlatform(id); showPlan(); }} />
      <Stores />
      <Modules chosen={chosen} onToggle={toggle} onPlan={showPlan} />
      <PlanBuilder ref={plan} platform={platform} onPlatform={setPlatform} chosen={chosen} onToggle={toggle} />
    </MotionConfig>
  );
};

export default EcommerceDev;
