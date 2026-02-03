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

const Achievement = () => {
  return (
    <section className="py-10 sm:py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif">
            Our <span className="text-fuchsia-800">Achievements</span>
          </h2>

          <p className="text-gray-600 text-sm sm:text-base lg:text-lg mt-3 sm:mt-4">
            At our company, we flatter ourselves on providing excellence and
            achieving impactful results for our clients. These milestones
            represent our journey and commitment.
          </p>
        </div>

        {/* Achievement Icons */}
        <div
          className="
            grid 
            grid-cols-2 sm:grid-cols-3 lg:grid-cols-5
            gap-4 sm:gap-6 lg:gap-8
            place-items-center
          "
        >
          {achievements.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="
                  flex items-center justify-center

                  w-16 h-16
                  sm:w-20 sm:h-20
                  lg:w-24 lg:h-24

                  rounded-full
                  bg-gray-100
                  shadow-md

                  hover:bg-fuchsia-800 hover:text-white
                  transition-all duration-300
                "
              >
                <Icon className="text-2xl sm:text-3xl lg:text-4xl" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievement;
