import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Menu } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/icons/logo.png";
import devImg from "../assets/images/uiux.gif";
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
  image: devImg,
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
      icon: <FileText size={18} />,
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
    image: devImg,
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
        icon: <Code size={18} />,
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
  image: devImg,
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
}

];

  return (
    <>
      {/* NAVBAR */}
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="fixed top-4 left-1/2 -translate-x-1/2
        w-[94%] max-w-7xl z-50 rounded-2xl
        backdrop-blur-xl bg-white/10
        border border-white/20
        shadow-[0_8px_32px_rgba(0,0,0,0.2)]
        px-4 md:px-6 py-3"
      >
        <div className="flex justify-between items-center">

          <Link to="/">
          <img src={logo} className="h-8 md:h-10" />
          </Link> 

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex gap-8 text-black relative">

            {menu.map((item, i) => (
              <div
                key={i}
                onMouseEnter={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                className="relative cursor-pointer"
              >
                <span className="hover:text-purple-400">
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
      bg-[#020617]/95 backdrop-blur-xl
      border border-white/10
      rounded-3xl shadow-2xl
      overflow-hidden"
    >
      <div className="flex">

        {/* 🔵 LEFT IMAGE PANEL */}
        <div className="w-[40%] relative hidden md:block">
          <img
            src={item.image}
            alt=""
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/50 p-6 flex flex-col justify-end">
            <h3 className="text-white text-lg font-semibold">
              {item.title}
            </h3>
            <p className="text-sm text-gray-300 mt-1">
              {item.description}
            </p>
          </div>
        </div>

        {/* 🟣 RIGHT OPTIONS PANEL */}
        <div className="w-full md:w-[60%] p-6 space-y-2">

          {item.links.map((sub, idx) => (
            <Link
              key={idx}
              to={sub.path}
              className="
              flex items-center gap-4
              px-4 py-3
              rounded-xl
              hover:bg-purple-500/10
              transition-all
              group"
            >

              <div className="
              w-10 h-10 flex items-center justify-center
              rounded-lg
              bg-purple-500/10
              group-hover:bg-purple-500/20
              text-purple-400">
                {sub.icon}
              </div>

              <div className="flex flex-col">
                <span className="
                text-gray-200
                group-hover:text-purple-400">
                  {sub.name}
                </span>
                <span className="text-xs text-gray-500">
                  {sub.desc}
                </span>
              </div>

            </Link>
          ))}

        </div>

      </div>
    </motion.div>
  )}
</AnimatePresence>


              </div>
            ))}

            {/* NO DROPDOWN LINKS */}
            <Link to="/design" className="hover:text-purple-400">
              DESIGN
            </Link>

            <Link to="/portfolio" className="hover:text-purple-400">
              PORTFOLIO
            </Link>

            <Link to="/contactus" className="hover:text-purple-400">
              CONTACT
            </Link>

          </nav>

          {/* RIGHT ICONS */}
          <div className="flex items-center gap-4 text-white">

            <Search
              className="cursor-pointer"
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
            bg-[#020617] z-100 p-6 overflow-y-auto"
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
                          className="block text-gray-400 py-2"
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
              className="bg-[#020617] w-[90%] max-w-xl
              p-4 rounded-xl border border-white/10"
            >
              <div className="flex items-center gap-3">

                <input
                  autoFocus
                  placeholder="Search services..."
                  className="bg-transparent outline-none w-full text-white"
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



