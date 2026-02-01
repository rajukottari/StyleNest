import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative bg-black overflow-hidden  py-10">
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 to-black opacity-90"></div>

      <div className="max-w-7xl mx-auto">
        <div className="relative z-10 pb-12 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-48">
          <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 lg:mt-16 lg:px-8">
            <div className="sm:text-center lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl leading-tight">
                <span className="block">Urban Edge</span>
                <span className="block text-blue-500 drop-shadow-md">For Young Kings</span>
              </h1>
              <p className="mt-4 text-lg text-gray-400 sm:mt-5 sm:max-w-xl sm:mx-auto md:mt-6 lg:mx-0">
                Streetwear inspired. Designed for bold moves and loud style. Be noticed.
              </p>
              <div className="mt-6 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                <div className="rounded-md shadow">
                  <Link
                    to="/ShopData"
                    className="w-full flex items-center justify-center px-8 py-3 text-base font-medium rounded-md text-white bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:brightness-110 transition md:py-4 md:text-lg md:px-10"
                  >
                    Shop Collection
                  </Link>
                </div>
                <div className="mt-3 sm:mt-0 sm:ml-4">
                  <Link
                    to="/new"
                    className="w-full flex items-center justify-center px-8 py-3 border border-white/20 text-base font-medium rounded-md text-white hover:bg-white/10 transition md:py-4 md:text-lg md:px-10"
                  >
                    New Arrivals
                  </Link>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Boys Fashion Image */}
      <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
        <div className="h-64 w-full sm:h-80 md:h-96 lg:h-full relative">
          <img
            className="w-full h-full object-cover object-center"
            src="https://i.pinimg.com/originals/cb/ba/de/cbbade9cf9c23e68b737d912174fef27.jpg"
            alt="Boys fashion"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent lg:bg-gradient-to-r lg:from-black/90 lg:via-black/50 lg:to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
