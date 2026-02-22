import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";


import ui1 from "../assets/images/uiux_1.jpg";
import ui2 from "../assets/images/uiux_2.jpg";
import ui3 from "../assets/images/uiux_3.jpg";
import ui4 from "../assets/images/uiux_1.jpg";

  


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

      {/* Glow */}
      <div className="absolute w-[600px] h-[600px] bg-indigo-500/20 blur-[200px] rounded-full top-0 left-1/2 -translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto relative z-10 text-center">

        <h2 className="text-4xl md:text-5xl font-bold mb-20">
          AI Decision Intelligence Flow
        </h2>

        {/* FLOW CONTAINER */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          {nodes.map((node, i) => (

            <div key={i} className="flex items-center">

              {/* NODE */}
              <div
                onClick={() => setActiveNode(i)}
                className={`cursor-pointer transition duration-500
                w-40 h-40 rounded-full flex items-center justify-center text-center
                border 
                ${activeNode === i
                  ? "bg-indigo-500/20 border-indigo-400 scale-110"
                  : "bg-white/5 border-white/10 hover:scale-105"}
                `}
              >
                {node}
              </div>

              {/* LINE */}
              {i !== nodes.length - 1 && (
                <div className={`hidden md:block w-20 h-1 mx-2 transition duration-500
                ${activeNode !== null && activeNode >= i
                  ? "bg-indigo-400"
                  : "bg-white/10"}
                `}></div>
              )}

            </div>
          ))}

        </div>

        {/* OUTPUT PANEL */}
        <div className="mt-20 max-w-xl mx-auto">

          {activeNode !== null && (
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl transition duration-500">

              <h3 className="text-xl mb-4 text-indigo-400">
                {nodes[activeNode]} Activated
              </h3>

              <p className="text-gray-400 text-sm">
                AI pipeline is now processing data through this intelligence layer
                to generate automated outcomes and optimized business decisions.
              </p>

            </div>
          )}

        </div>

      </div>
    </section>

    



    </div>
  )
}

export default AiSolution