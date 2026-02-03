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
    <section className="w-full px-6 md:px-24 py-16 background-attachment-fixed">

      {/* Top Right Heading */}
      <div className="flex justify-end mb-6 mr-12">
        <h2 className="text-4xl font-bold font-serif">
          We Serve <span className="text-fuchsia-800">Globally</span>
        </h2>
      </div>

      {/* World Image */}
      <div className="w-full mb-12 flex justify-center">
        <img
          src={worldImg}
          alt="Global Presence"
          className="w-full max-w-7xl h-75 object-contain"
        />
      </div>

      {/* Logos Table (2 rows × 6 columns) */}
      <div className="max-w-6xl mx-auto grid grid-cols-6">
        {logos.map((logo, index) => (
          <div
            key={index}
            className={`
              flex items-center justify-center py-6
              ${index < 6 ? "border-b border-fuchsia-800" : ""}
              ${index % 6 !== 5 ? "border-r border-fuchsia-800" : ""}
            `}
          >
            <img
              src={logo}
              alt="Client Logo"
              className="h-10 object-contain"
            />
          </div>
        ))}
      </div>

    </section>
  );
};

export default Global;
