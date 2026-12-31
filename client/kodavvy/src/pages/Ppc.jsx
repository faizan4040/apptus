import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import seo from "../assets/images/seo.jpg";
import ppc from "../assets/images/ppc.jpg";
import ppcImg from "../assets/images/uiux.gif";
import {
  FaArrowRight,
  FaBoxOpen,
  FaShareAlt,
  FaBullhorn,
  FaLaptopCode,
  FaUsers,
  FaRocket,
  FaCheck,
} from "react-icons/fa";

/* Palette
   Deep Black   #080908  main background (dark sections)
   Neon Lime    #B7F63B  buttons and highlights
   Pure White   #FFFFFF  page background and text on dark
   Soft Grey    #A3A3A3  secondary text on dark
   Dark Surface #1A1D18  cards
   (#5c6057 is used for paragraphs on the white page, same as Smo.jsx)
*/

const Ppc = () => {
  const [active, setActive] = useState(0);

  const ppcData = [
    {
      title: "Overview",
      heading: "A Glimpse into Pay-Per-Click (PPC) Marketing",
      desc: "Understanding the customer journey is crucial for maximizing ROI. We implement full funnel tracking to monitor every stage of the customer’s interaction from the first click to final conversion. ",
      img: ppcImg,
    },
    {
      title: "PPC Audit",
      heading: "Deep PPC Campaign Audit",
      desc: "Our PPC audit evaluates keyword performance, ad relevance, click-through rate and budget allocation. We identify gaps and inefficiencies to improve campaign structure and eliminate unnecessary ad spend.",
      img: ppcImg,
    },
    {
      title: "Ad Creative",
      heading: "High Converting Ad Creatives",
      desc: "We design compelling ad creatives with persuasive messaging and optimized visuals that attract attention and drive higher engagement for better conversion rates.",
      img: ppcImg,
    },
    {
      title: "Data Activation",
      heading: "Smart Data Activation",
      desc: "Leverage customer insights and behavioural patterns to create data driven PPC strategies that target the right audience at the right time.",
      img: ppcImg,
    },
    {
      title: "Funnel ROI Tracking",
      heading: "Full Funnel ROI Tracking",
      desc: "Track your user journey from click to conversion with advanced analytics to optimize ad performance and maximize returns.",
      img: ppcImg,
    },
  ];

  const services = [
    "Strategy",
    "Content Creation",
    "SEO Optimization",
    "UI / UX Design",
    "Analytics",
    "Email Marketing",
  ];

  const servicess = [
    {
      icon: <FaBoxOpen />,
      title: "Campaign Management",
      desc: "We handle end to end PPC campaign management, from strategy development to execution. Our team ensures your campaigns are optimized continuously, focusing on increasing clicks, improving conversions, and maximizing ROI. Whether it's a new launch or improving existing campaigns, we have you covered.",
    },
    {
      icon: <FaShareAlt />,
      title: "Keyword Targeting",
      desc: "Effective PPC starts with smart keyword targeting. We perform in depth keyword research to identify high performing search terms that align with your audience's intent. Our targeting strategies ensure your ads are seen by potential customers who are ready to take action",
    },
    {
      icon: <FaBullhorn />,
      title: "Search Advertising",
      desc: "Boost your visibility at the top of search engine results with our Search Advertising services. We create compelling search ads for platforms like Google Ads and Bing, helping you attract high intent traffic and generate qualified leads.",
    },
    {
      icon: <FaLaptopCode />,
      title: "Display Advertising",
      desc: "Capture attention across millions of websites with impactful display ads. We design visually appealing banners and graphics that promote brand awareness, retarget potential customers, and drive traffic back to your site through the Google Display Network and other platforms.",
    },
    {
      icon: <FaUsers />,
      title: "Application Marketing",
      desc: "Promote your mobile app to the right users and increase downloads through targeted app marketing campaigns. We run app install ads on Google, Facebook, Instagram, and other networks, focusing on reaching audiences that are most likely to engage with your app.",
    },
    {
      icon: <FaRocket />,
      title: "Report & Analysis",
      desc: "Transparency and insights are at the heart of our PPC services. We provide detailed reports and data analysis to track the performance of your campaigns. From click through rates to conversions and ROI, our reports help you make informed decisions and continuously improve your strategy.Sed ante est, euismod nec varius sit amet, mattis a justo. Suspendisse potenti. Sed pretium pellentesque quam pretium. Donec tempor felis quis rhoncus maximus.",
    },
  ];

  const plans = [
    {
      name: "Basic Package",
      price: "₹15000",
      desc: "Perfect for startups and small businesses taking their first steps into PPC advertising.",
      features: [
        "Campaign Setup & Management (1 Platform)",
        "Basic Keyword Research",
        "Ad Copywriting & Creative",
        "Budget Optimization",
        "Monthly Performance Report",
      ],
    },
    {
      name: "Standard Package",
      price: "₹30000",
      desc: "Ideal for growing businesses that need wider reach and more conversions",
      popular: true,
      features: [
        "Campaign Setup & Management (Up to 2 Platforms)",
        "Advanced Keyword Targeting",
        "Custom Ad Creatives (Search & Display Ads)",
        "A/B Testing for Ads",
        "Conversion Tracking Setup",
        "Bi-Weekly Performance Reports",
      ],
    },
    {
      name: "Premium Package",
      price: "₹50000",
      desc: "Designed for businesses looking to scale aggressively and maximize ROI",
      features: [
        "Multi-Platform Campaigns (Google, Facebook, Instagram, LinkedIn)",
        "Comprehensive Keyword Strategy & Competitor Analysis",
        "Advanced Ad Creatives (Search, Display, Video Ads)",
        "Remarketing & Retargeting Campaigns",
        "Dedicated Account Manager",
        "Weekly Performance Reports with In-Depth Analytics",
        "Funnel ROI Tracking & Optimization",
      ],
    },
  ];

  return (
    <div className="pt-28 bg-white text-[#080908] overflow-x-hidden">
      {/* ================= HERO BANNER ================= */}
      <section className="px-4 md:px-8 pb-12">
        <div className="relative max-w-[1500px] mx-auto min-h-[520px] md:min-h-[620px] flex items-center rounded-[3rem] md:rounded-[4rem] overflow-hidden shadow-[0px_30px_60px_rgba(8,9,8,0.3)]">
          {/* BG IMAGE */}
          <img
            src={ppc}
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-linear-to-r from-[#080908] via-[#080908]/70 to-transparent" />

          {/* CONTENT */}
          <div className="relative w-full px-6 md:px-16 lg:px-20 py-16 text-white">
            <div className="max-w-2xl">
              <motion.h1
                initial={{ y: 60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.02] mb-6"
              >
                Pay Per <br /> <span className="text-[#B7F63B]">Click</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-[#A3A3A3] text-lg leading-relaxed mb-8 max-w-lg"
              >
                Looking for a fast and effective way to boost leads and sales?
                At kodavvy Technologies SMO, we design and manage
                high-performance Pay-Per-Click (PPC) campaigns that drive real
                revenue growth.
              </motion.p>

              <motion.button
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="clay-lime px-8 py-3.5 rounded-full font-bold"
              >
                Get Started →
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* ================= OVERLAP ================= */}
      <section className="py-12 px-4 md:px-6">
        <div className="max-w-7xl mx-auto clay rounded-[3rem] p-8 md:p-14 grid lg:grid-cols-3 gap-12 items-center">
          <div className="space-y-5">
            {services.map((item, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 6 }}
                className="flex items-center gap-3 text-lg font-medium text-[#E5E5E5] cursor-pointer"
              >
                <span className="clay-lime w-7 h-7 rounded-full grid place-items-center shrink-0">
                  <FaArrowRight className="text-xs" />
                </span>
                {item}
              </motion.div>
            ))}
          </div>

          {/* MIDDLE CONTENT */}
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4 leading-snug text-white">
              Drive More Business Through Paid Campaigns
            </h2>

            <p className="text-[#A3A3A3] mb-6 max-w-md leading-relaxed">
              At kodavvy Technologies, we help businesses accelerate growth and
              maximize revenue through powerful paid advertising campaigns.
              Whether you’re looking to generate more leads, boost sales, or
              increase brand awareness, our data driven PPC strategies deliver
              measurable results.
            </p>

            <button className="clay-lime px-7 py-3 rounded-full w-fit font-bold btn-press">
              Explore More
            </button>
          </motion.div>

          {/* RIGHT CARD */}
          <motion.div
            whileHover={{ y: -6 }}
            className="clay-inset rounded-[2rem] p-3"
          >
            <img
              src={ppc}
              className="w-full h-65 md:h-75 object-cover rounded-[1.5rem]"
              alt=""
            />

            <div className="p-4">
              <h3 className="text-xl font-bold mb-1 text-white">
                Build Strong Brand Identity
              </h3>

              <p className="text-sm text-[#A3A3A3]">
                Enhance your digital presence with modern marketing solutions.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

        {/* ================= VIDEO / MISSION SECTION ================= */}
        <section className="py-12 px-4 md:px-6">
          <div className="max-w-7xl mx-auto clay rounded-[3.5rem] p-8 md:p-16">
            {/* TOP CONTENT */}
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-14">
              {/* LEFT IMAGE */}
              <motion.div
                initial={{ x: -60, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="clay-inset rounded-[2.5rem] p-3"
              >
                <img
                  src={seo}
                  className="w-full h-105 object-cover rounded-[2rem]"
                  alt=""
                />
              </motion.div>

              {/* RIGHT TEXT */}
              <motion.div
                initial={{ x: 60, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl md:text-5xl font-extrabold mb-4 leading-tight text-white">
                  Drive More Business ,<br />
                  <span className="text-[#B7F63B]">Through Paid Campaigns</span>
                </h2>

                <p className="text-[#A3A3A3] leading-relaxed">
                  At kodavvy Technologies, we help businesses accelerate growth
                  and maximize revenue through powerful paid advertising
                  campaigns. Whether you’re looking to generate more leads,
                  boost sales, or increase brand awareness, our data driven PPC
                  strategies deliver measurable results.
                </p>
              </motion.div>
            </div>

            {/* MISSION / VISION / PROCESS CARDS */}
            <div className="grid md:grid-cols-2 gap-8">
              <motion.div
                whileHover={{ y: -6 }}
                className="clay-inset p-8 rounded-[2rem]"
              >
                <h3 className="text-2xl font-bold mb-4 text-white">
                  Our Mission
                </h3>

                <p className="text-[#A3A3A3] text-sm leading-relaxed">
                  At kodavvy Technologies, our mission is to empower businesses
                  with strategic, result driven paid marketing solutions that
                  drive measurable growth. We are committed to helping brands
                  connect with their ideal customers through precision
                  targeting and high converting ad campaigns.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -6 }}
                className="clay-inset p-8 rounded-[2rem]"
              >
                <h3 className="text-2xl font-bold mb-4 text-white">
                  Our Vision
                </h3>

                <p className="text-[#A3A3A3] text-sm leading-relaxed">
                  Our vision is to become a leading force in digital marketing,
                  known for delivering impactful and innovative paid campaigns
                  that help businesses scale and succeed in the competitive
                  digital landscape. We aim to set new standards in performance
                  marketing by combining creativity, data driven strategies,
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -6 }}
                className="clay-inset p-8 rounded-[2rem]"
              >
                <h3 className="text-2xl font-bold mb-4 text-white">
                  Our Process
                </h3>

                <p className="text-[#A3A3A3] text-sm leading-relaxed">
                  We begin by understanding your business goals, target
                  audience, and market landscape to develop a customized
                  advertising strategy tailored to your objectives. Once the
                  strategy is in place, our team designs and develops
                  compelling ad creatives and selects the right platforms.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ================= TABS ================= */}
        <section className="pt-12 pb-24 bg-white">
          <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
            {/* LEFT OPTIONS */}
            <div className="space-y-5">
              {ppcData.map((item, i) => (
                <motion.div
                  key={i}
                  onClick={() => setActive(i)}
                  whileHover={{ x: 6 }}
                  className={`cursor-pointer p-5 rounded-[1.75rem] font-semibold transition
                  ${active === i ? "clay-lime" : "clay-round text-white"}`}
                >
                  {item.title}
                </motion.div>
              ))}
            </div>

            {/* RIGHT CONTENT */}
            <div className="relative min-h-[34rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.4 }}
                  className="absolute w-full"
                >
                  <h2 className="text-3xl md:text-4xl font-extrabold mb-4 text-[#080908]">
                    {ppcData[active].heading}
                  </h2>

                  <p className="text-[#5c6057] mb-6 leading-relaxed">
                    {ppcData[active].desc}
                  </p>

                  <div className="clay rounded-[2rem] p-3">
                    <img
                      src={ppcData[active].img}
                      className="rounded-[1.5rem] w-full h-72 object-cover"
                      alt=""
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* ================= SERVICES (dark) ================= */}
        <section className="dk py-24 bg-[#080908] text-white relative overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#B7F63B] rounded-full blur-[160px] opacity-10"></div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            {/* HEADING */}
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <p className="clay-lime inline-block uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-5">
                kodavvy SMO SERVICES
              </p>

              <h2 className="text-4xl md:text-5xl font-extrabold text-white">
                Services of kodavvy PPC
              </h2>

              <p className="mt-4 text-[#A3A3A3] max-w-5xl mx-auto leading-relaxed">
                At kodavvy Technologies, our Pay Per Click (PPC) services are
                designed to drive targeted traffic, increase conversions, and
                deliver measurable business growth. We craft tailored PPC
                strategies that align with your business goals, ensuring
                maximum return on every ad spend. Here’s how we help your brand
                stand out and succeed in the competitive digital landscape
              </p>
            </motion.div>

            {/* CARDS */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {servicess.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="clay rounded-[2rem] p-8"
                >
                  {/* ICON */}
                  <div className="clay-lime w-14 h-14 flex items-center justify-center rounded-full text-xl mb-6">
                    {item.icon}
                  </div>

                  {/* TITLE */}
                  <h3 className="text-xl font-bold mb-3 text-white">
                    {item.title}
                  </h3>

                  {/* DESC */}
                  <p className="text-[#A3A3A3] text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PRICING (white page, dark cards) ================= */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[70%] h-72 rounded-full bg-[#B7F63B]/25 blur-3xl"></div>

          <div className="max-w-7xl mx-auto px-6 relative">
            {/* HEADING */}
            <div className="text-center mb-14">
              <p className="clay-lime inline-block uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-5">
                kodavvy PPC PLANS
              </p>

              <h2 className="text-4xl md:text-5xl font-extrabold text-[#080908]">
                Our PPC Affordable Packages
              </h2>

              <p className="mt-4 text-[#5c6057] max-w-5xl mx-auto leading-relaxed">
                At kodavvy Technologies, we offer affordable and flexible PPC
                packages designed to suit businesses of all sizes. Whether
                you're a startup looking to build visibility or an established
                brand aiming to maximize ROI, our packages are tailored to meet
                your specific goals and budget.
              </p>
            </div>

            {/* PRICING CARDS */}
            <div className="grid md:grid-cols-3 gap-8 items-stretch">
              {plans.map((plan, i) => (
                <motion.div
                  key={i}
                  initial={{ y: 60, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  whileHover={{ y: -12 }}
                  className={`relative p-10 rounded-[2.5rem] flex flex-col
                  ${plan.popular ? "clay clay-popular md:scale-105 ring-1 ring-[#B7F63B]/40" : "clay"}`}
                >
                  {/* POPULAR TAG */}
                  {plan.popular && (
                    <div className="clay-lime absolute top-6 right-6 text-xs font-semibold px-4 py-1.5 rounded-full">
                      Most Popular
                    </div>
                  )}

                  <h3 className="text-xl font-semibold mb-1 text-white">
                    {plan.name}
                  </h3>

                  <p className="text-[#A3A3A3] text-sm mb-6">{plan.desc}</p>

                  <motion.h2
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 120 }}
                    className={`text-4xl font-bold mb-1 origin-left ${
                      plan.popular ? "text-[#B7F63B]" : "text-white"
                    }`}
                  >
                    {plan.price}
                  </motion.h2>

                  <p className="text-[#A3A3A3] text-sm mb-6">PER MONTH</p>

                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((item, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm text-[#A3A3A3] items-start"
                      >
                        <span className="clay-bubble shrink-0 w-5 h-5 mt-0.5 rounded-full flex items-center justify-center">
                          <FaCheck className="text-[#B7F63B] text-[9px]" />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-3.5 rounded-full text-sm font-semibold transition active:scale-95
                    ${
                      plan.popular
                        ? "clay-lime hover:brightness-110"
                        : "clay-round text-[#B7F63B] hover:bg-[#B7F63B] hover:text-[#080908]"
                    }`}
                  >
                    GET STARTED NOW
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

      {/* ============ STYLES (same clay classes as Smo.jsx; move to index.css to share) ============ */}
      <style>{`
        html { scroll-behavior: smooth; }

        /* White page, dark clay cards */
        .clay {
          background: #1A1D18;
          color: #fff;
          box-shadow:
            14px 14px 30px rgba(8,9,8,.3),
            -8px -8px 22px rgba(255,255,255,.9),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-popular {
          box-shadow:
            14px 14px 30px rgba(8,9,8,.3),
            -8px -8px 22px rgba(255,255,255,.9),
            0 0 50px rgba(183,246,59,.35),
            inset 5px 5px 10px rgba(183,246,59,.14),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .clay-inset {
          background: #131512;
          box-shadow: inset 6px 6px 12px rgba(0,0,0,.6), inset -4px -4px 10px rgba(255,255,255,.04);
        }
        .clay-round {
          background: #1A1D18;
          box-shadow: 6px 6px 14px rgba(0,0,0,.55), -3px -3px 10px rgba(255,255,255,.04), inset 2px 2px 4px rgba(255,255,255,.06);
        }
        .clay-bubble {
          background: #1A1D18;
          box-shadow: 3px 4px 8px rgba(0,0,0,.6), inset 2px 2px 4px rgba(255,255,255,.09), inset -2px -3px 5px rgba(0,0,0,.5);
        }
        .dk .clay {
          box-shadow:
            14px 14px 30px rgba(0,0,0,.65),
            -8px -8px 22px rgba(255,255,255,.035),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .dk .clay-lime {
          box-shadow:
            8px 8px 18px rgba(0,0,0,.55),
            0 0 24px rgba(183,246,59,.18),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }
        .clay-lime {
          background: #B7F63B;
          color: #080908;
          box-shadow:
            8px 8px 18px rgba(8,9,8,.25),
            inset 4px 4px 8px rgba(255,255,255,.55),
            inset -5px -5px 10px rgba(90,130,0,.45);
        }

        .btn-press { transition: transform .2s; }
        .btn-press:hover { transform: translateY(-3px); }
        .btn-press:active { transform: translateY(2px); }

        a:focus-visible, button:focus-visible { outline: 2px solid #080908; outline-offset: 3px; }
        .dk a:focus-visible, .dk button:focus-visible { outline-color: #B7F63B; }
        .clay a:focus-visible, .clay button:focus-visible { outline-color: #B7F63B; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          .btn-press { transition: none; }
        }
      `}</style>
    </div>
  );
};

export default Ppc;