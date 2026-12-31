import aboutus from "../assets/images/aboutus.png";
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
import faizanPhoto from "../assets/images/team/faizan-saifi.webp";
import shahwazPhoto from "../assets/images/team/shahwaz-saifi.webp";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */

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

const points = [
  "Modern tech stack & clean architecture",
  "Performance-driven development approach",
  "Scalable & future-ready solutions",
];

const founders = [
  { name: "Shahwaz Saifi", role: "Founder & CEO", photo: shahwazPhoto },
  { name: "Faizan Saifi", role: "Co-Founder", photo: faizanPhoto },
];

const viewport = { once: true, amount: 0.2 };

/* gradient text helper */
const GradText = ({ children }) => (
  <span className="bg-gradient-to-r from-[#B7F63B] to-white bg-clip-text text-transparent">
    {children}
  </span>
);

/* small clay pill label above headings */
const Eyebrow = ({ children, className = "" }) => (
  <span
    className={`ab-chip inline-block px-5 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#B7F63B] ${className}`}
  >
    {children}
  </span>
);

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */

const Aboutus = () => {
  return (
    <section className="relative overflow-hidden bg-[#080908] py-24 sm:py-28">
      <style>
        {`
          /* ---------- claymorphism (Aboutus) ---------- */
          .ab-panel {
            background: linear-gradient(145deg, #20241c 0%, #1A1D18 100%);
            border-radius: 40px;
            box-shadow:
              18px 18px 40px rgba(0, 0, 0, 0.65),
              -14px -14px 34px rgba(255, 255, 255, 0.04),
              inset -10px -10px 22px rgba(0, 0, 0, 0.45),
              inset 10px 10px 22px rgba(255, 255, 255, 0.05);
          }
          .ab-inset {
            background: linear-gradient(145deg, #0d0f0c, #12150f);
            border-radius: 28px;
            box-shadow:
              inset 8px 8px 18px rgba(0, 0, 0, 0.70),
              inset -8px -8px 18px rgba(255, 255, 255, 0.04);
          }
          .ab-tile {
            background: linear-gradient(145deg, #20241c, #1A1D18);
            border-radius: 28px;
            box-shadow:
              10px 10px 22px rgba(0, 0, 0, 0.60),
              -8px -8px 18px rgba(255, 255, 255, 0.04),
              inset -4px -4px 8px rgba(0, 0, 0, 0.35),
              inset 4px 4px 8px rgba(255, 255, 255, 0.05);
            transition: transform .3s ease, box-shadow .3s ease;
          }
          .ab-tile:hover {
            transform: translateY(-8px);
            box-shadow:
              14px 22px 30px rgba(0, 0, 0, 0.65),
              0 0 24px rgba(183, 246, 59, 0.22),
              inset -4px -4px 8px rgba(0, 0, 0, 0.35),
              inset 4px 4px 8px rgba(255, 255, 255, 0.06);
          }
          .ab-chip {
            background: linear-gradient(145deg, #20241c, #1A1D18);
            border-radius: 9999px;
            box-shadow:
              5px 5px 12px rgba(0, 0, 0, 0.60),
              -4px -4px 10px rgba(255, 255, 255, 0.04),
              inset -2px -2px 5px rgba(0, 0, 0, 0.35),
              inset 2px 2px 5px rgba(255, 255, 255, 0.05);
          }
          /* puffy gradient ball — icons / numbers */
          .ab-ball {
            background: radial-gradient(circle at 30% 26%, #e3ffa6 0%, #B7F63B 55%, #6f9a14 100%);
            border-radius: 9999px;
            color: #080908;
            box-shadow:
              0 0 14px rgba(183, 246, 59, 0.40),
              6px 8px 14px rgba(0, 0, 0, 0.50),
              inset -4px -4px 8px rgba(60, 90, 5, 0.35),
              inset 4px 4px 8px rgba(255, 255, 255, 0.55);
          }
          .ab-ball-sq {
            background: linear-gradient(145deg, #c9ff62 0%, #B7F63B 100%);
            border-radius: 20px;
            color: #080908;
            box-shadow:
              0 0 14px rgba(183, 246, 59, 0.35),
              6px 8px 14px rgba(0, 0, 0, 0.50),
              inset -4px -4px 8px rgba(60, 90, 5, 0.35),
              inset 4px 4px 8px rgba(255, 255, 255, 0.50);
            transition: transform .3s ease;
          }
          /* clay button */
          .ab-btn {
            background: linear-gradient(145deg, #c9ff62 0%, #B7F63B 100%);
            color: #080908;
            border-radius: 9999px;
            padding: 1rem 2.4rem;
            font-weight: 700;
            cursor: pointer;
            box-shadow:
              10px 10px 22px rgba(0, 0, 0, 0.55),
              0 0 26px rgba(183, 246, 59, 0.35),
              inset -5px -5px 10px rgba(80, 120, 5, 0.35),
              inset 5px 5px 10px rgba(255, 255, 255, 0.45);
            transition: transform .2s ease, box-shadow .2s ease;
          }
          .ab-btn:hover { transform: translateY(-4px); }
          .ab-btn:active {
            transform: translateY(2px);
            box-shadow:
              3px 3px 8px rgba(0, 0, 0, 0.55),
              inset 6px 6px 12px rgba(80, 120, 5, 0.50),
              inset -4px -4px 8px rgba(255, 255, 255, 0.25);
          }

          @keyframes ab-float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
          @keyframes ab-float-2 { 0%,100% { transform: translateY(0); } 50% { transform: translateY(10px); } }

          @media (prefers-reduced-motion: reduce) {
            .ab-anim { animation: none !important; }
            .ab-tile, .ab-btn { transition: none !important; }
          }
        `}
      </style>

      {/* ambient blobs */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#B7F63B]/15 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 top-1/2 h-96 w-96 rounded-full bg-[#B7F63B]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-[#1A1D18] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        {/* ================= ABOUT ================= */}
        <div className="mb-28 grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-md pb-6 pt-4"
          >
            <div className="ab-panel p-4 sm:p-5">
              <div className="ab-inset p-4 sm:p-6">
                <img
                  src={aboutus}
                  alt="About Us"
                  className="ab-anim block w-full"
                  style={{ animation: "ab-float 6s ease-in-out infinite" }}
                />
              </div>
            </div>

            {/* floating clay badges */}
            <div
              className="ab-anim ab-chip absolute -left-3 top-2 flex items-center gap-2 px-4 py-2 text-xs font-bold text-white sm:-left-8 sm:text-sm"
              style={{ animation: "ab-float-2 5s ease-in-out infinite" }}
            >
              <span className="ab-ball inline-block h-3 w-3" />
              Trusted by 15+ clients
            </div>

            <div
              className="ab-anim ab-ball absolute -bottom-2 -right-2 grid h-16 w-16 place-items-center text-2xl sm:-right-6"
              style={{ animation: "ab-float 4.5s ease-in-out infinite" }}
            >
              <FaRocket />
            </div>
          </motion.div>

          {/* CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
          >
            <Eyebrow>Who we are</Eyebrow>

            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              About <GradText>Us</GradText>
            </h2>

            <p className="mt-6 text-lg leading-relaxed text-[#A3A3A3]">
              We are a modern software and AI development company focused on
              building scalable, secure, and performance-driven digital products
              that help businesses grow faster.
            </p>

            <p className="mt-4 text-lg leading-relaxed text-[#A3A3A3]">
              Founded by two brothers, we combine technology, creativity, and
              strategy to turn ideas into impactful, real-world solutions.
            </p>

            {/* founders */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {founders.map((f) => (
                <div key={f.name} className="ab-tile flex items-center gap-4 p-4">
                  <img src={f.photo} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-full object-cover object-top ring-2 ring-[#B7F63B]" />
                  <div className="min-w-0">
                    <p className="truncate font-bold leading-tight text-white">{f.name}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#B7F63B]">
                      {f.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* BUTTON */}
            <div className="mt-10">
              <Link to="/contactus">
                <button className="ab-btn group">
                  <span className="flex items-center gap-2">
                    Know More
                    <span className="transition-transform group-hover:translate-x-1.5">→</span>
                  </span>
                </button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* ================= WHY CHOOSE US ================= */}
        <div className="mb-28 grid items-stretch gap-14 lg:grid-cols-2 lg:gap-16">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-center"
          >
            <Eyebrow className="w-fit">Our edge</Eyebrow>

            <h3 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              Why <GradText>Choose Us</GradText>
            </h3>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#A3A3A3]">
              We craft scalable, high-performance digital solutions with a focus
              on modern architecture, seamless user experience, and long-term
              growth.
            </p>

            <div className="mt-8 space-y-5">
              {points.map((point, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewport}
                  transition={{ delay: i * 0.15 }}
                  whileHover={{ x: 8 }}
                  className="ab-chip flex items-center gap-4 p-2.5 pr-6"
                >
                  <span className="ab-ball grid h-11 w-11 shrink-0 place-items-center text-sm font-extrabold">
                    0{i + 1}
                  </span>
                  <p className="font-semibold text-white">{point}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT STATS */}
          <div className="ab-panel self-center p-5 sm:p-7">
            <div className="grid auto-rows-fr grid-cols-1 gap-5 sm:grid-cols-2">
              {stats.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={viewport}
                    transition={{ delay: i * 0.12, type: "spring", stiffness: 120 }}
                    className="ab-tile group flex cursor-pointer flex-col p-6"
                  >
                    <div className="ab-ball grid h-12 w-12 place-items-center text-xl transition-transform duration-300 group-hover:scale-110">
                      <Icon />
                    </div>

                    <h4 className="mt-5 bg-gradient-to-r from-[#B7F63B] to-white bg-clip-text text-4xl font-extrabold text-transparent">
                      {item.count}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-[#A3A3A3]">{item.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ================= SERVICES ================= */}
        <div className="mb-8">
          <div className="mb-14 flex flex-col items-center text-center">
            <Eyebrow>Services</Eyebrow>
            <h3 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              What We Do <GradText>Best</GradText>
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewport}
                  transition={{ delay: i * 0.08 }}
                  className="ab-tile group flex h-full cursor-pointer flex-col items-center px-4 pb-7 pt-8 text-center"
                >
                  <div className="ab-ball-sq grid h-16 w-16 place-items-center text-3xl group-hover:scale-110 group-hover:-rotate-6">
                    <Icon />
                  </div>

                  <h4 className="mt-5 text-sm font-bold leading-tight text-white transition-colors duration-300 group-hover:text-[#B7F63B]">
                    {service.title}
                  </h4>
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