import React from "react";

const Talk = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col lg:flex-row items-start lg:items-stretch">
          {/* LEFT CARD */}
          <div
            className="relative z-10 bg-fuchsia-200 
                          w-full 
                          rounded-2xl shadow-xl 
                          p-5 sm:p-8 lg:p-10"
          >
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
              Let’s <span className="text-fuchsia-800">Talk</span>
            </h2>

            <p className="text-gray-600 mt-3 text-sm sm:text-base max-w-xl">
              Reach out to us or drop us a message and we'll respond promptly to
              address your queries or provide details about our services.
            </p>

            {/* FORM */}
            <form className="mt-6 sm:mt-8 space-y-4 max-w-xl">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 bg-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-700"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full border border-gray-300 bg-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-700"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 bg-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-700"
                />
              </div>

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border border-gray-300 bg-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-fuchsia-700"
              />

               <div className='py-'>
            <button className="relative cursor-pointer overflow-hidden border-2 border-fuchsia-800 px-8 py-3 rounded-xl font-semibold text-fuchsia-800 group transition-colors duration-300">
    
            {/* Text */}
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
            Send Message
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
            </form>
          </div>

          {/* RIGHT PHONE CARD */}
          <div
            className="
              relative z-20
              bg-fuchsia-800 text-white
              rounded-[36px]
              shadow-2xl 
              w-[90%] sm:w-95 lg:w-110
              mx-auto
              mt-8 sm:mt-10 lg:mt-16
              lg:-ml-36
              p-6 sm:p-8
            "
          >
            {/* HEADER */}
            <div>
              <h3 className="text-lg sm:text-xl font-semibold tracking-tight">
                Hi! 👋
              </h3>
              <p className="text-sm opacity-90 mt-1">
                We are always here to help you.
              </p>
            </div>

            {/* CONTACT BOXES */}
            <div className="mt-6 space-y-3 text-sm">
              {/* phone */}
              <div className="bg-fuchsia-200 border border-white/20 rounded-2xl px-5 py-4 flex items-center gap-3">
                <span className="bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-lg">
                  📞
                </span>
                <p className="font-medium tracking-wide text-black">+91 98765 43210</p>
              </div>

              {/* email */}
              <div className="bg-fuchsia-200 border border-white/20 rounded-2xl px-5 py-4 flex items-center gap-3">
                <span className="bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-lg">
                  📧
                </span>
                <p className="font-medium text-black tracking-wide break-all">
                  support@example.com
                </p>
              </div>

              {/* location */}
              <div className="bg-fuchsia-200 border border-white/20 rounded-2xl px-5 py-4 flex items-center gap-3">
                <span className="bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-lg">
                  📍
                </span>
                <p className="font-medium tracking-wide text-black">Noida, India</p>
              </div>
            </div>

            <hr className="my-6 border-white/20" />

            {/* SOCIAL AREA */}
            <p className="text-sm font-semibold mb-3 tracking-wide">
              Connect with us
            </p>

            <div className="flex gap-12">
              <span className="cursor-pointer hover:scale-110 transition bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-lg">
                📸
              </span>
              <span className="cursor-pointer hover:scale-110 transition bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-lg">
                📘
              </span>
              <span className="cursor-pointer hover:scale-110 transition bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-lg">
                💼
              </span>
              <span className="cursor-pointer hover:scale-110 transition bg-white text-black rounded-full w-9 h-9 flex items-center justify-center text-lg">
                ▶️
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Talk;
