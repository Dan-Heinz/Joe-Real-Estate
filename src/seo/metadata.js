export const SITE_URL = 'https://www.joeprindlerealestate.com';
export const HOMESMART_URL =
  'https://homesmart.com/real-estate-agent/hs0039/joseph-prindle/001353d4-e50d-3237-91f9-5560b44ea142';
export const ZILLOW_URL = 'https://www.zillow.com/profile/joeprindle1';
export const REALTOR_URL =
  'https://www.realtor.com/realestateagents/57f93b8fd43c64010087b2d4';

export const OG_IMAGE_URL = `${SITE_URL}/images/hero-estate.webp`;
export const OG_IMAGE_WIDTH = 1376;
export const OG_IMAGE_HEIGHT = 768;
export const OG_IMAGE_ALT =
  'Twilight lakeside home with warm illuminated windows in Lake County, IL and Southeast Wisconsin';
export const LOGO_IMAGE_URL = `${SITE_URL}/images/logo.png`;

export const SAME_AS_PROFILES = [
  HOMESMART_URL,
  ZILLOW_URL,
  REALTOR_URL,
  'https://www.facebook.com/joe.prindle1/',
  'https://www.instagram.com/joeprindle1/',
  'https://x.com/JoePrindle1',
  'https://www.linkedin.com/in/joeprindlehomes',
];

export const OFFICE_ADDRESS = {
  '@type': 'PostalAddress',
  addressLocality: 'Libertyville',
  addressRegion: 'IL',
  postalCode: '60048',
  addressCountry: 'US',
};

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

export const REAL_ESTATE_AGENT_NODE = {
  '@type': 'RealEstateAgent',
  '@id': `${SITE_URL}/#agent`,
  name: 'Joe Prindle Real Estate',
  alternateName: 'Joe Prindle, REALTOR®',
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    '@id': `${SITE_URL}/#logo`,
    url: LOGO_IMAGE_URL,
    contentUrl: LOGO_IMAGE_URL,
    width: 512,
    height: 512,
    caption: 'Joe Prindle Real Estate',
  },
  image: [`${SITE_URL}/images/joe.webp`, OG_IMAGE_URL],
  telephone: '+1-224-440-2100',
  email: 'joeprindle1@gmail.com',
  description:
    'Joe Prindle is a REALTOR® with HomeSmart Connect Libertyville, licensed in both Illinois and Wisconsin, bringing 15+ years of real estate experience helping buyers and sellers across Lake County, Illinois and Southeast Wisconsin.',
  address: OFFICE_ADDRESS,
  parentOrganization: {
    '@type': 'RealEstateAgent',
    name: 'HomeSmart Connect Libertyville',
    url: 'https://homesmart.com/',
    address: OFFICE_ADDRESS,
  },
  founder: { '@id': `${SITE_URL}/#joe-prindle` },
  employee: { '@id': `${SITE_URL}/#joe-prindle` },
  areaServed: AREA_SERVED,
  sameAs: SAME_AS_PROFILES,
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Real Estate Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Home Buyer Representation',
          description:
            'Local guidance for home buyers across Lake County, IL and Southeast Wisconsin, including school districts, commutes, and negotiations.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Home Seller Representation',
          description:
            'Market pricing, staging advice, and negotiation for homeowners selling in Northern Illinois and Southeast Wisconsin.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Lakefront & Waterfront Real Estate Guidance',
          description:
            "Waterfront buying and selling advice across Chain O'Lakes, Lake Villa, Twin Lakes, Silver Lake, and Lake Geneva.",
        },
      },
    ],
  },
};

export const JOE_PRINDLE_PERSON_NODE = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#joe-prindle`,
  name: 'Joe Prindle',
  jobTitle: 'REALTOR® (Licensed in IL & WI)',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/images/joe.webp`,
  telephone: '+1-224-440-2100',
  email: 'joeprindle1@gmail.com',
  worksFor: { '@id': `${SITE_URL}/#agent` },
  affiliation: {
    '@type': 'RealEstateAgent',
    name: 'HomeSmart Connect Libertyville',
    url: 'https://homesmart.com/',
  },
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
  hasCredential: [
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Real Estate License',
      name: 'Illinois Real Estate License #475.172530',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'State of Illinois',
      },
    },
    {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Real Estate License',
      name: 'Wisconsin Real Estate License #88119 - 94',
      recognizedBy: {
        '@type': 'GovernmentOrganization',
        name: 'State of Wisconsin',
      },
    },
  ],
  sameAs: SAME_AS_PROFILES,
};

export const WEBSITE_NODE = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'Joe Prindle Real Estate',
  description:
    'Lake County, IL & Southeast Wisconsin real estate services by Joe Prindle, REALTOR®.',
  inLanguage: 'en-US',
  publisher: { '@id': `${SITE_URL}/#agent` },
};

export const HOME_SCHEMA_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    WEBSITE_NODE,
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: 'Joe Prindle | Lake County IL & SE Wisconsin REALTOR®',
      description:
        'Lake County, IL & Southeast Wisconsin REALTOR® with 15+ years serving Lake Villa, Antioch, Pleasant Prairie, Kenosha, and Lake Geneva. Call 224-440-2100.',
      inLanguage: 'en-US',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#agent` },
      mainEntity: { '@id': `${SITE_URL}/#agent` },
      primaryImageOfPage: {
        '@type': 'ImageObject',
        url: OG_IMAGE_URL,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
      },
    },
    REAL_ESTATE_AGENT_NODE,
    JOE_PRINDLE_PERSON_NODE,
  ],
};

export const REGIONS_SCHEMA_GRAPH = {
  '@context': 'https://schema.org',
  '@graph': [
    WEBSITE_NODE,
    {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/regions/#webpage`,
      url: `${SITE_URL}/regions/`,
      name: 'Lake County IL & SE Wisconsin Communities | Joe Prindle',
      description:
        'Explore Lake County, IL (Lake Villa, Antioch, Lindenhurst, Grayslake) and SE Wisconsin (Pleasant Prairie, Kenosha, Twin Lakes, Lake Geneva) areas served.',
      inLanguage: 'en-US',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#agent` },
      breadcrumb: { '@id': `${SITE_URL}/regions/#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/regions/#breadcrumb`,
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
    {
      '@type': 'RealEstateAgent',
      '@id': `${SITE_URL}/#agent`,
      name: 'Joe Prindle Real Estate',
      url: `${SITE_URL}/`,
      telephone: '+1-224-440-2100',
      email: 'joeprindle1@gmail.com',
      address: OFFICE_ADDRESS,
    },
  ],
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
    jsonLd: [HOME_SCHEMA_GRAPH],
  },
  '/regions': {
    title: 'Lake County IL & SE Wisconsin Communities | Joe Prindle',
    description:
      'Explore Lake County, IL (Lake Villa, Antioch, Lindenhurst, Grayslake) and SE Wisconsin (Pleasant Prairie, Kenosha, Twin Lakes, Lake Geneva) areas served.',
    canonical: `${SITE_URL}/regions/`,
    robots: 'index, follow',
    ogType: 'website',
    ogImage: OG_IMAGE_URL,
    jsonLd: [REGIONS_SCHEMA_GRAPH],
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
