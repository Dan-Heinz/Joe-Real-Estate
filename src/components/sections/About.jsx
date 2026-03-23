import React from 'react';

const About = () => {
  return (
    <section className="py-24 md:py-48 bg-surface" id="about">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-5 relative">
            <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-full object-cover" 
                alt="Professional portrait of Joe Prindle" 
                src="/joe.png"
              />
            </div>
          </div>
          <div className="md:col-span-7">
            <h2 className="font-headline text-4xl md:text-6xl font-bold text-primary mb-8 tracking-tight">
              Trusted Real Estate,<br/>Local Expertise.
            </h2>
            <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed font-light">
              <p>
                Joe Prindle makes real estate feel a whole lot less stressful — and a lot more enjoyable. With more than 15 years of experience helping buyers and sellers across Lake Villa, Lindenhurst, Antioch, Fox Lake, Lake County, McHenry County, Cook County, and Southeast Wisconsin, Joe brings local knowledge, steady guidance, and a laid-back approach to every step of the process.
              </p>
              <p>
                Joe isn’t just here to close a deal — he’s here to make sure you feel comfortable, confident, and actually enjoy the journey. Whether you’re looking for a lakeside home near Antioch, a family home in Lindenhurst, or the right fit in Lake Villa or Fox Lake, Joe combines trusted real estate expertise with a sharp eye for value, style, and what makes a home feel right.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
