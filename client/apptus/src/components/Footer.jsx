import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";
import React from "react";

const Footer = () => {
  return (
    <footer className="relative bg-gray-200 pt-60 overflow-hidden">

      {/* 🔶 TOP DIAGONAL LAYERS HIDDEN UNDER FOOTER */}
      <div className="absolute -top-20 left-0 w-full h-64 z-[-1]">
        <div
          className="absolute top-24 left-0 w-[180px] h-full bg-fuchsia-200"
          style={{ clipPath: "polygon(0 60%, 100% 0, 100% 40%, 0 70%)" }}
        />
        <div
          className="absolute top-25 -left-1 w-[220px] h-full bg-fuchsia-800 opacity-80"
          style={{ clipPath: "polygon(0 70%, 90% 0, 90% 5000%, 0 60%)" }}
        />
      </div>

      {/* DIAGONAL TOP SHAPE */}
      <div
        className="absolute top-0 left-0 w-full h-48 bg-white z-0"
        style={{
          clipPath: "polygon(0 0, 100% 0, 100% 1%, 0 100%)",
        }}
      />

      {/* FOOTER CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16">

        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-bold text-black mb-4">APPTUS</h2>
          <p className="text-sm leading-relaxed text-black">
            Sed ante est, euismod nec varius sit amet, mattis a justo.
            Suspendisse potenti sed dapibus vehicula libero.
          </p>

          <div className="mt-10 flex w-full sm:w-80">
            <input
              type="email"
              placeholder="Your e-mail"
              className="flex-1 px-4 py-2 text-gray-900 outline-none rounded-l-lg bg-fuchsia-200 focus:ring-2 focus:ring-fuchsia-700"
            />
            <button className="px-4 py-2 bg-fuchsia-800 text-white rounded-r-lg hover:bg-fuchsia-900 transition">
              <ArrowRight />
            </button>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div className="ml-24">
          <h3 className="text-lg font-semibold text-black mb-4">Quick Links</h3>
          <ul className="space-y-3 text-sm text-black">
            {["Home","About Us","Company History","Our Blog","Contact Us","Terms & Condition"].map((item, i) => (
              <li key={i} className="flex items-center gap-2 cursor-pointer hover:text-fuchsia-800">
                <ArrowRight size={14} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* COMMUNITY */}
        <div className="ml-10">
          <h3 className="text-lg font-semibold text-black mb-4">Community</h3>
          <ul className="space-y-3 text-sm text-black">
            {["Career","Leadership","Strategy","Services","Our Partners","Privacy Policy"].map((item, i) => (
              <li key={i} className="flex items-center gap-2 cursor-pointer hover:text-fuchsia-800">
                <ArrowRight size={14} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div className="-ml-10">
          <h3 className="text-lg font-semibold text-black mb-6">
            Contact Information
          </h3>

          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 rounded-full border-2 border-dotted border-fuchsia-800 flex items-center justify-center">
              <MapPin size={18} className="text-fuchsia-800" />
            </div>
            <p className="text-sm text-black"><strong>Office Address:</strong><br />5919 Trussville Crossings Pkwy</p>
          </div>

          <div className="flex items-start gap-4 mb-4">
            <div className="w-10 h-10 rounded-full border-2 border-dotted border-fuchsia-800 flex items-center justify-center">
              <Mail size={18} className="text-fuchsia-800" />
            </div>
            <p className="text-sm text-black"><strong>E-Mail:</strong><br />info@zectagon.com</p>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full border-2 border-dotted border-fuchsia-800 flex items-center justify-center">
              <Phone size={18} className="text-fuchsia-800" />
            </div>
            <p className="text-sm text-black"><strong>Phone:</strong><br />+91-7568-889-550</p>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="mt-14 border-t border-gray-400 text-black">
        <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
            <div className="text-center sm:text-left">
              <h4 className="font-semibold text-lg">
                Hi! We are always here to help you.
              </h4>
              <p className="text-sm mt-1 text-gray-700">
                Reach out to us through any of these support channels
              </p>
            </div>

            <div className="text-center sm:text-right">
              <h4 className="font-semibold text-lg mb-2">Connect with us</h4>
              <div className="flex justify-center sm:justify-end gap-4 text-xl">
                <span className="cursor-pointer hover:text-fuchsia-800 transition">📸</span>
                <span className="cursor-pointer hover:text-fuchsia-800 transition">📘</span>
                <span className="cursor-pointer hover:text-fuchsia-800 transition">💼</span>
                <span className="cursor-pointer hover:text-fuchsia-800 transition">▶️</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-300"></div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
            <p className="text-center sm:text-left">
              © Copyright 2024. All Rights Reserved by <span className="font-semibold">APPTUS</span>
            </p>
            <p className="text-center sm:text-right font-medium cursor-pointer hover:text-fuchsia-800 transition">
              Contact Support
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
