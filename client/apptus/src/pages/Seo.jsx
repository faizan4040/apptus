import { motion } from "framer-motion";
import { FaArrowRight, FaYoutube } from "react-icons/fa";
import seo from "../assets/images/seo.jpg";
import SemFaqSection from "./SemFaqSection";

const services = [
  "Strategy",
  "Content Creation",
  "SEO Optimization",
  "UI / UX Design",
  "Analytics",
  "Email Marketing",
];


const plans = [
  {
    title: "Basic Package",
    price: "₹12000",
    features: [
      "Keyword Research & Analysis",
      "On-Page SEO Optimization",
      "Google My Business Setup",
      "Monthly Performance Reports",
      "Basic Link Building",
      "Website Audit",
    ],
  },
  {
    title: "Standard Package",
    price: "₹20000",
    popular: true,
    features: [
      "Everything in Basic Package",
      "Advanced Keyword Targeting",
      "Content Optimization",
      "Technical SEO",
      "Local & National SEO",
      "Competitor Analysis",
      "Monthly Reports & Insights",
    ],
  },
  {
    title: "Premium Package",
    price: "₹35000",
    features: [
      "Everything in Standard Package",
      "Custom SEO Strategy Development",
      "Advanced Link Building & Outreach",
      "Conversion Rate Optimization (CRO)",
      "Content Marketing & Blogging",
      "Review & Reputation Management",
    ],
  },
];

