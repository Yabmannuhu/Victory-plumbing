export type PageId = 'home' | 'services' | 'about' | 'our-work' | 'contact';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortSummary: string;
  description: string;
  typicalTasks: string[];
  image?: string;
  imageAlt?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Bathrooms & Showers' | 'Taps & Basins' | 'Pipework & Systems';
  locationLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
}

export interface AboutPlaceholder {
  id: string;
  field: string;
  statusLabel: string;
  placeholderCopy: string;
  guidanceNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  name: 'Victory Plumbing Services',
  category: 'Plumbing services',
  streetAddress: "Flat 10, St James's Court",
  area: 'Didsbury',
  city: 'Manchester',
  postcode: 'M20 2SD',
  country: 'United Kingdom',
  fullAddress: "Flat 10, St James's Court, Didsbury, Manchester, M20 2SD",
  phoneDisplay: '+44 7553 345752',
  phoneHref: 'tel:+447553345752',
  googleMapsUrl:
    'https://www.google.com/maps/place/Victory+plumbing+services/@53.4065131,-2.2295672',
  coordinates: {
    lat: 53.4065131,
    lng: -2.2295672,
  },
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_didsbury_bathroom_1795882475218.jpg',
  alt: 'Illustrative modern bathroom installation featuring white ceramic tiles, oak vanity, and chrome brassware in a bright Manchester home',
};

