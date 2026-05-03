import React from "react";

// Images
import devImg1 from "../assets/images/webdev.png";
import devImg2 from "../assets/images/hireuiux.png";
import { Link } from "react-router-dom";

const Developer = () => {
  return (
    <section className="relative py-28 bg-linear-to-b from-white to-fuchsia-50 overflow-hidden">
      
      {/* BACKGROUND GLOWS */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-fuchsia-400/20 blur-3xl rounded-full" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-400/20 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6 space-y-32">

        {/* ================= SECTION 1 ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
              Hire Developers &{" "}
              <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                Professionals
              </span>
            </h2>

            <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-xl">
              Transform your ideas into scalable, production-ready products.
              Whether you need a single expert or a full dedicated team, we
              provide elite frontend, backend, and full-stack developers who
              deliver real business results.
            </p>

            {/* CTA */}
            <div className="mt-10">
              <Link to="/contactus" >
              <button className="relative cursor-pointer overflow-hidden border-2 border-fuchsia-800 px-8 py-3 rounded-3xl font-semibold text-fuchsia-800 group">
                <span className="relative z-10 group-hover:text-white transition-colors">
                  Hire Developer
                </span>
                <span className="absolute inset-[-150%] bg-linear-to-tr from-fuchsia-700 via-fuchsia-800 to-purple-700 rotate-45 scale-0 group-hover:scale-100 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" />
              </button>
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-linear-to-tr from-fuchsia-300/30 to-purple-300/30 rounded-3xl blur-3xl" />
            <img
              src={devImg1}
              alt="Hire Developer"
              className="relative max-w-md w-full drop-shadow-2xl"
            />
          </div>
        </div>

        {/* ================= SECTION 2 ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT IMAGE */}
          <div className="relative flex justify-center order-2 lg:order-1">
            <div className="absolute inset-0 bg-linear-to-tr from-purple-300/30 to-fuchsia-300/30 rounded-3xl blur-3xl" />
            <img
              src={devImg2}
              alt="Hire UI UX Designer"
              className="relative max-w-md w-full drop-shadow-2xl"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="order-1 lg:order-2 text-left lg:text-right flex flex-col items-start lg:items-end">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
              Hire UI/UX{" "}
              <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                Designers
              </span>
            </h2>

            <p className="mt-6 text-gray-600 text-lg leading-relaxed max-w-xl">
            We provide professional UI/UX design services focused on creating intuitive,
            user-friendly, and visually engaging interfaces for websites and mobile
            applications. Our design process combines user research, usability testing,
            and modern design principles to improve user experience, increase engagement,
            and boost conversions for your digital products.
          </p>

            {/* CTA */}
            <div className="mt-10">
              <Link to="/contactus">
                <button className="relative cursor-pointer overflow-hidden border-2 border-fuchsia-800 px-8 py-3 rounded-3xl font-semibold text-fuchsia-800 group">
                  <span className="relative z-10 group-hover:text-white transition-colors">
                    Get Started
                  </span>
                  <span className="absolute inset-[-150%] bg-linear-to-tr from-fuchsia-700 via-fuchsia-800 to-purple-700 rotate-45 scale-0 group-hover:scale-100 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]" />
                </button>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Developer;
