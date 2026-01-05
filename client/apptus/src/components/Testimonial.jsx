import React from "react";

import user1 from "../assets/icons/icons.png";
import user2 from "../assets/icons/icons.png";
import user3 from "../assets/icons/icons.png";

const testimonials = [
  {
    name: "John Doe",
    role: "CEO",
    img: user1,
    rating: 5,
    desc: "Highly recommend! Professional team with great results. Highly recommend! Professional team with great results.",
  },
  {
    name: "Jane Smith",
    role: "Marketing Head",
    img: user2,
    rating: 5,
    desc: "Fast, reliable, and always ready to help with any issue. Highly recommend! Professional team with great results.",
  },
  {
    name: "Alex Johnson",
    role: "Product Manager",
    img: user3,
    rating: 5,
    desc: "Delivered on time, exceeded expectations, highly skilled. Highly recommend! Professional team with great results.",
  },
];

export const Testimonial = () => {
  return (
    <section className="py-20 bg-gray-50">
      {/* Heading */}
      <div className="max-w-7xl mx-auto px-4 text-center mb-12">
        <h2 className="text-4xl font-bold font-serif">
          What Our <span className="text-fuchsia-800">Clients Say</span>
        </h2>
        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
          Testimonials from happy clients who trusted us.
        </p>
      </div>

      {/* Cards */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-8">
          {testimonials.map((item, idx) => (
            
            <div
              key={idx}
              className="relative w-80 bg-fuchsia-200 shadow-lg overflow-hidden"
              style={{
                clipPath: "polygon(0 35%, 100% 0, 100% 100%, 0 100%)",
              }}
            >
              {/* TOP SAFE AREA */}
              <div className="relative h-24">
                {/* Name + Stars */}
                <div className="absolute top-10 right-4 text-right">
                  <p className="font-semibold text-gray-900 text-sm sm:text-base">
                    {item.name}
                  </p>
                  <div className="flex justify-end">
                    {Array(item.rating)
                      .fill(0)
                      .map((_, i) => (
                        <span key={i} className="text-yellow-400 text-base">
                          ★
                        </span>
                      ))}
                  </div>
                </div>
              </div>

              {/* CONTENT */}
              <div className="px-6 pt-4">
                <p className="text-gray-800 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* PROFILE */}
              <div className="flex items-center gap-4 px-6 py-6">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-12 h-12 rounded-full border-2 border-fuchsia-800"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 text-sm">
                    {item.name}
                  </h4>
                  <p className="text-xs text-gray-700">
                    {item.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
