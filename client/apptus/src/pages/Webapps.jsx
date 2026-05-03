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
} from "react-icons/fa";

import { FaLightbulb, FaGlobe, FaCloud, FaShoppingCart } from "react-icons/fa";
import {
  FaHeartbeat,
  FaTicketAlt,
  FaGamepad,
  FaHome,
  FaUtensils,
  FaUsers
} from "react-icons/fa";

// HERO SLIDER IMAGES
import ui1 from "../assets/images/uiux_1.jpg";
import ui2 from "../assets/images/uiux_2.jpg";
import ui3 from "../assets/images/uiux_3.jpg";
import ui4 from "../assets/images/uiux_1.jpg";

// SECOND SECTION IMAGE
import webPerfect from "../assets/images/uiux_1.jpg";

import {  FaDraftingCompass, FaRocket } from "react-icons/fa";


import { FaCheckCircle } from "react-icons/fa";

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
      "Free 7 Days Support"
    ]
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
      "Free 15 Days Support"
    ]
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
      "Free 30 Days Support"
    ]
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
      "Free 30 Days Support"
    ]
  }
];

const stackData = [
  {
    icon: <FaReact size={26} />,
    title: "Frontend Development",
    desc: "Responsive UI using React & Next.js",
  },
  {
    icon: <FaNodeJs size={26} />,
    title: "Backend Development",
    desc: "Secure API with Node.js",
  },
  {
    icon: <FaDatabase size={26} />,
    title: "Database",
    desc: "MongoDB & SQL Solutions",
  },
  {
    icon: <FaDocker size={26} />,
    title: "DevOps",
    desc: "CI/CD Pipeline Automation",
  },
  {
    icon: <FaAws size={26} />,
    title: "Cloud Hosting",
    desc: "AWS scalable deployment",
  },
  {
    icon: <FaCode size={26} />,
    title: "UI/UX Design",
    desc: "Modern user friendly design",
  },
  {
    icon: <FaServer size={26} />,
    title: "API Integration",
    desc: "Third party integrations",
  },
  {
    icon: <FaMobileAlt size={26} />,
    title: "Responsive Design",
    desc: "Mobile optimized layout",
  },
];



