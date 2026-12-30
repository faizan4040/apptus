import { useState } from "react";
import "../components/mobile/mobile.css";
import "../components/web/web.css";
import Hero from "../components/web/Hero";
import Stack from "../components/web/Stack";
import Solutions from "../components/web/Solutions";
import Zigzag from "../components/web/Zigzag";
import Process from "../components/web/Process";
import Services from "../components/web/Services";
import Industries from "../components/web/Industries";
import Pricing from "../components/web/Pricing";
import { webSites } from "../data/webSites";

/* The website the visitor builds in the hero. Every demo below uses it. */
const start = () => ({ site: webSites[0], name: "", look: "light", device: window.innerWidth < 640 ? "mobile" : "desktop" });

export default function Webapps() {
  const [dream, setDream] = useState(start);
  const set = (change) => setDream((d) => ({ ...d, ...change }));
  return (
    <div className="mob overflow-x-hidden bg-white pt-28 text-[#080908]">
      <Hero dream={dream} set={set} />
      <Stack dream={dream} />
      <Solutions dream={dream} />
      <Zigzag />
      <Process dream={dream} />
      <Services dream={dream} />
      <Industries dream={dream} />
      <Pricing dream={dream} />
    </div>
  );
}
