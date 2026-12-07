import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Menu, ArrowDown, ShoppingBagIcon } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/icons/logo.png";
import devImg from "../assets/images/uiux.gif";
import company from "../assets/images/company.gif";
import development from "../assets/images/development.gif";
import marketing from "../assets/images/marketing.gif";
import { Code, Smartphone, Globe, Cpu } from "lucide-react";
import {
  BarChart3,
  Megaphone,
  MousePointerClick,
  Radio,
  MessageSquare,
  FileText,
  Briefcase,
  Users,
} from "lucide-react";



export default function Header() {

  const [active, setActive] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mobileDrop, setMobileDrop] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);

  const menu = [
    {
  title: "INSIGHTS",
  image: company,
  description: "Know more about our company",
  links: [
    {
      name: "About Us",
      path: "/about",
      icon: <Users size={18} />,
      desc: "Company overview",
    },
    {
      name: "Blogs",
      path: "/blogs",
      icon: <FileText size={18} />,
      desc: "Latest tech updates",
    },
    {
      name: "Brochure",
      path: "/brochure",
      icon: <ArrowDown size={18} />,
      desc: "Download company profile",
    },
    {
      name: "Career",
      path: "/career",
      icon: <Briefcase size={18} />,
      desc: "Join our team",
    },
  ],
},

  {
    title: "Development",
    image: development,
    description: "Build scalable software & AI powered apps",
    links: [
      {
        name: "Web Apps",
        path: "/web",
        icon: <Globe size={18} />,
        desc: "Responsive modern websites",
      },
      {
        name: "Mobile Apps",
        path: "/mobile",
        icon: <Smartphone size={18} />,
        desc: "Android & iOS apps",
      },
      {
        name: "E-commerce Development",
        path: "/ecommerce",
        icon: <ShoppingBagIcon size={18} />,
        desc: "Online store solutions",
      },
      {
        name: "Software Development",
        path: "/software",
        icon: <Code size={18} />,
        desc: "Enterprise grade solutions",
      },
      {
        name: "AI Solutions",
        path: "/ai-solution",
        icon: <Cpu size={18} />,
        desc: "Automation & ML tools",
      },
    ],
  },

  {
  title: "MARKETING",
  image: marketing,
  description: "Boost visibility & drive traffic growth",
  links: [
    {
      name: "SEO",
      path: "/seo",
      icon: <BarChart3 size={18} />,
      desc: "Search engine optimization",
    },
    {
      name: "SMO",
      path: "/smo",
      icon: <Megaphone size={18} />,
      desc: "Social media marketing",
    },
    {
      name: "PPC",
      path: "/ppc",
      icon: <MousePointerClick size={18} />,
      desc: "Paid ads campaigns",
    },
    {
      name: "Broadcasting",
      path: "/broadcasting",
      icon: <Radio size={18} />,
      desc: "Bulk messaging tools",
    },
    {
      name: "RCS Messaging",
      path: "/rcs",
      icon: <MessageSquare size={18} />,
      desc: "Rich communication services",
    },
  ],
},


// {
//   title: "DESIGN",
//   image: marketing,
//   description: "Boost visibility & drive traffic growth",
//   links: [
//     {
//       name: "SEO",
//       path: "/seo",
//       icon: <BarChart3 size={18} />,
//       desc: "Search engine optimization",
//     },
//     {
//       name: "SMO",
//       path: "/smo",
//       icon: <Megaphone size={18} />,
//       desc: "Social media marketing",
//     },
//     {
//       name: "PPC",
//       path: "/ppc",
//       icon: <MousePointerClick size={18} />,
//       desc: "Paid ads campaigns",
//     },
//     {
//       name: "Broadcasting",
//       path: "/broadcasting",
//       icon: <Radio size={18} />,
//       desc: "Bulk messaging tools",
//     },
//     {
//       name: "RCS Messaging",
//       path: "/rcs",
//       icon: <MessageSquare size={18} />,
//       desc: "Rich communication services",
//     },
//   ],
// }

];


const itemVariants = {
  rest: { scale: 1 },
  hover: {
    scale: 1.03,
    transition: { type: "spring", stiffness: 300, damping: 15 }
  }
};

const iconVariants = {
  rest: { rotate: 0, scale: 1 },
  hover: {
    rotate: 12,
    scale: 1.2,
    transition: { type: "spring", stiffness: 400 }
  }
};

