import React from "react";
import { FaPenNib, FaLaptopCode, FaMobileAlt, FaBullhorn } from "react-icons/fa";
import design from '../assets/images/design.mp4'

const Design = () => {
  return (
    <div className="w-full">

      {/* ===================== 1. HERO SECTION ===================== */}
      <section className="bg-linear-to-r from-slate-900 to-slate-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              UI/UX Design
            </h1>
            <p className="text-gray-200 mb-6">
              Transform your digital presence with leading UI/UX Design. At Apptus Technologies, we craft exceptional UI/UX solutions that enhance user engagement and drive business success. Our expert designers blend creativity with functionality to deliver intuitive, visually stunning, and user-centric digital experiences.
            </p>

            <div className="py-3">
             <button className="relative cursor-pointer overflow-hidden border-2 border-fuchsia-800 px-8 py-3 rounded-xl font-semibold text-fuchsia-800 group transition-colors duration-300">
    
            {/* Text */}
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
            Contact Apptus
            </span>

            {/* Diagonal Gradient Layer */}
            <span
              className="
              absolute inset-[-150%]
              bg-linear-to-tr from-fuchsia-700 via-fuchsia-800 to-purple-700
              transform rotate-45 scale-0
              transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]
              group-hover:scale-100 
              "
              ></span>

          </button>
              </div>
          </div>

          {/* Right Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <video
              className="w-full h-full object-cover"
              src={design}
              autoPlay
              loop
              muted
              playsInline
            />
          </div>

        </div>
      </section>

      {/* ===================== 2. MISSION, VISION, PROCESS + IMAGE ===================== */}
      <section className="py-28 bg-[#f7f8fa]">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://via.placeholder.com/700x500"
              alt="Design Process"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Best Design Solutions Agency</h2>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg">Mission</h3>
                <p className="text-gray-600">
                  At Apptus Technologies, our mission is to create cutting-edge web and app design solutions that help businesses stand out, engage users, and drive growth. We focus on creativity, innovation, and user-centric designs.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Vision</h3>
                <p className="text-gray-600">
                  We envision becoming a global leader in web and UI/UX design by delivering high-performance, visually stunning, and conversion-driven websites and apps.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Process</h3>
                <p className="text-gray-600">
                  Research & Strategy → UI/UX Design → Development → Testing & QA → Launch & Support.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mt-6">
              <div className="flex items-center gap-3">
                <FaPenNib className="text-fuchsia-700 text-2xl" />
                <p>Logo Design</p>
              </div>
              <div className="flex items-center gap-3">
                <FaLaptopCode className="text-fuchsia-700 text-2xl" />
                <p>Web Design</p>
              </div>
              <div className="flex items-center gap-3">
                <FaMobileAlt className="text-fuchsia-700 text-2xl" />
                <p>Mobile App Design</p>
              </div>
              <div className="flex items-center gap-3">
                <FaBullhorn className="text-fuchsia-700 text-2xl" />
                <p>Digital Marketing</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 3. 4 FEATURE CARDS ===================== */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-slate-900 mb-12">
            Our Services
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Logo Design */}
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition">
              <FaPenNib className="text-fuchsia-700 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Logo Design</h3>
              <p className="text-gray-600 text-sm">
                We create unique, memorable, and impactful logos that define your brand identity.
              </p>
            </div>

            {/* Web Design */}
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition">
              <FaLaptopCode className="text-fuchsia-700 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Web Design</h3>
              <p className="text-gray-600 text-sm">
                Custom web design solutions focusing on UI/UX excellence and responsiveness.
              </p>
            </div>

            {/* Mobile App Design */}
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition">
              <FaMobileAlt className="text-fuchsia-700 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Mobile App Design</h3>
              <p className="text-gray-600 text-sm">
                Intuitive, user-friendly mobile app interfaces enhancing engagement.
              </p>
            </div>

            {/* Digital Marketing */}
            <div className="bg-white shadow-lg rounded-2xl p-6 text-center hover:shadow-2xl transition">
              <FaBullhorn className="text-fuchsia-700 text-4xl mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-2">Digital Marketing</h3>
              <p className="text-gray-600 text-sm">
                Creative campaigns and visuals to boost brand engagement and conversions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 4. UI/UX DESIGN CTA → FIGMA ===================== */}
      <section className="bg-linear-to-r from-slate-900 to-slate-800 text-white py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Amazing UI/UX Designs</h2>
          <p className="text-gray-300 mb-10">
            Explore our UI/UX design concepts and prototypes. Click below to see full designs in Figma.
          </p>
          <a
            href="https://www.figma.com/" // Replace with actual project link
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-fuchsia-700 text-white font-semibold rounded-lg hover:bg-fuchsia-900 transition"
          >
            View in Figma
          </a>
        </div>
      </section>

    </div>
  );
};

export default Design;
