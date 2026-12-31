import { motion } from "framer-motion";
import axios from "axios";
import { useState } from "react";
import {
  FaRobot,
  FaBrain,
  FaChartLine,
  FaUserTie,
  FaCloud,
  FaCode
} from "react-icons/fa";

export default function AIProjectsPage() {
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!prompt) return;

    try {
      setLoading(true);
      const res = await axios.post(
        "http://localhost:5000/api/genai",
        { prompt }
      );

      setResponse(res.data.response);
    } catch (err) {
      console.log(err);
      setResponse("AI server not responding or quota exceeded.");
    } finally {
      setLoading(false);
    }
  };

  const projects = [
    {
      icon: FaUserTie,
      title: "AI Resume Optimizer",
      desc: "GenAI powered ATS resume scoring & optimization."
    },
    {
      icon: FaBrain,
      title: "Predictive Health AI",
      desc: "ML based pregnancy & risk prediction engine."
    },
    {
      icon: FaChartLine,
      title: "Sales Forecast Intelligence",
      desc: "Demand prediction using time-series ML."
    },
    {
      icon: FaRobot,
      title: "Conversational AI Bot",
      desc: "Custom enterprise chatbot using GenAI API."
    }
  ];

  const technologies = [
    "OpenAI API",
    "Google Gemini",
    "TensorFlow",
    "LangChain",
    "Vector Databases",
    "Node.js",
    "React",
    "Cloud AI"
  ];

  return (
    <div className="bg-[#020617] text-white min-h-screen overflow-x-hidden">

      {/* HERO SECTION */}
      <section className="relative py-32 px-6 text-center">

        <div className="absolute w-[600px] h-[600px] 
        bg-indigo-600/20 blur-[200px] 
        rounded-full top-0 left-1/2 -translate-x-1/2"></div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold mb-6"
        >
          AI Solutions & Generative Intelligence
        </motion.h1>

        <p className="text-gray-400 max-w-2xl mx-auto">
          Building scalable AI systems, LLM applications, automation pipelines,
          and enterprise-grade GenAI solutions.
        </p>

      </section>

      {/* TECH STACK */}
      <section className="py-16 border-y border-white/10">

        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-6">
          {technologies.map((tech, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className="px-6 py-3 bg-white/5 
              border border-white/10 rounded-full text-sm"
            >
              {tech}
            </motion.div>
          ))}
        </div>

      </section>

      {/* PROJECTS GRID */}
      <section className="py-24 px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          AI Powered Projects
        </h2>

        <div className="max-w-6xl mx-auto grid 
        md:grid-cols-2 lg:grid-cols-4 gap-10">

          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-white/5 backdrop-blur-xl 
                border border-white/10 rounded-2xl 
                p-8 text-center cursor-pointer"
              >
                <Icon size={40} className="mx-auto mb-4 text-indigo-400" />
                <h3 className="font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 text-sm">{project.desc}</p>
              </motion.div>
            );
          })}

        </div>

      </section>

      {/* LIVE GEN AI DEMO */}
      <section className="py-32 px-6 bg-[#0f172a]">

        <h2 className="text-4xl font-bold text-center mb-12">
          Live Generative AI Demo
        </h2>

        <div className="max-w-3xl mx-auto">

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask AI something..."
            className="w-full p-6 rounded-2xl 
            bg-white/5 border border-white/10 
            focus:outline-none mb-6"
            rows={4}
          />

          <button
            onClick={handleGenerate}
            className="px-8 py-4 bg-indigo-600 
            hover:bg-indigo-700 transition rounded-xl"
          >
            {loading ? "Generating..." : "Run AI Model"}
          </button>

          {response && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-10 p-6 bg-white/5 
              border border-white/10 rounded-2xl"
            >
              <p className="text-gray-300 whitespace-pre-line">
                {response}
              </p>
            </motion.div>
          )}

        </div>

      </section>

      {/* FOOTER CTA */}
      <section className="py-20 text-center">

        <FaCloud size={50} className="mx-auto mb-6 text-indigo-400" />

        <h3 className="text-3xl font-bold mb-4">
          Ready to Build AI Solutions?
        </h3>

        <p className="text-gray-400 mb-6">
          From LLM applications to ML automation pipelines.
        </p>

        <button className="px-8 py-4 bg-indigo-600 
        hover:bg-indigo-700 rounded-xl transition">
          Hire AI Developer
        </button>

      </section>

    </div>
  );
}