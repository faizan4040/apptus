import ui1 from "../assets/images/uiux_1.jpg";
import ui2 from "../assets/images/uiux_2.jpg";
import ui3 from "../assets/images/uiux_3.jpg";

import "swiper/css";
import "swiper/css/pagination";

import { useState } from "react";
import product1 from "../assets/images/uiux_1.jpg";
import product2 from "../assets/images/uiux_2.jpg";
import product3 from "../assets/images/uiux_3.jpg";
import product4 from "../assets/images/uiux_1.jpg";

import {
  SiWoocommerce,
  SiShopify,
  SiMagento,
  SiSquarespace,
} from "react-icons/si";

import { useRef } from "react";
import {
  FaShoppingCart,
  FaSyncAlt,
  FaMobileAlt,
  FaFileInvoice,
  FaStore,
  FaUsers,
} from "react-icons/fa";

const stores = [
  {
    name: "The Luxe Haven",
    desc: "Premium home décor store with curated collections, seamless checkout and personalized recommendations.",
    img: product1,
    tags: ["Luxury UI", "Smart Checkout", "Personalization"],
  },
  {
    name: "Fit Fuel",
    desc: "Subscription based fitness store with social proof, product reviews & interactive engagement.",
    img: product2,
    tags: ["Subscription", "Reviews", "Community"],
  },
  {
    name: "Urban Threads",
    desc: "Fast fashion platform with high quality visuals & mobile optimized shopping experience.",
    img: product3,
    tags: ["Fashion Store", "Mobile UX", "Fast Load"],
  },
  {
    name: "Crafty Creations",
    desc: "DIY craft store with vibrant UI & secure payment integration.",
    img: product4,
    tags: ["Handmade", "Secure Pay", "Product Gallery"],
  },
];



  const products = [
    {
      icon: <FaShoppingCart />,
      title: "Online Store Development",
      desc: "User-friendly online stores with secure payment gateways & responsive UI.",
    },
    {
      icon: <FaSyncAlt />,
      title: "eCommerce Integrations",
      desc: "CRM, ERP, inventory & payment integrations for seamless workflow.",
    },
    {
      icon: <FaMobileAlt />,
      title: "Mobile Commerce",
      desc: "Smooth shopping experience across mobile & desktop devices.",
    },
    {
      icon: <FaFileInvoice />,
      title: "Invoice Management",
      desc: "Automated billing & transaction tracking systems.",
    },
    {
      icon: <FaStore />,
      title: "Marketplace Aggregators",
      desc: "Multi vendor platforms with vendor management & search.",
    },
    {
      icon: <FaUsers />,
      title: "B2B & B2C Solutions",
      desc: "Bulk ordering & personalized shopping experiences.",
    },
  ];

