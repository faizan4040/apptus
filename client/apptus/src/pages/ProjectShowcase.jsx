import { useState } from "react";
import portfolio from "../assets/images/portfolio.jpg";  
import portfolio_2 from "../assets/images/portfolio_2.jpg";
import portfolio_3 from "../assets/images/portfolio_3.jpg";

const topTabs = ["All", "Web App", "Mobile App", "AI", "E-commerce"];

const projects = [
  {
    id: 1,
    title: "AI Resume Coach",
    category: "AI",
   image: portfolio,
  },
  {
    id: 2,
    title: "Smart E-commerce System",
    category: "E-commerce",
    image: portfolio_2,
  },
  {
    id: 3,
    title: "Healthcare Dashboard",
    category: "Web App",
    image: portfolio_3,
  },
  {
    id: 4,
    title: "Travel Booking Platform",
    category: "Mobile App",
    image: portfolio_2,
  },
  {
    id: 5,
    title: "Restaurant Management",
    category: "Web App",
    image: portfolio,
  },
];

export default function ProjectShowcase() {

  const [activeTab, setActiveTab] = useState("All");

  const filteredProjects =
    activeTab === "All"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  return (
    <section className="py-28 bg-[#f7f8fa] overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        {/* CATEGORY PILLS */}
        <div className="flex flex-wrap justify-center gap-3 mb-14">
          {topTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all backdrop-blur-lg border ${
                activeTab === tab
                  ? "bg-fuchsia-700 text-white shadow-lg scale-105"
                  : "bg-white/40 border-gray-200 text-gray-700 hover:scale-105"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* FEATURED PROJECT */}
        {filteredProjects[0] && (
          <div className="relative mb-20 group rounded-[40px] overflow-hidden shadow-2xl">

            <img
              src={filteredProjects[0].image}
              className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-700"
              alt=""
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

            <div className="absolute bottom-10 left-10">
              <p className="text-gray-300 text-xs uppercase tracking-widest mb-2">
                {filteredProjects[0].category}
              </p>
              <h2 className="text-white text-4xl font-bold mb-3">
                {filteredProjects[0].title}
              </h2>
              <button className="bg-white text-black px-6 py-2 rounded-full text-sm">
                View Case Study
              </button>
            </div>

          </div>
        )}

        {/* HORIZONTAL PROJECT RAIL */}
        <div className="flex gap-8 overflow-x-auto pb-6 no-scrollbar">

          {filteredProjects.slice(1).map((project) => (

            <div
              key={project.id}
              className="min-w-[280px] group rounded-3xl
              backdrop-blur-xl bg-white/40 border border-gray-200
              shadow-lg hover:shadow-2xl transition duration-500
              hover:-translate-y-3"
            >

              <div className="relative h-56 overflow-hidden rounded-t-3xl">
                <img
                  src={project.image}
                  className="w-full h-full object-cover
                  group-hover:scale-110 transition duration-700"
                  alt=""
                />
              </div>

              <div className="p-5">
                <p className="text-xs text-gray-400 mb-1 uppercase">
                  {project.category}
                </p>
                <h3 className="font-semibold text-gray-800 text-lg">
                  {project.title}
                </h3>
              </div>

            </div>

          ))}

        </div>

      </div>

      {/* HIDE SCROLLBAR */}
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            scrollbar-width: none;
          }
        `}
      </style>

    </section>
  );
}
