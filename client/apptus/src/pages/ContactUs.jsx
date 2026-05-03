import React from "react";
import hireuiux from '../assets/images/hireuiux.png'

const ContactUs = () => {
  return (
    <div>

    <section className="w-full bg-linear-to-br text-white py-16 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10">

        {/* LEFT CONTENT */}
        <div className="flex-1">
          <div className="flex gap-3">
            <div className="h-8 w-1.5 bg-fuchsia-800"/>
          <h1 className="text-4xl text-black md:text-xl font-bold mb-6">
            Get in Touch Today
          </h1>
          </div>

          <p className="text-4xl font-medium mb-4 text-black">
            Let's discuss how kodavvy can transform your business.
          </p>

          <p className="text-base leading-relaxed text-black/90">
            We're here to help you bring your ideas to life! Whether you're
            looking for custom software development, mobile app solutions,
            web design, or digital marketing strategies, our team of experts
            is ready to assist you.
          </p>

        <div className="py-8">
          <button className="relative cursor-pointer overflow-hidden border-2 border-fuchsia-800 px-8 py-3 rounded-xl font-semibold text-fuchsia-800 group transition-colors duration-300">
            {/* Text */}
            <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
              About kodavvy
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

        {/* RIGHT IMAGE */}
        <div className="flex-1 flex justify-center">
          <img
            src={hireuiux}
            alt="About kodavvy"
            className="max-w-100 h-auto"
          />
        </div>

      </div>
    </section>


    
   <section className="relative w-full py-20 px-4 bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
  
  {/* Decorative blur */}
  <div className="absolute -top-32 -left-32 w-96 h-96 bg-fuchsia-600/30 rounded-full blur-3xl"></div>
  <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl"></div>

  <div className="relative max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14">

    {/* LEFT SIDE */}
    <div className="space-y-8">
      <div>
        <p className="text-fuchsia-400 font-semibold uppercase tracking-wider">
          Contact Information
        </p>
        <h2 className="text-4xl font-bold mt-2">
          Let’s build something great together
        </h2>
        <p className="text-gray-300 mt-4 max-w-md">
          Reach out to us anytime. Our team is always ready to help you turn
          your ideas into powerful digital solutions.
        </p>
      </div>

      <div className="grid gap-6">
        {/* Email */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
          <h4 className="text-sm uppercase tracking-wide text-gray-400">
            Our Email
          </h4>
          <p className="text-lg font-semibold mt-2">
            info@kodavvy.com
          </p>
          <p className="text-lg font-semibold">
            sales@kodavvy.com
          </p>
        </div>

        {/* Address */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
          <h4 className="text-sm uppercase tracking-wide text-gray-400">
            Office Address
          </h4>
          <p className="text-gray-300 mt-2 leading-relaxed">
            1/111 van vihar edgah,<br />
            Housing board Delhi by Road,<br />
            Jaipur Rajasthan,<br />
            Jagatpura, Jaipur, Rajasthan 302002
          </p>
        </div>

        {/* Phone */}
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
          <h4 className="text-sm uppercase tracking-wide text-gray-400">
            24×7 Support
          </h4>
          <p className="text-lg font-semibold mt-2">
            +91-6375380848
          </p>
          <p className="text-lg font-semibold">
            +91-8504061727
          </p>
        </div>
      </div>
    </div>

    {/* RIGHT SIDE – FORM */}
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10">
      <h3 className="text-3xl font-bold mb-2">Let’s talk</h3>
      <p className="text-gray-300 mb-8">
        Drop us a message and we’ll get back to you quickly.
      </p>

      <form className="space-y-6">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full bg-transparent border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-fuchsia-500"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full bg-transparent border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-fuchsia-500"
        />

        <div className="flex gap-3">
          <span className="px-4 flex items-center rounded-xl bg-white/10 border border-white/20">
            +91
          </span>
          <input
            type="tel"
            placeholder="Phone Number"
            className="flex-1 bg-transparent border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-fuchsia-500"
          />
        </div>

        <textarea
          rows="4"
          placeholder="Tell us about your project..."
          className="w-full bg-transparent border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-fuchsia-500"
        ></textarea>

        <label className="flex items-start gap-2 text-sm text-gray-300">
          <input type="checkbox" className="mt-1 accent-fuchsia-600" />
          I agree to receive communication from kodavvy.
        </label>

        <label className="flex items-start gap-2 text-sm text-gray-300">
          <input type="checkbox" className="mt-1 accent-fuchsia-600" />
          I accept all Terms & Conditions.
        </label>

        <button
          type="submit"
          className="w-full mt-4 hover:cursor-pointer bg-linear-to-r from-fuchsia-600 to-indigo-600 py-3 rounded-xl font-semibold hover:opacity-90 transition"
        >
          Send Message
        </button>
      </form>
    </div>

  </div>
  </section>
  
  <div className="h-10 w-full bg-linear-to-r from-transparent via-fuchsia-600/40 to-transparent" />


    
    </div>
  );
};

export default ContactUs;
