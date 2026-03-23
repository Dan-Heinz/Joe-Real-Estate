import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="fixed top-0 w-full z-50 bg-[#fafaf5]/80 backdrop-blur-md">
      <nav className="flex justify-between items-center px-8 py-6 max-w-full mx-auto">
        <Link to="/" className="text-2xl font-headline font-bold text-primary uppercase tracking-widest">
          Joe Prindle
        </Link>
        <div className="hidden md:flex items-center space-gap-8 gap-8">
          <a className="text-on-surface/60 hover:text-primary transition-colors font-label font-medium" href="https://homesmart.com/real-estate-agent/hs0039/joseph-prindle/001353d4-e50d-3237-91f9-5560b44ea142" target="_blank" rel="noopener noreferrer">Portfolio</a>
          <Link className="text-on-surface/60 hover:text-primary transition-colors font-label font-medium" to="/#about">About</Link>
          <Link className="text-on-surface/60 hover:text-primary transition-colors font-label font-medium" to="/#services">Services</Link>
          <Link to="/#contact" className="bg-primary text-on-primary px-6 py-3 rounded-xl font-bold tracking-tight active:scale-95 duration-200 transition-all text-center">
            Get in Touch
          </Link>
        </div>
        <button className="md:hidden text-primary">
          <span className="material-symbols-outlined">menu</span>
        </button>
      </nav>
    </header>
  );
};

export default Header;
