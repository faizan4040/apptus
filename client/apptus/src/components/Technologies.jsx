import React from "react";
import wordpress from "../assets/icons/wordpress.png"
import java from "../assets/icons/java.png"
import kotline from "../assets/icons/kotlin.png"
import larevel from "../assets/icons/larevel.png"
import objective from "../assets/icons/objective.png"
import react from "../assets/icons/react.png"
import swift from "../assets/icons/swift.png"
import vue from "../assets/icons/Vue.png"
import angular from "../assets/icons/angular.png"
import flutter from "../assets/icons/Flutter.png"

const techs = [
  { name: "WORDPRESS", desc: "CMS Development", icon: wordpress },
  { name: "KOTLIN", desc: "Android App Development", icon: kotline },
  { name: "OBJECTIVE-C", desc: "Backend Development", icon: objective },
  { name: "FLUTTER", desc: "Hybrid App Development", icon: flutter  },
  { name: "ANGULAR JS", desc: "Front End Development", icon:  angular },
  { name: "JAVA", desc: "Backend Development", icon: java },
  { name: "VUE JS", desc: "Front End Development", icon: vue },
  { name: "REACT JS", desc: "Frontend Development", icon: react },
  { name: "LARAVEL", desc: "Web Backend Development", icon: larevel },
  { name: "Swift", desc: "Web Backend Development", icon: swift },
];

// duplicate for seamless animation
const loopData = [...techs, ...techs];

const Technologies = () => {
  return (
    <section className="py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADER (TOP RIGHT) */}
        <div className="flex justify-end mb-14">
          <div className="max-w-2xl text-right">
            <h2 className="text-4xl font-bold font-serif">
          Technologies <span className="text-fuchsia-800">We Use</span>
        </h2>
            <p className="text-gray-600 text-lg mt-4">
              We specialize in state-of-the-art software, mobile apps, 
              and effective digital marketing strategies to keep your business ahead. 
              Our team blends creativity and technical expertise to transform your 
              ideas into results.
            </p>
          </div>
        </div>

        {/* SLIDERS */}
        <div className="space-y-10">

          {/* ROW 1 → LEFT */}
          <div className="relative overflow-hidden">
            <div className="flex gap-6 animate-slide-left">
              {loopData.map((t, i) => (
                <MiniCard key={`l1-${i}`} tech={t} />
              ))}
            </div>
          </div>

          {/* ROW 2 → RIGHT */}
          <div className="relative overflow-hidden">
            <div className="flex gap-6 animate-slide-right">
              {loopData.map((t, i) => (
                <MiniCard key={`r-${i}`} tech={t} />
              ))}
            </div>
          </div>

          {/* ROW 3 → LEFT */}
          <div className="relative overflow-hidden">
            <div className="flex gap-6 animate-slide-left">
              {loopData.map((t, i) => (
                <MiniCard key={`l2-${i}`} tech={t} />
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* CSS ANIMATIONS */}
      <style>{`
        @keyframes slideLeft {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes slideRight {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slideLeft 22s linear infinite;
        }
        .animate-slide-right {
          animation: slideRight 22s linear infinite;
        }
      `}</style>
    </section>
  );
};

const MiniCard = ({ tech }) => (
  <div
    className="
      min-w-[260px]
      bg-gray-50
      rounded-xl
      shadow-md
      px-5 py-4
      flex items-center gap-4
      hover:shadow-xl
      transition
    "
  >
    <img
      src={tech.icon}
      alt={tech.name}
      className="w-10 h-10 object-contain"
    />
    <div>
      <h4 className="font-semibold text-gray-900 text-sm">
        {tech.name}
      </h4>
      <p className="text-gray-500 text-xs">
        {tech.desc}
      </p>
    </div>
  </div>
);

export default Technologies;
