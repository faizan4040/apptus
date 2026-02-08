import React, { useState } from "react";
import {
  FaUsers,
  FaProjectDiagram,
  FaTrophy,
  FaSmile,
  FaGlobe,
  FaTimes,
} from "react-icons/fa";

/* =======================
   ACHIEVEMENT DATA
======================= */
const achievements = [
  {
    icon: FaUsers,
    value: "120+",
    label: "Happy Clients",
    title: "Trusted by Happy Clients",
    description:
      "We have built long-term relationships by delivering reliable, scalable, and high-quality solutions tailored to client needs.",
    mediaType: "image",
    media: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d",
  },
  {
    icon: FaProjectDiagram,
    value: "300+",
    label: "Projects Delivered",
    title: "Projects That Deliver Results",
    description:
      "From startups to enterprises, we’ve successfully delivered projects across web, mobile, and cloud platforms.",
    mediaType: "image",
    media: "https://images.unsplash.com/photo-1553877522-43269d4ea984",
  },
  {
    icon: FaTrophy,
    value: "15+",
    label: "Awards Won",
    title: "Award-Winning Excellence",
    description:
      "Our work has been recognized for innovation, quality, and performance across multiple industries.",
    mediaType: "image",
    media: "https://images.unsplash.com/photo-1518544887878-4d2f8f07b04b",
  },
  {
    icon: FaSmile,
    value: "98%",
    label: "Client Satisfaction",
    title: "Customer-First Approach",
    description:
      "Client satisfaction drives everything we do. We listen, adapt, and continuously improve.",
    mediaType: "video",
    media: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
  {
    icon: FaGlobe,
    value: "10+",
    label: "Countries Served",
    title: "Global Reach",
    description:
      "We serve clients across the globe with seamless communication, support, and delivery.",
    mediaType: "image",
    media: "https://images.unsplash.com/photo-1502920917128-1aa500764ce7",
  },
];

/* =======================
   MAIN COMPONENT
======================= */
const Achievement = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(achievements[0]);

  return (
    <>
      {/* ===== SECTION ===== */}
      <section className="py-20 bg-linear-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
              Our{" "}
              <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                Achievements
              </span>
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              Click on any achievement to explore detailed insights.
            </p>
          </div>

          {/* ===== CARDS ===== */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {achievements.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  onClick={() => {
                    setActive(item);
                    setIsOpen(true);
                  }}
                  className="
                    cursor-pointer
                    bg-white
                    rounded-2xl
                    p-6
                    text-center
                    shadow-md
                    hover:shadow-xl
                    hover:-translate-y-2
                    transition-all
                  "
                >
                  <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-full bg-fuchsia-100 text-fuchsia-800 mb-4">
                    <Icon className="text-3xl" />
                  </div>
                  <h3 className="text-2xl font-bold">{item.value}</h3>
                  <p className="text-gray-600 text-sm">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== MODAL ===== */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-6xl rounded-2xl overflow-hidden relative">

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
            >
              <FaTimes size={22} />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-3 min-h-130">

              {/* LEFT SIDE MENU */}
              <div className="bg-gray-50 p-6 space-y-3">
                {achievements.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => setActive(item)}
                    className={`
                      w-full text-left px-4 py-3 rounded-lg font-medium
                      transition
                      ${
                        active.label === item.label
                          ? "bg-fuchsia-800 text-white"
                          : "hover:bg-gray-200"
                      }
                    `}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {/* RIGHT SIDE CONTENT */}
              <div className="md:col-span-2 p-6 flex flex-col">
                <h3 className="text-2xl sm:text-3xl font-bold mb-2">
                  {active.title}
                </h3>

                <p className="text-gray-600 mb-6">
                  {active.description}
                </p>

                <div className="flex-1 rounded-xl overflow-hidden bg-black">
                  {active.mediaType === "video" ? (
                    <video
                      src={active.media}
                      autoPlay
                      muted
                      loop
                      controls
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <img
                      src={active.media}
                      alt={active.label}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Achievement;
