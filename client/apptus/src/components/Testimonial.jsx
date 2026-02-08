import React, { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import user1 from "../assets/icons/icons.png";
import user2 from "../assets/icons/icons.png";
import user3 from "../assets/icons/icons.png";
import user4 from "../assets/icons/icons.png";

const testimonials = [
  {
    name: "John Doe",
    role: "CEO",
    img: user1,
    rating: 5,
    desc: "Highly recommend! Professional team with great results.",
  },
  {
    name: "Jane Smith",
    role: "Marketing Head",
    img: user2,
    rating: 5,
    desc: "Fast, reliable, and always ready to help.",
  },
  {
    name: "Alex Johnson",
    role: "Product Manager",
    img: user3,
    rating: 5,
    desc: "Delivered on time and exceeded expectations.",
  },
  {
    name: "Emily Brown",
    role: "Founder",
    img: user4,
    rating: 5,
    desc: "Amazing experience from start to finish.",
  },
];

export const Testimonial = () => {
  const [active, setActive] = useState(1);

  const prev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const next = () =>
    setActive((prev) => (prev + 1) % testimonials.length);

  const getPosition = (index) => {
    const diff = index - active;

    if (diff === 0)
      return "z-30 scale-100 opacity-100 translate-x-0";

    if (diff === -1 || diff === testimonials.length - 1)
      return "z-20 scale-95 opacity-70 -translate-x-56";

    if (diff === 1 || diff === -(testimonials.length - 1))
      return "z-20 scale-95 opacity-70 translate-x-56";

    return "z-10 scale-75 opacity-0";
  };

  return (
    <section className="py-24 bg-gray-50 overflow-hidden">
      {/* Heading */}
      <div className="text-center mb-4 px-4">
        <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900">
          What Our{" "}
          <span className="bg-linear-to-r from-fuchsia-600 to-purple-600 bg-clip-text text-transparent">
            Clients Say
          </span>
        </h2>

        <p className="text-gray-600 mt-4 max-w-xl mx-auto">
          Real feedback from real clients.
        </p>
      </div>

      {/* Slider */}
      <div className="relative max-w-7xl mx-auto h-130 flex items-center justify-center ">

        {/* Cards */}
        {testimonials.map((item, index) => (
          <div
            key={index}
            className={`
              absolute
              transition-all duration-500 ease-in-out
              ${getPosition(index)}
            `}
          >
            <div className="
              w-105
              bg-white
              rounded-2xl
              shadow-2xl
              overflow-hidden
            ">
              {/* IMAGE */}
              <div className="h-44 bg-fuchsia-100 flex items-center justify-center">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-24 h-24 rounded-full border-4 border-white shadow-md"
                />
              </div>

              {/* CONTENT */}
              <div className="p-8 text-center">
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.desc}
                </p>

                {/* STARS */}
                <div className="flex justify-center mt-4">
                  {Array(item.rating)
                    .fill(0)
                    .map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">
                        ★
                      </span>
                    ))}
                </div>

                {/* NAME */}
                <h4 className="mt-4 font-semibold text-gray-900">
                  {item.name}
                </h4>
                <p className="text-sm text-gray-500">{item.role}</p>
              </div>
            </div>
          </div>
        ))}

        {/* Controls */}
        <button
          onClick={prev}
          className="
            absolute left-6
            w-11 h-11
            rounded-full
            bg-white
            shadow
            flex items-center justify-center
            hover:bg-fuchsia-800 hover:text-white
            transition
          "
        >
          <FaChevronLeft />
        </button>

        <button
          onClick={next}
          className="
            absolute right-6
            w-11 h-11
            rounded-full
            bg-white
            shadow
            flex items-center justify-center
            hover:bg-fuchsia-800 hover:text-white
            transition
          "
        >
          <FaChevronRight />
        </button>
      </div>
    </section>
  );
};
