import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaInstagram, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {

  const [open, setOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      inputRef.current?.focus();
    }
  }, [open]);


  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Company History", href: "/history" },
    { name: "Our Blog", href: "/blog" },
    { name: "Contact Us", href: "/contact" },
    { name: "Terms & Condition", href: "/terms-and-condition" },
  ];

  const communityLinks = [
    { name: "Career", href: "/career" },
    { name: "Leadership", href: "/leadership" },
    { name: "Strategy", href: "/strategy" },
    { name: "Services", href: "/services" },
    { name: "Our Partners", href: "/partners" },
    { name: "Privacy Policy", href: "/privacy-policy" },
  ];

  

  return (
    <footer className="relative bg-black pt-24 -mt-20 overflow-hidden">

  {/* MAIN FOOTER CONTENT */}
  <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">

    {/* BRAND */}
    <div className="lg:pr-6">
      <h2 className="text-2xl font-bold text-white mb-4">kodavvy</h2>
      <p className="text-sm leading-relaxed text-white/90">
        Sed ante est, euismod nec varius sit amet, mattis a justo.
        Suspendisse potenti sed dapibus vehicula libero.
      </p>

        <div className="mt-8">
      <div
        className={`
          flex items-center overflow-hidden
          transition-all duration-500 ease-in-out
          ${open ? "w-full max-w-md" : "w-14"}
        `}
      >
        {/* INPUT */}
        <input
          ref={inputRef}
          type="email"
          placeholder="Your e-mail"
          className={`
            bg-fuchsia-200 text-black outline-none
            transition-all duration-500 ease-in-out
            ${open ? "w-full px-4 py-3 opacity-100" : "w-0 px-0 py-0 opacity-0"}
            rounded-l-lg
          `}
        />

        {/* BUTTON */}
        <button
          onClick={() => setOpen(prev => !prev)}
          className="
            w-14 h-14 flex items-center justify-center
            bg-fuchsia-800 text-white
            rounded-lg
            hover:bg-fuchsia-900
            transition-colors duration-300
            shrink-0 cursor-pointer
          "
        >
          <ArrowRight />
        </button>
      </div>
    </div>
    </div>

    {/* QUICK LINKS */}
    <div>
      <h3 className="text-lg font-semibold text-white mb-5">Quick Links</h3>
      <ul className="space-y-3 text-lg text-white">
        {quickLinks.map((item, i) => (
          <li key={i} className="flex items-center gap-2 hover:text-fuchsia-800 transition hover:underline hover:transition-all duration-300">
            <ArrowRight size={14} />
            <Link to={item.href}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>

    {/* COMMUNITY */}
    <div>
      <h3 className="text-xl font-semibold text-white mb-5">Community</h3>
      <ul className="space-y-3 text-lg text-white/90">
        {communityLinks.map((item, i) => (
          <li key={i} className="flex items-center gap-2 hover:text-fuchsia-800 transition hover:underline hover:transition-all duration-300">
            <ArrowRight size={14} />
            <Link to={item.href}>{item.name}</Link>
          </li>
        ))}
      </ul>
    </div>

    {/* CONTACT INFO */}
    <div className="lg:pl-4">
      <h3 className="text-xl font-semibold text-white mb-6">
        Contact Information
      </h3>

      <div className="space-y-4 text-sm text-white/90 ">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-dotted border-fuchsia-800 flex items-center justify-center">
            <MapPin size={18} className="text-fuchsia-800" />
          </div>
          <p>
            <strong>Office Address:</strong><br />
            5919 Trussville Crossings Pkwy
          </p>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-dotted border-fuchsia-800 flex items-center justify-center">
            <Mail size={18} className="text-fuchsia-800" />
          </div>
          <p>
            <strong>E-Mail:</strong><br />
            info@kodavvy.com
          </p>
        </div>

        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-dotted border-fuchsia-800 flex items-center justify-center">
            <Phone size={18} className="text-fuchsia-800" />
          </div>
          <p>
            <strong>Phone:</strong><br />
            +91-7568-889-550
          </p>
        </div>
      </div>
    </div>
  </div>

  {/* BOTTOM BAR */}
  <div className="bg-fuchsia-800 mt-16">
    <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 text-white space-y-6">

      <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
        <div>
          <h4 className="font-semibold text-lg">
            Hi! We are always here to help you.
          </h4>
          <p className="text-sm mt-1 text-gray-300">
            Reach out to us through any of these support channels
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-lg mb-3">Connect with us</h4>
          <div className="flex gap-5 text-xl">
            <FaInstagram className="hover:text-yellow-300 cursor-pointer transition" />
            <FaTwitter className="hover:text-blue-400 cursor-pointer transition" />
            <FaYoutube className="hover:text-red-700 cursor-pointer transition" />
            <FaLinkedin className="hover:text-blue-800 cursor-pointer transition" />
          </div>
        </div>
      </div>

      <div className="border-t border-white/20" />

      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm">
        <p>
          © 2026. All Rights Reserved by <span className="font-semibold">kodavvy</span>
        </p>
        <p className="font-medium cursor-pointer hover:text-black transition">
          Contact Support
        </p>
      </div>
    </div>
  </div>
</footer>

  );
};

export default Footer;
