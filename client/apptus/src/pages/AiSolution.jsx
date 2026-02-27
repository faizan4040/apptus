import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";


import ui1 from "../assets/images/uiux_1.jpg";
import ui2 from "../assets/images/uiux_2.jpg";
import ui3 from "../assets/images/uiux_3.jpg";
import ui4 from "../assets/images/uiux_1.jpg";
import AISolutionSection from "./AISolutionSection";
import AIProjectsPage from "./AIProjectsPage";


const AiSolution = () => {

 const [activeNode, setActiveNode] = useState(null);

  const nodes = [
    "User Data",
    "AI Processing",
    "Prediction Engine",
    "Decision Layer",
    "Automation Output"
  ];


  return (
    <div>

    <section className="py-10 px-6">
                <div
                  className="max-w-8xl mx-auto 
                    bg-linear-to-br from-[#1e1b4b] via-[#312e81] to-[#4c1d95]
                    text-white rounded-4xl shadow-[0_20px_80px_rgba(0,0,0,0.25)]
                    p-10 md:p-16 grid lg:grid-cols-2 gap-12 items-center"
                >
                  {/* LEFT */}
                  <div>
                    <p className="text-fuchsia-400 uppercase tracking-widest text-sm mb-3">
                      AI Application Development
                    </p>
        
                    <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                      Leading AI Development Company in India
                    </h1>
        
                    <p className="text-lg leading-relaxed">
                     We build intelligent AI systems that automate operations,
                      extract insights from complex data, and drive smarter business decisions. 
                       Our AI engineers design and deploy machine learning models, 
                       generative AI solutions, and predictive systems tailored to
                        real-world business challenges. From startups to large enterprises,
                         we create scalable AI applications that improve efficiency, 
                         reduce operational costs, and unlock measurable growth.
                    </p>
                  </div>
        
                  {/* RIGHT SLIDER */}
                  <div className="h-105 w-full relative">
                    <Swiper
                      direction={"vertical"}
                      slidesPerView={1}
                      loop={true}
                      autoplay={{ delay: 3000, disableOnInteraction: false }}
                      pagination={{ clickable: true }}
                      modules={[Autoplay, Pagination]}
                      className="h-full rounded-3xl overflow-hidden"
                    >
                      <SwiperSlide>
                        <img
                          src={ui1}
                          className="w-full h-full object-cover rounded-3xl"
                        />
                      </SwiperSlide>
        
                      <SwiperSlide>
                        <img
                          src={ui2}
                          className="w-full h-full object-cover rounded-3xl"
                        />
                      </SwiperSlide>
        
                      <SwiperSlide>
                        <img
                          src={ui3}
                          className="w-full h-full object-cover rounded-3xl"
                        />
                      </SwiperSlide>
        
                      <SwiperSlide>
                        <img
                          src={ui4}
                          className="w-full h-full object-cover rounded-3xl"
                        />
                      </SwiperSlide>
                    </Swiper>
                  </div>
                </div>
    </section>


    <section className="py-28 px-6 bg-[#020617] text-white relative overflow-hidden">

  {/* glow bg */}
  <div className="absolute top-0 right-0 w-125 h-125 
  bg-indigo-600/20 blur-[180px] rounded-full"></div>

  <div className="max-w-7xl mx-auto relative z-10">

    {/* heading */}
    <div className="text-center mb-20">
      <h2 className="text-4xl md:text-5xl font-bold mb-4">
        AI Powered Business Solutions
      </h2>
      <p className="text-gray-400 max-w-2xl mx-auto">
        We build intelligent systems that automate processes,
        predict outcomes and improve decision-making.
      </p>
    </div>

    {/* grid */}
    <div className="grid md:grid-cols-3 gap-8">

      {[
        {
          title:"Generative AI Apps",
          desc:"Build content generation systems using LLMs for automation."
        },
        {
          title:"Predictive Analytics",
          desc:"Forecast demand, behavior and market trends."
        },
        {
          title:"AI Chatbots",
          desc:"Human-like conversational assistants."
        },
        {
          title:"Recommendation Engines",
          desc:"Personalized product & content suggestions."
        },
        {
          title:"Computer Vision",
          desc:"Image recognition and object detection."
        },
        {
          title:"Real-Time ML Systems",
          desc:"Analyze streaming data instantly."
        },
        {
          title:"Fraud Detection",
          desc:"AI based anomaly detection systems."
        },
        {
          title:"AI Automation",
          desc:"Automate workflows and operations."
        },
        {
          title:"Decision Engines",
          desc:"Smart rule-based prediction models."
        }
      ].map((item, i)=>(
        <div key={i} className="group relative 
        bg-white/5 backdrop-blur-xl border border-white/10 
        rounded-3xl p-6 overflow-hidden 
        hover:scale-105 transition duration-500">

          {/* hover glow */}
          <div className="absolute inset-0 opacity-0 
          group-hover:opacity-100 
          bg-linear-to-br from-indigo-500/20 to-fuchsia-500/20 
          transition"></div>

          <h3 className="text-xl font-semibold mb-2 relative z-10">
            {item.title}
          </h3>

          <p className="text-gray-400 text-sm relative z-10">
            {item.desc}
          </p>

        </div>
      ))}

    </div>

  </div>
   </section>



    <section className="py-32 px-6 bg-[#020617] text-white relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 
      w-[900px] h-[900px] bg-indigo-500/10 blur-[200px] rounded-full" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <h2 className="text-center text-4xl md:text-5xl font-bold mb-24">
          AI Decision Intelligence System
        </h2>

        {/* ================= AI PIPELINE ================= */}

        <div className="relative grid grid-cols-1 md:grid-cols-5 gap-10 items-center">

          {/* Signal Line */}
          <div className="absolute hidden md:block top-1/2 left-0 
          w-full h-[2px] bg-gradient-to-r 
          from-transparent via-indigo-500 to-transparent 
          animate-pulse" />

          {nodes.map((node, i) => (

            <div
              key={i}
              onClick={() => setActiveNode(i)}
              className={`group relative cursor-pointer transition-all duration-500
              p-[2px] rounded-2xl
              ${activeNode === i
                ? "bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 scale-105"
                : "bg-white/10 hover:bg-white/20"}
              `}
            >

              {/* Inner Layer */}
              <div className={`rounded-2xl p-6 h-52 backdrop-blur-xl
              flex flex-col justify-center items-center text-center
              bg-[#020617]/90 transition-all duration-500`}>

                {/* Layer Index */}
                <div className="text-indigo-400 text-xs mb-3 tracking-widest">
                  LAYER 0{i + 1}
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold mb-4">
                  {node}
                </h3>

                {/* AI Core */}
                <div className={`w-10 h-10 rounded-full
                transition-all duration-500
                ${activeNode === i
                  ? "bg-indigo-500/40 scale-125"
                  : "bg-indigo-500/10 group-hover:scale-110"}
                `} />

              </div>

            </div>

          ))}

        </div>

        {/* ================= OUTPUT PANEL ================= */}

        <div className="mt-28 max-w-3xl mx-auto">

          {activeNode !== null && (

            <div className="relative p-[2px] rounded-3xl 
            bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500
            animate-pulse">

              <div className="rounded-3xl bg-[#020617]/90 
              backdrop-blur-2xl p-10">

                <h3 className="text-2xl mb-6 text-indigo-400 tracking-widest">
                  Intelligence Layer Activated
                </h3>

                <div className="space-y-3 text-sm text-gray-400">

                  <p>• Incoming datasets are being analyzed</p>
                  <p>• Neural prediction models recalibrating</p>
                  <p>• Optimization matrix processing</p>
                  <p>• Decision engine generating outcome</p>
                  <p>• Automated execution pipeline responding</p>

                </div>

              </div>

            </div>

          )}

        </div>

      </div>

    </section>

    <AISolutionSection/> 

    <AIProjectsPage/>

    



    </div>
  )
}

export default AiSolution