const EcommerceDev = () => {
 
  const images = [product1, product2, product3, product4];
  const colors = ["#000000", "#2563eb", "#dc2626", "#16a34a"];

   const [activeStore, setActiveStore] = useState(stores[0]);

  const [mainImage, setMainImage] = useState(images[0]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  const sliderRef = useRef();
  const [index, setIndex] = useState(0);

  const cardWidth = 320; // 300 card + 20 gap
  const visibleCards = 3;

  const maxIndex = products.length - visibleCards;

  const scrollLeft = () => {
    setIndex((prev) => Math.max(prev - 1, 0));
  };

  const scrollRight = () => {
    setIndex((prev) => Math.min(prev + 1, maxIndex));
  };



  return (
    <div>
      <section className="py-32 px-6">
        <div
          className="max-w-8xl mx-auto 
        bg-linear-to-br from-[#1e1b4b] via-[#312e81] to-[#4c1d95]
        text-white rounded-4xl shadow-[0_20px_80px_rgba(0,0,0,0.3)]
        p-10 md:p-16 grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="flex gap-4">
            <div className="flex flex-col gap-4">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setMainImage(img)}
                  className="w-20 h-20 rounded-xl cursor-pointer 
                border-2 border-transparent hover:border-fuchsia-500
                object-cover transition"
                />
              ))}
            </div>

            <div className="flex-1">
              <img
                src={mainImage}
                className="w-full h-100 rounded-3xl object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-fuchsia-400 uppercase text-sm mb-2">
              E-Commerce Development
            </p>

            <h2 className="text-4xl font-bold mb-4">
              The Best Online eCommerce Development Company!
            </h2>

            <p className="text-gray-300 mb-6">
              We don't just develop eCommerce websites; we create digital
              shopping experiences that engage, convert, and retain customers.
              As one of the leading online eCommerce development companies, we
              specialize in crafting customized eCommerce solutions that are
              both functional and visually appealing.
            </p>

            <h3 className="text-2xl font-semibold mb-4">₹65000</h3>

            <div className="mb-6">
              <p className="mb-2">Select Color</p>
              <div className="flex gap-3">
                {colors.map((c, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedColor(c)}
                    style={{ background: c }}
                    className={`w-8 h-8 rounded-full cursor-pointer border-2
                  ${
                    selectedColor === c ? "border-white" : "border-transparent"
                  }`}
                  />
                ))}
              </div>
            </div>

            <button
              className="relative px-8 py-3 rounded-xl font-semibold
            bg-linear-to-r from-fuchsia-500 to-purple-600
            overflow-hidden group transition-all duration-500"
            >
              <span className="relative z-10 cursor-pointer">
                Contact kodavvy
              </span>

              <span
                className="absolute inset-0 
              bg-linear-to-r from-purple-600 to-fuchsia-500
              opacity-0 group-hover:opacity-100
              transition duration-500"
              ></span>

              <span
                className="absolute -inset-1 rounded-xl 
              blur-md opacity-0 group-hover:opacity-60
              bg-linear-to-r from-fuchsia-500 to-purple-600
              transition duration-500"
              ></span>
            </button>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-[#f9fafc] relative overflow-hidden">
        {/* GLOW BG */}
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 
      w-[700px] h-[700px] bg-purple-400/20 blur-[180px] rounded-full"
        ></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT SIDE CONTENT */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Redefine Shopping Experience with
              <span
                className="bg-gradient-to-r from-fuchsia-500 to-purple-600 
            bg-clip-text text-transparent"
              >
                {" "}
                eCommerce Development
              </span>
            </h2>

            <p className="text-gray-500 mb-10 text-lg leading-relaxed">
              Our mission is to redefine the eCommerce experience by delivering
              powerful, innovative, and seamless digital solutions that empower
              businesses to grow and thrive in the competitive online
              marketplace.
            </p>

            {/* FEATURE LIST */}
            <div className="space-y-6">
              {[
                {
                  title: "Custom eCommerce Solutions",
                  desc: "Platforms aligned with your business goals and customer needs.",
                },
                {
                  title: "Scalable Platforms",
                  desc: "Solutions that grow with your startup or enterprise business.",
                },
                {
                  title: "Safe Payment Gateways",
                  desc: "Reliable and secure payment integrations for safe checkout.",
                },
                {
                  title: "Seamless Shopping Experience",
                  desc: "Smooth navigation, fast load time & frictionless checkout.",
                },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start group">
                  {/* CHECK ICON */}
                  <div
                    className="w-10 h-10 flex items-center justify-center
                rounded-lg bg-gradient-to-br from-fuchsia-500 to-purple-600
                text-white font-bold shadow-md group-hover:scale-110 transition"
                  >
                    ✓
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900">
                      {item.title}
                    </h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE SHOPPING UI */}
          <div className="relative">
            {/* CARD 1 */}
            <div
              className="absolute -top-10 -left-10 w-64
          bg-white rounded-2xl shadow-xl p-4 border"
            >
              <img src={ui1} className="rounded-xl mb-3" />

              <p className="text-sm font-semibold text-gray-800">
                Smart Watch Series 8
              </p>

              <p className="text-fuchsia-600 font-bold">₹12,999</p>
            </div>

            {/* CARD 2 */}
            <div
              className="absolute top-40 -right-10 w-64
          bg-white rounded-2xl shadow-xl p-4 border"
            >
              <img src={ui2} className="rounded-xl mb-3" />

              <p className="text-sm font-semibold text-gray-800">
                Wireless Headphones
              </p>

              <p className="text-purple-600 font-bold">₹4,299</p>
            </div>

            {/* MAIN CHECKOUT CARD */}
            <div
              className="bg-white rounded-3xl p-6 
          shadow-[0_20px_60px_rgba(0,0,0,0.1)]"
            >
              <img src={ui3} className="rounded-xl mb-5" />

              <div className="flex justify-between mb-4">
                <span className="text-gray-500">Cart Total</span>
                <span className="font-bold text-gray-900">₹17,298</span>
              </div>

              <button
                className="w-full py-3 rounded-xl
            bg-gradient-to-r from-fuchsia-500 to-purple-600
            text-white font-semibold hover:scale-105 transition"
              >
                Secure Checkout
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-[#0f172a] relative overflow-hidden">
        {/* BG GLOW */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 
      w-150 h-150 bg-purple-500/20 blur-[160px] rounded-full"
        ></div>

        <div className="max-w-7xl mx-auto text-center mb-16">
          <p className="text-fuchsia-400 uppercase tracking-widest text-sm mb-3">
            eCommerce Technologies
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Platforms We Use To Build
            <span
              className="bg-linear-to-r from-fuchsia-400 to-purple-500 
          bg-clip-text text-transparent"
            >
              {" "}
              Online Stores
            </span>
          </h2>
        </div>

        {/* TECH CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {[
            {
              icon: <SiWoocommerce />,
              name: "WooCommerce",
              desc: "Customizable & scalable platform perfect for SMEs with strong SEO & marketing integrations.",
            },
            {
              icon: <SiShopify />,
              name: "Shopify",
              desc: "Fast setup with responsive templates and drag & drop builder for quick store launch.",
            },
            {
              icon: <SiMagento />,
              name: "Magento",
              desc: "Enterprise level open-source platform with advanced integrations & marketing tools.",
            },
            {
              icon: <SiSquarespace />,
              name: "Squarespace",
              desc: "Design focused platform ideal for creatives & small businesses.",
            },
          ].map((tech, i) => (
            <div
              key={i}
              className="group relative p-px rounded-2xl
          bg-linear-to-br from-fuchsia-500/30 to-purple-700/30
          hover:scale-[1.05] transition duration-500"
            >
              <div
                className="h-full rounded-2xl p-6
            bg-[#1e293b] backdrop-blur-xl
            border border-white/10
            shadow-xl relative overflow-hidden"
              >
                {/* HOVER LIGHT */}
                <div
                  className="absolute inset-0 opacity-0 
              group-hover:opacity-100 transition duration-500
              bg-linear-to-br from-fuchsia-500/20 to-purple-700/20
              blur-xl"
                ></div>

                {/* ICON */}
                <div
                  className="text-5xl text-fuchsia-400 mb-5 
              group-hover:rotate-6 transition duration-500 relative z-10"
                >
                  {tech.icon}
                </div>

                <h3 className="text-xl font-semibold text-white mb-2 relative z-10">
                  {tech.name}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed relative z-10">
                  {tech.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-28 px-6 bg-[#0f172a] relative overflow-hidden">
        {/* BG GLOW */}
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 
    w-175 h-175 bg-fuchsia-500/20 blur-[180px] rounded-full"
        ></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT BRAND LIST */}
          <div className="space-y-5">
            <p className="text-fuchsia-400 uppercase tracking-widest text-sm">
              E-Commerce Services
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">
              We Empower Clients To Be Loved
            </h2>

            <p className="text-gray-400 mb-10">
              We create shopping platforms that build trust, drive loyalty, and
              deliver exceptional user experiences through design, performance &
              customer-first strategies.
            </p>

            {stores.map((store, i) => (
              <div
                key={i}
                onClick={() => setActiveStore(store)}
                className={`cursor-pointer p-4 rounded-xl
          border transition-all duration-300
          ${
            activeStore.name === store.name
              ? "bg-linear-to-r from-fuchsia-500/20 to-purple-600/20 border-fuchsia-500"
              : "bg-white/5 border-white/10 hover:border-fuchsia-400"
          }`}
              >
                <h3 className="text-lg font-semibold text-white">
                  {store.name}
                </h3>

                <div className="flex flex-wrap gap-2 mt-2">
                  {store.tags.map((tag, t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-1 rounded-md
                bg-fuchsia-500/20 text-fuchsia-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT PREVIEW */}
          <div className="relative">
            <div className="absolute inset-0 bg-purple-600/20 blur-3xl rounded-full"></div>

            <div
              className="bg-white/5 backdrop-blur-xl
        border border-white/10 rounded-3xl p-5 shadow-xl"
            >
              <img
                src={activeStore.img}
                className="rounded-2xl mb-5 w-full h-95 object-cover"
              />

              <h3 className="text-2xl font-semibold text-white mb-2">
                {activeStore.name}
              </h3>

              <p className="text-gray-400 text-sm">{activeStore.desc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 px-6 bg-[#0f172a] relative">
        <div className="max-w-7xl mx-auto relative">
          <h2 className="text-4xl font-bold text-white mb-10">
            Websites Tailored For Diverse Industry Verticals
          </h2>

          {/* NAV BUTTONS */}
          <div className="absolute right-0 -top-16 flex gap-3">
            <button
              onClick={scrollLeft}
              className="w-10 h-10 bg-white/10 backdrop-blur-xl
                border border-white/20 rounded-full
                hover:bg-fuchsia-500 transition text-white"
            >
              ←
            </button>

            <button
              onClick={scrollRight}
              className="w-10 h-10 bg-white/10 backdrop-blur-xl
                  border border-white/20 rounded-full
                  hover:bg-fuchsia-500 transition text-white"
            >
              →
            </button>
          </div>

          {/* SLIDER WRAPPER */}
          <div className="overflow-hidden">
            <div
              ref={sliderRef}
              style={{
                transform: `translateX(-${index * cardWidth}px)`,
              }}
              className="flex gap-5 transition-transform duration-500 ease-in-out"
            >
              {products.map((item, i) => (
                <div
                  key={i}
                  className="min-w-75 p-px rounded-2xl
                  bg-linear-to-br from-fuchsia-500/40 to-purple-600/40"
                >
                  <div
                    className="bg-white/5 backdrop-blur-xl
                    border border-white/10 rounded-2xl p-6
                    hover:scale-105 transition duration-500
                    h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="text-3xl text-fuchsia-400 mb-4">
                        {item.icon}
                      </div>

                      <h3 className="text-xl font-semibold text-white mb-2">
                        {item.title}
                      </h3>

                      <p className="text-gray-400 text-sm">{item.desc}</p>
                    </div>

                    <button
                      className="mt-6 py-2 rounded-lg text-sm
                      bg-linear-to-r from-fuchsia-500 to-purple-600
                      hover:from-purple-600 hover:to-fuchsia-500
                      transition text-white"
                    >
                      Explore Module
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EcommerceDev;
