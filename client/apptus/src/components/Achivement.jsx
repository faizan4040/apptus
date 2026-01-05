import React from "react";
import {
  FaUsers,
  FaProjectDiagram,
  FaTrophy,
  FaSmile,
  FaGlobe,
} from "react-icons/fa";

const achievements = [
  { icon: FaUsers },
  { icon: FaProjectDiagram },
  { icon: FaTrophy },
  { icon: FaSmile },
  { icon: FaGlobe },
];

const Achivement = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-4xl font-bold font-serif">
            Our <span className="text-fuchsia-800">Achievements</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4">
            At our company, we flatter ourselves on providing 
            excellence and achieving impactful results for our clients. 
            Here are some landmarks and triumphs that represent our journey:
          </p>
        </div>

        {/* ACHIEVEMENT ICON CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 place-items-center">
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="
                  w-24 h-24
                  flex items-center justify-center
                  rounded-full
                  bg-gray-100
                  shadow-md
                  hover:bg-fuchsia-800
                  hover:text-white
                  transition-all duration-300
                "
              >
                <Icon className="text-4xl" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Achivement;