export const PROPOSED_SERVICES: ServiceItem[] = [
  {
    id: 'general-plumbing-repairs',
    number: '01',
    title: 'General Plumbing Repairs',
    shortSummary:
      'Day-to-day domestic fault finding, pipe repairs, isolation valves, and essential household plumbing fixes.',
    description:
      'Proposed category covering common household plumbing faults across residential properties in Didsbury and nearby Manchester neighbourhoods. Specific callout terms and scope are subject to confirmation with Victory Plumbing Services.',
    typicalTasks: [
      'Investigating noisy, banging, or air-locked pipework',
      'Replacing faulty stopcocks and isolation valves',
      'Repairing damaged or corroded internal water supply pipes',
      'Resolving low water pressure or intermittent flow issues',
    ],
    image: '/src/assets/images/service_pipework_engineering_1795882476101.jpg',
    imageAlt: 'Illustrative precision domestic copper pipework and isolation valve installation',
  },
  {
    id: 'leak-detection-and-repairs',
    number: '02',
    title: 'Leak Detection and Repairs',
    shortSummary:
      'Tracing hidden drips, weeping joints, under-sink leaks, and damp pipe connections before damage spreads.',
    description:
      'Proposed service focused on identifying the source of water leaks in kitchens, bathrooms, airing cupboards, and accessible pipe runs, followed by targeted repair work.',
    typicalTasks: [
      'Locating weeping compression fittings and soldered joints',
      'Repairing dripping waste traps and overflow connections',
      'Addressing moisture around bath seals, cisterns, and pipe boxing',
      'Replacing perished washers, seals, and flexible hoses',
    ],
  },
  {
    id: 'tap-and-toilet-repairs',
    number: '03',
    title: 'Tap and Toilet Repairs',
    shortSummary:
      'Fixing dripping taps, stiff mixer cartridges, running cisterns, and faulty flush mechanisms.',
    description:
      'Proposed repair and component replacement category for kitchen taps, bathroom mixers, close-coupled toilets, and concealed cisterns.',
    typicalTasks: [
      'Replacing worn ceramic disc cartridges and tap valves',
      'Fixing continuously running or slow-filling toilet cisterns',
      'Replacing dual-flush syphons, inlet valves, and push buttons',
      'Re-securing loose basin, bath, and kitchen monobloc taps',
    ],
    image: '/src/assets/images/service_brassware_taps_1795882475924.jpg',
    imageAlt: 'Illustrative polished chrome kitchen mixer tap over a white ceramic sink',
  },
  {
    id: 'bathroom-installations',
    number: '04',
    title: 'Bathroom Installations',
    shortSummary:
      'First-fix and second-fix plumbing for bathroom suites, walk-in showers, baths, and cloakrooms.',
    description:
      'Proposed installation category covering plumbing pipework and sanitaryware fitting for full bathroom refurbishments, en-suites, and downstairs cloakrooms.',
    typicalTasks: [
      'Installing baths, shower trays, and thermostatic mixer valves',
      'Fitting wall-hung or floor-standing WCs and concealed frames',
      'Connecting vanity units, basins, and heated towel rails',
      'Coordinating neat waste falls and hot/cold supply feeds',
    ],
    image: '/src/assets/images/work_modern_shower_1795882476408.jpg',
    imageAlt: 'Illustrative modern walk-in shower enclosure with thermostatic valve and porcelain tiling',
  },
  {
    id: 'basin-and-sink-repairs',
    number: '05',
    title: 'Basin and Sink Repairs',
    shortSummary:
      'Resolving slow-draining sinks, leaking bottle traps, damaged pop-up wastes, and silicone seals.',
    description:
      'Proposed maintenance and repair service for bathroom hand basins, utility rooms, and kitchen sinks, restoring clean drainage and watertight joints.',
    typicalTasks: [
      'Clearing and replacing blocked or leaking U-bends and bottle traps',
      'Fitting new slotted/unslotted click-clack and pop-up wastes',
      'Re-sealing basin perimeters and re-securing wall brackets',
      'Connecting kitchen sink wastes and appliance standpipes',
    ],
    image: '/src/assets/images/work_cloakroom_basin_1795882476904.jpg',
    imageAlt: 'Illustrative contemporary ceramic cloakroom basin with chrome bottle trap and mixer tap',
  },
  {
    id: 'plumbing-replacements',
    number: '06',
    title: 'Plumbing Replacements',
    shortSummary:
      'Upgrading dated taps, tired sanitaryware, corroded pipe sections, and worn domestic fittings.',
    description:
      'Proposed replacement work for homeowners and landlords wishing to modernise older fixtures or swap failing components with reliable new fittings.',
    typicalTasks: [
      'Like-for-like kitchen and bathroom tap upgrades',
      'Replacing cracked basins, pedestals, or older toilet pans',
      'Swapping aged braided flexi-tails and worn isolation valves',
      'Updating utility pipework layouts for new appliances',
    ],
  },
  {
    id: 'property-plumbing-maintenance',
    number: '07',
    title: 'Property Plumbing Maintenance',
    shortSummary:
      'Routine plumbing checks and preventative upkeep for homeowners, landlords, and managed residential properties.',
    description:
      'Proposed maintenance option aimed at keeping domestic plumbing systems reliable across rented and owner-occupied homes in Didsbury and South Manchester.',
    typicalTasks: [
      'Inspecting visible pipework, traps, and stopcocks for early wear',
      'Checking toilet flush mechanisms and overflow valves',
      'Refreshing worn bath and basin perimeter seals',
      'Pre-tenancy or seasonal residential plumbing checks',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'didsbury-bathroom-suite',
    title: 'Full Bathroom & Freestanding Tub Layout',
    category: 'Bathrooms & Showers',
    locationLabel: 'Illustrative Example · Period Residence Style',
    summary:
      'Concept reference showing clean first-fix and second-fix alignment across a freestanding bath, oak vanity basin, and glass shower enclosure.',
    image: '/src/assets/images/hero_didsbury_bathroom_1795882475218.jpg',
    imageAlt: 'Illustrative modern British bathroom refurbishment with chrome fittings and white tiling',
  },
  {
    id: 'walk-in-thermostatic-shower',
    title: 'Walk-In Rainfall Shower & Concealed Valve',
    category: 'Bathrooms & Showers',
    locationLabel: 'Illustrative Example · Contemporary En-Suite',
    summary:
      'Concept reference demonstrating concealed thermostatic valve installation, frameless enclosure, and porcelain wall finish.',
    image: '/src/assets/images/work_modern_shower_1795882476408.jpg',
    imageAlt: 'Illustrative walk-in rainfall shower enclosure with concealed chrome valve',
  },
  {
    id: 'kitchen-monobloc-mixer',
    title: 'Kitchen Monobloc Mixer & Ceramic Sink',
    category: 'Taps & Basins',
    locationLabel: 'Illustrative Example · Kitchen Brassware',
    summary:
      'Concept reference showing neat monobloc tap replacement and watertight waste assembly on a ceramic Belfast-style sink.',
    image: '/src/assets/images/service_brassware_taps_1795882475924.jpg',
    imageAlt: 'Illustrative polished chrome kitchen mixer tap with running water over ceramic sink',
  },
  {
    id: 'cloakroom-basin-trap',
    title: 'Wall-Hung Cloakroom Basin & Chrome Bottle Trap',
    category: 'Taps & Basins',
    locationLabel: 'Illustrative Example · Compact Cloakroom',
    summary:
      'Concept reference featuring exposed chrome bottle trap plumbing, angled isolation valves, and compact wall-mounted ceramic basin.',
    image: '/src/assets/images/work_cloakroom_basin_1795882476904.jpg',
    imageAlt: 'Illustrative compact cloakroom basin with chrome bottle trap',
  },
  {
    id: 'copper-manifold-pipework',
    title: 'Precision Copper Pipework & Isolation Valves',
    category: 'Pipework & Systems',
    locationLabel: 'Illustrative Example · Utility Pipework',
    summary:
      'Concept reference illustrating tidy horizontal and vertical copper runs, labelled isolation valves, and uniform wall clipping.',
    image: '/src/assets/images/service_pipework_engineering_1795882476101.jpg',
    imageAlt: 'Illustrative neat copper pipework with brass isolation valves on a white wall',
  },
];

export const ABOUT_PLACEHOLDERS: AboutPlaceholder[] = [
  {
    id: 'history',
    field: 'Company History & Founding Year',
    statusLabel: 'Placeholder — Awaiting Owner Details',
    placeholderCopy:
      '[Insert verified founding year, background story, and how Victory Plumbing Services began serving Didsbury & Manchester.]',
    guidanceNote:
      'No founding date or years-in-business claim has been invented in this concept.',
  },
  {
    id: 'qualifications',
    field: 'Qualifications & Trade Registrations',
    statusLabel: 'Placeholder — Awaiting Verification',
    placeholderCopy:
      '[Insert verified plumbing qualifications, NVQ levels, WaterSafe or CIPHE membership numbers if applicable.]',
    guidanceNote:
      'Only verified, current registrations should be published once confirmed by the business.',
  },
  {
    id: 'insurance',
    field: 'Insurance & Workmanship Terms',
    statusLabel: 'Placeholder — Awaiting Verification',
    placeholderCopy:
      '[Insert confirmed public liability insurance policy level and written workmanship warranty terms.]',
    guidanceNote:
      'Insurance limits and guarantee periods are intentionally left unstated until confirmed.',
  },
  {
    id: 'hours',
    field: 'Operating Hours & Callout Availability',
    statusLabel: 'Placeholder — Awaiting Confirmation',
    placeholderCopy:
      '[Insert standard Monday–Saturday opening hours and whether emergency or weekend callouts are offered.]',
    guidanceNote:
      '24/7 availability is not claimed unless confirmed by Victory Plumbing Services.',
  },
  {
    id: 'coverage',
    field: 'Team Structure & Exact Service Radius',
    statusLabel: 'Placeholder — Awaiting Confirmation',
    placeholderCopy:
      '[Insert whether the business operates as an independent sole trader or team, plus confirmed Greater Manchester postcodes covered.]',
    guidanceNote:
      'Currently anchored to the verified Didsbury, Manchester M20 2SD business address.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-area',
    question: 'Where is Victory Plumbing Services based?',
    answer:
      "Victory Plumbing Services is located at Flat 10, St James's Court, Didsbury, Manchester, M20 2SD. Please call +44 7553 345752 to confirm whether your property falls within the active coverage area.",
  },
  {
    id: 'faq-services',
    question: 'Are all listed services currently confirmed?',
    answer:
      'This website concept presents proposed residential plumbing categories — including general repairs, leak detection, tap and toilet repairs, bathroom installations, basin repairs, replacements, and property maintenance — pending final confirmation of exact service scope from the business owner.',
  },
  {
    id: 'faq-quote',
    question: 'How can I request a quotation or discuss a plumbing job?',
    answer:
      'You can call Victory Plumbing Services directly on +44 7553 345752 to speak about your requirements, or use the Request a Quote form on the Contact page once a live form submission service is connected.',
  },
  {
    id: 'faq-hours',
    question: 'What are the operating hours or emergency callout options?',
    answer:
      'Verified operating hours and callout availability are currently marked as placeholders awaiting confirmation from the business owner. Calling +44 7553 345752 is the quickest way to check current availability.',
  },
  {
    id: 'faq-photos',
    question: 'Are the project photos on this site real completed jobs?',
    answer:
      'No — all photographs currently shown on this website proposal are clearly labelled as illustrative concept images to demonstrate the layout and visual standard. They are ready to be replaced with verified Victory Plumbing Services project photography.',
  },
];
