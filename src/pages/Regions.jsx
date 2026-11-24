import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../seo/usePageMeta';
import { HOMESMART_URL } from '../seo/metadata';
import { ArrowForwardIcon, ArrowBackIcon, MapIcon, WaterIcon } from '../components/ui/Icons';

const Regions = () => {
  usePageMeta('/regions');

  const lakeCountyHighlights = [
    {
      name: 'Lake Villa, IL',
      desc: "The heart of Joe's expertise. Known for serene lakefront living around Cedar Lake, Deep Lake, and Sun Lake, top-rated schools, and welcoming neighborhood charm.",
      image: '/images/lake_villa.webp',
      alt: 'Aerial view of lakefront homes, private docks, and lush green trees in Lake Villa, Lake County, Illinois',
    },
    {
      name: 'Lindenhurst, IL',
      desc: 'A picturesque village blending modern conveniences, quiet residential subdivisions, and miles of Lake County forest preserves and walking trails.',
      image: '/images/lindenhurst.webp',
      alt: 'Scenic tree-lined nature preserve walking trail in Lindenhurst, Lake County, Illinois',
    },
    {
      name: "Antioch & Chain O'Lakes, IL",
      desc: "An outdoor lover's destination on the Illinois–Wisconsin border, famous for its walkable historic downtown and direct boating access to the Chain O'Lakes.",
      image: '/images/antioch.webp',
      alt: 'Historic brick storefronts along Main Street in downtown Antioch, Lake County, Illinois',
    },
    {
      name: 'Round Lake, IL',
      desc: 'A vibrant, growing Lake County community offering diverse housing options, Metra commuter rail access, and family-friendly parks and recreation.',
      image: '/images/round_lake.webp',
      alt: 'Community park, recreation center, and family playground in Round Lake, Lake County, Illinois',
    },
  ];

  const additionalLakeCountyTowns = [
    {
      name: 'Fox Lake',
      note: "Waterfront homes, marinas, and year-round boating along the Chain O'Lakes.",
    },
    {
      name: 'Grayslake',
      note: 'Historic downtown village square, acclaimed school districts, and dual Metra lines.',
    },
    {
      name: 'Gurnee',
      note: 'Convenient I-94 access, diverse residential neighborhoods, and premier retail and parks.',
    },
    {
      name: 'Libertyville',
      note: 'Walkable Main Street dining, established architectural character, and commuter convenience.',
    },
    {
      name: 'Wadsworth',
      note: 'Spacious lots, equestrian-friendly properties, and peaceful rural estates near the border.',
    },
    {
      name: 'Wauconda',
      note: 'Bangs Lake shoreline living with a charming small-town Main Street feel.',
    },
  ];

  const southeastWisconsinCounties = [
    {
      county: 'Kenosha County, WI',
      subtitle: 'Lake Michigan Shoreline & I-94 Commuter Corridor',
      towns: [
        'Pleasant Prairie',
        'Kenosha',
        'Twin Lakes',
        'Salem Lakes (Paddock Lake & Silver Lake)',
        'Bristol',
        'Somers',
      ],
      desc: 'Just minutes north of the Illinois border, Kenosha County combines Lake Michigan harbor living, vibrant newer neighborhoods in Pleasant Prairie and Somers, and inland lakefront communities in Twin Lakes and Salem Lakes — ideal for buyers commuting to Lake County or Chicago.',
    },
    {
      county: 'Walworth County, WI',
      subtitle: 'Iconic Lakefront & Resort-Town Living',
      towns: ['Lake Geneva', 'Genoa City', 'Fontana', 'Burlington'],
      desc: 'From timeless estates and cottages around Geneva Lake in Lake Geneva and Fontana to quiet border-town neighborhoods in Genoa City and Burlington, Walworth County offers unmatched four-season lake life and small-town character.',
    },
    {
      county: 'Racine County, WI',
      subtitle: 'Coastal Charm & Growing Suburban Communities',
      towns: ['Mount Pleasant', 'Racine'],
      desc: 'Featuring Lake Michigan beaches, historic neighborhoods, and growing residential subdivisions in Mount Pleasant and Racine with straightforward I-94 access between Northern Illinois and Milwaukee.',
    },
  ];

  return (
    <main className="pt-20 pb-24 bg-surface min-h-screen">
      {/* Distinct Sub-Page Editorial Banner */}
      <div className="bg-surface-container-low pt-12 pb-16 border-b border-primary/5">
        <div className="max-w-7xl mx-auto px-6 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <nav aria-label="Breadcrumb" className="text-sm font-label text-on-surface-variant flex items-center gap-2">
              <Link to="/" className="hover:text-primary transition-colors">
                Home
              </Link>
              <span aria-hidden="true" className="text-on-surface/40">/</span>
              <span className="text-primary font-semibold" aria-current="page">
                Areas Served
              </span>
            </nav>

            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-label font-semibold text-primary px-4 py-2 rounded-xl bg-surface-container-lowest hover:bg-surface-container transition-colors border border-primary/10"
            >
              <ArrowBackIcon className="w-4 h-4" />
              Back to Home
            </Link>
          </div>

          <header>
            <p className="text-primary font-bold uppercase tracking-widest text-sm">
              Our Coverage
            </p>
            <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl font-extrabold text-primary mt-4 tracking-tight leading-[1.08]">
              Lake County, IL &amp; <br />
              <span className="text-primary-container/60">Southeast Wisconsin</span> Communities
            </h1>
            <p className="mt-6 text-on-surface-variant text-lg md:text-xl max-w-3xl leading-relaxed font-light">
              Explore the distinctive neighborhoods, lakefront retreats, and commuter-friendly towns Joe Prindle serves on both sides of the Illinois–Wisconsin state line.
            </p>
          </header>
        </div>
      </div>

      {/* Sticky Section & Back Navigation Bar */}
      <div className="sticky top-[76px] md:top-[84px] z-30 bg-[#fafaf5]/90 backdrop-blur-md border-b border-primary/10">
        <div className="max-w-7xl mx-auto px-6 md:px-8 py-3.5 flex items-center justify-between gap-4 overflow-x-auto">
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="#lake-county"
              className="px-4 py-2 rounded-xl bg-surface-container text-primary font-semibold text-sm hover:bg-surface-container-high transition-colors whitespace-nowrap"
            >
              Lake County, IL
            </a>
            <a
              href="#southeast-wisconsin"
              className="px-4 py-2 rounded-xl bg-primary text-on-primary font-semibold text-sm hover:opacity-95 transition-opacity whitespace-nowrap"
            >
              Southeast Wisconsin
            </a>
            <a
              href="#mchenry-cook"
              className="px-4 py-2 rounded-xl bg-surface-container text-primary font-semibold text-sm hover:bg-surface-container-high transition-colors whitespace-nowrap"
            >
              McHenry &amp; Cook
            </a>
          </div>
          <Link
            to="/#contact"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline whitespace-nowrap shrink-0"
          >
            Contact Joe <ArrowForwardIcon className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-16">
        {/* Lake County, Illinois Section */}
        <section id="lake-county" className="scroll-mt-40 mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-3">
                <WaterIcon className="w-4 h-4" /> Northern Illinois
              </span>
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary tracking-tight">
                Lake County, Illinois
              </h2>
            </div>
            <p className="text-on-surface-variant max-w-xl font-light leading-relaxed">
              From Chain O&apos;Lakes waterfront homes to wooded forest-preserve subdivisions and Metra commuter towns, Lake County is Joe&apos;s home base.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {lakeCountyHighlights.map((region) => (
              <article
                key={region.name}
                className="group relative overflow-hidden rounded-xxl bg-surface-container-low transition-all hover:bg-surface-container duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={region.image}
                    alt={region.alt}
                    width="640"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl md:text-3xl font-headline font-bold text-primary mb-4">
                    {region.name}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed text-base md:text-lg font-light mb-8">
                    {region.desc}
                  </p>
                  <a
                    href={HOMESMART_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm hover:gap-3 transition-all"
                  >
                    Search Homes in {region.name.replace(', IL', '')}{' '}
                    <ArrowForwardIcon className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 p-8 md:p-12 rounded-xxl bg-surface-container-lowest border border-primary/5">
            <h3 className="font-headline text-2xl font-bold text-primary mb-6">
              More Lake County, IL Communities Served
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalLakeCountyTowns.map((town) => (
                <div key={town.name} className="p-5 rounded-xl bg-surface-container-low">
                  <p className="font-headline font-bold text-lg text-primary mb-1.5">
                    {town.name}, IL
                  </p>
                  <p className="text-sm text-on-surface-variant leading-relaxed font-light">
                    {town.note}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <a
                href={HOMESMART_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm hover:gap-3 transition-all"
              >
                Browse Lake County Listings on HomeSmart <ArrowForwardIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Southeast Wisconsin Section */}
        <section id="southeast-wisconsin" className="scroll-mt-40 mb-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <span className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs mb-3">
                <MapIcon className="w-4 h-4" /> Illinois–Wisconsin Border Market
              </span>
              <h2 className="font-headline text-3xl md:text-5xl font-bold text-primary tracking-tight">
                Southeast Wisconsin
              </h2>
            </div>
            <p className="text-on-surface-variant max-w-xl font-light leading-relaxed">
              Serving buyers and sellers across Kenosha, Walworth, and Racine Counties with deep experience navigating cross-border moves between Illinois and Wisconsin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {southeastWisconsinCounties.map((area) => (
              <article
                key={area.county}
                className="rounded-xxl bg-surface-container-lowest p-8 md:p-10 border border-primary/10 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary/70 mb-2">
                    {area.subtitle}
                  </p>
                  <h3 className="font-headline text-2xl md:text-3xl font-bold text-primary mb-4">
                    {area.county}
                  </h3>
                  <p className="text-on-surface-variant text-sm md:text-base leading-relaxed font-light mb-6">
                    {area.desc}
                  </p>
                  <ul className="flex flex-wrap gap-2 mb-8">
                    {area.towns.map((town) => (
                      <li
                        key={town}
                        className="px-3 py-1.5 rounded-lg bg-surface-container-low text-primary text-xs font-semibold"
                      >
                        {town}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={HOMESMART_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm hover:gap-3 transition-all"
                >
                  Search {area.county.replace(', WI', '')} Homes{' '}
                  <ArrowForwardIcon className="w-4 h-4" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* McHenry & Cook Counties Section */}
        <section id="mchenry-cook" className="scroll-mt-40 mb-24">
          <div className="rounded-xxl bg-surface-container-low p-8 md:p-14">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-6">
              McHenry County &amp; Cook County, Illinois
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-on-surface-variant font-light leading-relaxed">
              <div>
                <h3 className="font-headline text-xl font-bold text-primary mb-2">
                  McHenry County
                </h3>
                <p>
                  From scenic countryside estates and lakeside neighborhoods near McHenry, Spring Grove, and Johnsburg to charming historic towns like Woodstock and Crystal Lake, Joe helps buyers and sellers find space, privacy, and lasting value.
                </p>
              </div>
              <div>
                <h3 className="font-headline text-xl font-bold text-primary mb-2">
                  Cook County Suburbs
                </h3>
                <p>
                  Guiding clients across North and Northwest Cook County suburbs with straightforward market pricing, staging advice, and steady negotiation from first showing through closing.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="p-10 md:p-20 bg-primary rounded-xxl text-on-primary">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-headline font-bold mb-6">
              Looking for the right community along the IL–WI border?
            </h2>
            <p className="text-lg text-on-primary/85 mb-10 font-light leading-relaxed">
              Whether you&apos;re comparing Lake County, IL neighborhoods with Southeast Wisconsin towns or preparing to list your current home, get straightforward local guidance from Joe Prindle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/#contact"
                className="inline-block bg-primary-fixed text-on-primary-fixed px-8 py-4 rounded-xl font-bold text-lg hover:opacity-95 transition-opacity text-center"
              >
                Request a Local Guide
              </Link>
              <a
                href={HOMESMART_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-white/10 border border-white/25 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-colors text-center"
              >
                Browse All Listings
              </a>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 text-primary-fixed font-semibold px-4 py-4 hover:underline"
              >
                <ArrowBackIcon className="w-4 h-4" />
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Regions;
