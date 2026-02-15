import React, { useState } from "react";
import { motion } from "framer-motion";
import seo from "../assets/images/seo.jpg";
import { FaArrowRight } from "react-icons/fa";
import ppc from "../assets/images/ppc.jpg"

import {
  FaBoxOpen,
  FaShareAlt,
  FaBullhorn,
  FaLaptopCode,
  FaUsers,
  FaRocket
} from "react-icons/fa"
import { FaCheckCircle } from "react-icons/fa"
import ppcImg from "../assets/images/uiux.gif"
import { AnimatePresence } from "framer-motion"



const Ppc = () => {

const [active,setActive] = useState(0)

const ppcData = [
    {
        title:"Overview",
        heading:"A Glimpse into Pay-Per-Click (PPC) Marketing",
        desc:"Understanding the customer journey is crucial for maximizing ROI. We implement full funnel tracking to monitor every stage of the customer’s interaction from the first click to final conversion. Our detailed analytics provide insights into what’s working and where we can improve, allowing us to fine tune campaigns for better performance and higher returns.",
        img:ppcImg
    },
    
{
    title:"PPC Audit",
heading:"Deep PPC Campaign Audit",
desc:"Our PPC audit evaluates keyword performance, ad relevance, click-through rate and budget allocation. We identify gaps and inefficiencies to improve campaign structure and eliminate unnecessary ad spend.",
img:ppcImg
},

{
title:"Ad Creative",
heading:"High Converting Ad Creatives",
desc:"We design compelling ad creatives with persuasive messaging and optimized visuals that attract attention and drive higher engagement for better conversion rates.",
img:ppcImg
},

{
title:"Data Activation",
heading:"Smart Data Activation",
desc:"Leverage customer insights and behavioural patterns to create data driven PPC strategies that target the right audience at the right time.",
img:ppcImg
},

{
    title:"Funnel ROI Tracking",
    heading:"Full Funnel ROI Tracking",
    desc:"Track your user journey from click to conversion with advanced analytics to optimize ad performance and maximize returns.",
    img:ppcImg
}

]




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
    icon:<FaBoxOpen />,
    title:"Campaign Management",
    desc:"We handle end to end PPC campaign management, from strategy development to execution. Our team ensures your campaigns are optimized continuously, focusing on increasing clicks, improving conversions, and maximizing ROI. Whether it's a new launch or improving existing campaigns, we have you covered."
  },
  {
    icon:<FaShareAlt />,
    title:"Keyword Targeting",
    desc:"Effective PPC starts with smart keyword targeting. We perform in depth keyword research to identify high performing search terms that align with your audience's intent. Our targeting strategies ensure your ads are seen by potential customers who are ready to take action"
  },
  {
    icon:<FaBullhorn />,
    title:"Search Advertising",
    desc:"Boost your visibility at the top of search engine results with our Search Advertising services. We create compelling search ads for platforms like Google Ads and Bing, helping you attract high intent traffic and generate qualified leads."
  },
  {
    icon:<FaLaptopCode />,
    title:"Display Advertising",
    desc:"Capture attention across millions of websites with impactful display ads. We design visually appealing banners and graphics that promote brand awareness, retarget potential customers, and drive traffic back to your site through the Google Display Network and other platforms."
  },
  {
    icon:<FaUsers />,
    title:"Application Marketing",
    desc:"Promote your mobile app to the right users and increase downloads through targeted app marketing campaigns. We run app install ads on Google, Facebook, Instagram, and other networks, focusing on reaching audiences that are most likely to engage with your app."
  },
  {
    icon:<FaRocket />,
    title:"Report & Analysis",
    desc:"Transparency and insights are at the heart of our PPC services. We provide detailed reports and data analysis to track the performance of your campaigns. From click through rates to conversions and ROI, our reports help you make informed decisions and continuously improve your strategy.Sed ante est, euismod nec varius sit amet, mattis a justo. Suspendisse potenti. Sed pretium pellentesque quam pretium. Donec tempor felis quis rhoncus maximus."
  }
]



