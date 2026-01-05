import React from "react";

const Talk = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        {/* Wrapper */}
        <div className="relative flex flex-col lg:flex-row items-start">

          {/* LEFT CARD */}
          <div className="relative z-10 bg-fuchsia-200 w-full lg:w-[65%] rounded-2xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Let’s <span className="text-fuchsia-800">Talk</span>
            </h2>

            <p className="text-gray-600 mt-3 max-w-xl">
              Reach out to us or drop us a message and we'll respond promptly
              to address your queries or provide details about our services.
            </p>

            {/* FORM */}
            <form className="mt-8 space-y-4 max-w-xl">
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

              <button
                type="submit"
                className="bg-fuchsia-800 text-white px-6 py-3 rounded-lg hover:bg-fuchsia-900 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* RIGHT PHONE CARD */}
          <div
            className="
              relative z-20
              bg-fuchsia-800 text-white
              w-80 rounded-[40px]
              shadow-2xl p-6
              mt-10 lg:mt-16
              lg:-ml-24
            "
          >
            <h3 className="text-lg font-semibold">
              Hi! 👋
            </h3>
            <p className="text-sm mt-1">
              We are always here to help you.
            </p>

            {/* CONTACT INFO */}
            <div className="mt-6 space-y-4 text-sm">
                <div className="bg-fuchsia-400 rounded-xl px-6 py-6"> 
                  <p><span className="rounded-4xl bg-white p-2">📞</span> +91 98765 43210</p>  
                </div>
                <div className="bg-fuchsia-400 rounded-xl px-6 py-6"> 
                  <p><span className="rounded-4xl bg-white p-2">📧</span> support@example.com</p>  
                </div>
                <div className="bg-fuchsia-400 rounded-xl px-6 py-6">
                  <p><span className="rounded-4xl bg-white p-2 ">📞</span> Noida, India</p> 
                </div>
            </div>

            <hr className="my-6 border-white/30" />

            <p className="text-sm font-semibold mb-3">
              Connect with us
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex gap-13 text-sm">
              <span className="cursor-pointer hover:scale-110 transition bg-white rounded-4xl p-1">📸</span>
              <span className="cursor-pointer hover:scale-110 transition bg-white rounded-4xl p-1">📘</span>
              <span className="cursor-pointer hover:scale-110 transition bg-white rounded-4xl p-1">💼</span>
              <span className="cursor-pointer hover:scale-110 transition bg-white rounded-4xl p-1">▶️</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Talk;
