import workflowImg from "../assets/images/workflow.png";

import icon1 from "../assets/icons/icons1.png";
import icon2 from "../assets/icons/icons2.png";
import icon3 from "../assets/icons/icons3.png";
import icon4 from "../assets/icons/icons4.png";
import icon5 from "../assets/icons/icons5.png";

import bgElement from "../assets/icons/workshadow.png";

const steps = [
  {
    icon: icon1,
    title: "Understand & Plan",
    desc: "We analyze your business goals, users, and requirements to create a clear roadmap."
  },
  {
    icon: icon2,
    title: "Design (UI/UX)",
    desc: "We craft intuitive, clean, and brand-aligned user experiences."
  },
  {
    icon: icon3,
    title: "Development",
    desc: "We build fast, secure, and scalable solutions using modern technologies."
  },
  {
    icon: icon4,
    title: "Testing & Launch",
    desc: "We rigorously test performance and security before launch."
  },
  {
    icon: icon5,
    title: "Support & Maintenance",
    desc: "We provide continuous updates, monitoring, and long-term support."
  }
];

const Workflow = () => {
  return (
    <section className="relative w-full overflow-hidden">

      {/* ================= TOP DIAGONAL LAYER ================= */}
      <div className="absolute top-10 sm:top-16 left-0 w-full h-40 sm:h-52 lg:h-64 z-10">
        <div
          className="absolute inset-0 bg-fuchsia-200"
          style={{
            clipPath: "polygon(0 55%, 100% 5%, 100% 45%, 0 80%)",
          }}
        />
      </div>

      {/* ================= MAIN DIAGONAL SECTION ================= */}
      <div
        className="relative bg-fuchsia-800 pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-24 z-10"
        style={{
          clipPath: "polygon(0 15%, 100% 0, 100% 92%, 0 100%)",
        }}
      >
        {/* BACKGROUND DECORATION */}
        <img
          src={bgElement}
          alt=""
          className="
            absolute
            right-0 top-1/2
            -translate-y-1/2
            w-40 sm:w-64 lg:w-80
            opacity-10
            pointer-events-none
          "
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 z-10">

          {/* ================= HEADING ================= */}
          <div className="text-center mt-10 sm:mb-16 lg:mb-20">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
            Our{" "}
            <span className="bg-linear-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
              Work Flow
            </span>
           </h2>

            <p className="mt-3 sm:mt-4 text-sm sm:text-lg lg:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              A simple, transparent process to deliver high-quality digital solutions.
            </p>
          </div>

          {/* ================= CONTENT GRID ================= */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-center">

            {/* LEFT IMAGE */}
            <div className="flex justify-center">
              <img
                src={workflowImg}
                alt="Workflow"
                className="
                  w-60 sm:w-80 lg:w-105
                  h-auto
                "
              />
            </div>

            {/* RIGHT STEPS */}
            <div className="relative flex flex-col gap-8 sm:gap-10">

              {/* DOTTED LINE */}
              <div className="absolute left-5 sm:left-7 top-0 h-full border-l-2 border-dotted border-white/40" />

              {steps.map((item, i) => (
                <div key={i} className="relative flex gap-4 sm:gap-6 items-start">

                  {/* ICON */}
                  <div
                    className="
                      flex items-center justify-center
                      w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14
                      rounded-full
                      bg-white
                      ring-2 ring-white
                      shadow-[0_6px_20px_rgba(255,255,255,0.5)]
                      shrink-0
                    "
                  >
                    <img
                      src={item.icon}
                      alt={item.title}
                      className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                    />
                  </div>

                  {/* TEXT */}
                  <div>
                    <h4 className="text-base sm:text-lg lg:text-xl font-semibold text-white">
                      {item.title}
                    </h4>
                    <p className="text-white/80 text-sm sm:text-base lg:text-lg leading-relaxed mt-1">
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
