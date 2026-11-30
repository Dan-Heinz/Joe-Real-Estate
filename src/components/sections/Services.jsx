import React from 'react';
import { Link } from 'react-router-dom';
import {
  WaterIcon,
  MapIcon,
  LandscapeIcon,
  CityIcon,
  SchoolIcon,
  KayakIcon,
  ArrowForwardIcon,
} from '../ui/Icons';

const Services = () => {
  const regions = [
    {
      name: 'Lake County, IL',
      desc: "The heart of our operations — Lake Villa, Lindenhurst, Antioch, Chain O'Lakes, Round Lake, Fox Lake, Grayslake, Gurnee, Libertyville, Wadsworth, and Wauconda.",
      Icon: WaterIcon,
      to: '/regions/#lake-county',
      cta: 'Explore Lake County',
      featured: false,
    },
    {
      name: 'Southeast Wisconsin',
      desc: 'Full border-region guidance across Kenosha County (Pleasant Prairie, Kenosha, Twin Lakes, Salem Lakes, Bristol, Somers), Walworth County (Lake Geneva, Genoa City, Fontana, Burlington), and Racine County.',
      Icon: MapIcon,
      to: '/regions/#southeast-wisconsin',
      cta: 'Explore SE Wisconsin',
      featured: true,
    },
    {
      name: 'McHenry County, IL',
      desc: 'Helping buyers and sellers across McHenry County find spacious homes, acreage, and scenic retreats with privacy, character, and value.',
      Icon: LandscapeIcon,
      to: '/regions/#mchenry-cook',
      cta: 'View Coverage',
      featured: false,
    },
    {
      name: 'Cook County, IL',
      desc: "Deep knowledge of Cook County's suburban markets, from first-time starter homes to established, commuter-friendly neighborhoods.",
      Icon: CityIcon,
      to: '/regions/#mchenry-cook',
      cta: 'View Coverage',
      featured: false,
    },
  ];

  return (
    <section className="py-24 bg-surface-container-low scroll-mt-24" id="services">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="text-center mb-16">
          <span className="text-primary font-bold uppercase tracking-widest text-sm">
            Strategic Coverage
          </span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mt-4">
            Regional Real Estate Expertise
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {regions.map(({ name, desc, Icon, to, cta, featured }) => (
            <div
              key={name}
              className={
                featured
                  ? 'bg-primary text-on-primary rounded-xl p-8 shadow-lg flex flex-col justify-between'
                  : 'bg-surface-container-lowest rounded-xl p-8 border border-primary/5 hover:border-primary/20 transition-all group flex flex-col justify-between'
              }
            >
              <div>
                <div
                  className={
                    featured
                      ? 'w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center mb-6 text-primary-fixed'
                      : 'w-12 h-12 bg-primary/5 rounded-lg flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors'
                  }
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3
                  className={
                    featured
                      ? 'text-2xl font-headline font-bold text-primary-fixed mb-3'
                      : 'text-2xl font-headline font-bold text-primary mb-3'
                  }
                >
                  {name}
                </h3>
                <p
                  className={
                    featured
                      ? 'text-on-primary/85 text-sm leading-relaxed mb-6'
                      : 'text-on-surface-variant text-sm leading-relaxed mb-6'
                  }
                >
                  {desc}
                </p>
              </div>
              <Link
                to={to}
                className={
                  featured
                    ? 'inline-flex items-center gap-2 text-primary-fixed text-sm font-bold uppercase tracking-wider hover:gap-3 transition-all'
                    : 'inline-flex items-center gap-2 text-primary text-sm font-bold uppercase tracking-wider hover:gap-3 transition-all'
                }
              >
                {cta} <ArrowForwardIcon className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* Community Value Sub-section */}
        <div className="mt-24 flex flex-col md:flex-row gap-12 md:gap-16 items-start">
          <div className="w-full md:w-1/3">
            <h2 className="font-headline text-4xl font-bold text-primary mb-6">
              Local Guide. Community Leader.
            </h2>
            <p className="text-on-surface-variant leading-relaxed">
              Joe takes the long view — his goal is clients who love where they live, not just where they closed. Get personal insight on schools, commutes, and lakefront living on both sides of the Illinois–Wisconsin state line.
            </p>
          </div>
          <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl hover:bg-surface-container transition-colors flex flex-col justify-between">
              <div>
                <SchoolIcon className="w-7 h-7 text-primary mb-4" />
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2">
                  School Districts &amp; Commutes
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  Local guidance on school boundaries, Metra stations, and I-94 commutes across Lake County, IL and Kenosha, Walworth, and Racine Counties, WI.
                </p>
              </div>
              <Link
                to="/#contact"
                className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider hover:gap-3 transition-all"
              >
                Ask Joe <ArrowForwardIcon className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-xl hover:bg-surface-container transition-colors flex flex-col justify-between">
              <div>
                <KayakIcon className="w-7 h-7 text-primary mb-4" />
                <h3 className="font-headline text-xl font-bold text-on-surface mb-2">
                  Lake Life &amp; Waterfront Guide
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed mb-6">
                  Practical advice on Chain O&apos;Lakes, Lake Villa, Twin Lakes, Silver Lake, and Lake Geneva waterfront rights, piers, and shoreline regulations.
                </p>
              </div>
              <Link
                to="/regions/"
                className="inline-flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider hover:gap-3 transition-all"
              >
                Explore Lake Areas <ArrowForwardIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
