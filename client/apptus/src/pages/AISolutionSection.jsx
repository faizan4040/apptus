import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function AISolutionSection() {

  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleAI = async () => {

    if (!prompt) return;

    setLoading(true);

    try {

      const res = await axios.post(
        "http://localhost:5000/api/genai",
        { prompt }
      );

      setResponse(res.data.response);
      setLoading(false);

    } catch (err) {

      console.log(err);
      setLoading(false);

    }
  };

  const layers = [
    "AI Data Ingestion",
    "LLM Intelligence Layer",
    "GenAI Processing",
    "Prediction Engine",
    "Decision Automation",
    "Autonomous Output"
  ];

  const tech = [
    "GPT-4",
    "LangChain",
    "TensorFlow",
    "HuggingFace",
    "OpenAI API",
    "Vector DB",
    "RAG Pipeline",
    "ML Models"
  ];

  return (
    <section className="py-40 px-6 bg-[#020617] text-white relative overflow-hidden">

      <div className="absolute -top-75 left-1/2 -translate-x-1/2 
      w-250 h-250 bg-purple-600/10 blur-[200px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center text-5xl font-bold mb-28"
        >
          AI & Generative AI Development Solutions
        </motion.h2>

        {/* AI PIPELINE */}

        <div className="grid grid-cols-2 md:grid-cols-3 gap-10 mb-32">

          {layers.map((layer, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.08 }}
              className="p-0.5 rounded-2xl bg-linear-to-r 
              from-indigo-500 via-purple-500 to-pink-500"
            >
              <div className="bg-[#020617]/90 p-8 rounded-2xl backdrop-blur-xl h-40 flex items-center justify-center text-center">
                {layer}
              </div>
            </motion.div>
          ))}

        </div>

        {/* LIVE AI CONSOLE */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="p-0.5 rounded-3xl bg-gradient-to-r 
          from-indigo-500 via-purple-500 to-pink-500"
        >
          <div className="bg-[#020617]/90 rounded-3xl p-10 backdrop-blur-xl">

            <h3 className="text-2xl mb-6 text-indigo-400">
              Real-Time Generative AI Engine
            </h3>

            <textarea
              placeholder="Enter business problem..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full p-4 rounded-xl bg-white/5 border border-white/10 mb-4"
            />

            <button
              onClick={handleAI}
              className="px-6 py-2 bg-indigo-500 rounded-xl mb-6"
            >
              Run AI Model
            </button>

            {loading && <p>Processing AI Intelligence...</p>}

            {response && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="p-6 bg-white/5 rounded-xl text-sm text-gray-300"
              >
                {response}
              </motion.div>
            )}

          </div>
        </motion.div>

        {/* TECH STACK */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-32">

          {tech.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.1 }}
              className="p-4 bg-white/5 rounded-xl border border-white/10 text-center"
            >
              {t}
            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}