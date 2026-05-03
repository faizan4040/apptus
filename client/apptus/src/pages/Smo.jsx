import { motion } from "framer-motion";
import seo from "../assets/images/seo.jpg";
import { FaArrowRight, } from "react-icons/fa";
import SeoProgressSection from './SeoProgressSection';
import Social_Media from '../assets/images/Social_Media.jpg';
import {
  FaBoxOpen,
  FaShareAlt,
  FaBullhorn,
  FaLaptopCode,
  FaUsers,
  FaRocket
} from "react-icons/fa"
import SmoPricingSection from './SmoPricingSection';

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
    title:"Product Management",
    desc:"We streamline your product's online journey handling strategy, positioning and performance monitoring to ensure offerings resonate with the right audience."
  },
  {
    icon:<FaShareAlt />,
    title:"Social Media Marketing",
    desc:"We create engaging content, manage your profiles and grow your community across Facebook, Instagram, LinkedIn and more."
  },
  {
    icon:<FaBullhorn />,
    title:"Advertise Marketing",
    desc:"Our targeted ad strategies across Google Ads, Facebook and LinkedIn ensure your brand reaches potential customers."
  },
  {
    icon:<FaLaptopCode />,
    title:"Digital Marketing",
    desc:"We offer SEO, content marketing, email marketing and paid campaigns that increase brand awareness."
  },
  {
    icon:<FaUsers />,
    title:"Online Collaboration",
    desc:"We help brands collaborate with influencers, partners and communities for greater reach and engagement."
  },
  {
    icon:<FaRocket />,
    title:"Platform Boosting",
    desc:"We optimize profiles and enhance engagement to increase followers, visibility and brand trust."
  }
]


const Smo = () => {
  return (
    <div className="py-32">
     <section className="sticky top-0 z-10 h-screen flex items-center bg-[#f7f8fa] px-2 md:px-6">
    
            {/* HERO FLOATING WRAPPER */}
            <div className="relative w-full h-[92vh] max-w-412.5 mx-auto rounded-[60px] overflow-hidden shadow-[0px_40px_80px_rgba(0,0,0,0.25)]">
    
                {/* BG IMAGE */}
                <img
                src={Social_Media}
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
                    Social Media <br /> Optimization
                    </motion.h1>
    
                    <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-white/80 text-lg mb-8 max-w-lg"
                    >
                    Looking to amplify your brand’s presence online? 
                    At The Best Social Media kodavvy Technologies,
                     we specialize in turning your social media platforms 
                     into powerful marketing tools that drive engagement,
                      increase visibility, and boost conversions.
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
                Making Your Social Media Profiles Desirable
                </h2>
    
                <p className="text-gray-600 mb-6 max-w-md">
                At kodavvy Technologies, we transform ordinary
                social media profiles into irresistible digital 
                experiences. Our team focuses on creating visually 
                stunning, engaging, and strategically optimized
                profiles that capture attention and leave a lasting impression.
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
                src={Social_Media}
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
        className="w-full h-[420px] object-cover"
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
        Engaging More,<br/>Refreshing Result
    </h2>

    <p className="text-gray-500">
        At kodavvy Technologies, we believe that social media is more than 
        just posting content. It's about building meaningful connections 
        and delivering refreshing results that actually drive growth 
        and long-term business impact.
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
        <li>✔ Deliver innovative and engaging strategies</li>
        <li>✔ Help brands connect audiences</li>
        <li>✔ Drive measurable results</li>
        <li>✔ Lead to sustainable growth</li>
        <li>✔ Empower businesses</li>
        <li>✔ Build a strong online presence</li>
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
        <li>✔ To set new standards in digital engagement</li>
        <li>✔ Create powerful brand storytelling</li>
        <li>✔ Deliver positive digital experiences</li>
        <li>✔ Inspire meaningful connections</li>
        <li>✔ Drive consistent success</li>
    </ul>
    </motion.div>

</div>

</div>

        </section>

    
    
        <section className='py-28 '>
        <SeoProgressSection/>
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
            kodavvy SMO SERVICES
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Services of kodavvy SMO
          </h2>

          <p className="text-gray-500 max-w-3xl mx-auto">
            We offer services designed to amplify your brand presence,
            boost engagement and deliver measurable success across
            digital platforms.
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


      <SmoPricingSection/>


        </section>      


    </div>
  )
}

export default Smo