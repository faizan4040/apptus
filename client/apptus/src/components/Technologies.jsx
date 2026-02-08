import React from "react";

import wordpress from "../assets/icons/wordpress.png";
import java from "../assets/icons/java.png";
import kotlin from "../assets/icons/kotlin.png";
import laravel from "../assets/icons/larevel.png";
import objective from "../assets/icons/objective.png";
import react from "../assets/icons/react.png";
import swift from "../assets/icons/swift.png";
import vue from "../assets/icons/Vue.png";
import angular from "../assets/icons/angular.png";
import flutter from "../assets/icons/Flutter.png";

const techs = [
  { name: "WORDPRESS", desc: "CMS Development", icon: wordpress },
  { name: "KOTLIN", desc: "Android App Development", icon: kotlin },
  { name: "OBJECTIVE-C", desc: "Backend Development", icon: objective },
  { name: "FLUTTER", desc: "Hybrid App Development", icon: flutter },
  { name: "ANGULAR", desc: "Frontend Development", icon: angular },
  { name: "JAVA", desc: "Backend Development", icon: java },
  { name: "VUE JS", desc: "Frontend Development", icon: vue },
  { name: "REACT JS", desc: "Frontend Development", icon: react },
  { name: "LARAVEL", desc: "Web Backend Development", icon: laravel },
  { name: "SWIFT", desc: "iOS Development", icon: swift },
];

const loopData = [...techs, ...techs];

const Technologies = () => {
  return (
    <section className="py-16 sm:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ================= HEADER ================= */}
        <div className="mb-12 sm:mb-16 flex justify-center lg:justify-end">
          <div className="max-w-2xl text-center lg:text-right">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-black">
              Technologies{" "}
              <span className="bg-linear-to-r from-fuchsia-400 to-purple-400 bg-clip-text text-transparent">
                We Use
              </span>
            </h2>

            <p className="text-gray-600 text-sm sm:text-base lg:text-lg mt-4 leading-relaxed">
              We specialize in modern software, scalable mobile apps,
              and robust digital solutions to keep your business ahead.
            </p>
          </div>
        </div>

        {/* ================= SLIDERS ================= */}
        <div className="space-y-6 sm:space-y-10">

          <Slider direction="left" />
          <Slider direction="right" />
          <div className="hidden sm:block">
            <Slider direction="left" />
          </div>

        </div>
      </div>

      {/* ================= ANIMATIONS ================= */}
      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes slideRight {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .slide-left {
          animation: slideLeft 26s linear infinite;
        }
        .slide-right {
          animation: slideRight 26s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .slide-left,
          .slide-right {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
};

const Slider = ({ direction }) => (
  <div className="relative overflow-hidden">
    <div
      className={`
        flex gap-4 sm:gap-6
        ${direction === "left" ? "slide-left" : "slide-right"}
      `}
    >
      {loopData.map((tech, i) => (
        <MiniCard key={`${direction}-${i}`} tech={tech} />
      ))}
    </div>
  </div>
);

const MiniCard = ({ tech }) => (
  <div
    className="
      min-w-50
      sm:min-w-57.5
      lg:min-w-65
      bg-gray-50
      rounded-xl
      shadow-md
      px-4 py-3 sm:px-5 sm:py-4
      flex items-center gap-3 sm:gap-4
      hover:shadow-xl
      transition
    "
  >
    <img
      src={tech.icon}
      alt={tech.name}
      className="w-8 h-8 sm:w-10 sm:h-10 object-contain"
    />
    <div>
      <h4 className="font-semibold text-gray-900 text-xs sm:text-sm">
        {tech.name}
      </h4>
      <p className="text-gray-500 text-[11px] sm:text-xs">
        {tech.desc}
      </p>
    </div>
  </div>
);

export default Technologies;
