import { useState } from "react";
import { motion } from "framer-motion";

const blogData = [
  {
    title: "Python Development in the AI Era",
    date: "3 December 2025",
    read: "10 min Read",
    category: "Artificial Intelligence",
    author: "Admin",
    short:
      "Python development has transformed from a general purpose programming language into a strategic business enabler..."
  },
  {
    title: "Google RCS Messaging: The Future of Business Communication",
    date: "3 December 2025",
    read: "12 min Read",
    category: "Technology",
    author: "Admin",
    short:
      "Businesses are now shifting toward more interactive, intelligent, and branded communication channels..."
  },
  {
    title: "React vs CMS for SEO",
    date: "18 September 2025",
    read: "10 min Read",
    category: "SEO",
    author: "Admin",
    short:
      "Having a website that’s visually appealing but also search engine optimized is non-negotiable..."
  },
  {
    title: "How Next.js Powers Modern Web Apps",
    date: "15 September 2025",
    read: "12 min Read",
    category: "Web Development",
    author: "Admin",
    short:
      "Businesses need more than just a good-looking website they need a platform that is fast and intelligent..."
  },
];

const Blog = () => {

  const [visible, setVisible] = useState(3);
  const [search, setSearch] = useState("");

  const filtered = blogData.filter((b) =>
    b.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="py-32 px-6 bg-linear-to-br 
    from-blue-100 via-indigo-200 to-blue-300">

      <div className="max-w-7xl mx-auto 
      grid md:grid-cols-3 gap-12">

        {/* BLOG GRID */}
        <div className="md:col-span-2 space-y-8">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search blogs..."
            onChange={(e) => setSearch(e.target.value)}
            className="w-full p-3 rounded-xl border border-gray-300"
          />

          {/* CARDS */}
          {filtered.slice(0, visible).map((blog, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -6 }}
              className="p-6 bg-white rounded-2xl 
              shadow-xl border border-indigo-100"
            >

              <p className="text-sm text-indigo-600 mb-2">
                Published on {blog.date} • {blog.read}
              </p>

              <h3 className="text-xl font-bold mb-2">
                {blog.title}
              </h3>

              <p className="text-gray-600 mb-4">
                {blog.short}
              </p>

              <p className="text-sm text-gray-500">
                {blog.author}
              </p>

            </motion.div>
          ))}

          {/* LOAD MORE */}
          {visible < filtered.length && (
            <button
              onClick={() => setVisible(visible + 3)}
              className="px-6 py-2 bg-indigo-600 
              text-white rounded-xl"
            >
              Load More
            </button>
          )}

          {/* PAGINATION */}
          <div className="flex gap-3 mt-6">

            {[1, 2, 3].map((num) => (
              <button
                key={num}
                className="w-10 h-10 rounded-full 
                bg-white shadow"
              >
                {num}
              </button>
            ))}

          </div>

        </div>

        {/* SIDEBAR */}
        <div className="space-y-8">

          <div className="p-6 bg-white rounded-2xl shadow">

            <h4 className="font-bold mb-4">
              Categories
            </h4>

            <ul className="space-y-2 text-gray-600">
              <li>Technology</li>
              <li>SEO</li>
              <li>Web Development</li>
              <li>Digital Marketing</li>
              <li>Artificial Intelligence</li>
              <li>App Development</li>
            </ul>

          </div>

          <div className="p-6 bg-white rounded-2xl shadow">

            <h4 className="font-bold mb-4">
              Recent News
            </h4>

            {blogData.slice(0, 3).map((b, i) => (
              <p key={i} className="text-sm mb-3">
                {b.short}
              </p>
            ))}

          </div>

        </div>

      </div>

    </section>
  );
};

export default Blog;