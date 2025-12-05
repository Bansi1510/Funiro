import React from "react";

const Hero = () => {
  return (
    <div className="relative mt-15 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center lg:items-start gap-8 py-16">
        {/* Left Content */}
        <div className="lg:w-1/2">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            High-Quality Furniture Just For You
          </h1>
          <p className="text-gray-600 mb-6">
            Our furniture is made from selected and best quality materials that
            are suitable for your dream home
          </p>
          <button className="bg-orange-400 text-white px-6 py-3 rounded-lg hover:bg-orange-500 transition">
            Shop Now
          </button>
        </div>

        <div className="lg:w-1/2 relative">
          <img
            src="https://plus.unsplash.com/premium_photo-1676968002788-367587f6efe7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Sofa"
            className="w-full rounded-lg shadow-lg"
          />
          <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-lg shadow-md w-64">
            <h3 className="font-semibold text-gray-900">Bohauss</h3>
            <p className="text-gray-500 text-sm">Luxury big sofa 2-seat</p>
            <p className="font-bold text-gray-900 mt-2">Rp 17.000.000</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
        <span className="w-3 h-3 bg-orange-400 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
        <span className="w-3 h-3 bg-gray-300 rounded-full"></span>
      </div>
      <div className="absolute top-1/2 right-4 transform -translate-y-1/2 flex gap-2">
        <button className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center hover:bg-orange-300">
          &rarr;
        </button>
        <button className="w-10 h-10 bg-orange-200 rounded-full flex items-center justify-center hover:bg-orange-300">
          &larr;
        </button>
      </div>
    </div>
  );
};

export default Hero;
