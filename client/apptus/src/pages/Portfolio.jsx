import React, { useEffect, useState } from "react";
import portfolio from "../assets/images/portfolio.jpg";  
import portfolio_2 from "../assets/images/portfolio_2.jpg";
import portfolio_3 from "../assets/images/portfolio_3.jpg";
import reacts from "../assets/images/reacts.png";

// Dummy projects, replace with real images
const projectsData = [
  {
    id: 1,
    title: "Fitness Tracking App",
    category: "Healthcare & Fitness",
    type: "App Development",
    image: portfolio,
  },
  {
    id: 2,
    title: "Travel Booking Platform",
    category: "Tour & Travel",
    type: "Web Development",
    image: portfolio_2,
  },
  {
    id: 3,
    title: "Online Learning System",
    category: "E-Learning",
    type: "Software Development",
    image: portfolio_3,
  },
  {
    id: 4,
    title: "AI Resume Analyzer",
    category: "AI & ML",
    type: "Software Development",
    image: portfolio,
  },
  {
    id: 5,
    title: "Restaurant Ordering App",
    category: "Food & Restaurant",
    type: "App Development",
    image: portfolio_2,
  },
  {
    id: 6,
    title: "Restaurant Marketing App",
    category: "Marketing",
    type: "Marketing",
    image: portfolio_2,
  },
  {
    id: 7,
    title: "Restaurant Ordering App",
    category: "Food & Restaurant",
    type: "App Development",
    image: portfolio_2,
  },
  {
    id: 7,
    title: "Restaurant Ordering App",
    category: "Food & Restaurant",
    type: "App Development",
    image: portfolio_2,
  },
];

