import aboutus from "../assets/images/aboutus.png";
import icon1 from "../assets/icons/icons.png";
import icon2 from "../assets/icons/icons.png";
import icon3 from "../assets/icons/icons.png";
import icon4 from "../assets/icons/icons.png";
import icon5 from "../assets/icons/icons.png";
import icon6 from "../assets/icons/icons.png";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaRocket, FaUsers, FaCode, FaChartLine } from "react-icons/fa";
import {
  FaReact,
  FaMobileAlt,
  FaFigma,
  FaRobot,
  FaCloud,
  FaShoppingCart,
} from "react-icons/fa";

const stats = [
  { count: "15+", label: "Projects Delivered", icon: FaRocket },
  { count: "15+", label: "Happy Clients", icon: FaUsers },
  { count: "2+", label: "Tech Experts", icon: FaCode },
  { count: "1+", label: "Years Experience", icon: FaChartLine },
];


const services = [
  { icon: FaReact, title: "Web Development" },
  { icon: FaMobileAlt, title: "Mobile Apps" },
  { icon: FaFigma, title: "UI / UX Design" },
  { icon: FaRobot, title: "AI Solutions" },
  { icon: FaCloud, title: "Cloud & DevOps" },
  { icon: FaShoppingCart, title: "E-commerce" },
];

const Aboutus = () => {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-gray-50 via-white to-fuchsia-50 py-28">
      
      {/* BACKGROUND GLOWS */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-fuchsia-400/20 blur-3xl rounded-full" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-400/20 blur-3xl rounded-full" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* ================= ABOUT SECTION ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-28">

          {/* IMAGE */}
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-linear-to-tr from-fuchsia-300/30 to-purple-300/30 rounded-3xl blur-2xl" />
            <img
              src={aboutus}
              alt="About Us"
              className="relative max-w-md w-full drop-shadow-2xl"
            />
          </div>

          {/* CONTENT */}
          <div>
           <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            About{" "}
            <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
              Us
            </span>
          </h2>


            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
            We are a modern software and AI development company focused on
            building scalable, secure, and performance-driven digital products
            that help businesses grow faster.
          </p>

          <p className="mt-4 text-gray-600 text-lg leading-relaxed">
            Founded by two brothers, <span className="font-semibold text-gray-900">Shahwaz Saifi (Founder  & CEO) </span> and{" "}
            <span className="font-semibold text-gray-900">Faizan Saifi (Co-Founder)</span>, we combine technology,
            creativity, and strategy to turn ideas into impactful, real-world solutions.
          </p>

            {/* BUTTON */}
            <div className="mt-10">
              <Link to="/contactus">
                <button className="relative overflow-hidden border-2 cursor-pointer border-fuchsia-800 px-8 py-3 rounded-3xl font-semibold text-fuchsia-800 group transition-colors duration-300">
                  <span className="relative z-10 group-hover:text-white ">
                    Know More
                  </span>
                  <span className="absolute inset-[-150%] bg-linear-to-tr from-fuchsia-700 via-fuchsia-800 to-purple-700 rotate-45 scale-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100" />
              </button>
              </Link>
            </div>
          </div>
        </div>

        {/* ================= WHY CHOOSE US ================= */}
     
      <div className="grid lg:grid-cols-2 gap-16 items-center mb-28">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            Why{" "}
            <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
              Choose Us
            </span>
          </h3>

          <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
            We craft scalable, high-performance digital solutions with a focus on
            modern architecture, seamless user experience, and long-term growth.
          </p>

          {/* FEATURE POINTS */}
          <div className="space-y-4">
            {[
              "Modern tech stack & clean architecture",
              "Performance-driven development approach",
              "Scalable & future-ready solutions",
            ].map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="flex items-center gap-3"
              >
                <span className="w-2 h-2 rounded-full bg-fuchsia-500"></span>
                <p className="text-gray-700">{point}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>


        {/* RIGHT STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

        {stats.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="
              relative p-8 rounded-3xl overflow-hidden
              bg-white/70 backdrop-blur-xl
              border border-white/40
              shadow-xl
              group cursor-pointer
              "
            >

              {/* GRADIENT BORDER GLOW */}
              <div className="
              absolute inset-0 rounded-3xl p-px
              bg-linear-to-br from-fuchsia-500 to-purple-500
              opacity-0 group-hover:opacity-100 transition duration-500
              "></div>

              <div className="relative z-10 bg-white/80 rounded-3xl p-6">

                {/* ICON */}
                <div className="
                w-12 h-12 flex items-center justify-center
                rounded-xl mb-4
                bg-linear-to-r from-fuchsia-600 to-purple-600
                text-white text-xl
                shadow-lg group-hover:scale-110 transition
                ">
                  <Icon />
                </div>

                {/* COUNT */}
                <h4 className="
                text-3xl font-extrabold
                bg-linear-to-r from-fuchsia-600 to-purple-600
                bg-clip-text text-transparent
                ">
                  {item.count}
                </h4>

                {/* LABEL */}
                <p className="mt-1 text-gray-600 text-sm">
                  {item.label}
                </p>

              </div>

            </motion.div>
          );
        })}

      </div>
      </div>


        {/* ================= SERVICES ================= */}
       <div className="mb-24">

  {/* HEADING */}
  <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center mb-16">
    What We Do{" "}
    <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
      Best
    </span>
  </h3>

  {/* GRID */}
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">

    {services.map((service, i) => {
      const Icon = service.icon;

      return (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          whileHover={{ scale: 1.08, rotate: 1 }}
          className="
          relative group rounded-2xl p-px
          bg-linear-to-br from-transparent to-transparent
          hover:from-fuchsia-500 hover:to-purple-500
          transition-all duration-500
          "
        >

          {/* INNER CARD */}
          <div className="
          bg-white/80 backdrop-blur-xl
          rounded-2xl p-6 text-center
          shadow-lg
          transition-all duration-500
          group-hover:bg-white
          ">

            {/* ICON */}
            <div className="
            w-14 h-14 mx-auto mb-4
            flex items-center justify-center
            rounded-xl
            bg-linear-to-r from-fuchsia-600 to-purple-600
            text-white text-2xl
            shadow-md
            transition-all duration-500
            group-hover:scale-110 group-hover:shadow-lg
            ">
              <Icon />
            </div>

            {/* TITLE */}
            <h4 className="
            font-semibold text-gray-800 text-sm
            transition-colors duration-300
            group-hover:text-fuchsia-600
            ">
              {service.title}
            </h4>

          </div>

          {/* GLOW EFFECT */}
          <div className="
          absolute inset-0 rounded-2xl opacity-0
          group-hover:opacity-100
          bg-linear-to-br from-fuchsia-500/20 to-purple-500/20
          blur-xl transition duration-500
          -z-10
          "></div>

        </motion.div>
      );
    })}

  </div>
       </div>


      </div>
    </section>
  );
};

export default Aboutus;
