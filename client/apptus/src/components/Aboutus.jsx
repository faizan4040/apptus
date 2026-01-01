import icon1 from "../assets/icons/icons.png";
import icon2 from "../assets/icons/icons.png";
import icon3 from "../assets/icons/icons.png";
import icon4 from "../assets/icons/icons.png";
import icon5 from "../assets/icons/icons.png";
import icon6 from "../assets/icons/icons.png";
import aboutus from "../assets/images/aboutus.png"


const Aboutus = () => {
  return (
    <section className="relative w-full overflow-hidden">

      {/* 🔶 TOP DIAGONAL LAYERS */}
      <div className="absolute top-0 left-0 w-full h-64 z-10">
        <div
          className="absolute top-24  left-0 w-180 h-full bg-fuchsia-200"
          style={{ clipPath: "polygon(0 60%, 100% 0, 100% 40%, 0 70%)" }}
        />
        <div
          className="absolute top-25  -left-1 w-220 h-full bg-fuchsia-800 opacity-80"
          style={{ clipPath: "polygon(0 70%, 90% 0, 90% 5000%, 0 60%)" }}
        />
      </div>

      {/* 🔷 MAIN DIAGONAL SECTION */}
      <div
        className="relative bg-gray-200 pt-40 pb-24 z-10"
        style={{
          clipPath: "polygon(0 20%, 100% 0, 100% 90%, 0 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6">

          {/* ===== ABOUT US ROW ===== */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
            {/* LEFT IMAGE */}
            <div>
              <img
                src={aboutus}
                alt="About"
                className="mt-24 h-110 w-110"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="text-right items-end flex flex-col">
              <h2 className="text-4xl font-bold mb-4 font-serif">About <span className="text-fuchsia-800">Us</span></h2>

              <p className="text-gray-600 mb-6 leading-relaxed text-xl">
                As the best software development company in India, 
                we bring your vision to life with advanced solutions 
                that drive real business success.
                Let’s build something amazing together!
              </p>

              <p className="text-gray-600 mb-6 leading-relaxed text-xl">
                We are a digital-focused team founded by two brothers 
                with a shared vision to help businesses grow through technology.
                With a strong balance of design and development, 
                we create modern websites and mobile applications that are
                visually appealing, reliable, and performance-driven.
              </p>

              <button
              className="
                relative px-6 py-3
                bg-fuchsia-800 text-white
                rounded-full
                transition-all duration-300

                shadow-[0_0_20px_rgba(134,25,143,0.6)]
                hover:shadow-[0_0_35px_rgba(134,25,143,0.9)]
                hover:bg-fuchsia-900
                cursor-pointer
              "
            >
              Know More
            </button>

            </div>

          </div>

          {/* ===== WHY CHOOSE US + COUNTERS ===== */}
          <div className="grid md:grid-cols-2 gap-12 items-start mb-20">
            {/* LEFT */}
            <div>
              <h3 className="text-3xl font-bold mb-4">Why Choose Us</h3>
              <p className="text-gray-600 leading-relaxed text-xl">
                We create customized solutions for web and mobile platforms, 
                focusing on intuitive user experiences that engage your audience. 
                Our robust apps and websites evolve with your business while 
                safeguarding your data.
                 You can rely on us to keep your projects on schedule and within 
                 budget for a smooth process from start to finish.
              </p>
            </div>

            {/* RIGHT COUNTERS */}
            <div className="grid grid-cols-2 gap-8 text-center">
              {[
                { value: "150+", label: "Projects" },
                { value: "100+", label: "Clients" },
                { value: "80+", label: "Experts" },
                { value: "6+", label: "Years Experience" },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  <h4 className="text-4xl font-bold text-fuchsia-800">
                    {item.value}
                  </h4>
                  <p className="text-gray-600 mt-2">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ===== SERVICES GRID ===== */}
          <div className="grid grid-cols-6 gap-8 mb-12">
          {[icon1, icon2, icon3, icon4, icon5, icon6].map((icon, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition"
            >
              <img src={icon} alt="service" className="mx-auto mb-4 h-16" />
              <h4 className="font-bold text-lg mb-2">Service Title</h4>
            </div>
          ))}
        </div>


          {/* BUTTON */}
          <div className="text-start">
          <button
            className="
              px-8 py-3 bg-fuchsia-800 text-white rounded-4xl
              transition-all duration-300

              shadow-[0_0_18px_rgba(134,25,143,0.6)]
              hover:shadow-[0_0_32px_rgba(134,25,143,0.9)]
              hover:bg-fuchsia-900
              cursor-pointer
            "
          >
            Know More
          </button>
        </div>


        </div>
      </div>
    </section>
  );
};

export default Aboutus;