const Webapps = () => {
  return (
    <>
      {/* ================= HERO SECTION ================= */}

      <section className="py-34 px-6">
        <div
          className="max-w-8xl mx-auto 
            bg-linear-to-br from-[#1e1b4b] via-[#312e81] to-[#4c1d95]
            text-white rounded-4xl shadow-[0_20px_80px_rgba(0,0,0,0.25)]
            p-10 md:p-16 grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* LEFT */}
          <div>
            <p className="text-fuchsia-400 uppercase tracking-widest text-sm mb-3">
              Web Development
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Custom Web Development Company in India
            </h1>

            <p className="text-lg leading-relaxed">
              Our expert team specializes in responsive web development and
              scalable solutions tailored to your business needs. Whether you
              need a corporate website, eCommerce platform, or custom web
              application, we ensure speed, security, and an exceptional user
              experience.
            </p>
          </div>

          {/* RIGHT SLIDER */}
          <div className="h-105 w-full relative">
            <Swiper
              direction={"vertical"}
              slidesPerView={1}
              loop={true}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              modules={[Autoplay, Pagination]}
              className="h-full rounded-3xl overflow-hidden"
            >
              <SwiperSlide>
                <img
                  src={ui1}
                  className="w-full h-full object-cover rounded-3xl"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src={ui2}
                  className="w-full h-full object-cover rounded-3xl"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src={ui3}
                  className="w-full h-full object-cover rounded-3xl"
                />
              </SwiperSlide>

              <SwiperSlide>
                <img
                  src={ui4}
                  className="w-full h-full object-cover rounded-3xl"
                />
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>

      {/* ================= SECOND SECTION ================= */}

      <section className="py-20 px-6">
       <div className="text-center mb-20">

        <h2 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold leading-tight tracking-tight mb-6">
            Perfect Place for{" "}
            <span className="bg-linear-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
            Design & Development
            </span>{" "}
            Websites
        </h2>

        <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            We transform ideas into visually stunning, high-performance websites
            tailored to your business needs. Our expertise in UI/UX design,
            web development, and digital strategy ensures every solution
            is responsive, scalable, and user-friendly.
        </p>

        </div>


        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT IMAGE */}

          <motion.img
            src={webPerfect}
            initial={{ x: -100, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="rounded-[30px] shadow-xl w-full"
          />

          {/* RIGHT AUTO SCROLL */}

          <div className="relative h-105 overflow-hidden">
            <motion.div
              animate={{ y: ["0%", "-50%"] }}
              transition={{
                duration: 20,
                ease: "linear",
                repeat: Infinity,
              }}
              className="space-y-6"
            >
              {[...stackData, ...stackData].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition"
                >
                  <div className="text-indigo-600 mt-1">{item.icon}</div>

                  <div>
                    <h4 className="font-semibold mb-1">{item.title}</h4>

                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= THIRD SECTION - SERVICE CARDS ================= */}

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-16">
        Powerful{" "}
        <span className="bg-linear-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
            Web Development
        </span>{" "}
        Solutions
        </h2>


          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* CARD 1 */}
            <div
              className="group p-8 rounded-3xl
            bg-linear-to-br from-indigo-500/10 to-purple-500/10
            backdrop-blur-lg border border-white/10
            hover:scale-105 hover:shadow-2xl
            transition-all duration-500"
            >
              <div
                className="w-16 h-16 mb-6 mx-auto flex items-center justify-center 
                rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 
                text-white text-2xl"
              >
                📱
              </div>

              <h3 className="text-xl font-semibold mb-4">Stunning Designs</h3>

              <p className="text-gray-600">
                We craft visually appealing, intuitive, and engaging UI/UX
                designs that enhance user experience and drive conversions.
              </p>
            </div>

            {/* CARD 2 */}
            <div
              className="group p-8 rounded-3xl
            bg-gradient-to-br from-pink-500/10 to-orange-500/10
            backdrop-blur-lg border border-white/10
            hover:scale-105 hover:shadow-2xl
            transition-all duration-500"
            >
              <div
                className="w-16 h-16 mb-6 mx-auto flex items-center justify-center 
                rounded-2xl bg-gradient-to-br from-pink-500 to-orange-500 
                text-white text-2xl"
              >
                💻
              </div>

              <h3 className="text-xl font-semibold mb-4">
                Responsive Development
              </h3>

              <p className="text-gray-600">
                Our websites are fully optimized for all devices, ensuring
                seamless performance on desktops, tablets, and smartphones.
              </p>
            </div>

            {/* CARD 3 */}
            <div
              className="group p-8 rounded-3xl
            bg-gradient-to-br from-cyan-500/10 to-blue-500/10
            backdrop-blur-lg border border-white/10
            hover:scale-105 hover:shadow-2xl
            transition-all duration-500"
            >
              <div
                className="w-16 h-16 mb-6 mx-auto flex items-center justify-center 
                rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 
                text-white text-2xl"
              >
                ⚡
              </div>

              <h3 className="text-xl font-semibold mb-4">
                High Performance Solutions
              </h3>

              <p className="text-gray-600">
                We build fast, secure, and scalable websites tailored to your
                business needs, ensuring long term growth and efficiency.
              </p>
            </div>

            {/* CARD 4 */}
            <div
              className="group p-8 rounded-3xl
            bg-gradient-to-br from-green-500/10 to-emerald-500/10
            backdrop-blur-lg border border-white/10
            hover:scale-105 hover:shadow-2xl
            transition-all duration-500"
            >
              <div
                className="w-16 h-16 mb-6 mx-auto flex items-center justify-center 
                rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 
                text-white text-2xl"
              >
                🔍
              </div>

              <h3 className="text-xl font-semibold mb-4">SEO Ready</h3>

              <p className="text-gray-600">
                Our web solutions are SEO optimized and integrated with digital
                marketing best practices to boost visibility and reach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOURTH SECTION - ZIG ZAG CARDS ================= */}

      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* ROW 1 */}
          <div className="grid lg:grid-cols-3 gap-4">
            {/* LARGE LEFT CARD */}
            <div
              className="lg:col-span-2 flex items-center
            bg-white rounded-3xl p-6 shadow-md
            hover:shadow-xl transition-all duration-300"
            >
              <img
                src={ui1}
                className="w-40 h-40 object-cover rounded-2xl mr-6"
              />

              <div>
                <h3 className="text-2xl font-semibold mb-2">
                  Custom Web Solutions
                </h3>
                <p className="text-gray-600">
                  Tailor made websites built specifically for your business
                  goals. Scalable, secure and performance driven architecture.
                </p>
              </div>
            </div>

            {/* SMALL RIGHT CARD */}
            <div
              className="bg-white rounded-3xl p-4 shadow-md
            hover:shadow-xl transition-all duration-300"
            >
              <img
                src={ui2}
                className="w-full h-32 object-cover rounded-xl mb-3"
              />

              <h4 className="font-semibold text-lg mb-1">UI UX Optimization</h4>
              <p className="text-gray-500 text-sm">
                Engaging interfaces that boost interaction and retention.
              </p>
            </div>
          </div>

          {/* ROW 2 */}
          <div className="grid lg:grid-cols-3 gap-4">
            {/* SMALL LEFT CARD */}
            <div
              className="bg-white rounded-3xl p-4 shadow-md
            hover:shadow-xl transition-all duration-300"
            >
              <img
                src={ui3}
                className="w-full h-32 object-cover rounded-xl mb-3"
              />

              <h4 className="font-semibold text-lg mb-1">Performance Boost</h4>
              <p className="text-gray-500 text-sm">
                Lightning fast load times for better SEO & UX.
              </p>
            </div>

            {/* LARGE RIGHT CARD */}
            <div
              className="lg:col-span-2 flex items-center
            bg-white rounded-3xl p-6 shadow-md
            hover:shadow-xl transition-all duration-300"
            >
              <img
                src={ui1}
                className="w-40 h-40 object-cover rounded-2xl mr-6"
              />

              <div>
                <h3 className="text-2xl font-semibold mb-2">
                  Secure Architecture
                </h3>
                <p className="text-gray-600">
                  Built with modern frameworks ensuring data protection,
                  scalability and enterprise level security.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

       <section className="py-32 px-6 bg-linear-to-br from-[#0f172a] via-[#1e1b4b] to-[#312e81]">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

            {/* LEFT SIDE - PROCESS */}
            <div>

            <p className="text-fuchsia-400 uppercase tracking-widest text-sm mb-4">
                Our Process
            </p>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-10">
                How We Turn{" "}
                <span className="bg-linear-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
                Ideas Into Scalable Web Apps
                </span>
            </h2>

            <div className="space-y-8">

                {[
                {
                    icon: <FaLightbulb />,
                    title: "Discovery & Strategy",
                    desc: "We deeply understand your business model, users, and growth goals before writing a single line of code."
                },
                {
                    icon: <FaDraftingCompass />,
                    title: "UI/UX Architecture",
                    desc: "We design intuitive user flows and high-converting interfaces that enhance engagement."
                },
                {
                    icon: <FaCode />,
                    title: "Development & Testing",
                    desc: "Scalable architecture, clean code, performance optimization, and strict security standards."
                },
                {
                    icon: <FaRocket />,
                    title: "Launch & Optimization",
                    desc: "Deployment, analytics tracking, performance monitoring, and continuous improvement."
                }
                ].map((step, i) => (

                <div key={i} className="flex gap-6 group">

                    <div className="w-14 h-14 flex items-center justify-center
                    rounded-xl text-white text-xl
                    bg-linear-to-br from-fuchsia-500 to-purple-600
                    shadow-lg group-hover:rotate-6 transition">
                    {step.icon}
                    </div>

                    <div>
                    <h4 className="text-lg font-semibold text-white mb-1">
                        {step.title}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                        {step.desc}
                    </p>
                    </div>

                </div>

                ))}

            </div>

            </div>


            {/* RIGHT SIDE - VISUAL MOCKUP */}
            <div className="relative">

            <div className="absolute -top-10 -right-10 w-72 h-72 bg-fuchsia-500 rounded-full blur-[120px] opacity-30"></div>

            <div className="bg-white/10 backdrop-blur-xl
            border border-white/10
            rounded-4xl p-6
            shadow-[0_20px_80px_rgba(0,0,0,0.35)]">

                <img
                src={ui1}
                alt="Web App Preview"
                className="rounded-3xl"
                />

            </div>

            </div>

        </div>

      </section>

      <section className="py-24 px-6 bg-linear-to-br from-[#f8fafc] to-[#eef2ff]">
       <div className="max-w-7xl mx-auto text-center mb-20">

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Real-Time{" "}
            <span className="bg-linear-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
            Website Development
            </span>{" "}
            Services
        </h2>

        <p className="mt-6 text-gray-500 text-lg max-w-3xl mx-auto leading-relaxed">
            At kodavvy Technologies, we specialize in real-time, high-performance
            website development for scalable and secure digital solutions.
        </p>

        </div>


        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {[
            {
              icon: <FaCode />,
              title: "Custom Web App",
              desc: "Tailored applications built for performance, scalability and engagement.",
            },
            {
              icon: <FaLightbulb />,
              title: "Strategy & Consultation",
              desc: "Align your digital strategy with real business goals.",
            },
            {
              icon: <FaGlobe />,
              title: "Business Website Development",
              desc: "SEO-friendly responsive websites for strong digital presence.",
            },
            {
              icon: <FaCloud />,
              title: "SaaS Services Development",
              desc: "Secure multi-tenant scalable cloud based SaaS platforms.",
            },
            {
              icon: <FaShoppingCart />,
              title: "eCommerce Platform",
              desc: "Custom shopping platforms with secure transactions.",
            },
            {
              icon: <FaDatabase />,
              title: "PHP/MySQL Development",
              desc: "High speed CMS & database driven applications.",
            },
          ].map((item, i) => (
            <div key={i} className="group relative">
              {/* GRADIENT BORDER */}
              <div
                className="absolute -inset-px
        bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500
        rounded-3xl blur opacity-0
        group-hover:opacity-70 transition duration-500"
              ></div>

              {/* CARD */}
              <div
                className="relative bg-white/70 backdrop-blur-xl
        p-8 rounded-3xl border border-white/30
        shadow-[0_10px_40px_rgba(0,0,0,0.06)]
        group-hover:-translate-y-3
        transition duration-500"
              >
                {/* FLOATING ICON */}
                <div
                  className="w-16 h-16 flex items-center justify-center
          rounded-2xl mb-6 text-white text-2xl
          bg-linear-to-br from-indigo-500 to-purple-500
          shadow-lg
          group-hover:scale-110 transition"
                >
                  {item.icon}
                </div>

                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section> 


        <section className="py-28 px-6 bg-linear-to-br from-[#0f0c29] via-[#302b63] to-[#24243e]">

    <div className="max-w-7xl mx-auto text-center mb-20">

        <p className="uppercase text-fuchsia-400 tracking-widest text-sm mb-3">
        INDUSTRIES WE SERVE
        </p>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white mb-6">
        Websites Tailored For{" "}
        <span className="bg-linear-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
            Diverse Industry Verticals
        </span>
        </h2>

        <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
        At kodavvy Technologies, we design and develop customized websites
        that cater to a variety of industry-specific needs.
        Every solution is scalable, user-friendly, and performance-driven.
        </p>

    </div>

    {/* CARDS */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">

        {/* CARD */}
        {[
        {
            icon:<FaHeartbeat/>,
            title:"Healthcare Solutions",
            desc:"Secure healthcare websites with telemedicine, scheduling, patient portals and medical information systems."
        },
        {
            icon:<FaTicketAlt/>,
            title:"Events & Ticketing",
            desc:"Platforms for event planning, online registrations and secure ticket sales for concerts and conferences."
        },
        {
            icon:<FaGamepad/>,
            title:"Sports & Gaming",
            desc:"Interactive gaming and sports platforms with real-time analytics and live streaming features."
        },
        {
            icon:<FaHome/>,
            title:"Real Estate & Housing",
            desc:"Property listing portals with virtual tours, mortgage calculators and agent management tools."
        },
        {
            icon:<FaUtensils/>,
            title:"Food & Restaurant",
            desc:"Online ordering systems with reservations, POS integration and seamless delivery management."
        },
        {
            icon:<FaUsers/>,
            title:"Social Networking",
            desc:"Feature-rich networking platforms for engagement, communication and community building."
        }
        ].map((item,i)=>(
        
        <div key={i}
        className="relative group p-px rounded-3xl
        bg-linear-to-br from-fuchsia-500 to-purple-600
        hover:scale-[1.02] transition duration-500">

            <div className="bg-[#0f172a]/90 backdrop-blur-xl 
            rounded-3xl p-8 h-full
            shadow-[0_20px_80px_rgba(0,0,0,0.25)]
            group-hover:shadow-fuchsia-500/20 transition">

            {/* ICON */}
            <div className="w-14 h-14 flex items-center justify-center
            rounded-xl mb-6 text-2xl text-white
            bg-linear-to-br from-fuchsia-500 to-purple-600
            shadow-lg group-hover:rotate-6 transition">

                {item.icon}

            </div>

            {/* TITLE */}
            <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
            </h3>

            {/* DESC */}
            <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
            </p>

            </div>
        </div>

        ))}

    </div>

        </section>

       <section className="py-32 px-6 bg-linear-to-br from-[#020617] via-[#0f172a] to-[#1e1b4b]">

            <div className="max-w-7xl mx-auto text-center mb-20">

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
            Web Development{" "}
            <span className="bg-linear-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
            Pricing Plans
            </span>
            </h2>

            <p className="text-gray-400 max-w-2xl mx-auto">
            Flexible and affordable website development packages designed
            for startups, businesses, and enterprises.
            </p>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">

            {webPlans.map((plan,i)=>(

            <div key={i}
            className={`relative p-8 rounded-4xl
            bg-white/5 backdrop-blur-xl
            border ${plan.popular?"border-fuchsia-500 scale-105":"border-white/10"}
            shadow-[0_20px_80px_rgba(0,0,0,0.4)]
            hover:-translate-y-3 transition duration-500`}>

            {plan.popular && (
            <div className="absolute top-5 right-5 text-xs
            bg-fuchsia-600 text-white px-3 py-1 rounded-full">
            Most Popular
            </div>
            )}

            <h3 className="text-xl text-white font-semibold mb-1">
            {plan.name}
            </h3>

            <p className="text-gray-400 text-sm mb-5">
            {plan.desc}
            </p>

            <h2 className="text-4xl font-bold text-white mb-1">
            {plan.price}
            </h2>

            <p className="text-gray-500 text-sm mb-6">
            Starting Price
            </p>

            <ul className="space-y-3 mb-8">

            {plan.features.map((item,index)=>(

            <li key={index} className="flex gap-3 text-sm text-gray-300">
            <FaCheckCircle className="text-fuchsia-500 mt-1"/>
            {item}
            </li>

            ))}

            </ul>

            <button className={`w-full py-3 rounded-full text-sm font-medium
            ${plan.popular?
            "bg-fuchsia-600 text-white hover:bg-fuchsia-700":
            "border border-fuchsia-600 text-fuchsia-400 hover:bg-fuchsia-600 hover:text-white"}
            transition`}>

            Get Started Now

            </button>

            </div>

            ))}

            </div>

        </section>

    


    </>
  );
};

export default Webapps;
