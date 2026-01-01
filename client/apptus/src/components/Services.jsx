import React from "react";
import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaMobileAlt,
} from "react-icons/fa";
import web_icons from "../assets/icons/web_icons.png"
import app_icons from "../assets/icons/app_icons.png"
import api_icons from "../assets/icons/api_icons.png"
import digital_icons from "../assets/icons/digital_icons.png"
import ecommerce_icons from "../assets/icons/ecommerce_icons.png"
import game_icons from "../assets/icons/game_icons.png"
import software_icons from "../assets/icons/software_icons.png"
import uiux_icons from "../assets/icons/uiux_icons.png"
import devops_icons from "../assets/icons/devops_icons.png"

const services = [
  {
    title: "Website Design and Development",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: web_icons,
  },
  {
    title: "App Design and Development",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: app_icons,
  },
  {
    title: "UI/UX Design",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: uiux_icons,
  },
  {
    title: "Software Development",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: software_icons,
  },
  {
    title: "Digital Marketing",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: digital_icons,
  },
  {
    title: "AI integration",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: api_icons,
  },

    {
    title: "DeVops & Cloud",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: devops_icons,
  },
  {
    title: "Game Development",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: game_icons,
  },
  {
    title: "E-commerce",
    desc: "This service encapsulates the entire process of crafting and building a static or dynamic online presence. From the initial conceptualization to the final implementation, we specialize in creating visually appealing, user-friendly, and functional websites tailored to meet your unique needs.",
    img: ecommerce_icons,
  },
];

const Services = () => {
  return (
    <section className="bg-white py-20">
  <div className="max-w-7xl mx-auto px-6">
    
    {/* SECTION HEADER */}
    <div className="max-w-2xl mb-16">
      <h2 className="text-4xl font-bold mt-2 font-serif">
        Services <span className="text-fuchsia-800"> We Offer </span>
      </h2>
      <p className="text-gray-600 mt-4">
        We offer a range of services to help businesses and individuals
        design, develop, and maintain modern websites and applications.
        Below is an overview of our key services.
      </p>
    </div>

    {/* SERVICES GRID */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-20">
      {services.map((service, i) => (
        <div
  key={i}
  className="relative bg-white rounded-3xl pt-20 pb-8 px-6 shadow-lg hover:shadow-xl transition overflow-visible"
>
  {/* INNER CLIPPED LAYER (triangle + line only) */}
  <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
    
    {/* DIAGONAL LIGHT SHADOW LINE (170deg) */}
    <div
      className="
        absolute -top-1/2 left-1/2 w-[200%] h-px
        bg-linear-to-r from-transparent via-gray-200 to-transparent
        rotate-170
      "
    />

    {/* TRIANGLE — NOW 100% INSIDE */}
    <div className="absolute -top-3 -left-2 w-20 h-20 bg-fuchsia-800 rotate-96 clip-triangle" />

    <div className="absolute -top-2 -left-7 w-28 h-22 bg-fuchsia-800 rotate-135 clip-line" />

  </div>

  {/* CENTER CIRCLE (UNCHANGED, NOT CUT) */}
  <div className="absolute -top-14 left-1/2 -translate-x-1/2 z-10">
    <div className="w-28 h-28 rounded-full bg-white shadow-md flex items-center justify-center">
      <img
        src={service.img}
        alt={service.title}
        className="w-20 h-20 rounded-full object-cover"
      />
    </div>
  </div>

  {/* CARD CONTENT */}
  <h3 className="text-xl font-bold text-center mt-6">
    {service.title}
  </h3>

  <p className="text-gray-600 text-sm text-center mt-3">
    {service.desc}
  </p>

  <div className="flex justify-center gap-4 mt-6 text-fuchsia-800 text-lg">
    <FaReact />
    <FaNodeJs />
    <FaDatabase />
    <FaMobileAlt />
  </div>
</div>

      ))}
    </div>
  </div>

  {/* TRIANGLE CLIP STYLE */}
  <style>{`
    .clip-triangle {
      clip-path: polygon(10% 20%, 10% 100%, 100% 100%);
    }

    .clip-line {
    clip-path: polygon( 0% 40%, 100% 45%, 100% 55%, 0% 50%
  );
}

 
  `}</style>
</section>

  );
};

export default Services;
