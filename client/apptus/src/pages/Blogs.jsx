import React from 'react'
import { motion } from "framer-motion";
import blogImg from "../assets/images/aboutus.png"; 
import Blog from './Blog';

const Blogs = () => {
  return (
    <div>

    <section className="py-32 px-6 
    bg-linear-to-br from-blue-100 via-indigo-200 to-blue-300 
    overflow-hidden">

      <div className="max-w-7xl mx-auto 
      grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <h4 className="text-indigo-700 uppercase 
          tracking-widest mb-4 font-semibold">
            Latest News & Blogs
          </h4>

          <h2 className="text-4xl md:text-5xl 
          font-extrabold text-gray-800 mb-6 leading-tight">
            Get Our Latest Insights & News to Stay Updated
          </h2>

          <p className="text-gray-700 text-lg leading-relaxed mb-8">
            Stay ahead in the tech world with Apptus latest insights 
            and industry news. Discover expert tips, AI trends, 
            and technology updates that empower your business 
            to grow faster in the digital age.
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-indigo-600 
            text-white rounded-full shadow-lg"
          >
            Explore Articles
          </motion.button>

        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >

          <div className="p-0.5 
          bg-linear-to-r from-indigo-500 via-purple-500 to-blue-500 
          rounded-3xl">

            <img
              src={blogImg}
              alt="AI Blog"
              className="rounded-3xl shadow-xl"
            />

          </div>

          {/* Glow */}
          <div className="absolute w-75 h-75 
          bg-indigo-400/30 blur-[140px] rounded-full 
          -bottom-10 right-10"></div>

        </motion.div>

      </div>

    </section>


     <Blog/>


    </div>
  )
}

export default Blogs