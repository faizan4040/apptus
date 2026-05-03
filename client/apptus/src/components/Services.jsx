import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaMobileAlt,
  FaFigma,
  FaCloud,
  FaRobot,
  FaShoppingCart,
  FaGamepad,
  FaBullhorn,
  FaCode,
} from "react-icons/fa";

import web_icons from "../assets/icons/web_icons.png";
import app_icons from "../assets/icons/app_icons.png";
import api_icons from "../assets/icons/api_icons.png";
import digital_icons from "../assets/icons/digital_icons.png";
import ecommerce_icons from "../assets/icons/ecommerce_icons.png";
import game_icons from "../assets/icons/game_icons.png";
import software_icons from "../assets/icons/software_icons.png";
import uiux_icons from "../assets/icons/uiux_icons.png";
import devops_icons from "../assets/icons/devops_icons.png";

const services = [
  {
    title: "Website Design & Development",
    img: web_icons,
    icons: [FaReact, FaNodeJs, FaDatabase],
    desc: "We build fast, SEO-friendly, and scalable websites using modern technologies like React and Node.js, ensuring performance and great user experience."
  },
  {
    title: "App Design & Development",
    img: app_icons,
    icons: [FaMobileAlt, FaReact, FaNodeJs],
    desc: "We create high-performance mobile apps with seamless UI and smooth functionality, optimized for both Android and iOS platforms."
  },
  {
    title: "UI / UX Design",
    img: uiux_icons,
    icons: [FaFigma, FaCode],
    desc: "We design intuitive and user-centered interfaces that enhance user engagement and deliver a visually appealing digital experience."
  },
  {
    title: "Software Development",
    img: software_icons,
    icons: [FaCode, FaDatabase, FaNodeJs],
    desc: "We develop custom software solutions tailored to your business needs, focusing on scalability, security, and efficiency."
  },
  {
    title: "Digital Marketing",
    img: digital_icons,
    icons: [FaBullhorn, FaShoppingCart],
    desc: "We help you grow your business with SEO, social media marketing, and performance campaigns that drive real results and conversions."
  },
  {
    title: "AI Integration",
    img: api_icons,
    icons: [FaRobot, FaDatabase],
    desc: "We integrate AI-powered solutions like chatbots, automation, and analytics to make your business smarter and more efficient."
  },
  {
    title: "DevOps & Cloud",
    img: devops_icons,
    icons: [FaCloud, FaNodeJs],
    desc: "We streamline development and deployment using cloud platforms and DevOps practices for faster delivery and reliable infrastructure."
  },
  {
    title: "Game Development",
    img: game_icons,
    icons: [FaGamepad, FaCode],
    desc: "We design and develop engaging games with smooth performance, interactive gameplay, and immersive user experiences."
  },
  {
    title: "E-commerce Solutions",
    img: ecommerce_icons,
    icons: [FaShoppingCart, FaDatabase, FaReact],
    desc: "We build secure and scalable e-commerce platforms with seamless checkout, payment integration, and high conversion rates."
  },
];

const Services = () => {
  return (
    <section className="relative py-28 bg-linear-to-b from-white to-fuchsia-50 overflow-hidden">
      {/* BACKGROUND GLOWS */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-fuchsia-400/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="max-w-3xl mb-20">
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
        Services{" "}
        <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
          We Offer
        </span>
      </h2>

        <p className="mt-6 text-gray-600 text-lg">
          We help startups and enterprises design, build, scale, and optimize
          high-performance digital products powered by modern technology and AI.
        </p>
      </div>


        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <div
              key={i}
              className="
                group relative rounded-3xl
                bg-white/70 backdrop-blur-xl
                border border-white/40
                p-8
                shadow-lg
                transition-all duration-500
                hover:-translate-y-2 hover:shadow-2xl
              "
            >
              {/* GRADIENT HOVER */}
              <div className="absolute inset-0 rounded-3xl bg-linear-to-tr from-fuchsia-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* ICON IMAGE */}
              <div className="relative z-10 w-20 h-20 rounded-2xl bg-white shadow-md flex items-center justify-center mb-6">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-12 h-12 object-contain"
                />
              </div>

              {/* CONTENT */}
              <h3 className="relative z-10 text-xl font-semibold text-gray-900">
                {service.title}
              </h3>

              <p className="relative z-10 mt-3 text-gray-600 text-sm leading-relaxed">
                 {service.desc}
              </p>

              {/* TECH ICONS (FIXED & DIFFERENT) */}
              <div className="relative z-10 flex gap-5 mt-6 text-fuchsia-800 opacity-80">
                {service.icons.map((Icon, idx) => (
                  <Icon
                    key={idx}
                    className="text-2xl transition-transform duration-300 group-hover:scale-110"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
