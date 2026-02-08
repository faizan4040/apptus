import aboutus from "../assets/images/aboutus.png";
import icon1 from "../assets/icons/icons.png";
import icon2 from "../assets/icons/icons.png";
import icon3 from "../assets/icons/icons.png";
import icon4 from "../assets/icons/icons.png";
import icon5 from "../assets/icons/icons.png";
import icon6 from "../assets/icons/icons.png";

const services = [
  { icon: icon1, title: "Web Development" },
  { icon: icon2, title: "Mobile Apps" },
  { icon: icon3, title: "UI / UX Design" },
  { icon: icon4, title: "AI Solutions" },
  { icon: icon5, title: "Cloud & DevOps" },
  { icon: icon6, title: "E-commerce" },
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
              Founded by two brothers with a shared vision, we combine technology,
              creativity, and strategy to turn ideas into impactful solutions.
            </p>

            {/* BUTTON */}
            <div className="mt-10">
              <button className="relative overflow-hidden border-2 border-fuchsia-800 px-8 py-3 rounded-3xl font-semibold text-fuchsia-800 group transition-colors duration-300">
                <span className="relative z-10 group-hover:text-white">
                  Know More
                </span>
                <span className="absolute inset-[-150%] bg-linear-to-tr from-fuchsia-700 via-fuchsia-800 to-purple-700 rotate-45 scale-0 transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100" />
              </button>
            </div>
          </div>
        </div>

        {/* ================= WHY CHOOSE US ================= */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-28">

          {/* TEXT */}
          <div>
            <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Why{" "}
              <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
                Choose Us
              </span>
            </h3>

            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              We deliver custom-built digital solutions with a strong focus on
              user experience, system performance, and long-term scalability.
              Projects stay on time, on budget, and future-ready.
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-8 text-center">
            {[
              ["150+", "Projects Delivered"],
              ["100+", "Happy Clients"],
              ["80+", "Tech Experts"],
              ["6+", "Years Experience"],
            ].map(([count, label], i) => (
              <div
                key={i}
                className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl p-8 shadow-lg"
              >
                <h4 className="text-3xl font-bold text-fuchsia-800">{count}</h4>
                <p className="mt-2 text-gray-600 text-sm">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= SERVICES ================= */}
        <div className="mb-20">
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-center mb-14">
          What We Do{" "}
          <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
            Best
          </span>
        </h3>


          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
            {services.map((service, i) => (
              <div
                key={i}
                className="group bg-white/80 backdrop-blur-lg rounded-2xl p-6 text-center shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2"
              >
                <img
                  src={service.icon}
                  alt={service.title}
                  className="h-14 mx-auto mb-4"
                />
                <h4 className="font-semibold text-gray-800 text-sm">
                  {service.title}
                </h4>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Aboutus;
