
import React, { useState } from "react";
import { Plus, MessageCircleQuestion } from "lucide-react";
import { Link } from "react-router-dom";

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
    <section className="fq-section relative overflow-hidden py-24 sm:py-28">
      <style>{`
        .fq-section {
          background: #080908;
        }

        @keyframes fq-float {
          0%,100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        @keyframes fq-pulse {
          0%,100% { opacity: 1; }
          50% { opacity: .4; }
        }

        @media (prefers-reduced-motion: reduce) {
          .fq-anim { animation: none !important; }
          .fq-item, .fq-plus, .fq-body, .fq-btn {
            transition: none !important;
          }
        }

        .fq-chip {
          background: #1A1D18;
          border: 1px solid rgba(183,246,59,.25);
          border-radius: 9999px;
          box-shadow: 0 4px 20px rgba(183,246,59,.08);
          color: #B7F63B;
        }

        .fq-ball {
          background: radial-gradient(
            circle at 30% 26%,
            #d7ff83 0%,
            #B7F63B 55%,
            #719e1c 100%
          );
          border-radius: 9999px;
          color: #080908;
          box-shadow:
            0 8px 24px rgba(183,246,59,.22),
            inset -6px -6px 12px rgba(80,110,20,.25),
            inset 6px 6px 12px rgba(255,255,255,.35);
        }

        .fq-help {
          background: #1A1D18;
          border: 1px solid rgba(183,246,59,.15);
          border-radius: 36px;
          box-shadow: 0 15px 40px rgba(0,0,0,.3);
        }

        .fq-item {
          background: #1A1D18;
          border: 1px solid rgba(255,255,255,.07);
          border-radius: 32px;
          box-shadow: 0 10px 25px rgba(0,0,0,.22);
          transition: transform .35s ease, box-shadow .35s ease,
            border-color .35s ease;
        }

        .fq-item:hover {
          transform: translateY(-3px);
          border-color: rgba(183,246,59,.3);
        }

        .fq-item-open {
          transform: translateY(-3px);
          border-color: rgba(183,246,59,.5);
          box-shadow: 0 16px 36px rgba(183,246,59,.08);
        }

        .fq-num {
          background: #080908;
          border: 1px solid rgba(183,246,59,.2);
          border-radius: 9999px;
          color: #A3A3A3;
          transition: color .3s ease, background .3s ease;
        }

        .fq-item-open .fq-num {
          color: #080908;
          background: #B7F63B;
        }

        .fq-plus {
          background: #080908;
          border: 1px solid rgba(183,246,59,.2);
          border-radius: 9999px;
          color: #B7F63B;
          box-shadow: 0 4px 12px rgba(0,0,0,.3);
          transition: transform .35s ease, background .35s ease,
            color .35s ease, box-shadow .35s ease;
        }

        .fq-btn:hover .fq-plus {
          transform: scale(1.08);
        }

        .fq-plus-open {
          color: #080908;
          background: #B7F63B;
          border-color: #B7F63B;
          transform: rotate(45deg) scale(1.08);
          box-shadow: 0 5px 18px rgba(183,246,59,.25);
        }

        .fq-btn:hover .fq-plus-open {
          transform: rotate(45deg) scale(1.12);
        }

        .fq-body {
          display: grid;
          grid-template-rows: 0fr;
          opacity: 0;
          transition: grid-template-rows .4s ease, opacity .35s ease;
        }

        .fq-body-open {
          grid-template-rows: 1fr;
          opacity: 1;
        }

        .fq-body > div {
          overflow: hidden;
        }

        .fq-well {
          background: #080908;
          border: 1px solid rgba(255,255,255,.06);
          border-radius: 24px;
          color: #A3A3A3;
        }

        .fq-cta {
          color: #080908;
          background: #B7F63B;
          border: 1px solid #B7F63B;
          border-radius: 9999px;
          box-shadow: 0 8px 22px rgba(183,246,59,.2);
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .fq-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(183,246,59,.3);
        }

        .fq-cta:active {
          transform: translateY(2px);
          box-shadow: 0 3px 10px rgba(183,246,59,.2);
        }
      `}</style>

      {/* Background glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-[#B7F63B]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-[#B7F63B]/10 blur-[130px]" />

      {/* Floating balls */}
      <div
        aria-hidden
        className="fq-ball fq-anim pointer-events-none absolute right-[5%] top-16 hidden h-16 w-16 lg:block"
        style={{ animation: "fq-float 6s ease-in-out infinite" }}
      />

      <div
        aria-hidden
        className="fq-ball fq-anim pointer-events-none absolute bottom-16 left-[3%] hidden h-12 w-12 lg:block"
        style={{ animation: "fq-float 7.5s ease-in-out infinite reverse" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">

          {/* LEFT */}
          <div className="text-center lg:sticky lg:top-24 lg:col-span-5 lg:text-left">

            <span className="fq-chip inline-flex items-center gap-2.5 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em]">
              <span
                className="fq-ball fq-anim inline-block h-2.5 w-2.5"
                style={{
                  animation: "fq-pulse 1.8s ease-in-out infinite",
                  boxShadow: "none",
                }}
              />
              FAQ
            </span>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Frequently Asked{" "}
              <span className="bg-linear-to-r from-[#B7F63B] to-white bg-clip-text text-transparent">
                Questions
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm text-[#A3A3A3] sm:text-base lg:mx-0">
              Everything you need to know before starting your project with us.
            </p>

            {/* Help card */}
            <div className="fq-help mx-auto mt-10 max-w-md p-6 text-left sm:p-7 lg:mx-0">
              <div className="flex items-center gap-4">

                <span className="fq-ball grid h-14 w-14 shrink-0 place-items-center">
                  <MessageCircleQuestion className="h-7 w-7" />
                </span>

                <div>
                  <h3 className="text-lg font-extrabold text-white">
                    Still have questions?
                  </h3>

                  <p className="mt-1 text-sm text-[#A3A3A3]">
                    Our team is happy to help with anything else.
                  </p>
                </div>
              </div>

              <Link to="/contactus" className="mt-6 block">
                <span className="fq-cta group flex w-fit cursor-pointer items-center gap-2 px-7 py-3 text-sm font-bold">
                  Contact Us
                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </span>
              </Link>
            </div>
          </div>

          {/* RIGHT: FAQ */}
          <div className="space-y-6 pb-2 lg:col-span-7">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;

              return (
                <div
                  key={index}
                  className={`fq-item ${isOpen ? "fq-item-open" : ""}`}
                >

                  {/* Question */}
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-btn-${index}`}
                    className="fq-btn flex w-full cursor-pointer items-center gap-4 px-5 py-5 text-left sm:gap-5 sm:px-7 sm:py-6"
                  >
                    <span className="fq-num grid h-10 w-10 shrink-0 place-items-center text-xs font-extrabold tracking-wider">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="flex-1 text-sm font-bold leading-snug text-white sm:text-base lg:text-lg">
                      {faq.question}
                    </span>

                    <span
                      className={`fq-plus grid h-11 w-11 shrink-0 place-items-center ${
                        isOpen ? "fq-plus-open" : ""
                      }`}
                    >
                      <Plus className="h-5 w-5 sm:h-6 sm:w-6" />
                    </span>
                  </button>

                  {/* Answer */}
                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-btn-${index}`}
                    className={`fq-body ${isOpen ? "fq-body-open" : ""}`}
                  >
                    <div>
                      <div className="px-4 pb-5 sm:px-6 sm:pb-6">
                        <div className="fq-well px-5 py-4 text-sm leading-relaxed sm:px-6 sm:py-5 sm:text-base">
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Faq;
