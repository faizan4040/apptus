import React from "react";
import DiscoverGemsSection from "./DiscoverGemsSection";
import DesignBanner from "./DesignBanner";

import uiux_1 from "../assets/images/uiux_1.gif";
import uiux_2 from "../assets/images/uiux_2.jpg";
import uiux_3 from "../assets/images/uiux_3.jpg";
import designer from "../assets/images/designer.jpg";

import {
  FaPenNib,
  FaLaptopCode,
  FaMobileAlt,
  FaBullhorn,
} from "react-icons/fa";

const services = [
  {
    title: "Logo Design",
    desc: "Unique, memorable logos that define your brand identity.",
    icon: FaPenNib,
    back: "Brand-first logo systems with strategy & research.",
  },
  {
    title: "Web Design",
    desc: "High-quality UI/UX focused responsive websites.",
    icon: FaLaptopCode,
    back: "Conversion-focused layouts with modern UX patterns.",
  },
  {
    title: "Mobile App Design",
    desc: "Intuitive mobile interfaces for better engagement.",
    icon: FaMobileAlt,
    back: "iOS & Android UI systems with smooth flows.",
  },
  {
    title: "Digital Marketing",
    desc: "Creative campaigns that drive real results.",
    icon: FaBullhorn,
    back: "Performance-driven visuals & brand storytelling.",
  },
];

const Design = () => {
  return (
    <div className="w-full">
      {/* HERO */}
      <DesignBanner />

      {/* CASE STUDY */}
      <section className="py-32 bg-linear-to-b from-[#0b0b0f] to-[#111827] text-white">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <span className="text-fuchsia-500 font-semibold tracking-wide">
              UI/UX CASE STUDY
            </span>

            <h2 className="text-4xl lg:text-5xl font-extrabold">
              Designing Experiences <br />
              <span className="text-fuchsia-500">Users Love & Convert</span>
            </h2>

            <p className="text-gray-400 max-w-xl">
              We design data-driven, conversion-focused UI/UX experiences that
              reduce friction and increase engagement.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4">
              <div>
                <h3 className="text-3xl font-bold">+42%</h3>
                <p className="text-gray-400 text-sm">Conversion Rate</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold">3x</h3>
                <p className="text-gray-400 text-sm">Engagement</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold">90%</h3>
                <p className="text-gray-400 text-sm">Retention</p>
              </div>
            </div>

            <button className="bg-fuchsia-600 hover:bg-fuchsia-700 px-6 py-3 rounded-full font-semibold">
              View Case Study →
            </button>
          </div>

          <div className="relative grid grid-cols-2 gap-6">
            <img src={uiux_1} className="rounded-2xl shadow-2xl" />
            <img src={uiux_2} className="rounded-2xl shadow-2xl" />
            <img src={uiux_2} className="rounded-2xl shadow-2xl" />
            <img src={uiux_3} className="rounded-2xl shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="py-28 bg-white">

  <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

    {/* LEFT IMAGE */}
    <div className="relative group">

      <div className="absolute -inset-4 bg-fuchsia-100 rounded-[40px] blur-2xl opacity-40"></div>

      <img
        src={designer}
        alt="Help Support"
        className="relative rounded-[40px] shadow-2xl w-full h-105 object-cover"
      />

    </div>

    {/* RIGHT CONTENT */}
    <div>

      <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
        How Can We Help You?
      </h2>

      <p className="text-gray-600 leading-relaxed mb-8 max-w-lg">
        Our team of expert developers and consultants is here to assist you at every stage
        of your digital journey. Whether you're building from scratch or scaling your
        existing platform, we provide the right solutions to help your business grow faster
        and smarter in today's competitive market.
      </p>

      <button className="bg-fuchsia-700 hover:bg-fuchsia-800
      text-white px-8 py-3 rounded-full text-sm font-medium
      transition-all duration-300 hover:scale-105 shadow-lg">
        Get Help →
      </button>

    </div>

  </div>

      </section>


      <DiscoverGemsSection />

      {/* SERVICES */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center mb-14">
            Our Services
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {services.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="group perspective">
                  <div className="relative h-[280px] transition-transform duration-700 transform-style-preserve-3d group-hover:rotate-y-180">
                    {/* FRONT */}
                    <div className="absolute inset-0 bg-white rounded-2xl shadow-xl p-6 backface-hidden flex flex-col items-center justify-center text-center">
                      <Icon className="text-fuchsia-600 text-4xl mb-4" />
                      <h3 className="font-semibold">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.desc}</p>
                    </div>

                    {/* BACK */}
                    <div className="absolute inset-0 rotate-y-180 backface-hidden rounded-2xl bg-gradient-to-br from-fuchsia-600 to-purple-700 text-white p-6">
                      <h4 className="font-bold mb-2">{item.title}</h4>
                      <p className="text-sm">{item.back}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>


    </div>
  );
};

export default Design;
