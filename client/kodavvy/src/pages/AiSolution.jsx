import { useState } from "react";
import "../components/mobile/mobile.css";
import "../components/web/web.css";
import "../components/software/software.css";
import "../components/ai/ai.css";
import { ClayStyles } from "../components/Clay";
import Showcase from "../components/software/Showcase";
import Hero from "../components/ai/Hero";
import Models from "../components/ai/Models";
import Agents from "../components/ai/Agents";
import Train from "../components/ai/Train";
import Pipeline from "../components/ai/Pipeline";
import Tech from "../components/ai/Tech";
import Why from "../components/ai/Why";
import Planner from "../components/ai/Planner";
import { projectDemos, solutionDemos } from "../components/ai/demos";
import { projects, solutions, start } from "../data/ai";

export default function AiSolution() {
  const [dream, setDream] = useState(start);
  const set = (change) => setDream((d) => ({ ...d, ...change }));
  const name = dream.name.trim() || "Your Company";
  return (
    <div className="mob overflow-x-clip bg-white text-[#080908]">
      <ClayStyles />
      <Hero dream={dream} set={set} name={name} />
      <Models dream={dream} set={set} name={name} />
      <Showcase
        id="solutions"
        dark
        items={solutions}
        demos={solutionDemos}
        name={name}
        head={{ badge: "AI and ML solutions", before: "AI Powered ", mark: "Business Solutions", desc: "We build intelligent systems that automate processes, predict outcomes and improve decision-making." }}
      />
      <Agents name={name} />
      <Train />
      <Showcase
        id="projects"
        flip
        items={projects}
        demos={projectDemos}
        name={name}
        head={{ badge: "Try our project ideas", before: "AI Powered ", mark: "Projects", desc: "Four AI projects you can use right here. Put in your own words and numbers." }}
      />
      <Pipeline />
      <Tech />
      <Why />
      <Planner dream={dream} set={set} />
    </div>
  );
}
