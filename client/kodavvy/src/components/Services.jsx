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
    <section className="sv-section relative py-28 overflow-hidden">
      <style>{`
        .sv-section {
          background: #FFFFFF;
        }

        /* raised clay card */
        .sv-card {
          background: linear-gradient(145deg, #20241c 0%, #1A1D18 100%);
          border-radius: 36px;
          box-shadow:
            14px 14px 32px rgba(0, 0, 0, 0.65),
            -10px -10px 26px rgba(255, 255, 255, 0.04),
            inset -8px -8px 18px rgba(0, 0, 0, 0.40),
            inset 8px 8px 18px rgba(255, 255, 255, 0.05);
          transition: transform .4s ease, box-shadow .4s ease;
        }
        .sv-card:hover {
          transform: translateY(-8px);
          box-shadow:
            18px 26px 40px rgba(0, 0, 0, 0.70),
            0 0 28px rgba(183, 246, 59, 0.20),
            inset -8px -8px 18px rgba(0, 0, 0, 0.40),
            inset 8px 8px 18px rgba(255, 255, 255, 0.06);
        }

        /* pressed-in clay socket for the service image */
        .sv-socket {
          background: linear-gradient(145deg, #0d0f0c, #12150f);
          border-radius: 26px;
          box-shadow:
            inset 7px 7px 15px rgba(0, 0, 0, 0.70),
            inset -7px -7px 15px rgba(255, 255, 255, 0.04);
        }

        /* small raised clay chip for tech icons */
        .sv-chip {
          background: linear-gradient(145deg, #20241c, #1A1D18);
          border-radius: 9999px;
          box-shadow:
            5px 5px 12px rgba(0, 0, 0, 0.60),
            -4px -4px 10px rgba(255, 255, 255, 0.04),
            inset -2px -2px 5px rgba(0, 0, 0, 0.35),
            inset 2px 2px 5px rgba(255, 255, 255, 0.05);
          transition: transform .3s ease;
        }
        .sv-card:hover .sv-chip { transform: translateY(-3px); }

        @media (prefers-reduced-motion: reduce) {
          .sv-card, .sv-chip { transition: none; }
        }
      `}</style>

      {/* BACKGROUND GLOWS */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#B7F63B]/25 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-[#B7F63B]/25 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* HEADER */}
        <div className="max-w-3xl mb-20">
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#080908]">
        Services{" "}
        <span className="rounded-xl bg-[#B7F63B] px-3 py-0.5 text-[#080908]">
          We Offer
        </span>
      </h2>

        <p className="mt-6 text-[#1A1D18]/70 text-lg">
          We help startups and enterprises design, build, scale, and optimize
          high-performance digital products powered by modern technology and AI.
        </p>
      </div>


        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, i) => (
            <div
              key={i}
              className="sv-card group relative p-8"
            >
              {/* GRADIENT HOVER */}
              <div className="pointer-events-none absolute inset-0 rounded-[36px] bg-linear-to-tr from-[#B7F63B]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              {/* ICON IMAGE */}
              <div className="relative z-10 sv-socket w-20 h-20 flex items-center justify-center mb-6">
                <img
                  src={service.img}
                  alt={service.title}
                  className="w-12 h-12 object-contain"
                />
              </div>

              {/* CONTENT */}
              <h3 className="relative z-10 text-xl font-semibold text-white">
                {service.title}
              </h3>

              <p className="relative z-10 mt-3 text-[#A3A3A3] text-sm leading-relaxed">
                 {service.desc}
              </p>

              {/* TECH ICONS (FIXED & DIFFERENT) */}
              <div className="relative z-10 flex gap-4 mt-6 text-[#B7F63B]">
                {service.icons.map((Icon, idx) => (
                  <span
                    key={idx}
                    className="sv-chip grid h-11 w-11 place-items-center"
                  >
                    <Icon className="text-xl" />
                  </span>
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