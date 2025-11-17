
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
        <div className="max-w-3xl text-center mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-dark tracking-tight">
            Curated Collections, Unmatched Quality.
          </h1>
          <p className="mt-6 text-lg md:text-xl text-secondary max-w-2xl mx-auto">
            Discover a world of handpicked items that blend style, function, and craftsmanship. Your next favorite thing is just a click away.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a
              href="#products"
              className="inline-block rounded-md bg-primary px-8 py-3 text-lg font-semibold text-white shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-transform transform hover:scale-105"
            >
              Shop Now
            </a>
            <a
              href="#"
              className="inline-block rounded-md bg-gray-200 px-8 py-3 text-lg font-semibold text-secondary shadow-lg hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-transform transform hover:scale-105"
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>
    </section>
  );
};

export default Hero;
