import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { motion } from "framer-motion";
import { SiFlutter } from "react-icons/si";
import {
  FaCheck,
  FaCheckCircle,
  FaApple,
  FaAndroid,
  FaReact,
  FaLightbulb,
  FaDraftingCompass,
  FaRocket,
  FaHeartbeat,
  FaTicketAlt,
  FaFutbol,
  FaHome,
  FaUtensils,
  FaUsers,
  FaCode,
  FaMobileAlt,
  FaPaintBrush,
  FaSyncAlt,
  FaProjectDiagram,
  FaPlug,
} from "react-icons/fa";

import ui1 from "../assets/images/uiux_1.jpg";
import ui2 from "../assets/images/uiux_2.jpg";
import ui3 from "../assets/images/uiux_3.jpg";
import ui4 from "../assets/images/uiux_1.jpg";

/* Palette
   Deep Black   #080908  main background (dark sections)
   Neon Lime    #B7F63B  buttons and highlights
   Pure White   #FFFFFF  page background and text on dark
   Soft Grey    #A3A3A3  secondary text on dark
   Dark Surface #1A1D18  cards
   (#5c6057 is used for paragraphs on the white page, same as the other pages)
*/

const appPlans = [
  {
    name: "Basic App",
    price: "₹35,000",
    desc: "Best for startups & MVP applications",
    features: [
      "Android App Development",
      "UI/UX Design",
      "Basic API Integration",
      "Login / Signup",
      "Push Notifications",
      "App Testing",
      "Play Store Deployment",
      "Free 15 Days Support",
    ],
  },
  {
    name: "Standard App",
    price: "₹65,000",
    desc: "Ideal for business mobile solutions",
    popular: true,
    features: [
      "Android + iOS App",
      "Advanced UI/UX Design",
      "REST API Integration",
      "Admin Panel",
      "Payment Gateway",
      "Push Notifications",
      "App Testing & Debugging",
      "Free 30 Days Support",
    ],
  },
  {
    name: "Premium App",
    price: "₹95,000",
    desc: "Perfect for scalable applications",
    features: [
      "Android + iOS App",
      "Custom UI/UX Design",
      "Firebase Integration",
      "Advanced Admin Panel",
      "Real-Time Database",
      "Chat / Notification System",
      "App Optimization",
      "Free 45 Days Support",
    ],
  },
  {
    name: "Enterprise App",
    price: "₹1,40,000",
    desc: "Best for enterprise-level apps",
    features: [
      "Multi Platform App",
      "Cloud Integration",
      "Advanced Security",
      "Scalable Architecture",
      "Analytics Dashboard",
      "Third Party APIs",
      "Full Testing Support",
      "Free 60 Days Support",
    ],
  },
];

const industries = [
  {
    icon: <FaHeartbeat size={26} />,
    title: "Healthcare Solutions",
    desc: "Revolutionize patient care with telemedicine, appointment scheduling, EHR, real-time wearable monitoring and HIPAA-compliant security.",
  },
  {
    icon: <FaTicketAlt size={26} />,
    title: "Events & Ticketing",
    desc: "Simplify event planning with ticket booking, seat selection, QR-based entry, real-time updates and integrated payment systems.",
  },
  {
    icon: <FaFutbol size={26} />,
    title: "Sports & Gaming",
    desc: "Live match updates, player stats, immersive multiplayer gaming and AR/VR integrations for next-level user engagement.",
  },
  {
    icon: <FaHome size={26} />,
    title: "Real Estate & Housing",
    desc: "Advanced property listings, 3D virtual tours, mortgage calculators and seamless agent communication tools.",
  },
  {
    icon: <FaUtensils size={26} />,
    title: "Food & Restaurant",
    desc: "Online ordering, reservations, order tracking, loyalty programs and delivery system integrations.",
  },
  {
    icon: <FaUsers size={26} />,
    title: "Social Networking",
    desc: "Real-time chat, video calls, activity feeds, media sharing and advanced privacy controls.",
  },
];

const heroFeatures = [
  "Push Notification Integration",
  "Cross-Platform App Development",
  "Secure API Integration",
  "In-App Payment Gateway",
];

