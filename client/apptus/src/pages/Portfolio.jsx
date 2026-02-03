import React, { useState } from "react";

const Portfolio = () => {
  // =================== STATE ===================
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

  // =================== PROJECTS ===================
  const projects = [
    {
      id: 1,
      title: "Fitness Tracking App",
      category: "Healthcare & Fitness",
      type: "App Development",
      image: "https://via.placeholder.com/600x400",
    },
    {
      id: 2,
      title: "Travel Booking Platform",
      category: "Tour & Travel",
      type: "Web Development",
      image: "https://via.placeholder.com/600x400",
    },
    {
      id: 3,
      title: "Online Learning System",
      category: "E-Learning",
      type: "Software Development",
      image: "https://via.placeholder.com/600x400",
    },
    {
      id: 4,
      title: "AI Resume Analyzer",
      category: "AI & ML",
      type: "Software Development",
      image: "https://via.placeholder.com/600x400",
    },
    {
      id: 5,
      title: "Restaurant Ordering App",
      category: "Food & Restaurant",
      type: "App Development",
      image: "https://via.placeholder.com/600x400",
    },
  ];

  // =================== FILTERED PROJECTS ===================
  const filteredProjects = projects.filter((project) => {
    const tabMatch = project.type === activeTab;
    const categoryMatch = activeCategory === "All" || project.category === activeCategory;
    return tabMatch && categoryMatch;
  });

  // =================== JSX ===================
  return (
    <div className="w-full">

      {/* ===================== 1. HERO SECTION ===================== */}
      <section className="bg-linear-to-r from-slate-900 to-slate-800 text-white py-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Portfolio</h1>
          <p className="max-w-3xl mx-auto text-gray-300">
            We design and develop world-class websites, mobile apps, and AI-powered solutions that solve real business problems.
          </p>
        </div>
      </section>

      {/* ===================== 2. FEATURE PROJECT ===================== */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          {/* Left - Image */}
          <div className="rounded-xl overflow-hidden shadow-lg">
            <img
              src="https://via.placeholder.com/800x500"
              alt="Featured Project"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right - Content */}
          <div>
            <h2 className="text-3xl font-bold mb-4">High-Impact Digital Solutions</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Apptus builds scalable software products for startups and enterprises. From mobile apps to AI systems, we focus on performance, design, and business results.
            </p>
            <button className="px-6 py-3 bg-fuchsia-800 text-white rounded-lg hover:bg-fuchsia-900 transition">
              View Case Study
            </button>
          </div>

        </div>
      </section>

      {/* ===================== 3. PORTFOLIO SHOWCASE ===================== */}
      <section className="py-28 bg-[#f7f8fa]">
        <div className="max-w-7xl mx-auto px-6">

          {/* TOP TABS */}
          <div className="flex justify-center gap-6 mb-16">
            {topTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2 text-sm font-semibold border-b-2 transition
                  ${
                    activeTab === tab
                      ? "border-slate-900 text-slate-900"
                      : "border-transparent text-slate-500 hover:text-slate-900"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-[260px_1fr] gap-12">

            {/* LEFT SIDE CATEGORIES */}
            <aside className="bg-white rounded-2xl shadow-sm p-6">
              <h4 className="text-sm font-semibold text-slate-400 uppercase mb-4">
                Categories
              </h4>
              <ul className="space-y-3">
                {sideCategories.map((cat) => (
                  <li
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer px-4 py-2 rounded-lg text-sm transition
                      ${
                        activeCategory === cat
                          ? "bg-slate-900 text-white"
                          : "text-slate-700 hover:bg-slate-100"
                      }`}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            </aside>

            {/* RIGHT CONTENT */}
            <div>
              {/* HEADING */}
              <div className="mb-12">
                <h2 className="text-4xl font-bold text-slate-900 mb-3">
                  {activeTab} Portfolio
                </h2>
                <p className="text-slate-600 max-w-2xl">
                  Explore our expertise in delivering enterprise-grade digital solutions across industries with measurable impact.
                </p>
              </div>

              {/* PROJECT GRID */}
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-10">
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition"
                  >
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
                      <div className="absolute bottom-5 left-5 right-5 opacity-0 group-hover:opacity-100 transition">
                        <p className="text-xs uppercase tracking-widest text-gray-300">
                          {project.category}
                        </p>
                        <h3 className="text-white font-semibold text-lg">{project.title}</h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <h3 className="font-semibold text-slate-900">{project.title}</h3>
                      <p className="text-sm text-slate-500">{project.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ===================== 4. CAREER CTA ===================== */}
      <section className="bg-fuchsia-800 text-white py-24">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Grow Your Career?</h2>
          <h3 className="text-xl font-semibold mb-4">Work With Us</h3>
          <p className="text-gray-200 mb-10">
            Look no further. Zectagon is where your journey begins! Join the No.1 software company in India and unlock endless opportunities to make an impact.
          </p>
          <button className="px-8 py-4 bg-white text-fuchsia-800 font-semibold rounded-lg hover:bg-gray-100 transition">
            Apply Job Now
          </button>
        </div>
      </section>

    </div>
  );
};

export default Portfolio;