const Portfolio = () => {
  const topTabs = ["Web Development", "App Development", "Software Development", "Marketing"];
  const sideCategories = [
    "All",
    "Healthcare & Fitness",
    "Tour & Travel",
    "Gaming & Sports",
    "E-Learning",
    "Real Estate",
    "Social Networking",
    "Event & Tickets",
    "Food & Restaurant",
    "AI & ML",
  ];

  const [activeTab, setActiveTab] = useState("Web Development");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = projectsData.filter(
    (project) =>
      project.type === activeTab &&
      (activeCategory === "All" || project.category === activeCategory)
  );

const projects = [
  {
    title: "Project One",
    description: "High-Impact Digital Solutions",
    image: portfolio,
  },
  {
    title: "Project Two",
    description: "Cutting-Edge Mobile App",
    image: portfolio_2,
  },
  {
    title: "Project Three",
    description: "AI-Powered Enterprise System",
    image: portfolio_3,
  },
];


  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full">
      {/* HERO */}
    <section className="relative bg-linear-to-r from-slate-900 to-slate-800 text-white py-28 overflow-hidden">
      {/* Floating Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-fuchsia-600/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-blob animation-delay-2000" />

      <div className="relative max-w-7xl mx-auto px-6 text-center z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          Our{" "}
          <span className="bg-gradient-to-r from-fuchsia-500 to-purple-500 bg-clip-text text-transparent animate-gradient">
            Portfolio
          </span>
        </h1>
        <p className="max-w-3xl mx-auto text-gray-300 text-lg sm:text-xl mb-10">
          We design and develop world-class websites, mobile apps, and AI-powered solutions that drive business success.
        </p>

        {/* Buttons */}
        <div className="flex justify-center gap-6 flex-wrap">
          <button className="px-8 py-4 rounded-3xl bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:scale-105 transition-transform shadow-lg shadow-fuchsia-600/50 font-semibold">
            View Portfolio
          </button>
          <button className="px-8 py-4 rounded-3xl border border-white/30 hover:bg-white hover:text-black transition font-semibold">
            Contact Us
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce text-white">
        ↓
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes gradient {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background-size: 200% 200%;
            animation: gradient 6s ease infinite;
          }
          @keyframes blob {
            0%, 100% { transform: translate(0px,0px) scale(1); }
            33% { transform: translate(30px,-20px) scale(1.1); }
            66% { transform: translate(-20px,30px) scale(0.9); }
          }
          .animate-blob { animation: blob 8s infinite; }
          .animation-delay-2000 { animation-delay: 2s; }
        `}
      </style>
    </section>


      {/* FEATURED PROJECT */}
 <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

        {/* ===== SLIDER LEFT ===== */}
        <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl">
          <div
            className="flex transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="min-w-full relative group cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-96 object-cover rounded-2xl"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-fuchsia-800/60 via-purple-700/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                {/* Text */}
                <div className="absolute bottom-5 left-5 text-white opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="text-2xl font-bold mb-1">{project.title}</h3>
                  <p className="text-sm">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 flex gap-2">
            {projects.map((_, idx) => (
              <span
                key={idx}
                className={`w-3 h-3 rounded-full transition-colors duration-300 cursor-pointer ${
                  idx === currentIndex ? "bg-fuchsia-600" : "bg-white/50"
                }`}
                onClick={() => setCurrentIndex(idx)}
              ></span>
            ))}
          </div>
        </div>

        {/* ===== CONTENT RIGHT ===== */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4 font-serif text-slate-900">
            High-Impact Digital Solutions
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6 text-lg">
            Apptus builds scalable software products for startups and enterprises. From mobile apps to AI systems, we focus on performance, design, and business results.
          </p>

          {/* Animated Button */}
          <button className="relative overflow-hidden px-8 py-3 rounded-2xl bg-linear-to-r from-fuchsia-600 to-purple-600 font-semibold text-white shadow-lg group hover:scale-105 transition-transform duration-300">
            <span className="relative z-10">View Case Study</span>
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-30 transition-opacity rounded-2xl"></span>
          </button>
        </div>

      </div>
    </section>


      {/* PORTFOLIO SHOWCASE */}
      <section className="py-28 bg-[#f7f8fa]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Top Tabs */}
          <div className="flex justify-center gap-6 mb-16 flex-wrap">
            {topTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 text-sm font-semibold border-b-2 transition ${
                  activeTab === tab
                    ? "border-fuchsia-800 text-fuchsia-800"
                    : "border-transparent text-gray-500 hover:text-fuchsia-800"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-[260px_1fr] gap-12">
            {/* LEFT SIDE CATEGORIES */}
            <aside className="bg-white rounded-3xl shadow-md p-6 sticky top-28 h-max">
              <h4 className="text-sm font-semibold text-gray-400 uppercase mb-4">
                Categories
              </h4>
              <ul className="space-y-3">
                {sideCategories.map((cat) => (
                  <li
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer px-4 py-2 rounded-xl text-sm transition-all ${
                      activeCategory === cat
                        ? "bg-fuchsia-800 text-white shadow-lg"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </aside>

            {/* RIGHT CONTENT */}
            <div>
              {/* Heading */}
              <div className="mb-12">
                <h2 className="text-4xl font-extrabold mb-3 font-serif">
                  {activeTab} Portfolio
                </h2>
                <p className="text-gray-600 max-w-2xl">
                  Explore our expertise in delivering enterprise-grade digital solutions across industries with measurable impact.
                </p>
              </div>

              {/* Project Grid */}
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-10">
                {filteredProjects.length === 0 ? (
                  <p className="col-span-full text-gray-400 text-center">
                    No projects found in this category.
                  </p>
                ) : (
                  filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      className="group bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-transform duration-500 transform hover:-translate-y-2"
                    >
                      <div className="relative h-64 overflow-hidden">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 transition-all">
                          <p className="text-xs uppercase tracking-widest text-gray-300">
                            {project.category}
                          </p>
                          <h3 className="text-white font-semibold text-lg">{project.title}</h3>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-semibold text-gray-900">{project.title}</h3>
                        <p className="text-sm text-gray-500">{project.category}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-linear-to-r from-fuchsia-700 to-purple-700 text-white py-32 overflow-hidden">
  {/* Floating Blobs */}
  <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob"></div>
  <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-fuchsia-500/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

  {/* Floating Portfolio Images */}
  <div className="absolute top-10 left-1/10 w-40 h-40 rounded-xl overflow-hidden shadow-lg rotate-6 animate-floating">
    <img src={reacts} alt="Portfolio 1" className="w-full h-full object-cover" />
  </div>
  <div className="absolute bottom-20 right-1/6 w-44 h-44 rounded-xl overflow-hidden shadow-lg -rotate-12 animate-floating animation-delay-1000">
    <img src={reacts} alt="Portfolio 2" className="w-full h-full object-cover" />
  </div>
  <div className="absolute top-1/6 right-1/10 w-36 h-36 rounded-xl overflow-hidden shadow-lg rotate-12 animate-floating animation-delay-2000">
    <img src={reacts} alt="Portfolio 3" className="w-full h-full object-cover" />
  </div>

  <div className="relative max-w-5xl mx-auto px-6 text-center z-10">
    <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 font-serif drop-shadow-lg animate-text-glow">
      Interested in <span className="bg-linear-to-r from-purple-300 via-fuchsia-400 to-purple-300 bg-clip-text text-transparent">Working With Us?</span>
    </h2>
    <p className="text-lg sm:text-xl mb-10 max-w-2xl mx-auto text-gray-200">
      We build custom websites, apps, and software solutions that drive real results. Let's discuss your project and make it happen.
    </p>

    <div className="flex justify-center gap-6 flex-wrap">
      <button className="relative overflow-hidden px-10 py-4 rounded-3xl bg-linear-to-r from-white to-white/90 text-fuchsia-700 font-semibold shadow-lg hover:scale-105 transition-transform duration-300 group">
        <span className="relative z-10">Contact Us</span>
        <span className="absolute inset-0 bg-linear-to-tr from-fuchsia-500 via-purple-600 to-purple-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500 opacity-30 rounded-3xl"></span>
      </button>
      <button className="px-10 py-4 rounded-3xl border border-white/30 hover:bg-white hover:text-black transition font-semibold">
        View Portfolio
      </button>
    </div>
  </div>

  <style>
    {`
      @keyframes blob {
        0%,100% { transform: translate(0px,0px) scale(1); }
        33% { transform: translate(30px,-20px) scale(1.1); }
        66% { transform: translate(-20px,30px) scale(0.9); }
      }
      .animate-blob { animation: blob 8s infinite; }
      .animation-delay-2000 { animation-delay: 2s; }

      @keyframes textGlow {
        0%,100% { text-shadow: 0 0 10px rgba(255,255,255,0.3); }
        50% { text-shadow: 0 0 20px rgba(255,255,255,0.5); }
      }
      .animate-text-glow { animation: textGlow 2s infinite; }

      @keyframes floating {
        0%,100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      .animate-floating { animation: floating 6s ease-in-out infinite; }
      .animation-delay-1000 { animation-delay: 1s; }
      .animation-delay-2000 { animation-delay: 2s; }
    `}
  </style>
      </section>

    </div>
  );
};

export default Portfolio;
