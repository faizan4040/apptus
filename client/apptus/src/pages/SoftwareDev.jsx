import { useState } from "react";
import "../components/mobile/mobile.css";
import "../components/web/web.css";
import "../components/software/software.css";
import { ai, products, saas, solutions } from "../data/software";
import { aiDemos, saasDemos, solutionDemos } from "../components/software/demos";
import Hero from "../components/software/Hero";
import Showcase from "../components/software/Showcase";
import Process from "../components/software/Process";
import Tech from "../components/software/Tech";
import Challenges from "../components/software/Challenges";
import Industries from "../components/software/Industries";
import Work from "../components/software/Work";
import Planner from "../components/software/Planner";

const start = () => ({ product: products[0], name: "", modules: [] });

export default function SoftwareDev() {
  const [dream, setDream] = useState(start);
  const set = (change) => setDream((d) => ({ ...d, ...change }));
  const name = dream.name.trim() || "Your Company";
  return (
    <div className="mob overflow-x-clip bg-white pt-28 text-[#080908]">
      <Hero dream={dream} set={set} />
      <Showcase id="saas" items={saas} demos={saasDemos} name={name}
        head={{ badge: "SaaS projects", before: "SaaS Products", mark: "People Pay For", after: "Every Month", desc: "Sign-ups, plans, billing and teams: the parts every SaaS needs. Use each one yourself." }} />
      <Showcase id="ai" items={ai} demos={aiDemos} name={name} dark flip
        head={{ badge: "AI projects", before: "AI That Does", mark: "Real Work", after: "For Your Team", desc: "Tools that read, answer, check and predict, so your team can spend time on the rest." }} />
      <Process />
      <Showcase id="solutions" items={solutions} demos={solutionDemos} name={name} dark
        head={{ badge: "Solutions", before: "Software Solutions That", mark: "Power", after: "Your Business Growth", desc: "We build scalable digital platforms designed to automate operations, optimize performance, and unlock new revenue opportunities." }} />
      <Tech />
      <Challenges />
      <Industries modules={dream.modules} setModules={(modules) => set({ modules })} />
      <Work />
      <Planner dream={dream} set={set} />
    </div>
  );
}
