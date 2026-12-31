import { useState } from "react";
import "../components/mobile/mobile.css";
import Hero from "../components/mobile/Hero";
import Tools from "../components/mobile/Tools";
import Platforms from "../components/mobile/Platforms";
import Expertise from "../components/mobile/Expertise";
import Zigzag from "../components/mobile/Zigzag";
import Process from "../components/mobile/Process";
import Industries from "../components/mobile/Industries";
import Pricing from "../components/mobile/Pricing";
import { demoApps } from "../data/mobileApps";

/* The visitor's dream app: chosen once, shown in every phone on the page */
const start = { app: demoApps.find((a) => a.id === "food"), name: "", platform: "ios", light: false };

export default function MobileApp() {
  const [dream, setDream] = useState(start);
  const set = (change) => setDream((d) => ({ ...d, ...change }));
  return (
    <div className="mob overflow-x-hidden bg-white pt-28 text-[#080908]">
      <Hero dream={dream} set={set} />
      <Tools />
      <Platforms dream={dream} set={set} />
      <Expertise dream={dream} />
      <Zigzag />
      <Process dream={dream} />
      <Industries dream={dream} set={set} />
      <Pricing dream={dream} />
    </div>
  );
}
