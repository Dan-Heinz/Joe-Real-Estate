import React, { useEffect } from 'react';

const Regions = () => {
  useEffect(() => {
    document.title = "Joe Prindle | Lake Villa Real Estate | Lake County IL Homes";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", "Explore Joe Prindle's real estate coverage areas across Lake County, IL — including Lake Villa, Lindenhurst, Antioch, and Round Lake.");
    }
    let canon = document.querySelector('link[rel="canonical"]');
    if (!canon) {
      canon = document.createElement('link');
      canon.rel = 'canonical';
      document.head.appendChild(canon);
    }
    canon.setAttribute("href", "https://www.joeprindlerealestate.com/regions");
  }, []);

  const regionalData = [
    {
      name: "Lake Villa",
      desc: "The heart of Joe's expertise. A charming community known for its serene lakefront living and vibrant local spirit.",
      image: "/images/lake_villa.png"
    },
    {
      name: "Lindenhurst",
      desc: "A picturesque village offering modern conveniences amidst breathtaking natural preserves and pristine landscapes.",
      image: "/images/lindenhurst.png"
    },
    {
      name: "Antioch",
      desc: "An outdoor lover's paradise, famous for its historic downtown and direct access to the Chain O'Lakes.",
      image: "/images/antioch.png"
    },
    {
      name: "Round Lake",
      desc: "A rapidly growing community providing diverse housing options and excellent recreational facilities for all stages of life.",
      image: "/images/round_lake.png"
    }
  ];

  return (
    <main className="pt-32 pb-24 bg-surface min-h-screen">
      <div className="max-w-7xl mx-auto px-8">
        <header className="mb-20">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">Our Coverage</span>
          <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-primary mt-4 tracking-tight">
            The Regions of <br/><span className="text-primary-container/40">Midwest Living.</span>
          </h1>
          <p className="mt-8 text-on-surface-variant text-xl max-w-2xl leading-relaxed font-light">
            Joe specializes in the diverse landscapes and architectural heritage of Northern Illinois and Southeast Wisconsin. Explore the unique character of our key service areas.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {regionalData.map((region) => (
            <div key={region.name} className="group relative overflow-hidden rounded-xxl bg-surface-container-low transition-all hover:bg-surface-container duration-300">
              <div className="aspect-[16/9] overflow-hidden">
                <img 
                  src={region.image} 
                  alt={region.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8 md:p-12">
                <h3 className="text-3xl font-headline font-bold text-primary mb-4">{region.name}</h3>
                <p className="text-on-surface-variant leading-relaxed text-lg font-light mb-8">
                  {region.desc}
                </p>
                <a 
                  href="https://homesmart.com/real-estate-agent/hs0039/joseph-prindle/001353d4-e50d-3237-91f9-5560b44ea142" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm hover:gap-3 transition-all"
                >
                  Search in {region.name} <span className="material-symbols-outlined">arrow_forward</span>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        {/* Call to Action */}
        <section className="mt-24 p-12 md:p-20 bg-primary rounded-xxl text-on-primary">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-headline font-bold mb-6">Looking for a specific fit?</h2>
            <p className="text-lg text-on-primary/80 mb-10 font-light">
              Joe's regional knowledge extends beyond these key areas. If you're exploring any part of the Illinois-Wisconsin border, get personal guidance from a local expert.
            </p>
            <a href="/#contact" className="inline-block bg-primary-fixed text-on-primary-fixed px-10 py-4 rounded-xl font-bold text-lg hover:opacity-95 transition-opacity">
              Request a Local Guide
            </a>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Regions;
