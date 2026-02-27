"use client";
import { motion } from "framer-motion";
import { MapPin, Briefcase, IndianRupee } from "lucide-react";

const jobs = [
  {
    dept: "Design",
    title: "UI/UX Designer",
    type: "Full-time",
    salary: "50,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    desc: "Seeking a UI/UX Designer with 2+ years of experience in user-centered design for mobile and web interfaces."
  },
  {
    dept: "Software Developer",
    title: "Frontend Developer",
    type: "Full-time",
    salary: "80,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    desc: "Hiring a Frontend Developer skilled in React, TypeScript, and Tailwind CSS."
  },
  {
    dept: "SEO",
    title: "SEO Executive",
    type: "Full-time",
    salary: "40,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    desc: "Looking for an SEO Executive with hands-on experience in keyword research and Google Analytics."
  },
  {
    dept: "SEO",
    title: "Google & Meta Ads Manager",
    type: "Full-time",
    salary: "40,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    desc: "Searching for an expert in Google and Meta ad platforms."
  },
  {
    dept: "eCommerce",
    title: "eCommerce Account Executive",
    type: "Full-time",
    salary: "95,000",
    mode: "On-Site",
    location: "Jaipur, Rajasthan",
    desc: "Manage online storefronts on Amazon, Flipkart etc."
  }
];

const Career = () => {
  return (

   <div>

     <section className="py-28 px-6 relative overflow-hidden bg-linear-to-r from-blue-600 via-indigo-600 to-blue-800 text-white">

      {/* Glow */}
      <div className="absolute w-150 h-150 
      bg-white/10 blur-[200px] rounded-full 
      right-0 top-0"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">

        {/* LEFT CONTENT */}
        <motion.div
        initial={{ opacity:0, x:-60 }}
        whileInView={{ opacity:1, x:0 }}
        transition={{ duration:0.7 }}
        >

          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Latest Job Openings <br/>
            Apptus is Hiring!
          </h2>

          <p className="text-lg text-blue-100 mb-8">
            Looking for a workplace where your skills make a real difference?
            Be part of a team that values innovation, growth and meaningful work.
          </p>

          <button className="px-8 py-4 rounded-full bg-white text-indigo-700 font-semibold shadow-xl hover:scale-105 transition">
            Contact Us
          </button>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
        initial={{ opacity:0, x:60 }}
        whileInView={{ opacity:1, x:0 }}
        transition={{ duration:0.7 }}
        className="flex justify-center"
        >

          <img
          src="/career-banner.png"
          alt="career"
          className="w-full max-w-md drop-shadow-2xl"
          />

        </motion.div>

      </div>

    </section>




    <section className="py-24 px-6 bg-[#020617] min-h-screen text-white">

      <div className="max-w-7xl mx-auto">

        {/* HEADING */}
        <h2 className="text-5xl font-extrabold mb-4">
          Join Our Team
        </h2>
        <p className="text-gray-400 mb-12">
          Explore opportunities and grow your career with us.
        </p>

        {/* FILTERS */}
        <div className="grid md:grid-cols-3 gap-4 mb-16">
          <select className="bg-white/10 border border-white/20 px-4 py-3 rounded-xl">
            <option>Select Location</option>
            <option>Jaipur</option>
          </select>

          <select className="bg-white/10 border border-white/20 px-4 py-3 rounded-xl">
            <option>Select Designation</option>
            <option>Developer</option>
            <option>SEO</option>
            <option>Design</option>
          </select>

          <select className="bg-white/10 border border-white/20 px-4 py-3 rounded-xl">
            <option>Select Role Type</option>
            <option>Full-time</option>
          </select>
        </div>

        {/* JOB CARDS */}
        <div className="grid md:grid-cols-2 gap-8">

          {jobs.map((job, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -8 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl"
            >
              <span className="text-xs bg-indigo-600 px-3 py-1 rounded-full">
                {job.dept}
              </span>

              <h3 className="text-2xl font-semibold mt-4 mb-2">
                {job.title}
              </h3>

              <p className="text-gray-400 text-sm mb-5">
                {job.desc}
              </p>

              <div className="flex flex-wrap gap-4 text-sm mb-6">

                <div className="flex items-center gap-2">
                  <Briefcase size={16}/> {job.type}
                </div>

                <div className="flex items-center gap-2">
                  <IndianRupee size={16}/> {job.salary}
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={16}/> {job.location}
                </div>

              </div>

              <button className="px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 transition">
                Apply Now
              </button>

            </motion.div>
          ))}

        </div>

      </div>
    </section>


   </div>



    
  )
}

export default Career;