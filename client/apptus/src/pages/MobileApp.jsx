import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { FaCheckCircle } from "react-icons/fa";
import { FaApple, FaAndroid, FaReact } from "react-icons/fa";
import { SiFlutter } from "react-icons/si";

import { FaLightbulb } from "react-icons/fa";
import {  FaDraftingCompass, FaRocket } from "react-icons/fa";

import { motion } from "framer-motion";
import {
  FaHeartbeat,
  FaTicketAlt,
  FaFutbol,
  FaHome,
  FaUtensils,
  FaUsers,
  FaCode,
} from "react-icons/fa";

import { 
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
    icon: <FaHeartbeat size={28} />,
    title: "Healthcare Solutions",
    desc: "Revolutionize patient care with telemedicine, appointment scheduling, EHR, real-time wearable monitoring and HIPAA-compliant security.",
  },
  {
    icon: <FaTicketAlt size={28} />,
    title: "Events & Ticketing",
    desc: "Simplify event planning with ticket booking, seat selection, QR-based entry, real-time updates and integrated payment systems.",
  },
  {
    icon: <FaFutbol size={28} />,
    title: "Sports & Gaming",
    desc: "Live match updates, player stats, immersive multiplayer gaming and AR/VR integrations for next-level user engagement.",
  },
  {
    icon: <FaHome size={28} />,
    title: "Real Estate & Housing",
    desc: "Advanced property listings, 3D virtual tours, mortgage calculators and seamless agent communication tools.",
  },
  {
    icon: <FaUtensils size={28} />,
    title: "Food & Restaurant",
    desc: "Online ordering, reservations, order tracking, loyalty programs and delivery system integrations.",
  },
  {
    icon: <FaUsers size={28} />,
    title: "Social Networking",
    desc: "Real-time chat, video calls, activity feeds, media sharing and advanced privacy controls.",
  },
];

