import React from "react";

// example icons – replace with your real ones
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
  { title: "Banking & Finance", icon: banking },
];

const DigitalPackage = () => {
  return (
    <section className="py-20 ">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-4xl font-bold font-serif">
          Digital <span className="text-fuchsia-800">Packages</span>
        </h2>
          <p className="text-gray-600 text-lg mt-4">
            We specialize in state-of-the-art software, mobile apps, and effective
             digital marketing strategies to keep your business ahead. 
             Our team blends creativity and technical expertise to transform
              your ideas into results.
          </p>
        </div>

        {/* CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 place-items-center">

          {packages.map((item, i) => (
            <div
              key={i}
              className="
                w-full max-w-[260px]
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
