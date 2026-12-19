// The Spaces taxonomy from the website roadmap, mapped to the 2026 catalogue.
// Only "bedrooms" has a full page in the Phase 1 design prototype.

export type Space = {
  slug: string;
  name: string;
  short: string;
  image: string;
  built: boolean;
};

export const spaces: Space[] = [
  {
    slug: 'bedrooms',
    name: 'Patient bedrooms',
    short: 'Acute, residential and longer-stay rooms that feel like a place to rest.',
    image: '/images/rooms/bedroom-natura-wide.webp',
    built: true,
  },
  {
    slug: 'lounges',
    name: 'Lounges and day rooms',
    short: 'Soft, configurable seating for communal and therapeutic spaces.',
    image: '/images/rooms/lounge-arava.webp',
    built: false,
  },
  {
    slug: 'dining',
    name: 'Dining rooms',
    short: 'Stable, easy-clean tables and seating for shared meals.',
    image: '/images/rooms/dining-helix.webp',
    built: false,
  },
  {
    slug: 'sensory',
    name: 'Sensory and de-escalation rooms',
    short: 'Calming pieces for the moments when setting determines outcome.',
    image: '/images/rooms/sensory-calmadillo.webp',
    built: false,
  },
  {
    slug: 'seclusion',
    name: 'Seclusion and low-stimulus rooms',
    short: 'Robust, minimal furnishing for the highest-risk settings.',
    image: '/images/rooms/bedroom-taper.webp',
    built: false,
  },
  {
    slug: 'reception',
    name: 'Reception and waiting areas',
    short: 'A calm first impression for patients, families and staff.',
    image: '/images/rooms/waiting-harvest.webp',
    built: false,
  },
  {
    slug: 'child-and-adolescent',
    name: 'Child and adolescent spaces',
    short: 'Safe, cheerful furniture scaled for younger people.',
    image: '/images/coming-soon/kids-room.webp',
    built: false,
  },
  {
    slug: 'correctional',
    name: 'Correctional cells and day rooms',
    short: 'Secure, tamper-resistant furniture for correctional facilities.',
    image: '/images/rooms/correctional-dining.webp',
    built: false,
  },
];

export const comingSoon = [
  {
    name: 'Nook Bench',
    note: 'Straight and corner modules with seat pads and planter, for bedrooms and lounges.',
    image: '/images/coming-soon/nook-bench-room.webp',
    spaces: ['bedrooms', 'lounges'],
  },
  {
    name: 'Natura Bed',
    note: 'A single Natura bed with the series’ nature-inspired texture.',
    image: '/images/coming-soon/natura-bed-room.webp',
    spaces: ['bedrooms'],
  },
  {
    name: 'Natura 3-Tier Locker',
    note: 'Bedside storage with an optional door.',
    image: '/images/coming-soon/natura-locker-room.webp',
    spaces: ['bedrooms'],
  },
  {
    name: 'Kids Taper Chair and Table',
    note: 'Child-sized seating and tables for child and adolescent units.',
    image: '/images/coming-soon/kids-room.webp',
    spaces: ['child-and-adolescent'],
  },
  {
    name: 'TV Protector',
    note: 'A new rounded rotomoulded housing for televisions.',
    image: '/images/coming-soon/tv-protector-room.webp',
    spaces: ['lounges'],
  },
  {
    name: 'Privacy Screen',
    note: 'A moulded privacy screen for bathrooms and cells.',
    image: '/images/coming-soon/privacy-screen-room.webp',
    spaces: ['correctional', 'reception'],
  },
];
