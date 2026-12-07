import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/pagination";

import {
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaDocker,
  FaAws,
  FaCode,
  FaServer,
  FaMobileAlt,
  FaLightbulb,
  FaGlobe,
  FaCloud,
  FaShoppingCart,
  FaHeartbeat,
  FaTicketAlt,
  FaGamepad,
  FaHome,
  FaUtensils,
  FaUsers,
  FaDraftingCompass,
  FaRocket,
  FaCheck,
  FaPaintBrush,
  FaLaptopCode,
  FaBolt,
  FaSearch,
} from "react-icons/fa";

// HERO SLIDER IMAGES
import ui1 from "../assets/images/uiux_1.jpg";
import ui2 from "../assets/images/uiux_2.jpg";
import ui3 from "../assets/images/uiux_3.jpg";
import ui4 from "../assets/images/uiux_1.jpg";

// SECOND SECTION IMAGE
import webPerfect from "../assets/images/uiux_1.jpg";

/* Palette
   Deep Black   #080908  main background (dark sections)
   Neon Lime    #B7F63B  buttons and highlights
   Pure White   #FFFFFF  page background and text on dark
   Soft Grey    #A3A3A3  secondary text on dark
   Dark Surface #1A1D18  cards
   (#5c6057 is used for paragraphs on the white page, same as Smo.jsx and Ppc.jsx)
*/

const webPlans = [
  {
    name: "Landing Page",
    price: "₹12,000",
    desc: "Perfect for startups & marketing campaigns",
    features: [
      "1 Premium Landing Page Design",
      "Mobile Responsive Layout",
      "Lead Capture Form",
      "Basic SEO Optimization",
      "Fast Loading Speed",
      "Contact Form Integration",
      "Free 7 Days Support",
    ],
  },
  {
    name: "Static Website",
    price: "₹25,000",
    desc: "Best for small businesses & portfolios",
    popular: true,
    features: [
      "Up to 5 Pages Website",
      "Modern UI/UX Design",
      "Mobile Responsive",
      "On-Page SEO Setup",
      "Speed Optimization",
      "Google Map Integration",
      "Social Media Integration",
      "Free 15 Days Support",
    ],
  },
  {
    name: "Dynamic Website",
    price: "₹45,000",
    desc: "Ideal for scalable business platforms",
    features: [
      "Admin Dashboard",
      "Dynamic Content Management",
      "Login / Signup System",
      "Database Integration",
      "Advanced SEO Setup",
      "API Integration",
      "Performance Optimization",
      "Free 30 Days Support",
    ],
  },
  {
    name: "eCommerce Website",
    price: "₹65,000",
    desc: "Best for online stores & marketplaces",
    features: [
      "Product Management",
      "Shopping Cart",
      "Payment Gateway",
      "Order Management",
      "User Dashboard",
      "Inventory Management",
      "Email Notifications",
      "Free 30 Days Support",
    ],
  },
];

const stackData = [
  { icon: <FaReact size={26} />, title: "Frontend Development", desc: "Responsive UI using React & Next.js" },
  { icon: <FaNodeJs size={26} />, title: "Backend Development", desc: "Secure API with Node.js" },
  { icon: <FaDatabase size={26} />, title: "Database", desc: "MongoDB & SQL Solutions" },
  { icon: <FaDocker size={26} />, title: "DevOps", desc: "CI/CD Pipeline Automation" },
  { icon: <FaAws size={26} />, title: "Cloud Hosting", desc: "AWS scalable deployment" },
  { icon: <FaCode size={26} />, title: "UI/UX Design", desc: "Modern user friendly design" },
  { icon: <FaServer size={26} />, title: "API Integration", desc: "Third party integrations" },
  { icon: <FaMobileAlt size={26} />, title: "Responsive Design", desc: "Mobile optimized layout" },
];

const solutionCards = [
  {
    icon: <FaPaintBrush />,
    title: "Stunning Designs",
    desc: "We craft visually appealing, intuitive, and engaging UI/UX designs that enhance user experience and drive conversions.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Responsive Development",
    desc: "Our websites are fully optimized for all devices, ensuring seamless performance on desktops, tablets, and smartphones.",
  },
  {
    icon: <FaBolt />,
    title: "High Performance Solutions",
    desc: "We build fast, secure, and scalable websites tailored to your business needs, ensuring long term growth and efficiency.",
  },
  {
    icon: <FaSearch />,
    title: "SEO Ready",
    desc: "Our web solutions are SEO optimized and integrated with digital marketing best practices to boost visibility and reach.",
  },
];