const toolsLeft = [
  {
    title: "Customer Management",
    desc: "Manage customer profiles, monitor app activity, and deliver personalized in-app experiences directly from your mobile platform.",
  },
  {
    title: "Time Tracking",
    desc: "Track user sessions, monitor task completion, and optimize productivity through real-time mobile app insights.",
  },
  {
    title: "Payment Solutions",
    desc: "Enable seamless in-app payments, recurring billing, and secure mobile-based financial transactions globally.",
  },
];

const toolsRight = [
  {
    title: "Productivity Boosters",
    desc: "Automate mobile workflows, manage in-app tasks, and enhance team performance with integrated mobile productivity tools.",
  },
  {
    title: "24x7 Support",
    desc: "Keep your mobile app users connected anytime with round-the-clock accessibility and support solutions.",
  },
  {
    title: "Live Support",
    desc: "Deliver real-time assistance using in-app chat and instant mobile communication tools.",
  },
];

const platforms = [
  {
    icon: <FaApple />,
    title: "iOS App Development",
    desc: "Build high-performance iOS apps using Swift and Objective-C designed for iPhone, iPad, and Apple Watch with scalable architecture.",
  },
  {
    icon: <FaAndroid />,
    title: "Android App Development",
    desc: "Develop dynamic Android apps using Java and Kotlin optimized for performance across devices and OS versions.",
  },
  {
    icon: <FaReact />,
    title: "React Native Development",
    desc: "Build cross-platform apps with native-like performance for faster deployment on Android and iOS platforms.",
  },
  {
    icon: <SiFlutter />,
    title: "Flutter App Development",
    desc: "Use Flutter’s single codebase to create scalable cross-platform apps with consistent UI and fast time-to-market.",
  },
];

const expertise = [
  {
    icon: <FaMobileAlt />,
    title: "Customer Mobile App",
    desc: "Feature-rich mobile apps designed for customer engagement across eCommerce, healthcare, and service industries.",
  },
  {
    icon: <FaPaintBrush />,
    title: "App UI/UX Design",
    desc: "Stunning and intuitive mobile interfaces crafted for seamless navigation and user engagement.",
  },
  {
    icon: <FaSyncAlt />,
    title: "Existing App Revamp",
    desc: "Upgrade your current mobile app with modern UI, optimized performance, and enhanced features.",
  },
  {
    icon: <FaProjectDiagram />,
    title: "App Prototyping",
    desc: "Interactive clickable prototypes to validate your app idea before full-scale development.",
  },
  {
    icon: <FaPlug />,
    title: "API Integration",
    desc: "Secure third-party integrations including payments, social platforms, and cloud services.",
  },
  {
    icon: <FaCheckCircle />,
    title: "App Quality Assurance",
    desc: "Thorough QA testing ensures your mobile app performs flawlessly across devices and platforms.",
  },
];

