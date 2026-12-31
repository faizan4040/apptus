import { motion } from "framer-motion";
import {
  FaUsers,
  FaCode,
  FaLayerGroup,
  FaComments,
  FaShieldAlt,
  FaCogs,
} from "react-icons/fa";

const values = [
  {
    title: "In-House Team",
    icon: FaUsers,
    desc: "Our experienced developers, designers, and project managers handle every stage of development to ensure quality and consistency.",
  },
  {
    title: "Technology Stack",
    icon: FaLayerGroup,
    desc: "We use modern technologies to build scalable, secure, and future-ready applications tailored to your needs.",
  },
  {
    title: "User-Focused Process",
    icon: FaCogs,
    desc: "We design intuitive and engaging digital products by prioritizing user experience and interface design.",
  },
  {
    title: "Smooth Communication",
    icon: FaComments,
    desc: "We keep you informed throughout development with transparent communication and regular updates.",
  },
  {
    title: "High-Quality Code",
    icon: FaCode,
    desc: "Our developers follow best practices to write clean, efficient, and maintainable code.",
  },
  {
    title: "Transparency",
    icon: FaShieldAlt,
    desc: "We maintain complete transparency regarding timelines, progress, and project costs.",
  },
];

const CompanyValues = () => {
  return (
    <section className="py-28 px-6 bg-linear-to-br 
    from-blue-100 via-indigo-200 to-blue-300 relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-125 h-125 
      bg-indigo-400/30 blur-[160px] rounded-full 
      top-0 right-1/3"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT INTRO */}
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h4 className="text-indigo-700 uppercase 
          tracking-widest mb-4 font-semibold">
            kodavvy VALUES
          </h4>

          <h2 className="text-4xl md:text-5xl 
          font-extrabold text-gray-800 mb-6 leading-tight">
            We Provide Expertise & Smart Solutions
          </h2>

          <p className="text-gray-700 text-lg leading-relaxed">
            kodavvy offers unmatched expertise and practical 
            technology solutions that empower businesses 
            to grow faster and operate efficiently.
          </p>
        </motion.div>

        {/* RIGHT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

          {values.map((item, i) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative p-px 
                bg-linear-to-r from-indigo-500 via-purple-500 to-blue-500 
                rounded-2xl"
              >
                <div className="bg-white/70 backdrop-blur-xl 
                rounded-2xl p-6 h-full shadow-lg">

                  <Icon className="text-indigo-600 text-3xl mb-4" />

                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.desc}
                  </p>

                </div>
              </motion.div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default CompanyValues;