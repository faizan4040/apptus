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
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-4xl font-bold font-serif">
            Digital <span className="text-fuchsia-800">Packages</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4">
            We specialize in state-of-the-art software, mobile apps, and effective
            digital marketing strategies to keep your business ahead.
          </p>
        </div>

        {/* CARDS */}
        <div className="flex flex-wrap justify-center gap-6">

          {packages.map((item, i) => (
            <div
              key={i}
              className="
                w-full
                sm:w-[calc(50%-12px)]
                lg:w-[calc(20%-19.2px)]
                max-w-[260px]
                bg-fuchsia-200
                rounded-xl
                shadow-md
                hover:shadow-xl
                transition-all duration-300
                p-6
                text-center
              "
            >
              {/* ICON */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
                  <img
                    src={item.icon}
                    alt={item.title}
                    className="w-8 h-8 object-contain"
                  />
                </div>
              </div>

              {/* TEXT */}
              <h4 className="text-lg font-semibold text-gray-900">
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
