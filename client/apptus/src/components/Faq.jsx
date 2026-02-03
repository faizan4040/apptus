import React, { useState } from "react";
import { Plus, X } from "lucide-react";

const faqs = [
  {
    question: "What is the process for app development?",
    answer:
      "The app development process starts with understanding your idea, followed by planning, design, development, testing, and finally deployment.",
  },
  {
    question: "What Are the Different Types of Apps which Mobulous Can Develop?",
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
    <section className="py-12 sm:py-16 lg:py-20 bg-fuchsia-100">
      <div className="text-center mb-10 px-4">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-serif">
          Frequently Asked <span className="text-fuchsia-800">Questions</span>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-4">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white shadow rounded-2xl overflow-hidden transition-all"
          >
            <button
              onClick={() => toggleFaq(index)}
              className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-4 sm:py-5"
            >
              <span className="font-semibold text-gray-900 text-sm sm:text-base lg:text-lg">
                {faq.question}
              </span>

              <span className="flex items-center justify-center rounded-full bg-fuchsia-800 
                p-1 sm:p-1.5 md:p-2 lg:p-2.5 transition-transform duration-200">
                {openIndex === index ? (
                  <X className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-white" />
                ) : (
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 text-white" />
                )}
              </span>
            </button>

            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />

            <div
              className={`px-4 sm:px-6 overflow-hidden transition-all duration-300 ${
                openIndex === index ? "max-h-96 py-3 sm:py-4" : "max-h-0"
              }`}
            >
              <div className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {faq.answer}
              </div>
            </div>

            {openIndex === index && (
              <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Faq;
