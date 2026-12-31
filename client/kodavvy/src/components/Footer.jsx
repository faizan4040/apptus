
import { ArrowRight, MapPin, Mail, Phone } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logo from "../assets/icons/logo.png";
import logoDark from "../assets/icons/logo-dark.png";
import {
  FaInstagram,
  FaLinkedin,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";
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
    { name: "Our Blog", href: "/blogs" },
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

  const socialLinks = [
    {
      icon: <FaInstagram />,
      href: "https://instagram.com",
      label: "Instagram",
    },
    {
      icon: <FaTwitter />,
      href: "https://twitter.com",
      label: "Twitter",
    },
    {
      icon: <FaYoutube />,
      href: "https://youtube.com",
      label: "YouTube",
    },
    {
      icon: <FaLinkedin />,
      href: "https://linkedin.com",
      label: "LinkedIn",
    },
  ];

  return (
    <footer className="relative mt-[-80px] overflow-hidden bg-[#080908] pt-24">

      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#B7F63B]/5 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#B7F63B]/5 blur-[130px]" />

      {/* MAIN FOOTER CONTENT */}
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">

        {/* BRAND */}
        <div className="lg:pr-6">

          {/* COMPANY LOGO */}
          <Link to="/" className="inline-flex items-center">
            <img
              src={logo} 
              alt="Kodavvy Logo"
              className="h-12 w-auto max-w-[190px] object-contain object-left"
            />
          </Link>

          <p className="mt-5 text-sm leading-relaxed text-[#A3A3A3]">
            Sed ante est, euismod nec varius sit amet, mattis a justo.
            Suspendisse potenti sed dapibus vehicula libero.
          </p>

          {/* NEWSLETTER */}
          <div className="mt-8">
            <div
              className={`
                flex items-center overflow-hidden rounded-lg
                border border-[#B7F63B]/20
                transition-all duration-500 ease-in-out
                ${open ? "w-full max-w-md" : "w-14"}
              `}
            >

              {/* EMAIL INPUT */}
              <input
                ref={inputRef}
                type="email"
                placeholder="Your e-mail"
                aria-label="Your email address"
                className={`
                  min-w-0 bg-[#1A1D18] text-white outline-none
                  placeholder:text-[#A3A3A3]
                  transition-all duration-500 ease-in-out
                  ${open
                    ? "w-full px-4 py-3 opacity-100"
                    : "w-0 px-0 py-0 opacity-0"
                  }
                `}
              />

              {/* NEWSLETTER BUTTON */}
              <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-label={open ? "Close newsletter input" : "Open newsletter input"}
                className="
                  flex h-14 w-14 shrink-0 cursor-pointer
                  items-center justify-center
                  bg-[#B7F63B] text-[#080908]
                  transition-all duration-300
                  hover:bg-white
                "
              >
                <ArrowRight
                  size={22}
                  className={`transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>

            </div>
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Quick Links
            <span className="mt-2 block h-1 w-10 rounded-full bg-[#B7F63B]" />
          </h3>

          <ul className="space-y-4 text-base text-[#A3A3A3]">
            {quickLinks.map((item, i) => (
              <li
                key={i}
                className="group flex items-center gap-2 transition-all duration-300 hover:translate-x-1 hover:text-[#B7F63B]"
              >
                <ArrowRight
                  size={15}
                  className="text-[#B7F63B] transition-transform duration-300 group-hover:translate-x-1"
                />

                <Link
                  to={item.href}
                  className="transition-colors duration-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* COMMUNITY */}
        <div>
          <h3 className="mb-6 text-lg font-bold text-white">
            Community
            <span className="mt-2 block h-1 w-10 rounded-full bg-[#B7F63B]" />
          </h3>

          <ul className="space-y-4 text-base text-[#A3A3A3]">
            {communityLinks.map((item, i) => (
              <li
                key={i}
                className="group flex items-center gap-2 transition-all duration-300 hover:translate-x-1 hover:text-[#B7F63B]"
              >
                <ArrowRight
                  size={15}
                  className="text-[#B7F63B] transition-transform duration-300 group-hover:translate-x-1"
                />

                <Link
                  to={item.href}
                  className="transition-colors duration-300"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT INFORMATION */}
        <div className="lg:pl-4">
          <h3 className="mb-6 text-lg font-bold text-white">
            Contact Information
            <span className="mt-2 block h-1 w-10 rounded-full bg-[#B7F63B]" />
          </h3>

          <div className="space-y-5 text-sm text-[#A3A3A3]">

            {/* ADDRESS */}
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-[#B7F63B]/60 bg-[#B7F63B]/10">
                <MapPin size={19} className="text-[#B7F63B]" />
              </div>

              <p className="leading-relaxed">
                <strong className="mb-1 block text-white">
                  Office Address:
                </strong>
                5919 Trussville Crossings Pkwy
              </p>
            </div>

            {/* EMAIL */}
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-[#B7F63B]/60 bg-[#B7F63B]/10">
                <Mail size={19} className="text-[#B7F63B]" />
              </div>

              <p className="leading-relaxed">
                <strong className="mb-1 block text-white">
                  E-Mail:
                </strong>
                info@kodavvy.com
              </p>
            </div>

            {/* PHONE */}
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-dashed border-[#B7F63B]/60 bg-[#B7F63B]/10">
                <Phone size={19} className="text-[#B7F63B]" />
              </div>

              <p className="leading-relaxed">
                <strong className="mb-1 block text-white">
                  Phone:
                </strong>
                +91-7568-889-550
              </p>
            </div>

          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="relative mt-16 bg-[#B7F63B]">

        <div className="mx-auto max-w-7xl space-y-6 px-6 py-9 text-[#080908] lg:px-10">

          {/* SUPPORT + SOCIAL */}
          <div className="flex flex-col items-center justify-between gap-7 sm:flex-row">

            <div className="text-center sm:text-left">
              <h4 className="text-lg font-bold">
                Hi! We are always here to help you.
              </h4>

              <p className="mt-1 text-sm text-[#080908]/70">
                Reach out to us through any of these support channels
              </p>
            </div>

            {/* SOCIAL LINKS */}
            <div className="text-center sm:text-left">
              <h4 className="mb-3 text-base font-bold">
                Connect with us
              </h4>

              <div className="flex justify-center gap-3 sm:justify-start">
                {socialLinks.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="
                      flex h-10 w-10 items-center justify-center
                      rounded-full border border-[#080908]/20
                      bg-[#080908] text-white
                      transition-all duration-300
                      hover:-translate-y-1 hover:bg-white hover:text-[#080908]
                    "
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* DIVIDER */}
          <div className="border-t border-[#080908]/20" />

          {/* COPYRIGHT */}
          <div className="flex flex-col items-center justify-between gap-4 text-sm sm:flex-row">

            <div className="flex flex-wrap items-center justify-center gap-2 text-center">
              <span>
                © 2026. All Rights Reserved by
              </span>

              <img
                src={logoDark}
                alt="Kodavvy"
                className="h-6 w-auto"
              />
            </div>

            <Link
              to="/contactus"
              className="font-semibold transition-colors duration-300 hover:underline"
            >
              Contact Support
            </Link>

          </div>

        </div>
      </div>

    </footer>
  );
};

export default Footer;
