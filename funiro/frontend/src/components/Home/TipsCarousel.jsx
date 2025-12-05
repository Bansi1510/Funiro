import React, { useState } from "react";

const tips = [
  {
    img: "https://plus.unsplash.com/premium_photo-1676968002788-367587f6efe7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "How to create a living room to love",
    date: "20 Jan 2020",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1676968002788-367587f6efe7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Solution for clean look working space",
    date: "10 Jan 2020",
  },
  {
    img: "https://plus.unsplash.com/premium_photo-1676968002788-367587f6efe7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    title: "Make your cooking activity more fun with good setup",
    date: "20 Jan 2020",
  },
];

const TipsCarousel = () => {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent(current === 0 ? tips.length - 1 : current - 1);
  };

  const nextSlide = () => {
    setCurrent(current === tips.length - 1 ? 0 : current + 1);
  };

  return (
    <div className="relative max-w-6xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-center mb-8">Tips & Tricks</h2>

      {/* Cards */}
      <div className="flex overflow-hidden relative">
        {tips.map((tip, index) => (
          <div
            key={index}
            className={`shrink-0 w-full md:w-1/3 transition-transform duration-500 ${
              index === current ? "translate-x-0" : "hidden md:block"
            }`}
          >
            <div className="bg-white rounded-lg shadow-md overflow-hidden mx-2">
              <img
                src={tip.img}
                alt={tip.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="font-semibold text-gray-900">{tip.title}</h3>
                <p className="text-gray-500 text-sm mt-1">{tip.date}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <div className="absolute top-1/2 transform -translate-y-1/2 w-full flex justify-between px-4">
        <button
          onClick={prevSlide}
          className="bg-orange-200 hover:bg-orange-300 text-gray-800 w-10 h-10 rounded-full flex items-center justify-center"
        >
          &larr;
        </button>
        <button
          onClick={nextSlide}
          className="bg-orange-200 hover:bg-orange-300 text-gray-800 w-10 h-10 rounded-full flex items-center justify-center"
        >
          &rarr;
        </button>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {tips.map((_, index) => (
          <span
            key={index}
            className={`w-3 h-3 rounded-full ${
              index === current ? "bg-orange-400" : "bg-gray-300"
            }`}
          ></span>
        ))}
      </div>
    </div>
  );
};

export default TipsCarousel;
