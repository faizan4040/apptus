import React, { useState } from "react";
import { Plus } from "lucide-react";

const faqs = [
  {
    question: "What is the process for app development?",
    answer:
      "The app development process starts with understanding your idea, followed by planning, design, development, testing, and finally deployment.",
  },
  {
    question: "What types of apps do you develop?",
    answer:
      "We develop native apps, hybrid apps, web apps, enterprise apps, and on-demand solutions tailored to business needs.",
  },
  {
    question: "Do you sign NDAs to protect client ideas?",
    answer:
      "Yes. We strictly sign Non-Disclosure Agreements to ensure full confidentiality and protection of intellectual property.",
  },
  {
    question: "Which platforms do you support?",
    answer:
      "Android, iOS, Web, and cross-platform apps using modern and scalable technologies.",
  },
  {
    question: "What is the typical app development lifecycle?",
    answer: (
      <ul className="list-disc pl-5 space-y-2">
        <li>Idea & Research</li>
        <li>Planning & Strategy</li>
        <li>UI/UX Design</li>
        <li>Development</li>
        <li>Testing & QA</li>
        <li>Launch & Maintenance</li>
      </ul>
    ),
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="relative py-20 bg-linear-to-br from-fuchsia-50 via-white to-fuchsia-100 overflow-hidden">
      {/* subtle background glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-fuchsia-300/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-fuchsia-400/20 rounded-full blur-3xl" />

      {/* Heading */}
      <div className="relative text-center mb-16 px-4">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900">
          Frequently Asked{" "}
          <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
            Questions
          </span>
        </h2>
        <p className="mt-5 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
          Everything you need to know before starting your project with us.
        </p>
      </div>

      {/* FAQ */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 space-y-5">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={index}
              className={`
                relative rounded-2xl overflow-hidden
                bg-white/80 backdrop-blur-xl
                border
                transition-all duration-300
                ${
                  isOpen
                    ? "border-fuchsia-500 shadow-2xl"
                    : "border-white/40 shadow-lg"
                }
              `}
            >
              {/* left accent bar */}
              <div
                className={`
                  absolute left-0 top-0 h-full w-1
                  bg-linear-to-b from-fuchsia-500 to-purple-600
                  transition-opacity duration-300
                  ${isOpen ? "opacity-100" : "opacity-30"}
                `}
              />

              {/* Question */}
              <button
                onClick={() =>
                  setOpenIndex(isOpen ? null : index)
                }
                className="relative w-full flex items-center justify-between gap-6 px-6 sm:px-8 py-6 text-left"
              >
                <span className="font-semibold text-gray-900 text-sm sm:text-base lg:text-lg leading-snug">
                  {faq.question}
                </span>

                <span
                  className={`
                    flex items-center justify-center
                    min-w-11 h-11
                    rounded-full
                    bg-linear-to-br from-fuchsia-700 to-purple-700
                    text-white
                    transition-all duration-300
                    ${
                      isOpen
                        ? "rotate-45 scale-110 shadow-lg"
                        : "rotate-0"
                    }
                  `}
                >
                  <Plus className="w-5 h-5 sm:w-6 sm:h-6" />
                </span>
              </button>

              {/* Answer */}
              <div
                className={`
                  px-6 sm:px-8
                  transition-all duration-300 ease-in-out
                  overflow-hidden
                  ${
                    isOpen
                      ? "max-h-125 opacity-100 translate-y-0 pb-6"
                      : "max-h-0 opacity-0 -translate-y-2"
                  }
                `}
              >
                <div className="text-gray-700 text-sm sm:text-base leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Faq;
