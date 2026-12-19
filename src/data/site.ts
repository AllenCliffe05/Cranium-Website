// Site-wide content. When a CMS is added, these become CMS "settings" documents.

export const site = {
  name: 'Cranium Medical Products',
  shortName: 'Cranium',
  tagline: 'Healing Spaces',
  brandLine:
    'Safe, durable furniture for demanding environments, designed to feel like care, not containment.',
  phone: '+27 10 615 0816',
  phoneHref: 'tel:+27106150816',
  email: 'info@craniumsa.co.za',
  url: 'https://www.craniumsa.co.za',
  founded: 2018,
};

export const nav = [
  { label: 'Spaces', href: '/spaces/' },
  { label: 'Products', href: '/products/' },
  { label: 'Resources', href: '/resources/' },
  { label: 'About', href: '/about/' },
  { label: 'Partner with us', href: '/partner/' },
  { label: 'Contact', href: '/contact/' },
];

export const bookMeetingHref = '/contact/#book-a-meeting';

export const pillars = [
  {
    title: 'Safe by design',
    body: 'Rounded forms, sealed construction and no exposed fixings reduce ligature and concealment risk throughout the room.',
    icon: 'shield',
  },
  {
    title: 'Built for demanding environments',
    body: 'One-piece rotomoulded LLDPE shells made for deliberate stress, institutional cleaning and daily heavy use.',
    icon: 'strength',
  },
  {
    title: 'Beautiful healing environments',
    body: 'Nature-inspired textures and a colour palette drawn from the natural world, so rooms feel calm and dignified.',
    icon: 'leaf',
  },
  {
    title: 'Specialist, end to end',
    body: 'Designed and made in-house, from concept and prototyping through rotomoulding, upholstery and quality control.',
    icon: 'hands',
  },
];

export const sectors = [
  'Acute psychiatric hospitals',
  'Residential and long-stay mental health',
  'Child and adolescent mental health',
  'Addiction and rehabilitation',
  'Autism and sensory environments',
  'Correctional facilities',
  'Emergency departments and general healthcare',
];

export const ranges = [
  {
    name: 'Taper Range',
    slug: 'taper',
    summary: 'Seamless rotomoulded LLDPE across a complete ward, specified from a single system.',
    image: '/images/rooms/lounge-taper.webp',
  },
  {
    name: 'Natura Series',
    slug: 'natura',
    summary: 'Nature-inspired surface texture and therapeutic colour, built to full safety specification.',
    image: '/images/rooms/bedroom-cupboard.webp',
  },
  {
    name: 'Arava Modular Range',
    slug: 'arava',
    summary: 'Upholstered modular couches and ottomans for communal and therapeutic spaces.',
    image: '/images/rooms/lounge-arava.webp',
  },
  {
    name: 'Calmadillo Range',
    slug: 'calmadillo',
    summary: 'A therapeutic rocking unit designed for de-escalation and self-regulation.',
    image: '/images/rooms/sensory-calmadillo.webp',
  },
  {
    name: 'Harvest Range',
    slug: 'harvest',
    summary: 'Dining and waiting-area tables and seating in LLDPE, stainless steel and timber.',
    image: '/images/rooms/waiting-harvest.webp',
  },
  {
    name: 'Luna Series',
    slug: 'luna',
    summary: 'Three mattresses, each specified by acuity level, from anti-vandal to premium.',
    image: '/images/rooms/bedroom-taper.webp',
  },
];

export const resources = [
  { title: 'Product catalogue 2026', type: 'PDF brochure', status: 'available' },
  { title: 'Colour and finish guide', type: 'PDF guide', status: 'available' },
  { title: 'Product data sheets', type: 'PDF per product', status: 'in-preparation' },
  { title: 'BIM and CAD files', type: 'Revit, DWG', status: 'in-preparation' },
  { title: 'Test reports', type: 'On request', status: 'on-request' },
  { title: 'Installation and care guides', type: 'PDF per range', status: 'in-preparation' },
] as const;

// Plastic (LLDPE) colours from the 2026 catalogue. Hex values are sampled from the
// catalogue artwork and are indicative only; physical swatches remain the reference.
export const plasticColours = [
  { name: 'Birch Grey', code: 'PL-BG', hex: '#CCC3BA' },
  { name: 'Gull Wing', code: 'PL-GW', hex: '#98A3A4' },
  { name: 'Walk Away', code: 'PL-WA', hex: '#84906F' },
  { name: 'Granite', code: 'PL-GR', hex: '#A19B94' },
  { name: 'Torres Blue', code: 'PL-TB', hex: '#3D7384' },
  { name: 'Basalt', code: 'PL-BAS', hex: '#525D60' },
  { name: 'Night Out', code: 'PL-NO', hex: '#7DB1D9' },
  { name: 'Blue Crane', code: 'PL-BC', hex: '#38486C' },
  { name: 'Endless Summer', code: 'PL-ES', hex: '#45BFCA' },
  { name: 'Peach Melba', code: 'PL-PM', hex: '#F1B17D' },
  { name: 'Dearly', code: 'PL-DE', hex: '#C89DC5' },
  { name: 'Hear Me Roar', code: 'PL-HMR', hex: '#F4CCDF' },
];
