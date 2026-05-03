import React from "react";

import health from "../assets/icons/health.png";
import travels from "../assets/icons/travel.png";
import game from "../assets/icons/game.png";
import learning from "../assets/icons/learning.png";
import realstate from "../assets/icons/realstate.png";
import socialmedia from "../assets/icons/socialmedia.png";
import ticket from "../assets/icons/ticket.png";
import food from "../assets/icons/food.png";
import banking from "../assets/icons/banking.png";

const packages = [
  { title: "Healthcare & Fitness", icon: health },
  { title: "Tour & Travel", icon: travels },
  { title: "Gaming & Sports", icon: game },
  { title: "E-Learning", icon: learning },
  { title: "Real Estate", icon: realstate },
  { title: "Social Networking", icon: socialmedia },
  { title: "Event & Tickets", icon: ticket },
  { title: "Food & Restaurant", icon: food },
  { title: "AI & ML", icon: banking },
];

const DigitalPackage = () => {
  return (
   <section
      className="
        relative py-28
        bg-linear-to-br
        from-[#3b0a45] via-[#6b1f7b] to-[#a855f7]
      "
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center max-w-6xl mx-auto mb-18">

          {/* Eyebrow */}
          <p className="uppercase tracking-widest text-3xl font-semibold text-fuchsia-200">
            Complete Digital Package
          </p>

          {/* Main Heading */}
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Transforming Industries Through{" "}
            <span className="bg-linear-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
              Expertise
            </span>
          </h2>

          {/* Description */}
          <p className="text-white/80 text-lg mt-6 leading-relaxed">
            At <span className="font-semibold text-white">kodavvy Technologies</span>, 
            we drive innovation and growth through our deep expertise and innovative
            solutions. We help businesses tackle challenges, embrace change, and
            discover new opportunities across technology, marketing, and design,
            enabling impactful results and transforming possibilities.
          </p>
        </div>

        {/* CARDS */}
        <div className="flex flex-wrap justify-center gap-6">

          {packages.map((item, i) => (
           <div
            key={i}
            className="
              group
              relative
              w-full
              sm:w-[calc(50%-12px)]
              lg:w-[calc(20%-19.2px)]
              max-w-64
              rounded-2xl
              bg-linear-to-br from-purple-600 via-fuchsia-600 to-indigo-600
              shadow-lg
              hover:shadow-2xl
              transition-all duration-300
              p-6
              text-center
              hover:-translate-y-2
              overflow-hidden
            "
          >
            {/* SHINE LAYER */}
            <span
              className="
                pointer-events-none
                absolute
                top-[-50%]
                left-[-50%]
                w-[200%]
                h-[200%]
                bg-linear-to-r
                from-transparent
                via-white/60
                to-transparent
                rotate-45
                -translate-x-full
                group-hover:translate-x-full
                transition-transform
                duration-1200
                ease-in-out
              "
            />

            {/* ICON */}
            <div className="relative z-10 flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-white backdrop-blur flex items-center justify-center shadow-inner">
                <img
                  src={item.icon}
                  alt={item.title}
                  className="w-8 h-8 object-contain"
                />
              </div>
            </div>

            {/* TITLE */}
            <h4 className="relative z-10 text-lg font-semibold text-white">
              {item.title}
            </h4>
          </div>

          ))}

        </div>
      </div>
    </section>
  );
};

export default DigitalPackage;
