import React, { useState } from "react";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    question: "What is the process for app development?",
    answer:
      "The app development process starts with understanding your idea, followed by planning, design, development, testing, and finally deployment.",
  },
  {
    question:
      "What Are the Different Types of Apps which Mobulous Can Develop?",
    answer:
      "We develop native apps, hybrid apps, web apps, enterprise apps, and on-demand solutions for various industries.",
  },
  {
    question:
      "Do you sign a Non-disclosure Agreement with the clients to protect their ideas?",
    answer:
      "Yes, we strictly sign NDAs to ensure complete confidentiality and protection of client ideas and intellectual property.",
  },
  {
    question: "What platforms do you develop apps for?",
    answer:
      "We develop apps for Android, iOS, Web, and cross-platform solutions using modern frameworks.",
  },
  {
    question: "What is the typical mobile app development process?",
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Idea and Conceptualization</li>
        <li>Strategy and Planning</li>
        <li>UI/UX Design</li>
        <li>Development</li>
        <li>Testing</li>
        <li>Launch & Maintenance</li>
      </ul>
    ),
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-fuchsia-100">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold font-serif">
          Frequently Asked <span className="text-fuchsia-800">Questions</span>
        </h2>
      </div>

      {/* FAQ List */}
      <div className="max-w-7xl mx-auto px-4 space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white shadow-sm rounded-4xl overflow-hidden transition-all"
          >
            {/* Question */}
            <button
              onClick={() => toggleFaq(index)}
              className="w-full flex items-center justify-between px-6 py-5 text-left"
            >
              <span className="font-semibold text-gray-900">
                {faq.question}
              </span>
              {openIndex === index ? (
                <X className="w-8 h-8 text-white bg-fuchsia-800 rounded-4xl" />
              ) : (
                <Plus className="w-8 h-8 text-white bg-fuchsia-800 rounded-4xl" />
              )}
            </button>

            {/* Curved thin line */}
            <div className="h-px bg-linear-to-r from-transparent via-gray-300 to-transparent" />

            {/* Answer */}
            <div
              className={`px-6 overflow-hidden transition-all duration-300 ${
                openIndex === index ? "max-h-96 py-4" : "max-h-0"
              }`}
            >
              <div className="text-gray-700 text-sm leading-relaxed">
                {faq.answer}
              </div>
            </div>

            {/* Bottom curved thin line */}
            {openIndex === index && (
              <div className="h-px bg-linear-to-r from-transparent via-gray-300 to-transparent" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
