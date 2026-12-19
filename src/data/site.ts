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
  {
    slug: 'acute-psychiatric',
    name: 'Acute psychiatric hospitals',
    intro:
      'Acute wards care for people at their most unwell. Furniture must reduce ligature and concealment risk, resist deliberate damage and stay in place, while still helping the ward feel calm.',
    spaces: ['bedrooms', 'seclusion', 'lounges', 'dining', 'sensory'],
    products: ['cr-bd2', 'cr-bd2-r', 'cr-mt-w-pr', 'cr-tc', 'cr-tuc', 'cr-ca'],
  },
  {
    slug: 'residential-mental-health',
    name: 'Residential and long-stay mental health',
    intro:
      'In longer-stay settings the room becomes a home. The Natura Series adds texture, wider beds and more storage, built to the same safety brief.',
    spaces: ['bedrooms', 'lounges', 'dining', 'reception'],
    products: ['cr-bd-nw', 'cr-obc2-n', 'cr-wrd-2', 'cr-drt-h', 'cr-mdl-cnr', 'cr-mt-psy-pr'],
  },
  {
    slug: 'child-and-adolescent',
    name: 'Child and adolescent mental health',
    intro:
      'Young people need spaces that feel friendly, not clinical. Soft seating, calming pieces and brighter colours, with child-sized pieces in development.',
    spaces: ['child-and-adolescent', 'sensory', 'bedrooms', 'lounges'],
    products: ['securasack', 'cr-bb-slo', 'cr-ca', 'cr-ot-r', 'cr-mdl-otm', 'cr-fd'],
  },
  {
    slug: 'addiction-and-rehabilitation',
    name: 'Addiction and rehabilitation',
    intro:
      'Rehabilitation centres balance a residential feel with the robustness needed during withdrawal and crisis. Calm, durable rooms support recovery.',
    spaces: ['bedrooms', 'lounges', 'dining', 'sensory'],
    products: ['cr-bd-nw', 'cr-wrd-1', 'cr-ca', 'cr-mdl-str', 'cr-drt-x', 'cr-tc'],
  },
  {
    slug: 'autism-and-sensory',
    name: 'Autism and sensory environments',
    intro:
      'Sensory environments need movement, softness and control over stimulation. Calming pieces and a natural palette help people regulate.',
    spaces: ['sensory', 'child-and-adolescent', 'lounges'],
    products: ['cr-ca', 'cr-ca-ups', 'securasack', 'cr-bb-slo', 'cr-ot-r', 'cr-mdl-otm'],
  },
  {
    slug: 'correctional',
    name: 'Correctional facilities',
    intro:
      'Correctional facilities need furniture that withstands deliberate damage, can be secured in place and is quick to search and clean.',
    spaces: ['correctional', 'dining'],
    products: ['cr-drt-ss', 'wood-top-dining', 'cr-bd2', 'cr-mt-w-pr', 'cr-fd', 'cr-tv'],
  },
  {
    slug: 'general-healthcare',
    name: 'Emergency departments and general healthcare',
    intro:
      'Emergency departments and general hospitals increasingly need safe rooms for patients in mental health crisis, and robust waiting areas for everyone.',
    spaces: ['reception', 'seclusion', 'lounges'],
    products: ['cr-wrc-3se', 'cr-tcl', 'cr-bd2', 'cr-mt-w-pr', 'cr-ap', 'cr-tv'],
  },
];

// Ranges now live in products.ts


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

