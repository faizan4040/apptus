"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Workflow from "../assets/images/Workflow.png";
import { FiPlus } from "react-icons/fi";

const faqs = [
  {
    question: "What is Search Engine Marketing (SEM), and how can it benefit my business?",
    answer:
      "Search Engine Marketing (SEM) is a powerful digital advertising strategy that promotes your website through paid search ads on platforms like Google Ads and Bing Ads.",
  },
  {
    question: "How does kodavvy Technologies optimize Google Ads campaigns for maximum ROI?",
    answer:
      "We use advanced keyword research, compelling ad copy, bid management, and A/B testing to improve CTR and conversion rates.",
  },
  {
    question: "What’s the difference between SEO and SEM, and do I need both?",
    answer:
      "SEO builds long-term authority while SEM drives instant traffic. Both strategies complement each other.",
  },
  {
    question: "How much does it cost to run a successful SEM campaign with kodavvy?",
    answer:
      "Costs depend on industry, audience and campaign goals. We offer customized SEM packages tailored to your budget.",
  },
];

export default function SemFaqSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section className="py-32 bg-[#f7f8fa] relative overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 right-0 w-125 h-125 bg-[#0f9d58] opacity-10 blur-[150px] rounded-full"></div>

      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center relative z-10">

        {/* LEFT IMAGE */}
        <motion.img
          src={Workflow}
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="rounded-[40px] shadow-2xl w-full"
        />

        {/* FAQ RIGHT */}
        <div>
          <h4 className="text-[#0f9d58] font-semibold mb-2 uppercase tracking-wider">
            General Questions
          </h4>

          <h2 className="text-4xl font-bold mb-10">
            Frequently Asked Questions
          </h2>

          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              layout
              className={`mb-4 rounded-2xl backdrop-blur-lg transition duration-500
              ${activeIndex === index
                  ? "bg-white shadow-xl"
                  : "bg-white/60 hover:bg-white hover:shadow-lg"}
              `}
            >
              <button
                onClick={() =>
                  setActiveIndex(activeIndex === index ? null : index)
                }
                className="w-full flex justify-between items-center p-6 text-left"
              >
                <span className="font-semibold text-lg">
                  {faq.question}
                </span>

                {/* ROTATING ICON */}
                <motion.div
                  animate={{ rotate: activeIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-[#0f9d58]/10"
                >
                  <FiPlus className="text-[#0f9d58]" />
                </motion.div>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-6 text-gray-600 leading-relaxed"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
