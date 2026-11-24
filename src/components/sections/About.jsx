import React from 'react';

const About = () => {
  return (
    <section className="py-24 md:py-40 bg-surface scroll-mt-24" id="about">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="md:col-span-5 relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
              <img
                className="w-full h-full object-cover"
                alt="Portrait of Joe Prindle, Lake County Illinois and Southeast Wisconsin REALTOR with HomeSmart Connect"
                src="/images/joe.webp"
                width="320"
                height="400"
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <span className="text-primary font-bold uppercase tracking-widest text-sm">
              Licensed in Illinois &amp; Wisconsin &bull; 15+ Years Experience
            </span>
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mt-3 mb-8 tracking-tight">
              Trusted Real Estate,<br />Local Expertise.
            </h2>
            <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed font-light">
              <p>
                Buying or selling a home shouldn&apos;t feel overwhelming. It should be fun. With over 15 years of experience across Lake County, Illinois and Southeast Wisconsin, Joe Prindle puts you at ease from day one and keeps the whole process simple and stress-free.
              </p>
              <p>
                Whether you&apos;re looking in Lake Villa, Antioch, Pleasant Prairie, Kenosha, or Lake Geneva, Joe pairs honest local insight with a laid-back, no-pressure approach. You&apos;ll feel confident at every step — and you won&apos;t regret having him in your corner.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