const plans = [

{
name:"Basic Package",
price:"₹15000",
desc:"Perfect for startups and small businesses taking their first steps into PPC advertising.",
features:[
"Campaign Setup & Management (1 Platform)",
"Basic Keyword Research",
"Ad Copywriting & Creative",
"Budget Optimization",
"Monthly Performance Report"
]
},

{
name:"Standard Package",
price:"₹30000",
desc:"Ideal for growing businesses that need wider reach and more conversions",
popular:true,
features:[
"Campaign Setup & Management (Up to 2 Platforms)",
"Advanced Keyword Targeting",
"Custom Ad Creatives (Search & Display Ads)",
"A/B Testing for Ads",
"Conversion Tracking Setup",
"Bi-Weekly Performance Reports"
]
},

{
name:"Premium Package",
price:"₹50000",
desc:"Designed for businesses looking to scale aggressively and maximize ROI",
features:[
"Multi-Platform Campaigns (Google, Facebook, Instagram, LinkedIn)",
"Comprehensive Keyword Strategy & Competitor Analysis",
"Advanced Ad Creatives (Search, Display, Video Ads)",
"Remarketing & Retargeting Campaigns",
"Dedicated Account Manager",
"Weekly Performance Reports with In-Depth Analytics",
"Funnel ROI Tracking & Optimization"
]
}

]


  return (
    <div>
     <section className="sticky top-0 z-10 h-screen flex items-center bg-[#f7f8fa] px-2 md:px-6">
    
            {/* HERO FLOATING WRAPPER */}
            <div className="relative w-full h-[92vh] max-w-412.5 mx-auto rounded-[60px] overflow-hidden shadow-[0px_40px_80px_rgba(0,0,0,0.25)]">
    
                {/* BG IMAGE */}
                <img
                src={ppc}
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
                    Pay Per  <br /> Click
                    </motion.h1>
    
                    <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-white/80 text-lg mb-8 max-w-lg"
                    >
                    Looking for a fast and effective way to boost
                     leads and sales? At APPTUS Technologies SMO,
                      we design and manage high-performance Pay-Per-Click
                       (PPC) campaigns that drive real revenue growth.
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
            Drive More Business Through Paid Campaigns
            </h2>

            <p className="text-gray-600 mb-6 max-w-md">
            At APPTUS Technologies, we help businesses 
            accelerate growth and maximize revenue through
                powerful paid advertising campaigns. Whether
                you’re looking to generate more leads, boost 
                sales, or increase brand awareness, our data 
                driven PPC strategies deliver measurable results.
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
            src={ppc}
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
        <section className="mt-32 px-4 md:px-10">

        <div className="max-w-8xl mx-auto bg-white rounded-[60px] shadow-[0_20px_60px_rgba(0,0,0,0.06)] p-8 md:p-16">

        {/* TOP CONTENT */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-14">

            {/* LEFT IMAGE */}
            <motion.div
            initial={{ x:-60, opacity:0 }}
            whileInView={{ x:0, opacity:1 }}
            transition={{ duration:0.6 }}
            className="overflow-hidden rounded-4xl shadow-xl"
            >
            <img
                src={seo}
                className="w-full h-105 object-cover"
                alt=""
            />
            </motion.div>

            {/* RIGHT TEXT */}
            <motion.div
            initial={{ x:60, opacity:0 }}
            whileInView={{ x:0, opacity:1 }}
            transition={{ duration:0.6 }}
            >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Drive More Business ,<br/>Through Paid Campaigns
            </h2>

            <p className="text-gray-500">
                At APPTUS Technologies, we help businesses 
                accelerate growth and maximize revenue through 
                powerful paid advertising campaigns. Whether you’re
                looking to generate more leads, boost sales, or 
                increase brand awareness, our data driven PPC
                strategies deliver measurable results.
            </p>
            </motion.div>

        </div>

        {/* MISSION / VISION CARDS */}
        <div className="grid md:grid-cols-2 gap-8">

            {/* MISSION */}
            <motion.div
            whileHover={{ y:-6 }}
            className="bg-[#f7f8fa] p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition"
            >
            <h3 className="text-2xl font-semibold mb-4">
                Our Mission
            </h3>

            <ul className="space-y-2 text-gray-600 text-sm">
                <p>
                At APPTUS Technologies, our mission is 
                to empower businesses with strategic, result driven paid 
                marketing solutions that drive measurable growth. We are committed 
                to helping brands connect with their ideal customers 
                through precision targeting and high converting ad campaigns.

                </p>
            </ul>
            </motion.div>

            {/* VISION */}
            <motion.div
            whileHover={{ y:-6 }}
            className="bg-[#f7f8fa] p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition"
            >
            <h3 className="text-2xl font-semibold mb-4">
                Our Vision
            </h3>

            <ul className="space-y-2 text-gray-600 text-sm">
                <p>
                    Our vision is to become a leading force in 
                    digital marketing, known for delivering 
                    impactful and innovative paid campaigns that help
                    businesses scale and succeed in the competitive 
                    digital landscape. We aim to set new standards
                    in performance marketing by combining creativity,
                    data driven strategies,
                </p>
            </ul>
            </motion.div>
            <motion.div
            whileHover={{ y:-6 }}
            className="bg-[#f7f8fa] p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition"
            >
            <h3 className="text-2xl font-semibold mb-4">
                Our Process
            </h3>

            <ul className="space-y-2 text-gray-600 text-sm">
                <p>
                    We begin by understanding your business goals, 
                    target audience, and market landscape to develop
                    a customized advertising strategy tailored to
                    your objectives. Once the strategy is in place,
                    our team designs and develops compelling ad 
                    creatives and selects the right platforms.
                </p>
            </ul>
            </motion.div>

        </div>
        </div>

        </section>

    
    
        <section className='py-28 '>
          <section className="py-32 bg-[#f7f8fa]">

            <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT OPTIONS */}
            <div className="space-y-4">

            {ppcData.map((item,i)=>(

            <motion.div
            key={i}
            onClick={()=>setActive(i)}
            whileHover={{x:6}}
            className={`cursor-pointer p-5 rounded-2xl transition 
            ${active===i?
            "bg-fuchsia-600 text-white shadow-xl":
            "bg-white text-gray-700 shadow-md hover:bg-fuchsia-50"}`}
            >

            {item.title}

            </motion.div>

            ))}

            </div>


            {/* RIGHT CONTENT */}
            <div className="relative min-h-100">

            <AnimatePresence mode="wait">

            <motion.div
            key={active}
            initial={{opacity:0,y:40}}
            animate={{opacity:1,y:0}}
            exit={{opacity:0,y:-40}}
            transition={{duration:0.4}}
            className="absolute w-full"
            >

            <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {ppcData[active].heading}
            </h2>

            <p className="text-gray-500 mb-6">
            {ppcData[active].desc}
            </p>

            <img
            src={ppcData[active].img}
            className="rounded-3xl shadow-lg w-full h-72 object-cover"
            alt=""
            />

            </motion.div>

            </AnimatePresence>

            </div>

            </div>

            </section>

        </section>



        <section className="py-28 bg-[#f7f8fa] relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-fuchsia-300 rounded-full blur-[140px] opacity-30"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">

        {/* HEADING */}
        <motion.div
        initial={{y:40,opacity:0}}
        whileInView={{y:0,opacity:1}}
        transition={{duration:0.6}}
        className="text-center mb-20"
        >

          <p className="text-fuchsia-600 tracking-widest text-sm uppercase mb-3">
            APPTUS SMO SERVICES
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Services of APPTUS PPC
          </h2>

          <p className="text-gray-500 max-w-5xl mx-auto">
            At APPTUS Technologies, our Pay Per Click (PPC) 
            services are designed to drive targeted traffic, 
            increase conversions, and deliver measurable business
             growth. We craft tailored PPC strategies that align
              with your business goals, ensuring maximum return 
              on every ad spend. Here’s how we help your brand 
              stand out and succeed in the competitive digital 
              landscape
          </p>

        </motion.div>

        {/* CARDS */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {servicess.map((item,i)=>(

            <motion.div
            key={i}
            initial={{y:60,opacity:0}}
            whileInView={{y:0,opacity:1}}
            transition={{delay:i*0.1}}
            whileHover={{y:-10}}
            className="group relative bg-white/70 backdrop-blur-xl
            p-8 rounded-[30px]
            border border-gray-100
            shadow-[0_10px_40px_rgba(0,0,0,0.06)]
            hover:shadow-[0_20px_60px_rgba(217,70,239,0.25)]
            transition duration-500 overflow-hidden"
            >

              {/* HOVER GRADIENT */}
              <div className="absolute inset-0 opacity-0
              group-hover:opacity-100 transition duration-500
              bg-gradient-to-br from-fuchsia-500/10 to-purple-500/10">
              </div>

              {/* ICON */}
              <div className="relative z-10 w-14 h-14 flex items-center justify-center
              rounded-full bg-fuchsia-100 text-fuchsia-600 text-xl mb-6
              group-hover:scale-110 transition duration-300">

                {item.icon}

              </div>

              {/* TITLE */}
              <h3 className="relative z-10 text-xl font-semibold mb-3">
                {item.title}
              </h3>

              {/* DESC */}
              <p className="relative z-10 text-gray-500 text-sm leading-relaxed">
                {item.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

      </section>


      <section className="py-32 bg-[#f7f8fa] relative overflow-hidden">

            <div className="absolute -top-20 -right-20 w-96 h-96 bg-fuchsia-300 rounded-full blur-[140px] opacity-30"></div>

            <div className="max-w-6xl mx-auto px-6">

            {/* HEADING */}
            <div className="text-center mb-20">

            <p className="text-fuchsia-600 uppercase tracking-widest text-sm mb-2">
            APPTUS PPC PLANS
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our PPC Affordable Packages
            </h2>

            <p className="text-gray-500 max-w-5xl mx-auto">
            At APPTUS Technologies, we offer affordable and flexible PPC packages
            designed to suit businesses of all sizes. Whether you're a startup looking
            to build visibility or an established brand aiming to maximize ROI,
            our packages are tailored to meet your specific goals and budget.
            </p>

            </div>

            {/* PRICING CARDS */}
            <div className="grid md:grid-cols-3 gap-10">

            {plans.map((plan,i)=>(

            <motion.div
            key={i}
            initial={{y:60,opacity:0}}
            whileInView={{y:0,opacity:1}}
            transition={{delay:i*0.2}}
            whileHover={{y:-12}}
            className={`relative p-10 rounded-[40px] 
            bg-white/80 backdrop-blur-xl
            shadow-[0_20px_60px_rgba(0,0,0,0.06)]
            border ${plan.popular?"border-fuchsia-500 scale-105":"border-gray-100"}
            transition duration-500 overflow-hidden`}
            >

            {/* POPULAR TAG */}
            {plan.popular && (
            <div className="absolute top-6 right-6 text-xs bg-fuchsia-600 text-white px-3 py-1 rounded-full">
            Most Popular
            </div>
            )}

            <h3 className="text-xl font-semibold mb-1">
            {plan.name}
            </h3>

            <p className="text-gray-500 text-sm mb-6">
            {plan.desc}
            </p>

            <motion.h2
            initial={{scale:0}}
            whileInView={{scale:1}}
            transition={{type:"spring",stiffness:120}}
            className="text-4xl font-bold mb-1"
            >
            {plan.price}
            </motion.h2>

            <p className="text-gray-400 text-sm mb-6">
            PER MONTH
            </p>

            <ul className="space-y-3 mb-8">

            {plan.features.map((item,index)=>(

            <li key={index} className="flex gap-3 text-sm text-gray-600">

            <FaCheckCircle className="text-fuchsia-600 mt-1" />

            {item}

            </li>

            ))}

            </ul>

            <button className={`w-full py-3 rounded-full text-sm font-medium
            ${plan.popular?
            "bg-fuchsia-600 text-white hover:bg-fuchsia-700":
            "border border-fuchsia-600 text-fuchsia-600 hover:bg-fuchsia-600 hover:text-white"}
            transition`}>
            GET STARTED NOW
            </button>

            </motion.div>

            ))}

            </div>

            </div>

     </section>


        </section>      


    </div>
  )
}

export default Ppc