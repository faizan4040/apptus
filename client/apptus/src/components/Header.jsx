import { useEffect, useRef, useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaBars,
  FaTimes,
  FaArrowCircleDown,
  FaYoutube,
} from "react-icons/fa";
import contactUs from "../assets/icons/contactUs.svg";
import logo from "../assets/icons/logo.png";
import about from "../assets/images/about.jpg";
import blogs from "../assets/images/blogs.jpg";
import brochers from "../assets/images/brochers.jpg";
import career from "../assets/images/career.jpg";
import insights from "../assets/images/insights.mp4";
import webdevelopement from "../assets/images/web_developement.jpg";
import appdevelopement from "../assets/images/app_developement.jpg";
import ecommercedevelopement from "../assets/images/ecommerce_developement.jpg";
import softwaredevelopement from "../assets/images/software_developement.jpg";
import location from "../assets/icons/location.png";
import mail from "../assets/icons/email.png";
import phone from "../assets/icons/phone.png";
import { Mail } from "lucide-react";
import email from "../assets/icons/email.svg";
import teams from "../assets/icons/teams.svg";
import { Link } from "react-router-dom";


const Header = () => {
  const [hovered, setHovered] = useState(false);
  const [open, setOpen] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const lastScrollY = useRef(0);
  const videoRef = useRef(null);

  const [insightsOpen, setInsightsOpen] = useState(false);
  const insightsVideoRef = useRef(null);

  const handleInsightsEnter = () => {
    setInsightsOpen(true);

    if (insightsVideoRef.current) {
      insightsVideoRef.current.currentTime = 0;

      const playPromise = insightsVideoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            insightsVideoRef.current.muted = false;
          })
          .catch(() => {
            insightsVideoRef.current.muted = true;
            insightsVideoRef.current.play();
          });
      }
    }
  };

  const handleInsightsLeave = () => {
    setInsightsOpen(false);

    if (insightsVideoRef.current) {
      insightsVideoRef.current.pause();
      insightsVideoRef.current.currentTime = 0;
    }
  };

  const [devOpen, setDevOpen] = useState(false);
  const devVideoRef = useRef(null);

  const handleDevEnter = () => {
    setDevOpen(true);

    if (devVideoRef.current) {
      devVideoRef.current.currentTime = 0;

      const playPromise = devVideoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            devVideoRef.current.muted = false;
          })
          .catch(() => {
            devVideoRef.current.muted = true;
            devVideoRef.current.play();
          });
      }
    }
  };

  const handleDevLeave = () => {
    setDevOpen(false);

    if (devVideoRef.current) {
      devVideoRef.current.pause();
      devVideoRef.current.currentTime = 0;
    }
  };

  const handleEnter = () => {
    setOpen(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      // Try to play with sound
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            videoRef.current.muted = false; // unmute if allowed
          })
          .catch(() => {
            // If browser blocks autoplay with sound, mute it and play
            videoRef.current.muted = true;
            videoRef.current.play();
          });
      }
    }
  };

  const handleLeave = () => {
    setOpen(false);
    // Stop video if needed
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  // useEffect(() => {
  //   const handleScroll = () => {
  //     const currentScrollY = window.scrollY;

  //     if (currentScrollY > lastScrollY.current && currentScrollY > 100) {
  //       // scrolling DOWN → hide
  //       setHideHeader(true);
  //     } else {
  //       // scrolling UP → show
  //       setHideHeader(false);
  //     }

  //     lastScrollY.current = currentScrollY;
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   return () => window.removeEventListener("scroll", handleScroll);
  // }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full bg-white shadow z-50 transition-transform duration-300 ${
        hideHeader ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* ================= TOP BAR ================= */}
      <div className="w-full bg-fuchsia-800 text-white text-sm">
        <div className="max-w-8xl mx-auto px-6 md:px-12 lg:px-20 xl:px-28 py-2 flex justify-between items-center">
          {/* Left */}
          <div className="flex items-center gap-3">
            <span className="hidden sm:block font-medium">Follow us on</span>
            <div className="hidden sm:block w-px h-4 bg-white/70" />
            <div className="flex items-center gap-3">
              <a href="https://www.facebook.com"><FaFacebookF  className="w-5 h-5 bg-white rounded-4xl p-1 text-fuchsia-800 cursor-pointer"/></a>
              <a href="https://twitter.com"><FaTwitter className="w-5 h-5 bg-white rounded-4xl p-1 text-fuchsia-800 cursor-pointer"/></a>
              <a href="https://www.linkedin.com"><FaLinkedinIn className="w-5 h-5 bg-white rounded-4xl p-1 text-fuchsia-800 cursor-pointer"/></a>
              <a href="https://www.instagram.com"><FaInstagram className="w-5 h-5 bg-white rounded-4xl p-1 text-fuchsia-800 cursor-pointer"/></a>
              <a href="https://www.youtube.com"><FaYoutube className="w-5 h-5 bg-white rounded-4xl p-1 text-fuchsia-800 cursor-pointer"/></a>
            </div>
          </div>

          {/* Right */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2">
              <img src={location} alt="Location" className="w-5 h-5 bg-white rounded-4xl p-1" />
              <span>Noida Sector-57</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:block w-px h-4 bg-white/70" />
              <img src={mail} alt="Location" className="w-5 h-5 bg-white rounded-4xl p-1" />
              <span>info@shahwaz.com</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden sm:block w-px h-4 bg-white/70" />
              <img src={phone} alt="Location" className="w-5 h-5 bg-white rounded-4xl p-1" />
              <span>+91 8504061727</span>
            </div>
          </div>
        </div>
      </div>

      {/* ================= MAIN HEADER ================= */}
      <div className="w-full bg-white shadow relative">
        <div className="max-w-8xl mx-auto px-6 md:px-12 lg:px-20 xl:px-28 py-1 flex justify-between items-center">
          {/* Logo */}
          <Link to='/' className="text-2xl font-bold tracking-wide">
            <img src={logo} className="h-12" />
          </Link>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="hidden lg:flex items-center gap-8 font-medium text-gray-700">

            {/* ===== MEGA MENU ===== */}
            <div
              className="group"
              onMouseEnter={handleInsightsEnter}
              onMouseLeave={handleInsightsLeave}
            >
              <span className="hover:text-fuchsia-800 cursor-pointer flex gap-2">
                <button
                  onClick={() => setInsightsOpen((p) => !p)}
                  className="flex items-center gap-2 hover:text-fuchsia-800"
                >
                  INSIGHTS <FaArrowCircleDown />
                </button>
              </span>

              <div
                className="
                  absolute left-0 top-full w-screen
                  bg-white border-t shadow-lg
                  opacity-0 invisible translate-y-4
                  transition-all duration-300 ease-out
                  group-hover:opacity-100
                  group-hover:visible
                  group-hover:translate-y-0
                "
              >
                <div className="absolute left-0 top-full w-screen bg-white border-t shadow-lg z-50">
                  <div className="relative">
                    <div className="absolute left-40 mt-4 w-275 bg-white rounded-2xl shadow-xl overflow-hidden">
                      <div className="grid grid-cols-[420px_1fr]">
                        {/* VIDEO */}
                        <div className="bg-gray-50 p-6">
                          <video
                            ref={insightsVideoRef}
                            src={insights}
                            playsInline
                            className="w-full h-80 rounded-xl object-cover"
                          />
                        </div>

                        {/* CONTENT */}
                        <div className="px-8 py-6 grid grid-cols-2 gap-8">
                          {[
                            { title: "About Us", img: about },
                            { title: "Blogs", img: blogs },
                            { title: "Brochure", img: brochers },
                            { title: "Career", img: career },
                          ].map((item, i) => (
                            <div
                              key={i}
                              className="group rounded-xl border p-4 hover:shadow-2xl transition"
                            >
                              <h4 className="font-bold mb-3 group-hover:text-fuchsia-800 cursor-pointer">
                                {item.title}
                              </h4>
                              <img
                                src={item.img}
                                className="h-24 w-64 rounded-xl object-cover"
                                alt={item.title}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group"
              onMouseEnter={handleDevEnter}
              onMouseLeave={handleDevLeave}
            >
              <span className="hover:text-fuchsia-800 cursor-pointer flex gap-1">
                DEVELOPMENT
                <FaArrowCircleDown className="mt-1" />
              </span>

              <div
                className="
                  absolute left-0 top-full w-screen
                  bg-white border-t shadow-lg
                  opacity-0 invisible translate-y-4
                  transition-all duration-300 ease-out
                  group-hover:opacity-100
                  group-hover:visible
                  group-hover:translate-y-0
                "
              >
                <div className="relative">
                  {/* Dropdown */}
                  <div className="absolute left-40 top-full mt-4 w-260 rounded-2xl bg-white shadow-xl overflow-hidden border border-transparent">
                    <div className="grid grid-cols-[220px_1fr]">
                      {/* LEFT IMAGE */}
                      <div className="bg-gray-50 p-1 flex items-center">
                        <div className="bg-gray-50 p-1 py-2">
                          <video
                            ref={devVideoRef}
                            src={insights}
                            playsInline
                            className="w-full h-99 rounded-xl object-cover"
                          />
                        </div>
                      </div>

                      {/* RIGHT CONTENT */}
                      <div className="px-8 py-6 grid grid-cols-3 gap-8">
                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">Web Developement</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img
                              src={webdevelopement}
                              className="rounded-4xl hover:shadow-2xl"
                            />
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">App Developement</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img
                              src={appdevelopement}
                              className="rounded-4xl hover:shadow-2xl"
                            />
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">E-commerce Developement</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img
                              src={ecommercedevelopement}
                              className="rounded-4xl hover:shadow-2xl"
                            />
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">Software Developement</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img
                              src={softwaredevelopement}
                              className="rounded-4xl hover:shadow-2xl"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              className="group"
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
            >
              <span className="hover:text-fuchsia-800 cursor-pointer flex gap-1">
                MARKETING
                <FaArrowCircleDown className="mt-1" />
              </span>

              <div
                className={`
          absolute left-0 top-full w-screen
          bg-white border-t shadow-lg
          transition-all duration-300 ease-out
          ${
            open
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible translate-y-4"
          }
        `}
              >
                <div className="relative">
                  {/* Dropdown */}
                  <div className="absolute left-40 top-full mt-4 w-260 rounded-2xl bg-white shadow-xl overflow-hidden border border-transparent">
                    <div className="grid grid-cols-[220px_1fr]">
                      {/* LEFT IMAGE */}
                      <div className="bg-gray-50 p-1 flex items-center">
                        <div className="bg-gray-50 p-1 py-2">
                          <video
                            ref={videoRef}
                            src={insights}
                            playsInline
                            className="w-full h-99 rounded-xl object-cover"
                          />
                        </div>
                      </div>

                      {/* RIGHT CONTENT */}
                      <div className="px-8 py-6 grid grid-cols-3 gap-8">
                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">SEO</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img src={contactUs} />
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">SMO</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img src={contactUs} />
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">PPC</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img src={contactUs} />
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">Broadcasting</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img src={contactUs} />
                          </div>
                        </div>

                        <div>
                          <h4 className="font-bold mb-3">
                            <a href="#">RCS Business Messaging</a>
                          </h4>
                          <div className="space-y-2 text-sm text-gray-600">
                            <img src={contactUs} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link to='/design' className="hover:text-fuchsia-800 cursor-pointer">DESIGN</Link>
            <Link to='/portfolio' className="hover:text-fuchsia-800 cursor-pointer">PORTFOLIO</Link>
            <Link  to="/contactus" className="hover:text-fuchsia-800 cursor-pointer">CONTACT</Link>
            <div
            className="relative w-fit"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            {/* IMAGE */}
            <img
              src={contactUs}
              alt="Development"
              className="w-full h-20 object-cover rounded-lg cursor-pointer"
            />

            {/* CARD */}
            <div
              className={`
                absolute top-22 right-0 w-80
                bg-white shadow-2xl rounded-xl p-6
                transition-all duration-300
                ${
                  hovered
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-4 pointer-events-none"
                }
                z-50
              `}
            >
              <h3 className="text-xl font-bold mb-2 text-fuchsia-800">
                Let’s Connect With Us!
              </h3>

              <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                Looking for a custom app, software, or web app to take your business to
                the next level? We specialize in custom business solutions.
              </p>

              <div className="space-y-3 text-sm text-gray-700">
                <div className="flex gap-2">
                  <img src={email} size={16} className="text-fuchsia-800 mt-1" />
                  <div>
                    <p className="font-semibold">FOR DEVELOPMENT ENQUIRY</p>
                    <a href="mailto:info@apptus.com" className="text-fuchsia-800">
                      info@apptus.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-2">
                  <img src={email} size={16} className="text-fuchsia-800 mt-1" />
                  <div>
                    <p className="font-semibold">FOR RESOURCES ENQUIRY</p>
                    <a href="mailto:faizan@apptus.com" className="text-fuchsia-800">
                      faizan@apptus.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-2">
                  <img src={teams} size={16} className="text-fuchsia-800 mt-1 h-10 w-10" />
                  <div>
                    <p className="font-semibold">OFFICIAL TEAMS ID</p>
                    <span className="text-fuchsia-800">
                      business.apptus@gmail.com
                    </span>
                  </div>
                </div>
              </div>

              <button className="mt-4 w-full px-4 py-2 cursor-pointer bg-fuchsia-800 text-white rounded-full hover:bg-fuchsia-900">
                <a
                  href="tel:+918504061727"
                >
                  Let’s Connect to Talk
                </a>
              </button>
            </div>
            </div>

            
          </nav>

          {/* ================= MOBILE BUTTON ================= */}
          <button className="lg:hidden text-xl" onClick={() => setOpen(!open)}>
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* ================= MOBILE MENU ================= */}
        {open && (
          <div className="lg:hidden bg-white border-t">
            <nav className="flex flex-col gap-4 px-6 py-6 font-medium text-gray-700">
              <a>INSIGHTS</a>
              <a>DEVELOPMENT</a>
              <a>MARKETING</a>
              <a>ECOMMERCE</a>
              <a>DESIGN</a>
              <a>PORTFOLIO</a>
              <a>CONTACT</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
