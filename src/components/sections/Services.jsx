import React from 'react';

const Services = () => {
  const regions = [
    {
      name: "Lake County",
      desc: "The heart of our operations. Specialized focus on Lake Villa, Lindenhurst, and Antioch waterfront properties.",
      icon: "water_lux"
    },
    {
      name: "McHenry County",
      desc: "Curating luxury estates and pastoral retreats with a focus on privacy and architectural significance.",
      icon: "landscape"
    },
    {
      name: "Cook County",
      desc: "Expert navigation of high-end suburban markets, connecting clients with legacy properties.",
      icon: "location_city"
    }
  ];

  return (
    <section className="py-24 bg-surface-container-low" id="services">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Strategic Coverage</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mt-4">Regional Expertise</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {regions.map((region) => (
            <div key={region.name} className="bg-surface-container-lowest rounded-xl p-8 border border-primary/5 hover:border-primary/20 transition-all group flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-on-primary transition-colors">
                  <span className="material-symbols-outlined">{region.icon}</span>
                </div>
                <h3 className="text-2xl font-headline font-bold text-primary mb-3">{region.name}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed mb-6">{region.desc}</p>
              </div>
              <button className="flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider hover:gap-3 transition-all">
                Explore <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
          ))}

          {/* Special SE Wisconsin Card */}
          <div className="bg-primary text-on-primary rounded-xl p-8 shadow-lg flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-primary-fixed">map</span>
              </div>
              <h3 className="text-2xl font-headline font-bold text-primary-fixed mb-3">SE Wisconsin</h3>
              <p className="text-on-primary/80 text-sm leading-relaxed mb-6">Bridging the border with expert knowledge of Wisconsin real estate laws.</p>
            </div>
            <button className="flex items-center gap-2 text-primary-fixed text-sm font-bold uppercase tracking-wider hover:gap-3 transition-all">
              View Border Region <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
        </div>

        {/* Community Value Sub-section */}
        <div className="mt-24 flex flex-col md:flex-row gap-16 items-start">
          <div className="w-full md:w-1/3">
            <h2 className="font-headline text-4xl font-bold text-primary mb-6">Local Guide. Community Leader.</h2>
            <p className="text-on-surface-variant leading-relaxed">Joe isn't just selling homes; he's building communities. Access curated resources for local schools and lifestyle guides.</p>
          </div>
          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-surface-container-low p-8 rounded-xl hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-primary mb-4">school</span>
              <h4 className="font-bold text-on-surface mb-2">School Districts</h4>
              <p className="text-sm text-on-surface-variant">Comprehensive reports on top-rated educational institutions in Lake Villa and surrounding areas.</p>
            </div>
            <div className="bg-surface-container-low p-8 rounded-xl hover:bg-surface-container transition-colors">
              <span className="material-symbols-outlined text-primary mb-4">kayaking</span>
              <h4 className="font-bold text-on-surface mb-2">Lake Life Guide</h4>
              <p className="text-sm text-on-surface-variant">Expert advice on lakefront regulations, boating rights, and hidden local gems.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