const processSteps = [
  {
    icon: <FaLightbulb />,
    title: "Discovery & Strategy",
    desc: "We deeply understand your business model, users, and growth goals before writing a single line of code.",
  },
  {
    icon: <FaDraftingCompass />,
    title: "UI/UX Architecture",
    desc: "We design intuitive user flows and high-converting interfaces that enhance engagement.",
  },
  {
    icon: <FaCode />,
    title: "Development & Testing",
    desc: "Scalable architecture, clean code, performance optimization, and strict security standards.",
  },
  {
    icon: <FaRocket />,
    title: "Launch & Optimization",
    desc: "Deployment, analytics tracking, performance monitoring, and continuous improvement.",
  },
];

const realtimeServices = [
  { icon: <FaCode />, title: "Custom Web App", desc: "Tailored applications built for performance, scalability and engagement." },
  { icon: <FaLightbulb />, title: "Strategy & Consultation", desc: "Align your digital strategy with real business goals." },
  { icon: <FaGlobe />, title: "Business Website Development", desc: "SEO-friendly responsive websites for strong digital presence." },
  { icon: <FaCloud />, title: "SaaS Services Development", desc: "Secure multi-tenant scalable cloud based SaaS platforms." },
  { icon: <FaShoppingCart />, title: "eCommerce Platform", desc: "Custom shopping platforms with secure transactions." },
  { icon: <FaDatabase />, title: "PHP/MySQL Development", desc: "High speed CMS & database driven applications." },
];

const industries = [
  {
    icon: <FaHeartbeat />,
    title: "Healthcare Solutions",
    desc: "Secure healthcare websites with telemedicine, scheduling, patient portals and medical information systems.",
  },
  {
    icon: <FaTicketAlt />,
    title: "Events & Ticketing",
    desc: "Platforms for event planning, online registrations and secure ticket sales for concerts and conferences.",
  },
  {
    icon: <FaGamepad />,
    title: "Sports & Gaming",
    desc: "Interactive gaming and sports platforms with real-time analytics and live streaming features.",
  },
  {
    icon: <FaHome />,
    title: "Real Estate & Housing",
    desc: "Property listing portals with virtual tours, mortgage calculators and agent management tools.",
  },
  {
    icon: <FaUtensils />,
    title: "Food & Restaurant",
    desc: "Online ordering systems with reservations, POS integration and seamless delivery management.",
  },
  {
    icon: <FaUsers />,
    title: "Social Networking",
    desc: "Feature-rich networking platforms for engagement, communication and community building.",
  },
];

/* Highlight for the key phrase in a heading: lime marker on white, lime text on dark */
const Hl = ({ children, dark }) =>
  dark ? (
    <span className="text-[#B7F63B]">{children}</span>
  ) : (
    <span className="bg-[#B7F63B] text-[#080908] px-3 rounded-2xl box-decoration-clone">
      {children}
    </span>
  );

