import React from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Talk = () => {
  return (
    <section className="relative py-20 bg-linear-to-br from-fuchsia-50 via-white to-fuchsia-100 overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-fuchsia-400/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT – FORM */}
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl p-6 sm:p-10 border border-white/40">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900">
            Let’s{" "}
            <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
              Talk
            </span>
          </h2>

            <p className="text-gray-600 mt-4 max-w-xl">
              Tell us about your idea. We’ll get back with insights, timelines,
              and honest answers.
            </p>

            <form className="mt-8 space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-fuchsia-700 outline-none"
              />

              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-fuchsia-700 outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-fuchsia-700 outline-none"
                />
              </div>

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:ring-2 focus:ring-fuchsia-700 outline-none"
              />

              {/* CTA BUTTON */}
              <button className="relative w-full sm:w-auto overflow-hidden border-2 border-fuchsia-800 px-10 py-3 rounded-xl font-semibold text-fuchsia-800 group">
                <span className="relative z-10 group-hover:text-white transition">
                  Send Message
                </span>
                <span className="absolute inset-0 bg-linear-to-r from-fuchsia-700 to-purple-700 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              </button>
            </form>
          </div>

          {/* RIGHT – CONTACT CARD */}
          <div className="relative bg-linear-to-br from-fuchsia-800 to-purple-800 text-white rounded-[36px] shadow-2xl p-8 sm:p-10">
            <h3 className="text-xl font-semibold">Hi! 👋</h3>
            <p className="text-sm opacity-90 mt-1">
              We usually reply within 24 hours.
            </p>

            {/* CONTACT INFO */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-4 bg-white/15 rounded-2xl px-5 py-4">
                <FaPhoneAlt />
                <span className="font-medium">+91 98765 43210</span>
              </div>

              <div className="flex items-center gap-4 bg-white/15 rounded-2xl px-5 py-4">
                <FaEnvelope />
                <span className="font-medium break-all">
                  support@example.com
                </span>
              </div>

              <div className="flex items-center gap-4 bg-white/15 rounded-2xl px-5 py-4">
                <FaMapMarkerAlt />
                <span className="font-medium">Noida, India</span>
              </div>
            </div>

            <hr className="my-8 border-white/20" />

            {/* SOCIAL ICONS */}
            <p className="text-sm font-semibold mb-4 tracking-wide">
              Connect with us
            </p>

            <div className="flex gap-4">
              {[
                {
                  icon: <FaInstagram />,
                  link: "https://instagram.com",
                },
                {
                  icon: <FaFacebookF />,
                  link: "https://facebook.com",
                },
                {
                  icon: <FaLinkedinIn />,
                  link: "https://linkedin.com",
                },
                {
                  icon: <FaYoutube />,
                  link: "https://youtube.com",
                },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition"
                >
                  {item.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Talk;
