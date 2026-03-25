import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-[70vh] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover" 
          alt="Luxurious lakeside estate with stone exterior and large windows at dusk, warm interior lights glowing against deep green pine trees" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBudrX9ZmyiSxV90vJs4bp50Ok0UVd4VnvOcJ41rTb7Zt0EEQTKj3kdFHDrVMhelAumb9RTTjF-C1OspefcIAXxydhIYM0qtpfRnrKuUWipUePg_YZcro6N7WmrDVmqXGZ30-exBCs9lE0lIDyr-yyMRpONj2tImYYuIdSlxeBPpDTJ2prZWg9zdmLm2ZS8KNKpEp5B9pAEYNqX9iQg_xibm8lG2kZrLZ3Iw9kgS1n3-b_HOpjV66FKXvO8DKxY5YIK-XR460d3cVUW"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-transparent"></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-8 w-full">
        <div className="max-w-2xl">
          <h1 className="font-headline text-6xl md:text-8xl font-extrabold text-on-primary leading-tight tracking-tight mb-8">
            Ready to Find <br/><span className="text-primary-fixed">Your Home?</span>
          </h1>
          <p className="text-xl md:text-2xl text-on-primary/90 font-light mb-12 max-w-lg leading-relaxed">
            Your trusted guide to buying and selling homes in Lake Villa and across Lake County, Illinois.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="https://homesmart.com/real-estate-agent/hs0039/joseph-prindle/001353d4-e50d-3237-91f9-5560b44ea142" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-primary-fixed text-on-primary-fixed px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity text-center min-w-[200px]"
            >
              View Properties
            </a>
            <Link 
              to="/regions" 
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all text-center min-w-[200px]"
            >
              Our Regions
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
