import { ClayStyles, Rise } from "./Clay";
import RoadTimeline from "./RoadTimeline";

const steps = [
  {
    title: "Understand & Plan",
    desc: "We analyze your business goals, users, and requirements to create a clear roadmap.",
    tags: ["Business Goals", "Requirements", "Clear Roadmap"],
    tone: "ac-butter",
  },
  {
    title: "Design (UI/UX)",
    desc: "We craft intuitive, clean, and brand-aligned user experiences.",
    tags: ["Intuitive UX", "Clean UI", "On-Brand Design"],
    tone: "ac-mint",
  },
  {
    title: "Development",
    desc: "We build fast, secure, and scalable solutions using modern technologies.",
    tags: ["Fast & Secure", "Scalable Code", "Modern Tech"],
    tone: "ac-sage",
  },
  {
    title: "Testing & Launch",
    desc: "We rigorously test performance and security before launch.",
    tags: ["Performance Tests", "Security Checks", "Go Live"],
    tone: "ac-butter",
  },
  {
    title: "Support & Maintenance",
    desc: "We provide continuous updates, monitoring, and long-term support.",
    tags: ["Regular Updates", "Monitoring", "Long-Term Support"],
    tone: "ac-lime",
  },
];

export default function Workflow() {
  return (
    <section className="ac-root px-5 py-16 sm:px-6 md:py-24">
      <ClayStyles />
      <div className="mx-auto max-w-6xl">
        <Rise className="md:text-center">
          <span className="ac-clay ac-chip ac-lime inline-block px-5 py-2.5 text-sm font-bold">How we deliver</span>
          <h2 className="ac-h2 mt-6">Our Work Flow</h2>
          <p className="mt-4 max-w-[56ch] text-balance text-lg leading-relaxed text-[#48523A] md:mx-auto">
            A simple, transparent process to deliver high-quality digital solutions.
          </p>
        </Rise>
        <RoadTimeline steps={steps} className="mt-12 md:mt-16" />
      </div>
    </section>
  );
}
