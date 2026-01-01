import workflowImg from "../assets/images/workflow.png";

import icon1 from "../assets/icons/icons1.png";
import icon2 from "../assets/icons/icons2.png";
import icon3 from "../assets/icons/icons3.png";
import icon4 from "../assets/icons/icons4.png";
import icon5 from "../assets/icons/icons5.png";

// 🔹 background decorative element
import bgElement from "../assets/icons/workshadow.png";

const Workflow = () => {
  return (
    <section className="relative w-full overflow-hidden">

      {/* 🔶 TOP DIAGONAL LAYERS */}
      <div className="absolute top-7 left-0 w-full h-64 z-10">
        <div
          className="absolute left-0 w-180 h-full bg-fuchsia-200"
          style={{ clipPath: "polygon(0 50%, 100% 0, 100% 40%, 0 70%)" }}
        />
      </div>

      {/* 🔷 MAIN DIAGONAL SECTION */}
      <div
        className="relative bg-fuchsia-800 pt-40 pb-24 z-10"
        style={{ clipPath: "polygon(0 20%, 100% 0, 100% 90%, 0 100%)" }}
      >
        {/* 🔹 BACKGROUND ELEMENT IMAGE */}
        <img
          src={bgElement}
          alt=""
          aria-hidden="true"
          className="
            absolute
            top-1/2 right-0
            -translate-y-1/2
            w-125
            opacity-10
            pointer-events-none
            z-0
          "
        />

        {/* CONTENT */}
        <div className="relative max-w-7xl mx-auto px-6 z-10">

          {/* ===== HEADING ===== */}
          <div className="text-center mb-20">
            <h2 className="text-4xl text-white font-bold font-serif">
              Our <span className="text-white">Work Flow</span>
            </h2>
            <p className="text-white mt-4 text-xl max-w-3xl mx-auto">
              A simple and transparent process to deliver high-quality digital solutions.
            </p>
          </div>

          {/* ===== CONTENT ===== */}
          <div className="grid md:grid-cols-2 gap-16 items-center">

            {/* LEFT IMAGE */}
            <div className="flex justify-center">
              <img
                src={workflowImg}
                alt="Workflow"
                className="h-110 w-110"
              />
            </div>

            {/* RIGHT FLOW */}
            <div className="relative flex flex-col gap-10">

              {/* DOTTED LINE */}
              <div className="absolute left-7 top-0 h-full border-l-2 border-dotted border-white/40" />

              {[
                {
                  icon: icon1,
                  title: "Understand & Plan",
                  desc: "We analyze your business goals, target users, and project requirements to build a clear roadmap."
                },
                {
                  icon: icon2,
                  title: "Design (UI/UX)",
                  desc: "We create clean, intuitive, and brand-aligned designs focused on user experience."
                },
                {
                  icon: icon3,
                  title: "Development",
                  desc: "We build fast, secure, and scalable websites and applications using modern technologies."
                },
                {
                  icon: icon4,
                  title: "Testing & Launch",
                  desc: "We ensure performance, security, and quality before delivering a smooth product launch."
                },
                {
                  icon: icon5,
                  title: "Support & Maintenance",
                  desc: "We provide ongoing updates, improvements, and long-term technical support."
                }
              ].map((item, i) => (
                <div key={i} className="relative flex gap-5 items-start">

                  {/* ICON */}
                  <div
                    className="
                      flex items-center justify-center
                      w-14 h-14
                      rounded-full
                      bg-white
                      ring-2 ring-white
                      shadow-[0_8px_25px_rgba(255,255,255,0.6)]
                      shrink-0
                    "
                  >
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-6 h-6 object-contain"
                    />
                  </div>

                  {/* TEXT */}
                  <div>
                    <h4 className="text-xl font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="text-white/80 text-lg leading-relaxed mt-1">
                      {item.desc}
                    </p>
                  </div>

                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Workflow;
