export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  summary: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  isEmergency?: boolean;
}

export const BUSINESS_INFO = {
  brandShort: 'R.A.M Plumbing & Heating',
  brandFull: 'R.A.M Plumbing & Heating Solutions',
  phoneDisplay: '+44 7375 946644',
  phoneHref: 'tel:+447375946644',
  email: 'plumbing.rossmccrea@gmail.com',
  emailHref: 'mailto:plumbing.rossmccrea@gmail.com',
  location: 'Newtownabbey, Belfast & Surrounding Areas',
  availability: 'Always Open · 24/7 Emergency Call-outs',
  ratingSummary: '100% Recommend (6 reviews)',
  sector: 'Domestic & Commercial Plumbing & Heating',
} as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'emergency-plumbing',
    number: '01',
    title: '24/7 Emergency Plumbing',
    shortLabel: '24/7 Emergency Plumbing',
    summary:
      'Rapid-response call-outs day and night for burst pipes, sudden leaks, overflowing tanks, and urgent boiler breakdowns across Newtownabbey and Belfast.',
    highlights: ['Always open 24/7', 'Rapid local dispatch', 'Domestic & commercial'],
    featured: true,
    isEmergency: true,
  },
  {
    id: 'boiler-installation-repairs',
    number: '02',
    title: 'Boiler Installation & Repairs',
    shortLabel: 'Oil Fired Boiler Installation & Repairs',
    summary:
      'Specialist oil-fired boiler installations, fault diagnostics, component replacements, and routine servicing built for dependable year-round warmth.',
    highlights: ['Oil fired boilers', 'Breakdowns & repairs', 'Efficiency upgrades'],
    image: '/src/assets/images/boiler_copper_installation_1795887247001.jpg',
    imageAlt: 'Newly installed high-efficiency boiler with precision copper pipework manifold',
  },
  {
    id: 'bathroom-installations',
    number: '03',
    title: 'Bathroom Installations',
    shortLabel: 'Bathroom Installations',
    summary:
      'End-to-end bathroom fitting from first-fix pipework and concealed valves to freestanding baths, walk-in showers, and finished sanitaryware.',
    highlights: ['Full suite fitting', 'Wetrooms & enclosures', 'Clean pipework'],
    image: '/src/assets/images/luxury_bathroom_craft_1795887247510.jpg',
    imageAlt: 'Modern bespoke bathroom vanity, ceramic basin, and brushed chrome tap installation',
  },
  {
    id: 'heating-systems-radiators',
    number: '04',
    title: 'Heating Systems & Radiators',
    shortLabel: 'Heating Systems & Radiators',
    summary:
      'Complete central heating upgrades, multi-zone controls, thermostatic radiator valves, and designer or standard radiator installations.',
    highlights: ['Full heating systems', 'Radiator upgrades', 'System balancing'],
    image: '/src/assets/images/modern_radiator_living_1795887246432.jpg',
    imageAlt: 'Modern vertical column radiator installed cleanly in a bright residential hallway',
  },
  {
    id: 'power-flushing',
    number: '05',
    title: 'Power Flushing',
    shortLabel: 'Power Flushing',
    summary:
      'Deep high-flow system cleansing to clear iron oxide sludge, scale, and cold spots—restoring full radiator heat and protecting your boiler.',
    highlights: ['Removes sludge & scale', 'Fixes cold radiator spots', 'Protects boiler pump'],
  },
  {
    id: 'taps-showers-repairs',
    number: '06',
    title: 'Taps, Showers & General Repairs',
    shortLabel: 'Taps, Showers & General Repairs',
    summary:
      'Reliable everyday plumbing maintenance including electric shower replacements, kitchen and basin taps, leaking valves, cisterns, and pipe repairs.',
    highlights: ['Electric showers', 'Taps & mixer valves', 'General plumbing repairs'],
  },
];

export const TRUST_POINTS = [
  {
    title: 'Fully qualified & experienced',
    detail: 'Skilled workmanship on domestic homes and commercial properties.',
  },
  {
    title: '24/7 Emergency Call-outs',
    detail: 'Direct response when burst pipes or heating faults strike unexpectedly.',
  },
  {
    title: 'Domestic & Commercial',
    detail: 'Tailored plumbing and heating support for homeowners, landlords, and businesses.',
  },
  {
    title: '100% Recommend (6 reviews)',
    detail: 'Trusted by local clients for punctuality, tidy work, and transparent pricing.',
  },
  {
    title: 'Serving Newtownabbey, Belfast & surrounding areas',
    detail: 'Local coverage with fast arrival across Greater Belfast and County Antrim.',
  },
  {
    title: 'Always open',
    detail: 'Available around the clock whenever you need dependable plumbing help.',
  },
] as const;
