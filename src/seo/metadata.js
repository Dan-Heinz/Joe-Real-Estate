export const SITE_URL = 'https://www.joeprindlerealestate.com';
export const HOMESMART_URL =
  'https://homesmart.com/real-estate-agent/hs0039/joseph-prindle/001353d4-e50d-3237-91f9-5560b44ea142';

export const OG_IMAGE_URL = `${SITE_URL}/images/hero-estate.webp`;

export const AREA_SERVED = [
  // Counties
  { '@type': 'AdministrativeArea', name: 'Lake County, IL' },
  { '@type': 'AdministrativeArea', name: 'McHenry County, IL' },
  { '@type': 'AdministrativeArea', name: 'Cook County, IL' },
  { '@type': 'AdministrativeArea', name: 'Kenosha County, WI' },
  { '@type': 'AdministrativeArea', name: 'Walworth County, WI' },
  { '@type': 'AdministrativeArea', name: 'Racine County, WI' },
  // Lake County, IL communities
  { '@type': 'City', name: 'Lake Villa, IL' },
  { '@type': 'City', name: 'Lindenhurst, IL' },
  { '@type': 'City', name: 'Antioch, IL' },
  { '@type': 'Place', name: "Chain O'Lakes, IL" },
  { '@type': 'City', name: 'Round Lake, IL' },
  { '@type': 'City', name: 'Fox Lake, IL' },
  { '@type': 'City', name: 'Grayslake, IL' },
  { '@type': 'City', name: 'Gurnee, IL' },
  { '@type': 'City', name: 'Libertyville, IL' },
  { '@type': 'City', name: 'Wadsworth, IL' },
  { '@type': 'City', name: 'Wauconda, IL' },
  // Southeast Wisconsin communities
  { '@type': 'City', name: 'Pleasant Prairie, WI' },
  { '@type': 'City', name: 'Kenosha, WI' },
  { '@type': 'City', name: 'Twin Lakes, WI' },
  { '@type': 'City', name: 'Salem Lakes, WI' },
  { '@type': 'City', name: 'Paddock Lake, WI' },
  { '@type': 'City', name: 'Silver Lake, WI' },
  { '@type': 'City', name: 'Bristol, WI' },
  { '@type': 'City', name: 'Somers, WI' },
  { '@type': 'City', name: 'Lake Geneva, WI' },
  { '@type': 'City', name: 'Genoa City, WI' },
  { '@type': 'City', name: 'Fontana, WI' },
  { '@type': 'City', name: 'Burlington, WI' },
  { '@type': 'City', name: 'Mount Pleasant, WI' },
  { '@type': 'City', name: 'Racine, WI' },
];

export const REAL_ESTATE_AGENT_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'RealEstateAgent',
  '@id': `${SITE_URL}/#agent`,
  name: 'Joe Prindle Real Estate',
  alternateName: 'Joe Prindle, REALTOR®',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/joe.webp`,
  logo: `${SITE_URL}/favicon.svg`,
  telephone: '+1-224-440-2100',
  email: 'joeprindle1@gmail.com',
  description:
    'Joe Prindle is a REALTOR® with HomeSmart Connect, licensed in both Illinois and Wisconsin, bringing 15+ years of real estate experience helping buyers and sellers across Lake County, Illinois and Southeast Wisconsin.',
  areaServed: AREA_SERVED,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Lake Villa',
    addressRegion: 'IL',
    addressCountry: 'US',
  },
  sameAs: [
    HOMESMART_URL,
    'https://www.facebook.com/joe.prindle1/',
    'https://www.instagram.com/joeprindle1/',
    'https://x.com/JoePrindle1',
    'https://www.linkedin.com/in/joeprindlehomes',
  ],
  employee: {
    '@type': 'Person',
    name: 'Joe Prindle',
    jobTitle: 'REALTOR® (Licensed in IL & WI)',
    identifier: [
      {
        '@type': 'PropertyValue',
        propertyID: 'IL Real Estate License',
        value: '475.172530',
      },
      {
        '@type': 'PropertyValue',
        propertyID: 'WI Real Estate License',
        value: '88119 - 94',
      },
    ],
    telephone: '+1-224-440-2100',
    email: 'joeprindle1@gmail.com',
    image: `${SITE_URL}/images/joe.webp`,
    worksFor: {
      '@type': 'RealEstateAgent',
      name: 'HomeSmart Connect',
    },
  },
};

export const ROUTE_META = {
  '/': {
    title: 'Joe Prindle | Lake County IL & SE Wisconsin REALTOR®',
    description:
      'Lake County, IL & Southeast Wisconsin REALTOR® with 15+ years serving Lake Villa, Antioch, Pleasant Prairie, Kenosha, and Lake Geneva. Call 224-440-2100.',
    canonical: `${SITE_URL}/`,
    robots: 'index, follow',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    jsonLd: [REAL_ESTATE_AGENT_SCHEMA],
  },
  '/regions': {
    title: 'Lake County IL & SE Wisconsin Communities | Joe Prindle',
    description:
      'Explore Lake County, IL (Lake Villa, Antioch, Lindenhurst, Grayslake) and SE Wisconsin (Pleasant Prairie, Kenosha, Twin Lakes, Lake Geneva) areas served.',
    canonical: `${SITE_URL}/regions/`,
    robots: 'index, follow',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    jsonLd: [
      REAL_ESTATE_AGENT_SCHEMA,
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Areas Served',
            item: `${SITE_URL}/regions/`,
          },
        ],
      },
    ],
  },
  '/404': {
    title: 'Page Not Found | Joe Prindle Real Estate',
    description:
      'The page you requested could not be found. Return to Joe Prindle Real Estate for Lake County, IL and Southeast Wisconsin homes.',
    canonical: null,
    robots: 'noindex, follow',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    jsonLd: [],
  },
};
