import React from "react";
import { motion } from "framer-motion";
import KnowWhoWeAre from "./KnowWhoWeAre";
import CompanyValues from "./CompanyValues";
import { FaRobot, FaBrain, FaCogs } from "react-icons/fa";

const About = () => {
  return (
    <div className="bg-[#020617] text-white min-h-screen overflow-hidden">

      {/* HERO SECTION */}
      <section className="relative py-28 px-6">

        {/* Glow Background */}
        <div className="absolute w-[600px] h-[600px] 
        bg-indigo-600/20 blur-[200px] 
        rounded-full top-0 left-1/2 -translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-indigo-400 font-semibold mb-4 tracking-widest uppercase">
              Company Profile
            </h4>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
              Turn Ideas Into Reality <br /> with Apptus
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Apptus is a next-generation AI and software development company 
              focused on building intelligent systems that drive measurable business impact.
              We design scalable applications, generative AI platforms, 
              automation pipelines, and machine learning solutions 
              tailored for modern enterprises.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed mb-10">
              As a leading software development company in India, 
              we combine deep technical expertise with strategic thinking 
              to transform complex ideas into powerful digital products.
              From AI-driven platforms to enterprise SaaS systems — 
              we build technology that delivers real results.
            </p>

            <div className="flex gap-6">
              <button className="px-8 py-4 bg-indigo-600 
              hover:bg-indigo-700 transition rounded-xl font-semibold">
                Contact Apptus
              </button>

              <button className="px-8 py-4 border border-white/20 
              hover:border-indigo-400 transition rounded-xl">
                View Our Projects
              </button>
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-indigo-500/20 
            blur-3xl rounded-3xl"></div>

            <img
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995"
              alt="AI Development"
              className="relative rounded-3xl 
              shadow-2xl border border-white/10"
            />
          </motion.div>

        </div>

      </section>

      {/* SECOND SECTION - WHY APPTUS */}
      <section className="py-24 px-6 border-t border-white/10">

        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-4xl font-bold mb-6">
            Why Choose Apptus?
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-16">
            We don’t just write code. We architect intelligent ecosystems 
            that automate operations, enhance decision-making, 
            and unlock new growth opportunities.
          </p>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-indigo-400">
                AI & GenAI Expertise
              </h3>
              <p className="text-gray-400">
                Custom LLM integrations, prompt engineering,
                AI automation workflows, and enterprise AI solutions.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-indigo-400">
                Scalable Architecture
              </h3>
              <p className="text-gray-400">
                High-performance backend systems,
                secure APIs, cloud-native deployments,
                and scalable SaaS products.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
              <h3 className="text-xl font-bold mb-4 text-indigo-400">
                Business-Focused Development
              </h3>
              <p className="text-gray-400">
                Every solution is aligned with ROI,
                automation efficiency, and long-term
                digital transformation strategy.
              </p>
            </div>

          </div>

        </div>

      </section>


      <section className="py-28 px-6 relative">

        {/* Glow */}
        <div className="absolute w-150 h-150 
        bg-purple-600/20 blur-[200px] rounded-full 
        left-1/2 -translate-x-1/2 top-0"></div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >

            <h4 className="text-indigo-400 uppercase tracking-widest mb-4">
              APPTUS STORY
            </h4>

            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              Inspiration Behind Apptus Technologies
            </h1>

            <p className="text-gray-400 mb-6 text-lg leading-relaxed">
              Apptus was founded to solve real-world business problems using 
              intelligent technology. The vision was to build a company that 
              blends innovation, originality, and reliability to help 
              businesses grow with confidence.
            </p>

            <p className="text-gray-400 mb-6 text-lg leading-relaxed">
              Many companies struggle with daily operational challenges 
              and inefficient systems. Apptus believes technology can 
              provide simple yet powerful solutions to enhance productivity 
              and automate complex workflows.
            </p>

            <p className="text-gray-400 text-lg leading-relaxed">
              By developing AI-enabled platforms and enterprise software, 
              Apptus is committed to creating transformative digital 
              ecosystems that drive measurable results.
            </p>

          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-6 
            bg-indigo-500/20 blur-3xl rounded-3xl"></div>

            <img
              src="https://images.unsplash.com/photo-1677442135703-1787eea5ce01"
              className="rounded-3xl border border-white/10 shadow-2xl relative"
              alt="AI Company"
            />
          </motion.div>

        </div>

      </section>

      {/* ================= TIMELINE SECTION ================= */}

      <section className="py-24 px-6 border-t border-white/10">

        <div className="max-w-6xl mx-auto">

          <h2 className="text-4xl font-bold text-center mb-20">
            Company Journey
          </h2>

          <div className="space-y-20">

            {/* FOUNDATION */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >

              <div>
                <h3 className="text-2xl font-bold mb-4 text-indigo-400">
                  Foundation & Vision
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Apptus was established to provide innovative IT solutions.
                  Initially, the company focused on web, software, and mobile
                  application development while delivering cost-effective
                  technology services to startups and growing businesses.
                </p>
              </div>

              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
                Web Development <br/> Software Solutions <br/> Mobile Apps
              </div>

            </motion.div>

            {/* EXPANSION */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >

              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
                Bulk SMS <br/> IVR Systems <br/> Voice Automation <br/> Toll-Free Solutions
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-indigo-400">
                  Expansion & Diversification
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  As the client base expanded, Apptus integrated
                  communication solutions including Bulk SMS,
                  Voice Call automation, IVR, and enterprise
                  eCommerce platforms for business scalability.
                </p>
              </div>

            </motion.div>

            {/* PROJECTS */}
            <motion.div
              initial={{ opacity: 0, x: -80 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >

              <div>
                <h3 className="text-2xl font-bold mb-4 text-indigo-400">
                  Major Projects & Market Presence
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Apptus strengthened its position by delivering
                  scalable enterprise solutions using modern
                  JavaScript frameworks and cloud-native
                  architectures for business automation.
                </p>
              </div>

              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
                Enterprise SaaS <br/> Automation Platforms <br/> React + Node Systems
              </div>

            </motion.div>

            {/* FUTURE */}
            <motion.div
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="grid md:grid-cols-2 gap-12 items-center"
            >

              <div className="p-8 bg-white/5 border border-white/10 rounded-2xl">
                AI Platforms <br/> GenAI Automation <br/> Enterprise Software
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-indigo-400">
                  Innovation & Future Growth
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  Apptus is now focused on AI-driven software,
                  enterprise automation, and intelligent
                  business ecosystems to expand globally and
                  lead digital transformation initiatives.
                </p>
              </div>

            </motion.div>

          </div>

        </div>

      </section>


      <KnowWhoWeAre/>

      <CompanyValues/>


     <section className="py-36 px-6 bg-gradient-to-br 
    from-indigo-700 via-blue-700 to-indigo-900 
    text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-[700px] h-[700px] 
      bg-indigo-400/20 blur-[200px] rounded-full 
      left-1/2 -translate-x-1/2 top-[-200px]"></div>

      <div className="max-w-7xl mx-auto 
      grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h2 className="text-4xl md:text-5xl 
          font-extrabold mb-6 leading-tight">
            Looking for a Custom AI Product?
          </h2>

          <p className="text-blue-100 text-lg mb-8">
            We design and develop intelligent AI-powered 
            software tailored to your business workflow, 
            automation needs, and digital transformation goals.
          </p>

          {/* FEATURES */}
          <div className="space-y-4 mb-10">

            {[
              "AI Automation Systems",
              "Generative AI SaaS Platforms",
              "Enterprise AI Integration"
            ].map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-4 
                p-4 bg-white/10 rounded-xl 
                backdrop-blur-md border border-white/20"
              >
                <FaBrain className="text-xl text-indigo-200" />
                <span>{item}</span>
              </motion.div>
            ))}

          </div>

          {/* CTA BUTTON */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="relative px-10 py-4 text-lg font-semibold 
            rounded-full bg-white text-indigo-800 overflow-hidden"
          >
            <span className="absolute inset-0 
            bg-gradient-to-r from-transparent via-indigo-200/60 to-transparent 
            translate-x-[-100%] hover:translate-x-[200%] 
            transition duration-700"></span>

            REQUEST A QUOTE
          </motion.button>

        </motion.div>

        {/* RIGHT PANEL */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="p-[1px] 
          bg-gradient-to-r from-indigo-400 via-purple-400 to-blue-400 
          rounded-3xl"
        >
          <div className="bg-[#0f172a]/70 
          backdrop-blur-xl rounded-3xl 
          p-10 space-y-8">

            <h3 className="text-2xl text-indigo-200">
              AI Engineering Capabilities
            </h3>

            <div className="grid grid-cols-3 gap-6 text-center">

              {[
                { icon: FaRobot, label: "AI Agents" },
                { icon: FaBrain, label: "GenAI Models" },
                { icon: FaCogs, label: "Automation" }
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    whileHover={{ y: -6 }}
                    className="p-4 bg-white/10 
                    rounded-xl border border-white/20"
                  >
                    <Icon className="mx-auto text-2xl mb-2" />
                    <p className="text-sm">{item.label}</p>
                  </motion.div>
                );
              })}

            </div>

            {/* STATS */}
            <div className="flex justify-between 
            text-indigo-200 pt-4 border-t border-white/20">

              <div>
                <p className="text-2xl font-bold">50+</p>
                <p className="text-sm">AI Projects</p>
              </div>

              <div>
                <p className="text-2xl font-bold">10+</p>
                <p className="text-sm">Industries</p>
              </div>

              <div>
                <p className="text-2xl font-bold">100%</p>
                <p className="text-sm">Automation</p>
              </div>

            </div>

          </div>
        </motion.div>

      </div>

    </section>


    </div>
  );
};

export default About;