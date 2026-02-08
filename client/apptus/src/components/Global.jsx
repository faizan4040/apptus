import React from "react";
import worldImg from "../assets/images/global.png";

import logo1 from "../assets/icons/icons.png";
import logo2 from "../assets/icons/icons.png";
import logo3 from "../assets/icons/icons.png";
import logo4 from "../assets/icons/icons.png";
import logo5 from "../assets/icons/icons.png";
import logo6 from "../assets/icons/icons.png";
import logo7 from "../assets/icons/icons.png";
import logo8 from "../assets/icons/icons.png";
import logo9 from "../assets/icons/icons.png";
import logo10 from "../assets/icons/icons.png";
import logo11 from "../assets/icons/icons.png";
import logo12 from "../assets/icons/icons.png";

const logos = [
  logo1, logo2, logo3, logo4, logo5, logo6,
  logo7, logo8, logo9, logo10, logo11, logo12,
];

const Global = () => {
  return (
    <section className="w-full px-5 sm:px-8 md:px-16 lg:px-24 py-14">

      {/* ================= HEADING ================= */}
      <div className="flex justify-center lg:justify-end mb-8 lg:mr-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center lg:text-right text-gray-900">
        We Serve{" "}
        <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
          Globally
        </span>
      </h2>

      </div>

      {/* ================= WORLD IMAGE ================= */}
      <div className="w-full mb-14 flex justify-center">
        <img
          src={worldImg}
          alt="Global Presence"
          className="
            w-full
            max-w-7xl
            h-auto
            max-h-105
            sm:max-h-120
            object-contain
          "
        />
      </div>

      {/* ================= LOGOS GRID ================= */}
      <div
  className="
    max-w-6xl mx-auto
    grid
    grid-cols-2
    sm:grid-cols-3
    lg:grid-cols-6
  "
>
  {logos.map((logo, index) => (
    <div
      key={index}
      className={`
        flex items-center justify-center py-6
        border-fuchsia-200

        /* DESKTOP (6 columns) */
        ${index < logos.length - 6 ? "lg:border-b" : ""}
        ${index % 6 !== 5 ? "lg:border-r" : ""}

        /* TABLET (3 columns) */
        ${index < logos.length - 3 ? "sm:border-b" : ""}
        ${index % 3 !== 2 ? "sm:border-r" : ""}

        /* MOBILE (2 columns) */
        ${index < logos.length - 2 ? "border-b" : ""}
        ${index % 2 !== 1 ? "border-r" : ""}
      `}
    >
      <img
        src={logo}
        alt="Client Logo"
        className="h-8 sm:h-9 lg:h-10 object-contain"
      />
    </div>
  ))}
</div>


    </section >
  );
};

export default Global;
