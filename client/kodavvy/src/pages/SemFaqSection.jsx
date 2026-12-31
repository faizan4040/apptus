import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus } from "react-icons/fi";

const CONTACT_LINK = "/contact";

const faqs = [
  {
    question: "What is Search Engine Marketing (SEM), and how can it help my business?",
    answer:
      "SEM means promoting your website through paid search ads on platforms like Google Ads and Bing Ads. Your ads appear when people search for your products or services, so you get visitors who are already looking to buy, and you can start seeing results within days.",
  },
  {
    question: "How does Apptus Technology get more from my Google Ads budget?",
    answer:
      "We start with keyword research, then write clear ad copy, manage bids and test different ads against each other. We track clicks, leads and cost per lead, and move budget to what works so you pay less for each result.",
  },
  {
    question: "What is the difference between SEO and SEM, and do I need both?",
    answer:
      "SEO improves your organic rankings and builds traffic that lasts, but it takes a few months. SEM uses paid ads and brings traffic right away. Many businesses start with SEM for quick leads while SEO grows, and then use both.",
  },
  {
    question: "How much does an SEM campaign cost?",
    answer:
      "The cost depends on your industry, location, competition and goals. You pay Google or Bing for the ad clicks, and our management fee is separate. Tell us your monthly budget and we will suggest a plan that fits it.",
  },
  {
    question: "How soon will I see results from SEO?",
    answer:
      "Most websites start to see ranking and traffic improvements in 3 to 6 months. Competitive keywords can take longer. You get a monthly report so you can follow the progress.",
  },
];

const Arrow = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default function SemFaqSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="relative py-28 bg-white text-[#080908] overflow-hidden">
      <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-[#B7F63B]/25 blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-3">Frequently asked questions</h2>
          <p className="text-[#5c6057] max-w-xl mx-auto">Quick answers about SEO, SEM and how we work.</p>
        </div>

        <div className="grid lg:grid-cols-[5fr_6fr] gap-10 lg:gap-14 items-stretch">
        {/* LEFT: clay chat illustration */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="faq-card rounded-[3rem] p-8 md:p-10 flex flex-col"
        >
          <div className="faq-float faq-lime w-24 h-24 rounded-full grid place-items-center text-5xl font-extrabold mx-auto mb-8" aria-hidden="true">
            ?
          </div>

          <div className="space-y-5 mb-10">
            <div className="faq-inset rounded-[1.5rem] rounded-bl-md px-5 py-4 max-w-[85%]">
              <p className="text-sm text-[#A3A3A3] mb-1">You</p>
              <p className="font-semibold">How soon will I see results from SEO?</p>
            </div>
            <div className="faq-lime rounded-[1.5rem] rounded-br-md px-5 py-4 max-w-[85%] ml-auto">
              <p className="text-sm text-[#080908]/70 mb-1">Apptus team</p>
              <p className="font-semibold">Most websites improve in 3 to 6 months, and you get a monthly report.</p>
            </div>
          </div>

          <div className="mt-auto pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <p className="font-bold text-lg">Still have a question?</p>
            <a href={CONTACT_LINK} className="faq-lime inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold faq-press">
              Ask our team <Arrow />
            </a>
          </div>
        </motion.div>

        {/* RIGHT: accordion */}
        <div className="flex flex-col justify-between">
          {faqs.map((faq, index) => {
            const open = activeIndex === index;
            return (
              <div
                key={faq.question}
                className={`mb-5 last:mb-0 rounded-[1.75rem] text-white ${open ? "faq-card-open" : "faq-card"}`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(open ? null : index)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    className="w-full flex justify-between items-center gap-4 p-6 text-left"
                  >
                    <span className="font-bold text-lg leading-snug">{faq.question}</span>
                    <motion.span
                      animate={{ rotate: open ? 45 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="faq-lime w-10 h-10 shrink-0 rounded-full grid place-items-center"
                      aria-hidden="true"
                    >
                      <FiPlus />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={`faq-panel-${index}`}
                      role="region"
                      aria-labelledby={`faq-button-${index}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[#A3A3A3] leading-relaxed">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        </div>
      </div>

      <style>{`
        .faq-card {
          background: #1A1D18;
          color: #fff;
          box-shadow:
            14px 14px 30px rgba(8,9,8,.3),
            -8px -8px 22px rgba(255,255,255,.9),
            inset 5px 5px 10px rgba(255,255,255,.07),
            inset -7px -7px 14px rgba(0,0,0,.55);
        }
        .faq-card-open {
          background: #1A1D18;
          box-shadow:
            6px 6px 14px rgba(8,9,8,.3),
            inset 4px 4px 8px rgba(0,0,0,.5),
            inset -3px -3px 6px rgba(255,255,255,.06);
        }
        .faq-inset {
          background: #131512;
          box-shadow: inset 5px 5px 10px rgba(0,0,0,.6), inset -4px -4px 8px rgba(255,255,255,.04);
        }
        .faq-lime {
          background: #B7F63B;
          color: #080908;
          box-shadow:
            6px 6px 12px rgba(0,0,0,.4),
            inset 3px 3px 6px rgba(255,255,255,.6),
            inset -4px -4px 8px rgba(90,130,0,.4);
        }
        .faq-press { transition: transform .2s; }
        .faq-press:hover { transform: translateY(-3px); }
        .faq-press:active { transform: translateY(2px); }

        .faq-float { animation: faq-float 4s ease-in-out infinite; }
        @keyframes faq-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        .faq-card a:focus-visible,
        .faq-card button:focus-visible,
        .faq-card-open button:focus-visible {
          outline: 2px solid #B7F63B;
          outline-offset: 3px;
          border-radius: 1.75rem;
        }
        @media (prefers-reduced-motion: reduce) {
          .faq-float { animation: none; }
          .faq-press { transition: none; }
        }
      `}</style>
    </section>
  );
}