const Webapps = () => {
  return (
    <div className="pt-28 bg-white text-[#080908] overflow-x-hidden">
      {/* ================= HERO SECTION ================= */}
      <section className="pb-12 px-4 md:px-8">
        <div className="max-w-[1500px] mx-auto clay rounded-[3rem] md:rounded-[4rem] p-8 md:p-16 grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT */}
          <div>
            <p className="clay-lime inline-block uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-6">
              Web Development
            </p>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 text-white">
              Custom Web Development Company in{" "}
              <span className="text-[#B7F63B]">India</span>
            </h1>

            <p className="text-lg leading-relaxed text-[#A3A3A3]">
              Our expert team specializes in responsive web development and
              scalable solutions tailored to your business needs. Whether you
              need a corporate website, eCommerce platform, or custom web
              application, we ensure speed, security, and an exceptional user
              experience.
            </p>
          </div>

          {/* RIGHT SLIDER */}
          <div className="clay-inset rounded-[2.5rem] p-3">
            <div className="h-[380px] md:h-[420px] w-full relative">
              <Swiper
                direction={"vertical"}
                slidesPerView={1}
                loop={true}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                modules={[Autoplay, Pagination]}
                className="h-full rounded-[2rem] overflow-hidden"
              >
                {[ui1, ui2, ui3, ui4].map((src, i) => (
                  <SwiperSlide key={i}>
                    <img
                      src={src}
                      alt=""
                      className="w-full h-full object-cover rounded-[2rem]"
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECOND SECTION ================= */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto text-center mb-14">
          <h2 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight mb-6 text-[#080908]">
            Perfect Place for <Hl>Design & Development</Hl> Websites
          </h2>

          <p className="text-[#5c6057] text-lg max-w-2xl mx-auto leading-relaxed">
            We transform ideas into visually stunning, high-performance websites
            tailored to your business needs. Our expertise in UI/UX design, web
            development, and digital strategy ensures every solution is
            responsive, scalable, and user-friendly.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          {/* LEFT IMAGE */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="clay rounded-[2.5rem] p-3"
          >
            <img
              src={webPerfect}
              alt=""
              className="rounded-[2rem] w-full"
            />
          </motion.div>

          {/* RIGHT AUTO SCROLL */}
          <div className="clay-inset rounded-[2.5rem] p-4 relative h-[420px] overflow-hidden">
            <motion.div
              animate={{ y: ["0%", "-50%"] }}
              transition={{
                duration: 20,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {[...stackData, ...stackData].map((item, i) => (
                <div key={i} className="pb-5">
                  <div className="clay-round flex items-start gap-4 p-5 rounded-[1.5rem]">
                    <div className="clay-bubble w-11 h-11 rounded-full grid place-items-center text-[#B7F63B] shrink-0">
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="font-semibold mb-1 text-white">
                        {item.title}
                      </h4>

                      <p className="text-sm text-[#A3A3A3]">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= THIRD SECTION - SERVICE CARDS ================= */}
      <section className="py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-14 text-[#080908]">
            Powerful <Hl>Web Development</Hl> Solutions
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {solutionCards.map((card, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="clay p-8 rounded-[2.5rem]"
              >
                <div className="clay-lime w-16 h-16 mb-6 mx-auto flex items-center justify-center rounded-3xl text-2xl">
                  {card.icon}
                </div>

                <h3 className="text-xl font-semibold mb-4 text-white">
                  {card.title}
                </h3>

                <p className="text-[#A3A3A3] text-sm leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOURTH SECTION - ZIG ZAG CARDS ================= */}
      <section className="pt-12 pb-24 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* ROW 1 */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* LARGE LEFT CARD */}
            <motion.div
              whileHover={{ y: -6 }}
              className="lg:col-span-2 clay flex flex-col sm:flex-row sm:items-center gap-6 rounded-[2.5rem] p-6"
            >
              <img
                src={ui1}
                alt=""
                className="w-full sm:w-40 h-40 object-cover rounded-[1.5rem] shrink-0"
              />

              <div>
                <h3 className="text-2xl font-semibold mb-2 text-white">
                  Custom Web Solutions
                </h3>
                <p className="text-[#A3A3A3] leading-relaxed">
                  Tailor made websites built specifically for your business
                  goals. Scalable, secure and performance driven architecture.
                </p>
              </div>
            </motion.div>

            {/* SMALL RIGHT CARD */}
            <motion.div
              whileHover={{ y: -6 }}
              className="clay rounded-[2.5rem] p-4"
            >
              <img
                src={ui2}
                alt=""
                className="w-full h-32 object-cover rounded-[1.5rem] mb-4"
              />

              <h4 className="font-semibold text-lg mb-1 text-white px-2">
                UI UX Optimization
              </h4>
              <p className="text-[#A3A3A3] text-sm px-2 pb-2">
                Engaging interfaces that boost interaction and retention.
              </p>
            </motion.div>
          </div>

          {/* ROW 2 */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* SMALL LEFT CARD */}
            <motion.div
              whileHover={{ y: -6 }}
              className="clay rounded-[2.5rem] p-4"
            >
              <img
                src={ui3}
                alt=""
                className="w-full h-32 object-cover rounded-[1.5rem] mb-4"
              />

              <h4 className="font-semibold text-lg mb-1 text-white px-2">
                Performance Boost
              </h4>
              <p className="text-[#A3A3A3] text-sm px-2 pb-2">
                Lightning fast load times for better SEO & UX.
              </p>
            </motion.div>

            {/* LARGE RIGHT CARD */}
            <motion.div
              whileHover={{ y: -6 }}
              className="lg:col-span-2 clay flex flex-col sm:flex-row sm:items-center gap-6 rounded-[2.5rem] p-6"
            >
              <img
                src={ui1}
                alt=""
                className="w-full sm:w-40 h-40 object-cover rounded-[1.5rem] shrink-0"
              />

              <div>
                <h3 className="text-2xl font-semibold mb-2 text-white">
                  Secure Architecture
                </h3>
                <p className="text-[#A3A3A3] leading-relaxed">
                  Built with modern frameworks ensuring data protection,
                  scalability and enterprise level security.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= PROCESS (dark) ================= */}
      <section className="dk py-24 px-6 bg-[#080908] text-white relative overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#B7F63B] rounded-full blur-[160px] opacity-10"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative">
          {/* LEFT SIDE - PROCESS */}
          <div>
            <p className="clay-lime inline-block uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-6">
              Our Process
            </p>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-10">
              How We Turn{" "}
              <Hl dark>Ideas Into Scalable Web Apps</Hl>
            </h2>

            <div className="space-y-8">
              {processSteps.map((step, i) => (
                <div key={i} className="flex gap-6 group">
                  <div className="clay-lime w-14 h-14 shrink-0 flex items-center justify-center rounded-2xl text-xl group-hover:rotate-6 transition">
                    {step.icon}
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {step.title}
                    </h4>
                    <p className="text-[#A3A3A3] text-sm leading-relaxed max-w-md">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - VISUAL MOCKUP */}
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-72 h-72 bg-[#B7F63B] rounded-full blur-[120px] opacity-20"></div>

            <div className="clay rounded-[3rem] p-4 relative">
              <img
                src={ui1}
                alt="Web App Preview"
                className="rounded-[2.25rem] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================= REAL-TIME SERVICES ================= */}
      <section className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[70%] h-72 rounded-full bg-[#B7F63B]/25 blur-3xl"></div>

        <div className="relative">
          <div className="max-w-7xl mx-auto text-center mb-14">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-[#080908]">
              Real-Time <Hl>Website Development</Hl> Services
            </h2>

            <p className="mt-6 text-[#5c6057] text-lg max-w-3xl mx-auto leading-relaxed">
              At kodavvy Technologies, we specialize in real-time,
              high-performance website development for scalable and secure
              digital solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {realtimeServices.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="clay p-8 rounded-[2.5rem]"
              >
                <div className="clay-lime w-16 h-16 flex items-center justify-center rounded-3xl mb-6 text-2xl">
                  {item.icon}
                </div>

                <h3 className="text-xl font-semibold mb-3 text-white">
                  {item.title}
                </h3>

                <p className="text-[#A3A3A3] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES (dark) ================= */}
      <section className="dk py-24 px-6 bg-[#080908] text-white relative overflow-hidden">
        <div className="absolute -bottom-32 -right-24 w-96 h-96 bg-[#B7F63B] rounded-full blur-[180px] opacity-10"></div>

        <div className="relative">
          <div className="max-w-7xl mx-auto text-center mb-14">
            <p className="clay-lime inline-block uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-6">
              INDUSTRIES WE SERVE
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white mb-6">
              Websites Tailored For{" "}
              <Hl dark>Diverse Industry Verticals</Hl>
            </h2>

            <p className="text-[#A3A3A3] text-lg max-w-3xl mx-auto leading-relaxed">
              At kodavvy Technologies, we design and develop customized
              websites that cater to a variety of industry-specific needs.
              Every solution is scalable, user-friendly, and performance-driven.
            </p>
          </div>

          {/* CARDS */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {industries.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                className="clay group p-8 rounded-[2.5rem]"
              >
                {/* ICON */}
                <div className="clay-lime w-14 h-14 flex items-center justify-center rounded-2xl mb-6 text-2xl group-hover:rotate-6 transition">
                  {item.icon}
                </div>

                {/* TITLE */}
                <h3 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>

                {/* DESC */}
                <p className="text-[#A3A3A3] text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING (white page, dark cards) ================= */}
      <section className="py-24 px-6 bg-white relative overflow-hidden">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[70%] h-72 rounded-full bg-[#B7F63B]/25 blur-3xl"></div>

        <div className="relative">
          <div className="max-w-7xl mx-auto text-center mb-14">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-[#080908] leading-tight mb-4">
              Web Development <Hl>Pricing Plans</Hl>
            </h2>

            <p className="text-[#5c6057] max-w-2xl mx-auto leading-relaxed">
              Flexible and affordable website development packages designed for
              startups, businesses, and enterprises.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto items-stretch">
            {webPlans.map((plan, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -12 }}
                className={`relative p-8 rounded-[2.5rem] flex flex-col clay
                ${plan.popular ? "clay-popular lg:scale-105 ring-1 ring-[#B7F63B]/40" : ""}`}
              >
                {plan.popular && (
                  <div className="clay-lime absolute top-5 right-5 text-xs font-semibold px-4 py-1.5 rounded-full">
                    Most Popular
                  </div>
                )}

                <h3 className="text-xl text-white font-semibold mb-1">
                  {plan.name}
                </h3>

                <p className="text-[#A3A3A3] text-sm mb-5">{plan.desc}</p>

                <h2
                  className={`text-4xl font-bold mb-1 ${
                    plan.popular ? "text-[#B7F63B]" : "text-white"
                  }`}
                >
                  {plan.price}
                </h2>

                <p className="text-[#A3A3A3] text-sm mb-6">Starting Price</p>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((item, index) => (
                    <li
                      key={index}
                      className="flex gap-3 text-sm text-[#A3A3A3] items-start"
                    >
                      <span className="clay-bubble shrink-0 w-5 h-5 mt-0.5 rounded-full flex items-center justify-center">
                        <FaCheck className="text-[#B7F63B] text-[9px]" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3.5 rounded-full text-sm font-semibold transition active:scale-95
                  ${
                    plan.popular
                      ? "clay-lime hover:brightness-110"
                      : "clay-round text-[#B7F63B] hover:bg-[#B7F63B] hover:text-[#080908]"
                  }`}
                >
                  Get Started Now
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ STYLES (same clay classes as Smo.jsx and Ppc.jsx; move to index.css to share) ============ */}
      <style>{`
        html { scroll-behavior: smooth; }

        /* White page, dark clay cards */
        .clay {
          background: #1A1D18;
          color: #fff;
          box-shadow:
            14px 14px 30px rgba(8,9,8,.3),
            -8px -8px 22px rgba(255,255,255,.9),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-popular {
          box-shadow:
            14px 14px 30px rgba(8,9,8,.3),
            -8px -8px 22px rgba(255,255,255,.9),
            0 0 50px rgba(183,246,59,.35),
            inset 5px 5px 10px rgba(183,246,59,.14),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-inset {
          background: #131512;
          box-shadow: inset 6px 6px 12px rgba(0,0,0,.6), inset -4px -4px 10px rgba(255,255,255,.04);
        }
        .clay-round {
          background: #1A1D18;
          box-shadow: 6px 6px 14px rgba(0,0,0,.55), -3px -3px 10px rgba(255,255,255,.04), inset 2px 2px 4px rgba(255,255,255,.06);
        }
        .clay-bubble {
          background: #1A1D18;
          box-shadow: 3px 4px 8px rgba(0,0,0,.6), inset 2px 2px 4px rgba(255,255,255,.09), inset -2px -3px 5px rgba(0,0,0,.5);
        }
        .dk .clay {
          box-shadow:
            14px 14px 30px rgba(0,0,0,.65),
            -8px -8px 22px rgba(255,255,255,.035),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .dk .clay-lime {
          box-shadow:
            8px 8px 18px rgba(0,0,0,.55),
            0 0 24px rgba(183,246,59,.18),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }
        .clay-lime {
          background: #B7F63B;
          color: #080908;
          box-shadow:
            8px 8px 18px rgba(8,9,8,.25),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }

        /* Swiper pagination dots in the palette */
        .swiper-pagination-bullet { background: #A3A3A3; opacity: .6; }
        .swiper-pagination-bullet-active { background: #B7F63B; opacity: 1; }

        a:focus-visible, button:focus-visible { outline: 2px solid #080908; outline-offset: 3px; }
        .dk a:focus-visible, .dk button:focus-visible { outline-color: #B7F63B; }
        .clay a:focus-visible, .clay button:focus-visible { outline-color: #B7F63B; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
        }
      `}</style>
    </div>
  );
};

export default Webapps;