const MobileApp = () => {
  return (
    <div>

    <section className="py-32 px-4 md:px-8 bg-linear-to-br from-[#f4a6f3] via-[#dc4fef] to-[#6d1858]">

    <div className="max-w-8xl mx-auto 
        bg-[#0f172a] 
        rounded-4xl 
        px-6 md:px-14 py-12
        shadow-[0_20px_80px_rgba(0,0,0,0.45)]
        grid lg:grid-cols-2 gap-14 items-center">

        {/* LEFT CONTENT */}
        <div>

        <p className="text-purple-400 uppercase tracking-widest text-xs mb-2">
            App Development
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-5">
            Real-Time Mobile <br /> App Development Services
        </h1>

        <p className="text-gray-300 text-lg mb-6 leading-relaxed">
            From live streaming and instant messaging to real-time order tracking
            and stock updates, modern users expect instant app experiences.
            Our real-time mobile app development solutions deliver ultra-fast
            synchronization, low latency, and secure performance to keep users
            connected at every moment.
        </p>

                {/* MOBILE APP FEATURES */}
           <div className="grid grid-cols-2 gap-4 mb-6">

 
            <div className="group relative overflow-hidden p-px rounded-xl bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 transition-all duration-500 hover:scale-[1.03]">
                <div className="bg-[#0f172a] rounded-xl p-4 border border-white/10 group-hover:border-purple-400/40 transition-all duration-500">
                <p className="text-sm text-gray-300 group-hover:text-white transition-all duration-300">
                    Push Notification Integration
                </p>
                </div>
            </div>


            <div className="group relative overflow-hidden p-px rounded-xl bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 transition-all duration-500 hover:scale-[1.03]">
                <div className="bg-[#0f172a] rounded-xl p-4 border border-white/10 group-hover:border-purple-400/40 transition-all duration-500">
                <p className="text-sm text-gray-300 group-hover:text-white transition-all duration-300">
                    Cross-Platform App Development
                </p>
                </div>
            </div>


            <div className="group relative overflow-hidden p-px rounded-xl bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 transition-all duration-500 hover:scale-[1.03]">
                <div className="bg-[#0f172a] rounded-xl p-4 border border-white/10 group-hover:border-purple-400/40 transition-all duration-500">
                <p className="text-sm text-gray-300 group-hover:text-white transition-all duration-300">
                    Secure API Integration
                </p>
                </div>
            </div>

            
            <div className="group relative overflow-hidden p-px rounded-xl bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 transition-all duration-500 hover:scale-[1.03]">
                <div className="bg-[#0f172a] rounded-xl p-4 border border-white/10 group-hover:border-purple-400/40 transition-all duration-500">
                <p className="text-sm text-gray-300 group-hover:text-white transition-all duration-300">
                    In-App Payment Gateway
                </p>
                </div>
            </div>

            </div>



        {/* CTA */}
        <button className="relative inline-flex items-center justify-center px-8 py-3 overflow-hidden font-semibold text-white rounded-xl group">

        <span className="absolute inset-0 w-full h-full transition-all duration-500 ease-out 
        bg-linear-to-r from-purple-600 via-fuchsia-500 to-indigo-600 
        group-hover:scale-110"></span>

        <span className="absolute inset-0 w-full h-full rounded-xl blur-md opacity-40 
        bg-linear-to-r from-purple-600 via-fuchsia-500 to-indigo-600 
        group-hover:opacity-70 transition-all duration-500"></span>

        <span className="relative z-10 transition-all duration-300 group-hover:tracking-wider">
            Contact kodavvy
        </span>

        </button>


        </div>

        {/* RIGHT MOBILE MOCKUP SLIDER */}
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


    <section className="py-16 px-4 md:px-10">

  <div className="max-w-7xl mx-auto 
  bg-[#0f172a] 
  rounded-4xl 
  px-6 md:px-14 py-12 
  shadow-[0_20px_80px_rgba(0,0,0,0.45)]">

    {/* HEADER */}
    <div className="text-center mb-14">
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
        Powerful Tools for your Customers
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto">
        At kodavvy Technologies, we equip businesses with mobile-first tools
        that simplify operations, enhance user engagement, and improve customer
        satisfaction directly through real-time mobile applications.
      </p>
    </div>

    {/* CONTENT */}
    <div className="grid lg:grid-cols-3 gap-10 items-center">

      {/* LEFT SIDE */}
      <div className="space-y-6">

        <div>
          <h4 className="text-lg text-white font-semibold mb-1">
            Customer Management
          </h4>
          <p className="text-gray-400 text-sm">
            Manage customer profiles, monitor app activity, and deliver
            personalized in-app experiences directly from your mobile platform.
          </p>
        </div>

        <div>
          <h4 className="text-lg text-white font-semibold mb-1">
            Time Tracking
          </h4>
          <p className="text-gray-400 text-sm">
            Track user sessions, monitor task completion, and optimize
            productivity through real-time mobile app insights.
          </p>
        </div>

        <div>
          <h4 className="text-lg text-white font-semibold mb-1">
            Payment Solutions
          </h4>
          <p className="text-gray-400 text-sm">
            Enable seamless in-app payments, recurring billing, and secure
            mobile-based financial transactions globally.
          </p>
        </div>

      </div>

      {/* CENTER IMAGE */}
      <div className="flex justify-center">
        <img
          src={ui2}
          className="w-65 md:w-[320px] object-contain rounded-4xl"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="space-y-6">

        <div>
          <h4 className="text-lg text-white font-semibold mb-1">
            Productivity Boosters
          </h4>
          <p className="text-gray-400 text-sm">
            Automate mobile workflows, manage in-app tasks, and enhance team
            performance with integrated mobile productivity tools.
          </p>
        </div>

        <div>
          <h4 className="text-lg text-white font-semibold mb-1">
            24x7 Support
          </h4>
          <p className="text-gray-400 text-sm">
            Keep your mobile app users connected anytime with round-the-clock
            accessibility and support solutions.
          </p>
        </div>

        <div>
          <h4 className="text-lg text-white font-semibold mb-1">
            Live Support
          </h4>
          <p className="text-gray-400 text-sm">
            Deliver real-time assistance using in-app chat and instant mobile
            communication tools.
          </p>
        </div>

      </div>

    </div>

  </div>

    </section>



    <section className="py-16 px-4 md:px-8 bg-[#020617]">

      <div className="max-w-7xl mx-auto">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* IOS */}
          <div className="group relative overflow-hidden rounded-2xl p-px 
          bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
          hover:scale-[1.03] transition-all duration-500">

            <div className="bg-[#0f172a] h-full rounded-2xl p-6 
            border border-white/10 backdrop-blur-xl 
            group-hover:border-purple-400/40 transition-all duration-500">

              <FaApple className="text-4xl text-purple-400 mb-4 group-hover:scale-110 transition-all duration-300"/>

              <h3 className="text-xl font-semibold text-white mb-2">
                iOS App Development
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Build high-performance iOS apps using Swift and Objective-C
                designed for iPhone, iPad, and Apple Watch with scalable architecture.
              </p>

            </div>
          </div>

          {/* ANDROID */}
          <div className="group relative overflow-hidden rounded-2xl p-px 
          bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
          hover:scale-[1.03] transition-all duration-500">

            <div className="bg-[#0f172a] h-full rounded-2xl p-6 
            border border-white/10 backdrop-blur-xl 
            group-hover:border-purple-400/40 transition-all duration-500">

              <FaAndroid className="text-4xl text-green-400 mb-4 group-hover:scale-110 transition-all duration-300"/>

              <h3 className="text-xl font-semibold text-white mb-2">
                Android App Development
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Develop dynamic Android apps using Java and Kotlin
                optimized for performance across devices and OS versions.
              </p>

            </div>
          </div>

          {/* REACT NATIVE */}
          <div className="group relative overflow-hidden rounded-2xl p-px 
          bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
          hover:scale-[1.03] transition-all duration-500">

            <div className="bg-[#0f172a] h-full rounded-2xl p-6 
            border border-white/10 backdrop-blur-xl 
            group-hover:border-purple-400/40 transition-all duration-500">

              <FaReact className="text-4xl text-cyan-400 mb-4 group-hover:rotate-180 transition-all duration-500"/>

              <h3 className="text-xl font-semibold text-white mb-2">
                React Native Development
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Build cross-platform apps with native-like performance
                for faster deployment on Android and iOS platforms.
              </p>

            </div>
          </div>

          {/* FLUTTER */}
          <div className="group relative overflow-hidden rounded-2xl p-px 
          bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
          hover:scale-[1.03] transition-all duration-500">

            <div className="bg-[#0f172a] h-full rounded-2xl p-6 
            border border-white/10 backdrop-blur-xl 
            group-hover:border-purple-400/40 transition-all duration-500">

              <SiFlutter className="text-4xl text-blue-400 mb-4 group-hover:scale-125 transition-all duration-300"/>

              <h3 className="text-xl font-semibold text-white mb-2">
                Flutter App Development
              </h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                Use Flutter’s single codebase to create scalable
                cross-platform apps with consistent UI and fast time-to-market.
              </p>

            </div>
          </div>

        </div>

      </div>

    </section>

    
    <section className="py-20 px-4 md:px-8 bg-[#020617]">

      <div className="max-w-7xl mx-auto text-center mb-12">

        <p className="text-purple-400 uppercase tracking-widest text-xs mb-3">
          kodavvy EXPERTISE
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Real-Time Mobile App Development Services
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto">
          From live chats and notifications to real-time tracking and
          data syncing, we specialize in building apps that operate
          in real time to keep your users engaged and informed.
        </p>

      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* CUSTOMER APP */}
        <div className="group relative p-px rounded-2xl 
        bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
        hover:scale-[1.03] transition-all duration-500">

          <div className="bg-[#0f172a] h-full rounded-2xl p-6 border border-white/10 
          backdrop-blur-xl group-hover:border-purple-400/40 transition">

            <FaMobileAlt className="text-purple-400 text-3xl mb-4 group-hover:scale-110 transition"/>

            <h3 className="text-lg font-semibold text-white mb-2">
              Customer Mobile App
            </h3>

            <p className="text-gray-400 text-sm">
              Feature-rich mobile apps designed for customer engagement
              across eCommerce, healthcare, and service industries.
            </p>

          </div>
        </div>

        {/* UI UX */}
        <div className="group relative p-px rounded-2xl 
        bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
        hover:scale-[1.03] transition-all duration-500">

          <div className="bg-[#0f172a] h-full rounded-2xl p-6 border border-white/10 
          backdrop-blur-xl group-hover:border-purple-400/40 transition">

            <FaPaintBrush className="text-pink-400 text-3xl mb-4 group-hover:rotate-6 transition"/>

            <h3 className="text-lg font-semibold text-white mb-2">
              App UI/UX Design
            </h3>

            <p className="text-gray-400 text-sm">
              Stunning and intuitive mobile interfaces crafted for
              seamless navigation and user engagement.
            </p>

          </div>
        </div>

        {/* REVAMP */}
        <div className="group relative p-px rounded-2xl 
        bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
        hover:scale-[1.03] transition-all duration-500">

          <div className="bg-[#0f172a] h-full rounded-2xl p-6 border border-white/10 
          backdrop-blur-xl group-hover:border-purple-400/40 transition">

            <FaSyncAlt className="text-yellow-400 text-3xl mb-4 group-hover:rotate-180 transition duration-500"/>

            <h3 className="text-lg font-semibold text-white mb-2">
              Existing App Revamp
            </h3>

            <p className="text-gray-400 text-sm">
              Upgrade your current mobile app with modern UI,
              optimized performance, and enhanced features.
            </p>

          </div>
        </div>

        {/* PROTOTYPE */}
        <div className="group relative p-px rounded-2xl 
        bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
        hover:scale-[1.03] transition-all duration-500">

          <div className="bg-[#0f172a] h-full rounded-2xl p-6 border border-white/10 
          backdrop-blur-xl group-hover:border-purple-400/40 transition">

            <FaProjectDiagram className="text-cyan-400 text-3xl mb-4 group-hover:scale-125 transition"/>

            <h3 className="text-lg font-semibold text-white mb-2">
              App Prototyping
            </h3>

            <p className="text-gray-400 text-sm">
              Interactive clickable prototypes to validate your
              app idea before full-scale development.
            </p>

          </div>
        </div>

        {/* API */}
        <div className="group relative p-px rounded-2xl 
        bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
        hover:scale-[1.03] transition-all duration-500">

          <div className="bg-[#0f172a] h-full rounded-2xl p-6 border border-white/10 
          backdrop-blur-xl group-hover:border-purple-400/40 transition">

            <FaPlug className="text-green-400 text-3xl mb-4 group-hover:-rotate-12 transition"/>

            <h3 className="text-lg font-semibold text-white mb-2">
              API Integration
            </h3>

            <p className="text-gray-400 text-sm">
              Secure third-party integrations including payments,
              social platforms, and cloud services.
            </p>

          </div>
        </div>

        {/* QA */}
        <div className="group relative p-px rounded-2xl 
        bg-linear-to-br from-purple-500/40 via-transparent to-indigo-500/40 
        hover:scale-[1.03] transition-all duration-500">

          <div className="bg-[#0f172a] h-full rounded-2xl p-6 border border-white/10 
          backdrop-blur-xl group-hover:border-purple-400/40 transition">

            <FaCheckCircle className="text-emerald-400 text-3xl mb-4 group-hover:scale-110 transition"/>

            <h3 className="text-lg font-semibold text-white mb-2">
              App Quality Assurance
            </h3>

            <p className="text-gray-400 text-sm">
              Thorough QA testing ensures your mobile app performs
              flawlessly across devices and platforms.
            </p>

          </div>
        </div>

      </div>

    </section>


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

    {/* LEFT SIDE - MOBILE MOCKUP */}
    <div className="relative order-1 lg:order-0">

      <div className="absolute -top-10 -left-10 w-72 h-72 bg-purple-500 rounded-full blur-[120px] opacity-30"></div>

      <div className="bg-white/10 backdrop-blur-xl
      border border-white/10
      rounded-[40px] p-6
      shadow-[0_20px_80px_rgba(0,0,0,0.35)]
      hover:scale-105 transition duration-500">

        <img
          src={ui1}
          alt="Mobile App Preview"
          className="rounded-3xl"
        />

      </div>

    </div>


    {/* RIGHT SIDE - PROCESS */}
    <div>

      <p className="text-purple-400 uppercase tracking-widest text-sm mb-4">
        App Development Process
      </p>

      <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-10">
        How We Build{" "}
        <span className="bg-linear-to-r from-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
          High-Performance Mobile Apps
        </span>
      </h2>

      <div className="space-y-8">

        {[
          {
            icon: <FaLightbulb />,
            title: "App Strategy & Planning",
            desc: "We define user journeys, core features, and scalability goals tailored for Android and cross-platform ecosystems."
          },
          {
            icon: <FaDraftingCompass />,
            title: "Mobile UI/UX Design",
            desc: "Touch-optimized interfaces, gesture-based flows, and intuitive navigation for maximum retention."
          },
          {
            icon: <FaCode />,
            title: "App Development & Testing",
            desc: "Secure APIs, performance optimization, cross-device compatibility and real-time testing."
          },
          {
            icon: <FaRocket />,
            title: "Deployment & Monitoring",
            desc: "Play Store launch, analytics integration, crash monitoring and continuous performance updates."
          }
        ].map((step, i) => (

          <div key={i} className="flex gap-6 group items-start">

            <div className="w-14 h-14 flex items-center justify-center
            rounded-xl text-white text-xl
            bg-linear-to-br from-purple-500 to-fuchsia-600
            shadow-lg
            group-hover:rotate-6 group-hover:scale-110
            transition duration-500">
              {step.icon}
            </div>

            <div>
              <h4 className="text-lg font-semibold text-white mb-1">
                {step.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                {step.desc}
              </p>

              <div className="mt-2 h-0.5 w-0 bg-linear-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-500"></div>
            </div>

          </div>

        ))}

      </div>

    </div>

  </div>

    </section>


     
    <section className="py-24 bg-[#0B0B0F] text-white">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Industries We Serve
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {industries.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -12, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative group rounded-2xl p-0.5 bg-linear-to-r from-purple-500 via-pink-500 to-indigo-500"
            >
              {/* Animated Background */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 blur-xl transition duration-500 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500"></div>

              {/* Card */}
              <div className="relative bg-[#14141A] p-6 rounded-2xl h-full backdrop-blur-lg transition-all duration-500 group-hover:bg-[#181824]">

                {/* Icon */}
                <div className="mb-4 text-purple-400 group-hover:rotate-12 group-hover:scale-110 transition duration-500">
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>

                {/* Bottom Hover Line */}
                <div className="mt-4 h-0.5 w-0 bg-linear-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-500"></div>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section> 




      <section className="py-32 px-6 bg-linear-to-br from-[#020617] via-[#0f172a] to-[#1e1b4b]">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-4">
            Mobile App{" "}
            <span className="bg-linear-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent">
              Development Pricing
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Flexible mobile application development packages designed for
            startups, businesses and enterprise solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {appPlans.map((plan, i) => (
            <div
              key={i}
              className={`relative p-8 rounded-4xl
            bg-white/5 backdrop-blur-xl
            border ${plan.popular ? "border-fuchsia-500 scale-105" : "border-white/10"}
            shadow-[0_20px_80px_rgba(0,0,0,0.4)]
            hover:-translate-y-3 transition duration-500`}
            >
              {plan.popular && (
                <div
                  className="absolute top-5 right-5 text-xs
                bg-fuchsia-600 text-white px-3 py-1 rounded-full"
                >
                  Most Popular
                </div>
              )}

              <h3 className="text-xl text-white font-semibold mb-1">
                {plan.name}
              </h3>

              <p className="text-gray-400 text-sm mb-5">{plan.desc}</p>

              <h2 className="text-4xl font-bold text-white mb-1">
                {plan.price}
              </h2>

              <p className="text-gray-500 text-sm mb-6">Starting Price</p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((item, index) => (
                  <li key={index} className="flex gap-3 text-sm text-gray-300">
                    <FaCheckCircle className="text-fuchsia-500 mt-1" />
                    {item}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full text-sm font-medium
                ${
                plan.popular
                    ? "bg-fuchsia-600 text-white hover:bg-fuchsia-700"
                    : "border border-fuchsia-600 text-fuchsia-400 hover:bg-fuchsia-600 hover:text-white"
                }
                transition`}
              >
                Get Started Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MobileApp;