const processSteps = [
  {
    icon: <FaLightbulb />,
    title: "App Strategy & Planning",
    desc: "We define user journeys, core features, and scalability goals tailored for Android and cross-platform ecosystems.",
  },
  {
    icon: <FaDraftingCompass />,
    title: "Mobile UI/UX Design",
    desc: "Touch-optimized interfaces, gesture-based flows, and intuitive navigation for maximum retention.",
  },
  {
    icon: <FaCode />,
    title: "App Development & Testing",
    desc: "Secure APIs, performance optimization, cross-device compatibility and real-time testing.",
  },
  {
    icon: <FaRocket />,
    title: "Deployment & Monitoring",
    desc: "Play Store launch, analytics integration, crash monitoring and continuous performance updates.",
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

const MobileApp = () => {
  return (
    <div className="pt-28 bg-white text-[#080908] overflow-x-hidden">
      {/* ================= HERO ================= */}
      <section className="pb-12 px-4 md:px-8">
        <div className="max-w-375 mx-auto clay rounded-[3rem] md:rounded-[4rem] px-6 md:px-14 py-12 md:py-12 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <p className="clay-lime inline-block uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-6">
              App Development
            </p>

            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-5">
              Real-Time Mobile <br />{" "}
              <span className="text-[#B7F63B]">App Development Services</span>
            </h1>

            <p className="text-[#A3A3A3] text-lg mb-8 leading-relaxed">
              From live streaming and instant messaging to real-time order
              tracking and stock updates, modern users expect instant app
              experiences. Our real-time mobile app development solutions
              deliver ultra-fast synchronization, low latency, and secure
              performance to keep users connected at every moment.
            </p>

            {/* MOBILE APP FEATURES */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {heroFeatures.map((text) => (
                <div
                  key={text}
                  className="clay-inset flex items-center gap-3 rounded-2xl p-4"
                >
                  <span className="clay-bubble shrink-0 w-6 h-6 rounded-full flex items-center justify-center">
                    <FaCheck className="text-[#B7F63B] text-[10px]" />
                  </span>
                  <p className="text-sm text-[#E5E5E5]">{text}</p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button className="clay-lime px-8 py-3.5 rounded-full font-bold btn-press">
              Contact kodavvy
            </button>
          </div>

          {/* RIGHT SLIDER */}
          <div className="clay-inset rounded-[2.5rem] p-3">
            <div className="h-[380px] md:h-[440px] w-full relative">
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

      {/* ================= POWERFUL TOOLS (dark) ================= */}
      <section className="dk py-24 px-4 md:px-8 bg-[#080908] text-white relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#B7F63B] rounded-full blur-[160px] opacity-10"></div>

        <div className="max-w-7xl mx-auto relative">
          {/* HEADER */}
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
              Powerful Tools for your <Hl dark>Customers</Hl>
            </h2>
            <p className="text-[#A3A3A3] max-w-2xl mx-auto leading-relaxed">
              At kodavvy Technologies, we equip businesses with mobile-first
              tools that simplify operations, enhance user engagement, and
              improve customer satisfaction directly through real-time mobile
              applications.
            </p>
          </div>

          {/* CONTENT */}
          <div className="grid lg:grid-cols-3 gap-8 items-center">
            {/* LEFT SIDE */}
            <div className="space-y-6">
              {toolsLeft.map((t) => (
                <motion.div
                  key={t.title}
                  whileHover={{ y: -6 }}
                  className="clay rounded-[2rem] p-6"
                >
                  <h4 className="text-lg text-white font-semibold mb-1">
                    {t.title}
                  </h4>
                  <p className="text-[#A3A3A3] text-sm leading-relaxed">
                    {t.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* CENTER IMAGE */}
            <div className="flex justify-center order-first lg:order-none">
              <div className="clay-inset rounded-[3rem] p-3 w-full max-w-[340px]">
                <img
                  src={ui2}
                  alt=""
                  className="w-full object-cover rounded-[2.5rem]"
                />
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div className="space-y-6">
              {toolsRight.map((t) => (
                <motion.div
                  key={t.title}
                  whileHover={{ y: -6 }}
                  className="clay rounded-[2rem] p-6"
                >
                  <h4 className="text-lg text-white font-semibold mb-1">
                    {t.title}
                  </h4>
                  <p className="text-[#A3A3A3] text-sm leading-relaxed">
                    {t.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= PLATFORMS ================= */}
      <section className="pt-24 pb-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {platforms.map((p) => (
            <motion.div
              key={p.title}
              whileHover={{ y: -10 }}
              className="clay rounded-[2.5rem] p-8"
            >
              <div className="clay-lime w-16 h-16 mb-6 flex items-center justify-center rounded-3xl text-3xl">
                {p.icon}
              </div>

              <h3 className="text-xl font-semibold text-white mb-2">
                {p.title}
              </h3>

              <p className="text-[#A3A3A3] text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= EXPERTISE ================= */}
      <section className="py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center mb-14">
          <p className="clay-lime inline-block uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-5">
            kodavvy EXPERTISE
          </p>

          <h2 className="text-3xl md:text-5xl font-extrabold text-[#080908] mb-4">
            Real-Time Mobile <Hl>App Development</Hl> Services
          </h2>

          <p className="text-[#5c6057] max-w-2xl mx-auto leading-relaxed">
            From live chats and notifications to real-time tracking and data
            syncing, we specialize in building apps that operate in real time to
            keep your users engaged and informed.
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertise.map((item) => (
            <motion.div
              key={item.title}
              whileHover={{ y: -10 }}
              className="clay rounded-[2.5rem] p-8"
            >
              <div className="clay-lime w-14 h-14 mb-6 flex items-center justify-center rounded-2xl text-2xl">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">
                {item.title}
              </h3>

              <p className="text-[#A3A3A3] text-sm leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= ZIG ZAG CARDS ================= */}
      <section className="pt-12 pb-24 px-4 md:px-8">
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
      <section className="dk py-24 px-4 md:px-8 bg-[#080908] text-white relative overflow-hidden">
        <div className="absolute -bottom-32 -left-24 w-96 h-96 bg-[#B7F63B] rounded-full blur-[180px] opacity-10"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative">
          {/* LEFT SIDE - MOBILE MOCKUP */}
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-72 h-72 bg-[#B7F63B] rounded-full blur-[120px] opacity-20"></div>

            <div className="clay rounded-[3rem] p-4 relative">
              <img
                src={ui1}
                alt="Mobile App Preview"
                className="rounded-[2.25rem] w-full"
              />
            </div>
          </div>

          {/* RIGHT SIDE - PROCESS */}
          <div>
            <p className="clay-lime inline-block uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-6">
              App Development Process
            </p>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-10">
              How We Build <Hl dark>High-Performance Mobile Apps</Hl>
            </h2>

            <div className="space-y-8">
              {processSteps.map((step, i) => (
                <div key={i} className="flex gap-6 group items-start">
                  <div className="clay-lime w-14 h-14 shrink-0 flex items-center justify-center rounded-2xl text-xl group-hover:rotate-6 transition duration-500">
                    {step.icon}
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                      {step.title}
                    </h4>
                    <p className="text-[#A3A3A3] text-sm leading-relaxed max-w-md">
                      {step.desc}
                    </p>

                    <div className="mt-2 h-0.5 w-0 bg-[#B7F63B] group-hover:w-full transition-all duration-500"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= INDUSTRIES ================= */}
      <section className="py-24 px-4 md:px-8 bg-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[70%] h-72 rounded-full bg-[#B7F63B]/25 blur-3xl"></div>

        <div className="max-w-7xl mx-auto relative">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-14 text-[#080908]">
            Industries <Hl>We Serve</Hl>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industries.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="clay group rounded-[2.5rem] p-8"
              >
                {/* Icon */}
                <div className="clay-lime w-14 h-14 mb-6 flex items-center justify-center rounded-2xl group-hover:rotate-6 transition duration-500">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2 text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-[#A3A3A3] text-sm leading-relaxed">
                  {item.desc}
                </p>

                {/* Bottom Hover Line */}
                <div className="mt-4 h-0.5 w-0 bg-[#B7F63B] group-hover:w-full transition-all duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRICING (dark) ================= */}
      <section className="dk py-24 px-4 md:px-8 bg-[#080908] text-white relative overflow-hidden">
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[60%] h-72 rounded-full bg-[#B7F63B] blur-[180px] opacity-10"></div>

        <div className="relative">
          <div className="max-w-7xl mx-auto text-center mb-14">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
              Mobile App <Hl dark>Development Pricing</Hl>
            </h2>

            <p className="text-[#A3A3A3] max-w-2xl mx-auto leading-relaxed">
              Flexible mobile application development packages designed for
              startups, businesses and enterprise solutions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto items-stretch">
            {appPlans.map((plan, i) => (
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

      {/* ============ STYLES (same clay classes as the other pages; move to index.css to share) ============ */}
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
        .dk .clay-popular {
          box-shadow:
            14px 14px 30px rgba(0,0,0,.65),
            0 0 50px rgba(183,246,59,.22),
            inset 5px 5px 10px rgba(183,246,59,.14),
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

        .btn-press { transition: transform .2s; }
        .btn-press:hover { transform: translateY(-3px); }
        .btn-press:active { transform: translateY(2px); }

        /* Swiper pagination dots in the palette */
        .swiper-pagination-bullet { background: #A3A3A3; opacity: .6; }
        .swiper-pagination-bullet-active { background: #B7F63B; opacity: 1; }

        a:focus-visible, button:focus-visible { outline: 2px solid #080908; outline-offset: 3px; }
        .dk a:focus-visible, .dk button:focus-visible { outline-color: #B7F63B; }
        .clay a:focus-visible, .clay button:focus-visible { outline-color: #B7F63B; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .btn-press { transition: none; }
        }
      `}</style>
    </div>
  );
};

export default MobileApp;