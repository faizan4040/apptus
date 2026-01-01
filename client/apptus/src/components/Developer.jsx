import React from "react";

// replace with your real images
import devImg1 from "../assets/images/webdev.png";
import devImg2 from "../assets/images/hireuiux.png";

const Developer = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 space-y-24">
        {/* ===== SECTION 1 ===== */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT CONTENT */}
          <div>
            <h2 className="text-4xl font-bold font-serif">
              Hire Developers &{" "}
              <span className="text-fuchsia-800">Professionals</span>
            </h2>
            <p className="text-gray-600 text-lg mt-4">
              Are you ready to transform your ideas into reality? Our team of
              seasoned professionals is here to make it happen. Whether you need
              short-term assistance or a dedicated team, we provide top-tier
              talent with the precise expertise to meet your project demands.
              From frontend and backend developers to project managers, we
              deliver the skills necessary to ensure your success.
            </p>

            <button
              className="
                mt-6
                inline-flex items-center justify-center py-3
                bg-fuchsia-800 px-16
              text-white font-semibold cursor-pointer
              transition-all duration-300
              shadow-[0_0_20px_rgba(134,25,143,0.6)]
              hover:shadow-[0_0_35px_rgba(134,25,143,0.9)]
              hover:bg-fuchsia-900 rounded-4xl
              "
            >
              Hire Developer
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <img
              src={devImg1}
              alt="Hire Developer"
              className="max-w-md w-full"
            />
          </div>
        </div>

        {/* ===== SECTION 2 (REVERSED) ===== */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT IMAGE */}
          <div className="flex justify-center order-2 lg:order-1">
            <img
              src={devImg2}
              alt="Expert Developers"
              className="max-w-md w-full"
            />
          </div>

          {/* RIGHT CONTENT */}
          <div className="order-1 lg:order-2 flex flex-col items-end text-right">
            <h2 className="text-4xl font-bold font-serif">
              Hire UI/UX <span className="text-fuchsia-800">Designer</span>
            </h2>

            <p className="text-gray-600 text-lg mt-4 max-w-xl">
              Are you looking for expert UI/UX designers to transform your ideas
              into stunning, user-friendly designs? Look no further! Our UI/UX
              designers are committed to delivering outstanding user experiences
              that significantly boost engagement, optimize usability, and make
              a lasting impression on your audience.
            </p>

            <button
              className="
      mt-6
      inline-flex items-center justify-center
      py-3 px-16
      bg-fuchsia-800
      text-white font-semibold cursor-pointer
      transition-all duration-300
      shadow-[0_0_20px_rgba(134,25,143,0.6)]
      hover:shadow-[0_0_35px_rgba(134,25,143,0.9)]
      hover:bg-fuchsia-900
      rounded-full
    "
            >
              Get Started
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Developer;
