import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

import ui1 from "../assets/images/uiux_1.jpg";
import ui2 from "../assets/images/uiux_2.jpg";
import ui3 from "../assets/images/uiux_3.jpg";
import ui4 from "../assets/images/uiux_1.jpg";

const SoftwareDev = () => {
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
                  Web Development
                </p>
    
                <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                  Custom Web Development Company in India
                </h1>
    
                <p className="text-lg leading-relaxed">
                  Our expert team specializes in responsive web development and
                  scalable solutions tailored to your business needs. Whether you
                  need a corporate website, eCommerce platform, or custom web
                  application, we ensure speed, security, and an exceptional user
                  experience.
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



    </div>
  )
}

export default SoftwareDev