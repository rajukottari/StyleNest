import React from 'react';
import { Link } from 'react-router-dom';
import { FiClock, FiShoppingBag } from 'react-icons/fi';
import fashionImg from '../assets/fashion.jpg';

const Offer = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-black via-gray-900 to-zinc-800 text-white py-14 px-6 rounded-xl shadow-2xl">
      {/* Decorative background circles */}
      <div className="absolute top-0 left-0 w-32 h-32 bg-red-600 opacity-10 rounded-full -translate-x-16 -translate-y-16 blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-red-600 opacity-10 rounded-full translate-x-20 translate-y-20 blur-2xl"></div>

      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between">
          
          {/* Offer Text Content */}
          <div className="relative z-10 mb-8 md:mb-0 text-center md:text-left">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-red-200 bg-red-600 bg-opacity-20 rounded-full">
              LIMITED TIME OFFER
            </span>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-3">
              <span className="block text-white">30% OFF</span>
              <span className="block text-red-600">Everything</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-300 mb-6 max-w-lg">
              Upgrade your wardrobe with our boldest drop yet. Use code 
              <span className="font-bold ml-2 px-2 py-1 bg-red-700 text-white rounded">
                FLASH30
              </span>
            </p>

            <div className="flex items-center justify-center md:justify-start space-x-4 mb-6">
              <div className="flex items-center bg-gray-700 bg-opacity-60 px-4 py-2 rounded-lg text-sm">
                <FiClock className="mr-2 text-red-500" />
                <span>Ends in 48 hours</span>
              </div>
            </div>

            <Link
              to="/shop"
              className="inline-flex items-center px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg shadow-md hover:scale-105 transition-transform duration-300"
            >
              <FiShoppingBag className="mr-2" />
              Shop Now
            </Link>
          </div>

          {/* Offer Image */}
          <div className="relative z-10 transform hover:scale-105 transition-transform duration-500">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-zinc-900 bg-opacity-40 rounded-full flex items-center justify-center p-6 border-2 border-red-800 border-opacity-20 shadow-inner">
              <img
                src={fashionImg}
                alt="Men's Fashion"
                className="rounded-lg shadow-xl object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Pulsing Circles */}
      <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-red-500 rounded-full opacity-70 animate-ping"></div>
      <div className="absolute bottom-1/3 right-1/3 w-4 h-4 bg-red-700 rounded-full opacity-70 animate-ping delay-200"></div>
    </section>
  );
};

export default Offer;
