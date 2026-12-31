import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

const KnowWhoWeAre = () => {
  return (
    <section className="py-28 px-6 bg-linear-to-br 
    from-blue-50 via-indigo-100 to-blue-200 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-125 h-125 
      bg-indigo-400/30 blur-[160px] rounded-full 
      top-0 left-1/2 -translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto 
      grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="uppercase text-indigo-600 
          tracking-widest mb-4 font-semibold">
            KNOW WHO WE ARE
          </h4>

          <h2 className="text-4xl md:text-5xl 
          font-extrabold text-gray-800 mb-6 leading-tight">
            Why Choose kodavvy as Your Premier IT Partner?
          </h2>

          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            kodavvy Technologies stands out by creating 
            intelligent digital solutions that empower 
            businesses to grow efficiently.
          </p>

          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            We don’t just build software — we craft smart, 
            reliable, and easy-to-use systems that solve 
            real-world business challenges using modern 
            AI-driven technologies.
          </p>

          <p className="text-gray-600 text-lg leading-relaxed">
            Our approach focuses on deeply understanding 
            client needs and delivering solutions that 
            seamlessly integrate into business operations 
            for long-term scalability.
          </p>
        </motion.div>

        {/* RIGHT FEATURES */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >

          {[
            "AI Driven Software Solutions",
            "Client First Development Approach",
            "Enterprise Grade Automation",
            "Scalable Cloud Based Systems",
            "Reliable & Secure Architecture"
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 
              p-6 bg-white/70 backdrop-blur-lg 
              rounded-2xl border border-indigo-200 shadow-md"
            >
              <FaCheckCircle className="text-indigo-600 text-xl" />
              <span className="text-gray-700 font-medium">
                {item}
              </span>
            </motion.div>
          ))}

        </motion.div>

      </div>

    </section>
  );
};

export default KnowWhoWeAre;