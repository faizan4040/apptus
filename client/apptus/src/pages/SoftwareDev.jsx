import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";


import ui1 from "../assets/images/uiux_1.jpg";
import ui2 from "../assets/images/uiux_2.jpg";
import ui3 from "../assets/images/uiux_3.jpg";
import ui4 from "../assets/images/uiux_1.jpg";

import { FaWordpress, FaNodeJs, FaLaravel, FaVuejs } from "react-icons/fa";
import { SiMongodb, SiDocker, SiKubernetes, SiBlockchaindotcom } from "react-icons/si";

const SoftwareDev = () => {
  return (
    <div>
    <section className="py-32 px-6">
            <div
              className="max-w-8xl mx-auto 
                bg-linear-to-br from-[#1e1b4b] via-[#312e81] to-[#4c1d95]
                text-white rounded-4xl shadow-[0_20px_80px_rgba(0,0,0,0.25)]
                p-10 md:p-16 grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* LEFT */}
              <div>
                <p className="text-fuchsia-400 uppercase tracking-widest text-sm mb-3">
                  Software Application Development
                </p>
    
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                  Leading Software Development Company in India
                </h1>
    
                <p className="text-lg leading-relaxed">
                 Our expert software development team creates secure, user-friendly,
                  and innovative solutions using the latest technologies. We serve 
                  both startups and enterprises by delivering custom Software 
                  development that drives growth and efficiency.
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


    <section className="py-24 px-6 bg-[#020617] text-white relative overflow-hidden">

  {/* background glow */}
  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-150 
  bg-indigo-600/20 blur-[200px] rounded-full z-0"></div>

  <div className="relative z-10 max-w-7xl mx-auto">

    {/* heading */}
    <div className="text-center mb-16">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Our End-to-End Development Process
      </h2>
      <p className="text-gray-400 text-lg max-w-2xl mx-auto">
        End-to-end custom Software development covers everything from planning 
        and design to development, testing, and deployment. It ensures businesses
         get a fully tailored, high performing Software that meets their needs.
      </p>
    </div>

    {/* timeline */}
    <div className="grid md:grid-cols-3 gap-10">

      {/* card 1 */}
      <div className="bg-linear-to-br from-indigo-500/10 to-purple-500/10 
      border border-indigo-500/20 backdrop-blur-xl rounded-3xl p-8 
      hover:scale-105 transition duration-500 shadow-xl">

        <div className="text-indigo-400 text-5xl mb-5">01</div>
        <h3 className="text-xl font-semibold mb-3">
          Client-Centric Planning
        </h3>
        <p className="text-gray-400">
          Your business is unique, and your Software should be too. 
          We start by understanding your vision, goals, and challenges
           to craft a custom Software that fits like a glove. Whether 
           you're a startup looking for a game changing MVP or an enterprise
           needing a scalable solution, we build apps that areintuitive, 
           high performing, and built to grow with you.
        </p>
      </div>

      {/* card 2 */}
      <div className="bg-linear-to-br from-fuchsia-500/10 to-pink-500/10 
      border border-fuchsia-500/20 backdrop-blur-xl rounded-3xl p-8 
      hover:scale-105 transition duration-500 shadow-xl">

        <div className="text-fuchsia-400 text-5xl mb-5">02</div>
        <h3 className="text-xl font-semibold mb-3">
          Agile Development
        </h3>
        <p className="text-gray-400">
          No more waiting months for a finished product! With
           our Agile development approach, we break the process
            into smaller, faster-moving sprints, ensuring you get
             quick updates, continuous improvements, and the flexibility
              to make changes on the go. This means faster delivery, 
              reduced risks, and a Software that evolves with your
               business needs without the hassle.
        </p>
      </div>

      {/* card 3 */}
      <div className="bg-linear-to-br from-cyan-500/10 to-blue-500/10 
      border border-cyan-500/20 backdrop-blur-xl rounded-3xl p-8 
      hover:scale-105 transition duration-500 shadow-xl">

        <div className="text-cyan-400 text-5xl mb-5">03</div>
        <h3 className="text-xl font-semibold mb-3">
          Quality Assurance
        </h3>
        <p className="text-gray-400">
          Bugs? Security issues? Slow performance? Not on our watch! 
          Our QA experts rigorously test every aspect of your 
          Software speed, security, usability, and performance 
          to ensure it runs smoothly across all devices.
           We don't just launch apps; we perfect them, so you get a
            reliable, secure, and seamless experience from day one.
        </p>
      </div>

    </div>

  </div>
    </section>


    <section className="py-28 px-6 bg-[#020617] text-white relative overflow-hidden">

  {/* glow */}
  <div className="absolute right-0 top-0 w-125 h-125 
  bg-purple-600/20 blur-[180px] rounded-full"></div>

  <div className="max-w-7xl mx-auto relative z-10">

    {/* heading */}
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Software Solutions That Power Your Business Growth
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto">
        We build scalable digital platforms designed to automate operations,
        optimize performance, and unlock new revenue opportunities.
      </p>
    </div>

    {/* bento grid */}
    <div className="grid md:grid-cols-3 auto-rows-[220px] gap-6">

      {/* REAL TIME */}
      <div className="md:col-span-2 bg-linear-to-br from-indigo-500/10 to-cyan-500/10 
      border border-indigo-500/20 rounded-3xl p-8 backdrop-blur-xl 
      hover:scale-[1.02] transition duration-500">
        <h3 className="text-xl font-semibold mb-3">
          Real-Time Software Systems
        </h3>
        <p className="text-gray-400">
          Build chat apps, live dashboards, gaming platforms, and collaborative
          tools with instant data updates and lightning-fast performance.
        </p>
      </div>

      {/* ENTERPRISE */}
      <div className="bg-linear-to-br from-fuchsia-500/10 to-pink-500/10 
      border border-fuchsia-500/20 rounded-3xl p-8 backdrop-blur-xl">
        <h3 className="text-xl font-semibold mb-3">
          Enterprise Software
        </h3>
        <p className="text-gray-400">
          Secure, scalable enterprise-grade solutions that streamline
          operations and boost productivity.
        </p>
      </div>

      {/* ADMIN */}
      <div className="bg-linear-to-br from-purple-500/10 to-indigo-500/10 
      border border-purple-500/20 rounded-3xl p-8 backdrop-blur-xl">
        <h3 className="text-xl font-semibold mb-3">
          Admin Backend Portals
        </h3>
        <p className="text-gray-400">
          Manage users, operations, and data through intuitive dashboards.
        </p>
      </div>

      {/* CUSTOMER */}
      <div className="bg-linear-to-br from-cyan-500/10 to-blue-500/10 
      border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-xl">
        <h3 className="text-xl font-semibold mb-3">
          Customer Facing Apps
        </h3>
        <p className="text-gray-400">
          Sleek applications that improve engagement and satisfaction.
        </p>
      </div>

      {/* SUPPLY */}
      <div className="bg-linear-to-br from-green-500/10 to-emerald-500/10 
      border border-green-500/20 rounded-3xl p-8 backdrop-blur-xl">
        <h3 className="text-xl font-semibold mb-3">
          Supply Chain Management
        </h3>
        <p className="text-gray-400">
          Track inventory, optimize logistics, and eliminate delays.
        </p>
      </div>

      {/* ANALYTICS */}
      <div className="md:col-span-2 bg-linear-to-br from-orange-500/10 to-yellow-500/10 
      border border-orange-500/20 rounded-3xl p-8 backdrop-blur-xl">
        <h3 className="text-xl font-semibold mb-3">
          Analytics & Business Intelligence
        </h3>
        <p className="text-gray-400">
          Real-time dashboards and reports that help you make smarter decisions.
        </p>
      </div>

      {/* BLOCKCHAIN */}
      <div className="bg-linear-to-br from-blue-500/10 to-sky-500/10 
      border border-blue-500/20 rounded-3xl p-8 backdrop-blur-xl">
        <h3 className="text-xl font-semibold mb-3">
          Blockchain Applications
        </h3>
        <p className="text-gray-400">
          Build decentralized platforms, secure transactions,
          and transparent digital ecosystems.
        </p>
      </div>

      {/* STOCK */}
      <div className="bg-linear-to-br from-red-500/10 to-pink-500/10 
      border border-red-500/20 rounded-3xl p-8 backdrop-blur-xl">
        <h3 className="text-xl font-semibold mb-3">
          Stock Market Platforms
        </h3>
        <p className="text-gray-400">
          Develop trading dashboards, financial analytics tools,
          and live market monitoring systems.
        </p>
      </div>

      {/* ONLINE */}
      <div className="md:col-span-3 bg-linear-to-br from-teal-500/10 to-indigo-500/10 
      border border-teal-500/20 rounded-3xl p-8 backdrop-blur-xl text-center">
        <h3 className="text-xl font-semibold mb-3">
          Online Service & Revenue Platforms
        </h3>
        <p className="text-gray-400 max-w-3xl mx-auto">
          From booking platforms to SaaS tools, we develop digital ecosystems
          that automate services and create scalable revenue streams.
        </p>
      </div>

    </div>

  </div>
   </section>


    <section className="py-28 px-6 bg-linear-to-br from-[#020617] via-[#0f172a] to-[#1e293b] text-white">

      <div className="max-w-7xl mx-auto">

        {/* heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Technologies Powering Your Software
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We leverage cutting-edge frameworks and scalable architecture
            to build high-performance and future-ready digital solutions.
          </p>
        </div>

        {/* tech grid */}
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {/* WORDPRESS */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-3xl p-8 hover:scale-105 transition duration-500 text-center">

            <FaWordpress className="text-5xl text-indigo-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">WordPress</h3>
            <p className="text-gray-400 text-sm">
              SEO-friendly CMS with fully customized themes and integrations.
            </p>
          </div>

          {/* NODE */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-3xl p-8 hover:scale-105 transition duration-500 text-center">

            <FaNodeJs className="text-5xl text-green-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Node.js</h3>
            <p className="text-gray-400 text-sm">
              Event-driven architecture for scalable real-time apps.
            </p>
          </div>

          {/* LARAVEL */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-3xl p-8 hover:scale-105 transition duration-500 text-center">

            <FaLaravel className="text-5xl text-red-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Laravel</h3>
            <p className="text-gray-400 text-sm">
              Secure backend framework with role-based authentication.
            </p>
          </div>

          {/* VUE */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-3xl p-8 hover:scale-105 transition duration-500 text-center">

            <FaVuejs className="text-5xl text-emerald-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Vue.js</h3>
            <p className="text-gray-400 text-sm">
              Lightweight UI framework for interactive dashboards.
            </p>
          </div>

          {/* MONGO */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-3xl p-8 hover:scale-105 transition duration-500 text-center">

            <SiMongodb className="text-5xl text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">MongoDB</h3>
            <p className="text-gray-400 text-sm">
              NoSQL database for scalable data management.
            </p>
          </div>

          {/* BLOCKCHAIN */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-3xl p-8 hover:scale-105 transition duration-500 text-center">

            <SiBlockchaindotcom className="text-5xl text-blue-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Blockchain</h3>
            <p className="text-gray-400 text-sm">
              Decentralized apps with secure transactions.
            </p>
          </div>

          {/* DOCKER */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-3xl p-8 hover:scale-105 transition duration-500 text-center">

            <SiDocker className="text-5xl text-cyan-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Docker</h3>
            <p className="text-gray-400 text-sm">
              Containerized deployments for consistency.
            </p>
          </div>

          {/* KUBERNETES */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 
          rounded-3xl p-8 hover:scale-105 transition duration-500 text-center">

            <SiKubernetes className="text-5xl text-indigo-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Kubernetes</h3>
            <p className="text-gray-400 text-sm">
              Orchestrated microservices architecture.
            </p>
          </div>

        </div>

      </div>
    </section>



    <section className="py-28 px-6 bg-[#020617] text-white relative overflow-hidden">

  {/* glow bg */}
  <div className="absolute bottom-0 left-0 w-125 h-125 
  bg-cyan-500/20 blur-[180px] rounded-full"></div>

  <div className="max-w-7xl mx-auto relative z-10">

    {/* heading */}
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Addressing Key Software Challenges
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto">
        We engineer solutions that eliminate performance bottlenecks,
        security risks, and scalability limitations.
      </p>
    </div>

    {/* challenge grid */}
    <div className="grid md:grid-cols-3 gap-8">

      {[
        "Streamlined User Experience",
        "Cross-Platform Compatibility",
        "Fast Performance Optimization",
        "Scalable Architecture",
        "Latest Development Technologies",
        "Innovative Interface Design",
        "Advanced Data Security",
        "Seamless System Integration",
        "Continuous Support & Maintenance"
      ].map((item, i) => (
        <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 
        rounded-3xl p-6 flex items-center gap-4 hover:scale-105 
        transition duration-500 shadow-lg">

          <div className="w-12 h-12 flex items-center justify-center 
          bg-linear-to-br from-indigo-500 to-purple-500 
          rounded-xl text-lg font-bold">
            ✓
          </div>

          <p className="text-gray-300">{item}</p>

        </div>
      ))}

    </div>

  </div>
   </section>




   <section className="py-28 px-6 bg-linear-to-br from-[#020617] via-[#0f172a] to-[#111827] text-white relative overflow-hidden">

  {/* glow */}
  <div className="absolute top-0 right-0 w-125 h-125 
  bg-fuchsia-500/20 blur-[200px] rounded-full"></div>

  <div className="max-w-7xl mx-auto relative z-10">

    {/* heading */}
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        Industry-Specific Software Solutions
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto">
        We develop digital platforms tailored to meet the operational
        demands of diverse industry verticals.
      </p>
    </div>

    {/* industries */}
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

      {/* Healthcare */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl 
      rounded-3xl p-8 hover:scale-105 transition duration-500">
        <h3 className="text-xl font-semibold mb-3">
          Healthcare Solutions
        </h3>
        <p className="text-gray-400 text-sm">
          Telemedicine platforms, appointment scheduling, wearable integrations,
          and automated patient management workflows.
        </p>
      </div>

      {/* Events */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl 
      rounded-3xl p-8 hover:scale-105 transition duration-500">
        <h3 className="text-xl font-semibold mb-3">
          Events & Ticketing
        </h3>
        <p className="text-gray-400 text-sm">
          Real-time seat selection, integrated payments,
          e-ticketing and live-stream event management.
        </p>
      </div>

      {/* Gaming */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl 
      rounded-3xl p-8 hover:scale-105 transition duration-500">
        <h3 className="text-xl font-semibold mb-3">
          Sports & Gaming
        </h3>
        <p className="text-gray-400 text-sm">
          Performance tracking, live stats dashboards,
          leaderboards and fan engagement platforms.
        </p>
      </div>

      {/* Real Estate */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl 
      rounded-3xl p-8 hover:scale-105 transition duration-500">
        <h3 className="text-xl font-semibold mb-3">
          Real Estate & Housing
        </h3>
        <p className="text-gray-400 text-sm">
          3D virtual tours, property listings,
          lease tracking and smart payment systems.
        </p>
      </div>

      {/* Food */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl 
      rounded-3xl p-8 hover:scale-105 transition duration-500">
        <h3 className="text-xl font-semibold mb-3">
          Food & Restaurant
        </h3>
        <p className="text-gray-400 text-sm">
          Order management, delivery tracking,
          staff scheduling and inventory control.
        </p>
      </div>

      {/* Social */}
      <div className="bg-white/5 border border-white/10 backdrop-blur-xl 
      rounded-3xl p-8 hover:scale-105 transition duration-500">
        <h3 className="text-xl font-semibold mb-3">
          Social Networking
        </h3>
        <p className="text-gray-400 text-sm">
          Real-time messaging, media sharing,
          community forums and event planning tools.
        </p>
      </div>

    </div>

  </div>
</section>









    </div>
  )
}

export default SoftwareDev