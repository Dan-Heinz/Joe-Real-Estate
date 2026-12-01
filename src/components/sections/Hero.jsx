import React from 'react';
import { Link } from 'react-router-dom';
import { HOMESMART_URL } from '../../seo/metadata';
import { ArrowForwardIcon, PhoneIcon } from '../ui/Icons';

const Hero = () => {
  return (
    <>
      <section className="relative min-h-[72vh] flex items-center pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover object-[70%_center] md:object-center"
            alt="Lakeside home with stone exterior and warm illuminated windows surrounded by evergreen trees in the Lake County Illinois and Southeast Wisconsin region"
            src="/images/hero-estate.webp"
            width="1376"
            height="768"
            fetchPriority="high"
            decoding="sync"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/70 to-primary/25" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full">
          <div className="max-w-3xl">
            <p className="text-primary-fixed font-label font-semibold uppercase tracking-widest text-xs md:text-sm mb-4">
              Ready to Find Your Home?
            </p>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold text-on-primary leading-[1.08] tracking-tight mb-6">
              Lake County, IL &amp; <br />
              <span className="text-primary-fixed">Southeast Wisconsin</span> Real Estate
            </h1>
            <p className="text-lg md:text-2xl text-on-primary/90 font-light mb-10 max-w-2xl leading-relaxed">
              Your trusted local guide to buying and selling homes across Lake Villa, Lindenhurst, Antioch, Pleasant Prairie, Kenosha, Twin Lakes, and Lake Geneva.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
              <Link
                to="/#contact"
                className="bg-primary-fixed text-on-primary-fixed px-8 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-opacity text-center min-w-[200px]"
              >
                Contact Joe
              </Link>
              <a
                href={HOMESMART_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 backdrop-blur-md text-white border border-white/25 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all text-center min-w-[200px]"
              >
                View Properties
              </a>
              <Link
                to="/regions/"
                className="inline-flex items-center justify-center gap-2 text-primary-fixed font-semibold text-base px-3 py-3 hover:underline"
              >
                Explore Areas Served <ArrowForwardIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* High-Visibility Buy/Sell Inquiry Strip */}
      <section
        aria-label="Buy or sell real estate inquiry"
        className="bg-surface-container-low border-b border-primary/10"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-headline text-xl md:text-2xl font-bold text-primary">
              Have questions about buying or selling? Joe can help with any home on the market.
            </p>
            <p className="text-on-surface-variant text-sm md:text-base font-light mt-1.5 leading-relaxed">
              Whether you spotted a listing anywhere online or you&apos;re thinking about selling, reach out directly — no pressure, just honest advice.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              to="/#contact"
              className="bg-primary text-on-primary px-6 py-3.5 rounded-xl font-bold text-sm md:text-base hover:opacity-95 transition-opacity text-center"
            >
              Ask a Question
            </Link>
            <a
              href="tel:2244402100"
              className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest text-primary border border-primary/15 px-5 py-3.5 rounded-xl font-bold text-sm md:text-base hover:bg-surface-container transition-colors"
            >
              <PhoneIcon className="w-4 h-4" />
              224-440-2100
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
