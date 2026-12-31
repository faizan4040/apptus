import { motion } from "framer-motion"
import { FaCheck } from "react-icons/fa"

/* Palette
   Deep Black   #080908  headings on the white page
   Neon Lime    #B7F63B  buttons and highlights
   Pure White   #FFFFFF  page background and card text
   Soft Grey    #A3A3A3  text inside dark cards
   Dark Surface #1A1D18  cards
*/

const plans = [
  {
    name: "Basic Package",
    price: "₹14000",
    desc: "Perfect for Startups & Small Businesses",
    features: [
      "Platform Management (Choose 1 Platform)",
      "8-10 Custom Posts Per Month",
      "Basic Graphic Design",
      "Hashtag Research & Optimization",
      "Monthly Performance Report",
      "Basic Audience Engagement",
    ],
  },
  {
    name: "Standard Package",
    price: "₹25000",
    desc: "Ideal for Growing Brands",
    popular: true,
    features: [
      "Platform Management (Up to 2 Platforms)",
      "12-16 Custom Posts Per Month",
      "Professional Graphic Design & Videos",
      "Hashtag & Keyword Strategy",
      "Targeted Audience Engagement",
      "1 Paid Ads Campaign Setup",
      "Bi-Weekly Performance Report",
      "Competitor Analysis",
    ],
  },
  {
    name: "Premium Package",
    price: "₹40000",
    desc: "Best for Established Brands & Enterprises",
    features: [
      "Platform Management (Up to 4 Platforms)",
      "20+ Custom Posts Per Month",
      "Advanced Graphic Design, Videos & Animations",
      "In-Depth Hashtag & Trend Strategy",
      "Full Community Management",
      "Multiple Paid Ads Campaign Setup",
      "Influencer Collaboration",
      "Weekly Analytics Report",
      "Dedicated Account Manager",
    ],
  },
]

/* same clay shadow as the .clay cards on the white page in Smo.jsx */
const clayCard = {
  boxShadow:
    "14px 14px 30px rgba(8,9,8,0.3), -8px -8px 22px rgba(255,255,255,0.9), inset 5px 5px 10px rgba(255,255,255,0.07), inset -7px -7px 14px rgba(0,0,0,0.55)",
}

const clayCardPopular = {
  boxShadow:
    "14px 14px 30px rgba(8,9,8,0.3), -8px -8px 22px rgba(255,255,255,0.9), 0 0 50px rgba(183,246,59,0.35), inset 5px 5px 10px rgba(183,246,59,0.14), inset -7px -7px 14px rgba(0,0,0,0.55)",
}

const clayButtonLime = {
  boxShadow:
    "8px 10px 20px rgba(0,0,0,0.55), inset 4px 4px 8px rgba(255,255,255,0.55), inset -5px -6px 12px rgba(80,110,0,0.45)",
}

const clayButtonDark = {
  boxShadow:
    "8px 10px 20px rgba(0,0,0,0.55), -3px -3px 10px rgba(255,255,255,0.03), inset 3px 3px 8px rgba(255,255,255,0.08), inset -4px -5px 10px rgba(0,0,0,0.5)",
}

const clayBubble = {
  boxShadow:
    "3px 4px 8px rgba(0,0,0,0.6), inset 2px 2px 4px rgba(255,255,255,0.09), inset -2px -3px 5px rgba(0,0,0,0.5)",
}

/* Section spacing matches the other sections in Smo.jsx: py-24, max-w-7xl */
export default function SmoPricingSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[70%] h-72 rounded-full bg-[#B7F63B]/25 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* HEADING */}
        <div className="text-center mb-14">
          <p
            style={clayButtonLime}
            className="inline-block bg-[#B7F63B] text-[#080908] uppercase tracking-widest text-xs font-bold px-5 py-2 rounded-full mb-5"
          >
            kodavvy SMO PLANS
          </p>

          <h2 className="text-4xl md:text-5xl font-extrabold text-[#080908]">
            Our SMO Affordable Packages
          </h2>

          <p className="mt-4 max-w-2xl mx-auto leading-relaxed text-[#5c6057]">
            From engaging content creation to targeted ad campaigns, our
            packages cover everything you need to amplify your voice across all
            social platforms.
          </p>
        </div>

        {/* PRICING CARDS */}
        <div className="grid md:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ y: 60, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -12 }}
              style={plan.popular ? clayCardPopular : clayCard}
              className={`relative p-10 rounded-[2.5rem] bg-[#1A1D18] flex flex-col
              ${plan.popular ? "md:scale-105 ring-1 ring-[#B7F63B]/40" : ""}`}
            >
              {plan.popular && (
                <div
                  style={clayButtonLime}
                  className="absolute top-6 right-6 text-xs font-semibold bg-[#B7F63B] text-[#080908] px-4 py-1.5 rounded-full"
                >
                  Most Popular
                </div>
              )}

              <h3 className="text-xl font-semibold mb-1 text-white">
                {plan.name}
              </h3>

              <p className="text-[#A3A3A3] text-sm mb-6">{plan.desc}</p>

              <motion.h2
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 120 }}
                className={`text-4xl font-bold mb-1 origin-left ${
                  plan.popular ? "text-[#B7F63B]" : "text-white"
                }`}
              >
                {plan.price}
              </motion.h2>

              <p className="text-[#A3A3A3] text-sm mb-6">PER MONTH</p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((item, index) => (
                  <li
                    key={index}
                    className="flex gap-3 text-sm text-[#A3A3A3] items-start"
                  >
                    <span
                      style={clayBubble}
                      className="shrink-0 w-5 h-5 mt-0.5 rounded-full bg-[#1A1D18] flex items-center justify-center"
                    >
                      <FaCheck className="text-[#B7F63B] text-[9px]" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                style={plan.popular ? clayButtonLime : clayButtonDark}
                className={`w-full py-3.5 rounded-full text-sm font-semibold transition active:scale-95
                ${
                  plan.popular
                    ? "bg-[#B7F63B] text-[#080908] hover:brightness-110"
                    : "bg-[#1A1D18] text-[#B7F63B] hover:bg-[#B7F63B] hover:text-[#080908]"
                }`}
              >
                GET STARTED NOW
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}