const textVariants = {
  rest: { x: 0, opacity: 0.8 },
  hover: {
    x: 8,
    opacity: 1,
    transition: { delay: 0.05 }
  }
};


  return (
    <>
      {/* NAVBAR */}
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="fixed top-4 left-1/2 -translate-x-1/2
        w-[94%] max-w-7xl z-50 rounded-2xl
        backdrop-blur-xl bg-[#1A1D18]/85
        border border-[#B7F63B]/20
        shadow-[0_8px_32px_rgba(0,0,0,0.45)]
        px-4 md:px-6 py-3"
      >
        <div className="flex justify-between items-center">

          <Link to="/">
          <img src={logo} className="h-8 md:h-10" />
          </Link> 

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex gap-8 text-white relative">

            {menu.map((item, i) => (
              <div
                key={i}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="relative cursor-pointer"
              >
                <span className="hover:text-[#B7F63B] transition-colors">
                  {item.title}
                </span>

               <AnimatePresence>
            {active === i && (
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 25 }}
                transition={{ duration: 0.25 }}
                className="
                absolute left-1/2 -translate-x-1/2 top-16
                w-212.5 max-w-[95vw]
                bg-[#1A1D18]/95 backdrop-blur-xl
                border border-[#B7F63B]/15
                rounded-3xl shadow-2xl
                overflow-hidden"
              >
                <div className="flex">

                  {/* LEFT IMAGE PANEL */}
                  <div className="w-[40%] relative hidden md:block">
                    <img
                      src={item.image}
                      alt=""
                      className="h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/10 p-6 flex flex-col justify-end">
                      <h3 className="text-white text-lg font-semibold">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[#A3A3A3] mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/*  RIGHT OPTIONS PANEL */}
                  <div className="w-full md:w-[60%] p-6 space-y-3">
                  {item.links.map((sub, idx) => (
                    <motion.div
                      key={idx}
                      initial="rest"
                      whileHover="hover"
                      animate="rest"
                      variants={itemVariants}
                    >
                      <Link
                        to={sub.path}
                        className="relative flex items-center gap-4 px-4 py-3 rounded-xl overflow-hidden"
                      >

                        {/* Animated Background */}
                        <motion.div
                          className="absolute inset-0 bg-linear-to-r from-[#B7F63B]/0 via-[#B7F63B]/15 to-[#B7F63B]/0"
                          initial={{ x: "-100%" }}
                          variants={{
                            hover: { x: "100%", transition: { duration: 0.6 } }
                          }}
                        />

                        {/* ICON */}
                        <motion.div
                          variants={iconVariants}
                          className="relative z-10 w-10 h-10 flex items-center justify-center rounded-lg bg-[#B7F63B]/10 text-[#B7F63B] shadow-md"
                        >
                          {sub.icon}
                        </motion.div>

                        {/* TEXT */}
                        <div className="relative z-10 flex flex-col">
                          <motion.span
                            variants={textVariants}
                            className="text-white font-medium"
                          >
                            {sub.name}
                          </motion.span>

                          <motion.span
                            variants={textVariants}
                            className="text-xs text-[#A3A3A3]"
                          >
                            {sub.desc}
                          </motion.span>
                        </div>

                      </Link>
                    </motion.div>
                  ))}
                </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>


              </div>
            ))}

            {/* NO DROPDOWN LINKS */}
            <Link to="/design" className="hover:text-[#B7F63B] transition-colors">
              DESIGN
            </Link>

            <Link to="/portfolio" className="hover:text-[#B7F63B] transition-colors">
              PORTFOLIO
            </Link>

            <Link to="/contactus" className="hover:text-[#B7F63B] transition-colors">
              CONTACT
            </Link>

          </nav>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-4 text-white">

            <Search
              className="cursor-pointer hover:text-[#B7F63B] transition-colors"
              onClick={() => setSearchOpen(true)}
            />

            <Menu
              className="lg:hidden cursor-pointer"
              onClick={() => setMobileMenu(true)}
            />

          </div>

        </div>
      </motion.header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-0 right-0 w-[80%] h-full
            bg-[#080908] z-100 p-6 overflow-y-auto"
          >
            <X
              className="text-white mb-6 cursor-pointer"
              onClick={() => setMobileMenu(false)}
            />

            {menu.map((item, i) => (
              <div key={i} className="mb-4">

                <div
                  className="text-white text-lg cursor-pointer"
                  onClick={() =>
                    setMobileDrop(mobileDrop === i ? null : i)
                  }
                >
                  {item.title}
                </div>

                <AnimatePresence>
                  {mobileDrop === i && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: "auto" }}
                      exit={{ height: 0 }}
                      className="pl-4"
                    >
                      {item.links.map((sub, idx) => (
                        <Link
                          key={idx}
                          to={sub.path}
                          className="block text-[#A3A3A3] hover:text-[#B7F63B] py-2"
                          onClick={() => setMobileMenu(false)}
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            ))}

            <Link to="/design" className="block text-white py-2">
              DESIGN
            </Link>
            <Link to="/portfolio" className="block text-white py-2">
              PORTFOLIO
            </Link>
            <Link to="/contact" className="block text-white py-2">
              CONTACT
            </Link>

          </motion.div>
        )}
      </AnimatePresence>

      {/* SEARCH MODAL */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60
            flex items-start justify-center pt-40 z-100"
          >
            <motion.div
              initial={{ y: -80 }}
              animate={{ y: 0 }}
              exit={{ y: -80 }}
              className="bg-[#1A1D18] w-[90%] max-w-xl
              p-4 rounded-xl border border-[#B7F63B]/20"
            >
              <div className="flex items-center gap-3">

                <input
                  autoFocus
                  placeholder="Search services..."
                  className="bg-transparent outline-none w-full text-white placeholder:text-[#A3A3A3]"
                />

                <X
                  className="text-white cursor-pointer"
                  onClick={() => setSearchOpen(false)}
                />

              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}