// Other finishes from the 2026 catalogue (pages 40 to 42). Hex values are sampled from the
// catalogue artwork and are indicative only. `check` marks codes that look inconsistent in the
// catalogue and must be confirmed before launch.
export type Finish = { name: string; code: string; hex: string; check?: boolean };
export const finishGroups: { slug: string; name: string; use: string; items: Finish[] }[] = [
  {
    slug: 'plastic',
    name: 'Plastic colours (LLDPE)',
    use: 'Rotomoulded shells: beds, storage, seating, tables and accessories.',
    items: plasticColours,
  },
  {
    slug: 'wood',
    name: 'Wood grains',
    use: 'Table tops and woodgrain accents.',
    items: [
      { name: 'Redwood Cherry', code: 'TT-WG-RWC', hex: '#B1845D' },
      { name: 'Nordic Oak', code: 'TT-WG-NOO', hex: '#DEBFA0' },
      { name: 'Golden Maple', code: 'TT-WG-GOM', hex: '#7C644C' },
      { name: 'Light Cappuccino', code: 'TT-WG-LCUP', hex: '#D0C5B3' },
      { name: 'Soft Grey', code: 'TT-WH-SOG', hex: '#C7C8C3', check: true },
      { name: 'Slate Grey', code: 'TT-WG-SLG', hex: '#787C80' },
    ],
  },
  {
    slug: 'core',
    name: 'Upholstery: core colours',
    use: 'Soft seating, cushions and upholstered pieces.',
    items: [
      { name: 'Silver Whisper', code: 'UP-SIL', hex: '#A3A29E' },
      { name: 'Shadow Slate', code: 'UP-SHS', hex: '#6D6D6D' },
      { name: 'Deep Harbor', code: 'UP-DHR', hex: '#304562' },
      { name: 'Dune Haven', code: 'UP-DHA', hex: '#D3B996' },
      { name: 'Storm Wash', code: 'UP-STW', hex: '#839ABA' },
      { name: 'Botanical Breeze', code: 'UP-BOB', hex: '#6EBFB9' },
      { name: 'Calm Tide', code: 'UP-CAT', hex: '#008E9A' },
      { name: 'Ember Clay', code: 'UP-EMC', hex: '#D05E44' },
    ],
  },
  {
    slug: 'pastel',
    name: 'Upholstery: pastel colours',
    use: 'Softer tones for child and adolescent and residential spaces.',
    items: [
      { name: 'Fresh Meadow', code: 'UP-PFM', hex: '#D3E09B' },
      { name: 'Rose Petal', code: 'UP-PRP', hex: '#F8C5C2' },
      { name: 'Sky Light', code: 'UP-PSL', hex: '#B4CFDA' },
      { name: 'Soft Horizon', code: 'UP-PSH', hex: '#9992B1' },
    ],
  },
  {
    slug: 'fiberguard',
    name: 'Upholstery textiles: Fiber Guard',
    use: 'Woven upholstery textiles.',
    items: [
      { name: 'Haze', code: 'UP-FG-HA', hex: '#95ABA9' },
      { name: 'Smoke', code: 'UP-FG-SM', hex: '#686B79' },
      { name: 'Blush', code: 'UP-FG-BU', hex: '#C3948E' },
      { name: 'Plum', code: 'UP-FG-PL', hex: '#6D3759' },
      { name: 'Feather', code: 'UP-FG-FE', hex: '#AAA5A1' },
      { name: 'Indigo', code: 'UP-FG-ID', hex: '#364063' },
    ],
  },
  {
    slug: 'texture',
    name: 'Upholstery: texture colours',
    use: 'Textured upholstery.',
    items: [
      { name: 'Celadon', code: 'UP-TCA', hex: '#8CA38F' },
      { name: 'Sky', code: 'UP-TSK', hex: '#95B5B0' },
      { name: 'Heritage Blue', code: 'UP-THB', hex: '#6A7480' },
      { name: 'Cobble', code: 'UP-TCO', hex: '#817E6F' },
    ],
  },
  {
    slug: 'pu',
    name: 'Polyurethane mattress material',
    use: 'Mattress covers.',
    items: [
      { name: 'Indigo Depth', code: 'PU-ID', hex: '#344D68' },
      { name: 'Onyx', code: 'PU-OX', hex: '#1E1E1F' },
      { name: 'Daybreak', code: 'PU-DB', hex: '#9CBDCE' },
      { name: 'Violet Calm', code: 'PU-VC', hex: '#7A507D' },
      { name: 'Steel Eclipse', code: 'PU-SC', hex: '#CBCDC8' },
      { name: 'Pulse Blue', code: 'PU-PBL', hex: '#4182B6' },
    ],
  },
  {
    slug: 'crib7',
    name: 'Crib 7 material',
    use: 'Mattress covers.',
    items: [{ name: 'Ashgrain Grey', code: 'C7-ASH', hex: '#585858' }],
  },
  {
    slug: 'pvc',
    name: 'Anti-vandal mattress material (PVC)',
    use: 'Anti-vandal mattress covers.',
    items: [
      { name: 'Midnight Blue', code: 'CR-TRO', hex: '#344D68', check: true },
      { name: 'Riverstone Grey', code: 'CR-MID', hex: '#6E6D6B', check: true },
    ],
  },
];