const Seo = () => {
  return (
    <div className="overflow-x-hidden  py-32">

      {/* ================= HERO ================= */}
        <section className="sticky top-0 z-10 h-screen flex items-center bg-[#f7f8fa] px-2 md:px-6">

        {/* HERO FLOATING WRAPPER */}
        <div className="relative w-full h-[92vh] max-w-412.5 mx-auto rounded-[60px] overflow-hidden shadow-[0px_40px_80px_rgba(0,0,0,0.25)]">

            {/* BG IMAGE */}
            <img
            src={seo}
            className="absolute inset-0 w-full h-full object-cover scale-105"
            alt=""
            />

            {/* OVERLAY */}
            <div className="absolute inset-0 bg-linear-to-r from-black via-black/60 to-transparent" />

            {/* CONTENT */}
            <div className="relative h-full flex items-center px-6 md:px-20 text-white">

            <div className="max-w-2xl">

                <motion.h1
                initial={{ y: 80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
                >
                Digital Marketing <br /> Services
                </motion.h1>

                <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-white/80 text-lg mb-8 max-w-lg"
                >
                Grow your business faster with performance-driven
                digital marketing strategies and smart automation
                solutions tailored for your brand.
                </motion.p>

                <motion.button
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.05 }}
                className="bg-fuchsia-600 hover:bg-fuchsia-700 transition px-8 py-3 rounded-full font-medium shadow-lg"
                >
                Get Started →
                </motion.button>

            </div>

            </div>

        </div>

        </section>



      {/* ================= OVERLAP ================= */}
      <section className="relative z-20 -mt-[20vh] pb-32 px-4">

        <div className="w-[92%] mx-auto bg-white/80 backdrop-blur-2xl rounded-[50px] shadow-[0_30px_60px_rgba(0,0,0,0.08)] p-8 md:p-14 grid lg:grid-cols-3 gap-16 items-center">

        <div className="space-y-6">
            {services.map((item, i) => (
            <motion.div
                key={i}
                whileHover={{ x: 6 }}
                className="flex items-center gap-3 text-lg font-medium text-gray-700 cursor-pointer"
            >
                <FaArrowRight className="text-fuchsia-600 text-sm" />
                {item}
            </motion.div>
            ))}
        </div>


        {/* MIDDLE CONTENT */}
        <motion.div
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
        >
            <h2 className="text-4xl font-bold mb-4 leading-snug">
            Social Media Management
            </h2>

            <p className="text-gray-600 mb-6 max-w-md">
            Boost brand engagement using strategic campaigns
            and performance-driven marketing automation.
            </p>

            <button className="bg-fuchsia-600 text-white px-7 py-3 rounded-full w-fit hover:bg-fuchsia-700 transition">
            Explore More
            </button>
        </motion.div>


        {/* RIGHT PROFESSIONAL CARD */}
        <motion.div
            whileHover={{ y: -6 }}
            className="bg-white rounded-3xl shadow-lg p-4"
        >
            <img
            src={seo}
            className="w-full h-65 md:h-75 object-cover rounded-2xl"
            alt=""
            />

            <div className="mt-5">
            <h3 className="text-xl font-semibold mb-1">
                Build Strong Brand Identity
            </h3>

            <p className="text-sm text-gray-500">
                Enhance your digital presence with modern
                marketing solutions.
            </p>
            </div>
        </motion.div>

        </div>


        {/* ================= VIDEO SECTION ================= */}
       <div className="mt-32 bg-white rounded-[60px] shadow-[0_20px_60px_rgba(0,0,0,0.06)] py-20 px-6 md:px-14">

        {/* HEADING */}
        <div className="text-center -mt-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Collaborate Together
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
            Discover powerful digital solutions that help you
            grow faster and smarter in today’s online world.
            </p>
        </div>

  {/* CARDS */}
  <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8">

    {[1,2,3,4,5].map((_,i)=>(
      <motion.div
        key={i}
        whileHover={{ y:-6 }}
        transition={{ duration:0.3 }}
        className="bg-white rounded-3xl p-3 shadow-md hover:shadow-xl transition cursor-pointer"
      >

        {/* IMAGE */}
        <div className="relative overflow-hidden rounded-2xl">
          <img
            src={seo}
            className="w-full h-42.5 object-cover group-hover:scale-105 transition duration-500"
            alt=""
          />

          {/* SEARCH ICON */}
          <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-md p-2 rounded-full shadow">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-gray-700"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* CONTENT */}
        <div className="mt-4 px-1 pb-2">
          <h4 className="text-base font-semibold mb-1">
            Marketing Strategy
          </h4>
          <p className="text-sm text-gray-500">
            Improve brand reach with smart digital planning.
          </p>
        </div>

      </motion.div>
    ))}

  </div>

      </div>


      </section>


        <section className=" bg-white relative overflow-hidden">

        {/* LIGHT GRADIENT BLOB */}
        <div className="absolute -bottom-24 -right-24 w-105 h-105 bg-fuchsia-100 rounded-full blur-[120px] opacity-40"></div>

        <div className="max-w-350 mx-auto px-6 md:px-12 relative z-10">

            {/* HEADING */}
            <motion.div
            initial={{ y:40, opacity:0 }}
            whileInView={{ y:0, opacity:1 }}
            transition={{ duration:0.6 }}
            className="text-center mb-20"
            >

            <p className="uppercase tracking-widest text-fuchsia-600 text-sm mb-2">
                kodavvy SEO SERVICES
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Our SEO Services That Deliver Results
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto">
                Data-driven SEO strategies designed to increase visibility,
                drive qualified traffic and accelerate measurable growth.
            </p>

            </motion.div>


            {/* SERVICE CARDS */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
                {
                title:"Enterprise SEO",
                desc:"Scalable SEO solutions for large businesses focusing on high competition keywords and multi location targeting."
                },
                {
                title:"Local SEO",
                desc:"Improve local search rankings with optimized GMB listings and geo targeted content strategies."
                },
                {
                title:"E-Commerce SEO",
                desc:"Optimize product pages and site structure to increase discoverability and boost conversions."
                },
                {
                title:"Technical SEO",
                desc:"Enhance speed, indexing and mobile friendliness for better performance and rankings."
                },
                {
                title:"Off Page SEO",
                desc:"Build authority through strategic link building and digital PR campaigns."
                },
                {
                title:"Conversion Optimization",
                desc:"Analyze user behaviour and improve landing pages to maximize leads and sales."
                }
            ].map((item,i)=>(

                <motion.div
                key={i}
                initial={{ y:60, opacity:0 }}
                whileInView={{ y:0, opacity:1 }}
                transition={{ delay:i*0.1 }}
                whileHover={{ y:-8 }}
                className="group relative bg-white p-7 rounded-3xl border border-gray-100 shadow-md hover:shadow-2xl transition duration-500"
                >

                {/* HOVER GLOW BORDER */}
                <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 
                bg-linear-to-r from-fuchsia-500/20 via-purple-500/20 to-pink-500/20 blur-lg"></div>

                {/* ICON */}
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-fuchsia-100 mb-5 relative z-10">
                    🔎
                </div>

                <h3 className="text-lg font-semibold mb-2 relative z-10">
                    {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed relative z-10">
                    {item.desc}
                </p>

                </motion.div>

            ))}

            </div>

        </div>

        </section>


        <section className="py-28 bg-[#f7f8fa] relative overflow-hidden">

  {/* BACKGROUND GLOW */}
  <div className="absolute -top-24 -left-24 w-[420px] h-[420px] bg-fuchsia-200 rounded-full blur-[120px] opacity-30"></div>

  <div className="max-w-[1300px] mx-auto px-6 md:px-10">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* LEFT CONTENT */}
      <motion.div
        initial={{ x:-80, opacity:0 }}
        whileInView={{ x:0, opacity:1 }}
        transition={{ duration:0.6 }}
      >

        <p className="uppercase tracking-widest text-fuchsia-600 text-sm mb-3">
          Get A Free Website Audit
        </p>

        <h2 className="text-4xl md:text-5xl font-bold mb-5 leading-tight">
          Unlock the full potential <br/>
          of your website
        </h2>

        <p className="text-gray-500 max-w-lg">
          Our AI powered audit analyzes your SEO performance,
          technical health, user experience and loading speed
          to identify growth opportunities.
        </p>

      </motion.div>


      {/* RIGHT FORM CARD */}
      <motion.div
        initial={{ x:80, opacity:0 }}
        whileInView={{ x:0, opacity:1 }}
        transition={{ duration:0.6 }}
        className="relative bg-white p-8 md:p-10 rounded-[30px] shadow-2xl border border-gray-100"
      >

        {/* INPUT URL */}
        <div className="mb-5">
          <label className="text-sm text-gray-600 mb-1 block">
            Enter URL
          </label>
          <input
            type="text"
            placeholder="https://yourwebsite.com"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
        </div>

        {/* PHONE */}
        <div className="mb-6">
          <label className="text-sm text-gray-600 mb-1 block">
            Enter Phone
          </label>
          <input
            type="text"
            placeholder="+91 9876543210"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
          />
        </div>

        {/* BUTTON */}
        <button className="w-full bg-fuchsia-600 hover:bg-fuchsia-700 text-white py-3 rounded-xl font-semibold transition">
          Audit My Site →
        </button>

      </motion.div>

    </div>

  </div>

        </section>



      {/* ================= AI SEO BENEFITS ================= */}
        <section className="py-20 bg-[#f7f8fa] relative overflow-hidden">

        {/* BACKGROUND GRADIENT BLOB */}
        <div className="absolute -top-20 -left-20 max-w-125 h-125 bg-fuchsia-200 rounded-full blur-[120px] opacity-30"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-10 relative z-10">

            {/* SECTION HEADING */}
            <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
            >
            <p className="uppercase tracking-widest text-fuchsia-600 text-sm mb-2">
                kodavvy EXPERTIES
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Benefits of SEO Powered by AI
            </h2>

            <p className="text-gray-500 max-w-3xl mx-auto">
                At kodavvy Technologies, we integrate AI driven SEO solutions
                to revolutionize how businesses improve search rankings,
                enhance online visibility and drive organic traffic.
            </p>
            </motion.div>

            {/* CARDS GRID */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 ">

            {[
                {
                title:"Enterprise SEO",
                desc:"Scalable SEO solutions designed for large businesses and enterprises, focusing on high competition keywords, advanced technical optimization, and multi location targeting to enhance global visibility and brand authority."
                },
                {
                title:"Local SEO",
                desc:"Get found by customers in your area with our Local SEO services. We optimize your Google My Business (GMB) listing, enhance local citations, and improve geo-targeted content to drive foot traffic and increase local search rankings."
                },
                {
                title:"E-Commerce SEO",
                desc:"Boost your online store’s visibility with our specialized E Commerce SEO strategies. We optimize product pages, implement structured data, and improve site architecture to increase organic traffic, product discoverability, and conversion rates."
                },
                {
                title:"Technical SEO",
                desc:"Ensure your website is technically sound with our Technical SEO services. We focus on site speed optimization, mobile friendliness, crawlability, indexing, and security to improve search engine rankings and provide a seamless user experience."
                },
                {
                title:"Off Page SEO",
                desc:"Build your domain authority and brand reputation through strategic link building, guest posting, and digital PR. Our Off Page SEO efforts strengthen your website’s credibility and increase its visibility in search engine results"
                },
                {
                title:"Conversion Optimization",
                desc:"Drive more leads and sales with our Conversion Rate Optimization (CRO) services. We analyze user behavior, conduct A/B testing, and optimize landing pages to improve engagement and maximize conversions."
                },
                {
                title:"Review Management",
                desc:"Boost your online reputation with our Review Management services. We help you gather positive customer reviews, manage negative feedback, and build trust and credibility across review platforms and social channels."
                },
                {
                title:"Content Marketing",
                desc:"Engage your audience with high quality, SEO friendly content. Our Content Marketing services include blog creation, infographics, video content, and more strategically designed to attract, inform, and convert your target audience."
                },
                {
                title:"Google Ads",
                desc:"Enhance your SEO efforts with Google Ads campaigns that drive immediate traffic and qualified leads. Our experts craft high converting PPC strategies, manage ad spend, and optimize performance for maximum ROI."
                }
            ].map((item,i)=>(

                <motion.div
                key={i}
                initial={{ y: 60, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay:i*0.1 }}
                whileHover={{ y:-8 }}
                className="bg-white p-8 rounded-[30px] shadow-lg hover:shadow-2xl transition duration-500 group border border-gray-100"
                >

                {/* ICON CIRCLE */}
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-fuchsia-100 mb-6 group-hover:scale-110 transition">

                    🔍

                </div>

                <h3 className="text-xl font-semibold mb-3">
                    {item.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed">
                    {item.desc}
                </p>

                </motion.div>

            ))}

            </div>

        </div>

        </section>


         <section className="py-28 bg-linear-to-br from-[#f7f8fa] to-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h4 className="text-[#0f9d58] font-semibold mb-3">
          kodavvy SEO PLANS
        </h4>

        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Our SEO Affordable Packages
        </h2>

        <p className="text-gray-600 max-w-2xl mx-auto mb-16">
          Flexible SEO packages designed to meet the needs of businesses at every stage.
        </p>

        <div className="grid md:grid-cols-3 gap-10">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative backdrop-blur-lg bg-white/70 border 
              ${plan.popular ? "border-[#0f9d58] scale-105" : "border-gray-200"} 
              rounded-3xl shadow-xl p-10 hover:-translate-y-4 
              transition-all duration-500`}
            >
              {plan.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 
                bg-[#0f9d58] text-white px-4 py-1 rounded-full text-sm">
                  Most Popular
                </span>
              )}

              <h3 className="text-2xl font-semibold mb-4">
                {plan.title}
              </h3>

              <div className="text-5xl font-bold text-[#0f9d58] mb-2">
                {plan.price}
              </div>

              <p className="text-gray-500 mb-6">Per Month</p>

              <ul className="space-y-3 text-gray-600 mb-8 text-left">
                {plan.features.map((item, i) => (
                  <li key={i}>✔ {item}</li>
                ))}
              </ul>

              <button className="w-full py-3 rounded-full bg-[#0f9d58] 
              text-white hover:bg-black transition duration-300">
                GET STARTED NOW
              </button>
            </motion.div>
          ))}
        </div>
      </div>
        </section>


        <SemFaqSection/>




    </div>
  );
};

export default Seo;
