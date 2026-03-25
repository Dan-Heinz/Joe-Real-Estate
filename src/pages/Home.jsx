import React, { useEffect } from 'react';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Services from '../components/sections/Services';
import Contact from '../components/sections/Contact';

const Home = () => {
  useEffect(() => {
    document.title = "Joe Prindle | Lake Villa Real Estate | Lake County IL Homes";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Joe Prindle is a Lake County IL REALTOR® with 15+ years helping buyers and sellers in Lake Villa, Lindenhurst, Antioch, and Round Lake. Call 224-440-2100.");
    }
    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.rel = 'canonical';
      document.head.appendChild(canon);
    }
    canon.setAttribute("href", "https://www.joeprindlerealestate.com/");
  }, []);

  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Contact />
    </main>
  );
};

export default Home;
