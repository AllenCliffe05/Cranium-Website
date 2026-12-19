// The Spaces taxonomy from the website roadmap, mapped to the 2026 catalogue.
// Each space has its own page built from this data (src/pages/spaces/[slug].astro).

import type { SpaceSlug } from './products';

export type SpaceGroup = {
  id: string;
  label: string;
  heading: string;
  body: string;
  image: string;
  products: string[]; // product slugs
};

export type Space = {
  slug: SpaceSlug;
  name: string;
  short: string;
  title: string; // SEO title
  description: string; // SEO description
  heading: string;
  intro: string;
  image: string;
  imageAlt: string;
  gallery: { src: string; alt: string }[];
  groups: SpaceGroup[];
  risks: { risk: string; answer: string }[];
  palettes: { name: string; colours: string[]; note: string }[];
  glance: { value: string; label: string }[];
  needsClinicalReview?: boolean;
};

const commonRisks = {
  ligature: {
    risk: 'Ligature points',
    answer: 'Rounded, seamless forms with no exposed rails, anchor points or protrusions.',
  },
  stash: {
    risk: 'Hidden items',
    answer: 'Sealed construction removes the crevices and cavities that create concealment risks.',
  },
  weapon: {
    risk: 'Furniture used as a weapon',
    answer: 'Pieces can be sand-filled for weight, and key items can be anchored to the floor or wall.',
  },
  cleaning: {
    risk: 'Cleaning and infection control',
    answer: 'Non-porous, continuous surfaces designed to withstand institutional cleaning chemicals.',
  },
  tamper: {
    risk: 'Tampering',
    answer: 'Tamper-resistant fixings and no exposed hardware.',
  },
  institutional: {
    risk: 'An institutional feel',
    answer: 'Natural textures, woodgrain accents and a calm colour palette so the room feels cared for.',
  },
};

export const spaces: Space[] = [
  {
    slug: 'bedrooms',
    name: 'Patient bedrooms',
    short: 'Acute, residential and longer-stay rooms that feel like a place to rest.',
    title: 'Mental health bedroom furniture: anti-ligature beds and storage | Cranium',
    description:
      'Anti-ligature beds, bedside lockers, wardrobes and desks for acute and residential mental health bedrooms. Seamless rotomoulded furniture designed to feel calm, safe and dignified.',
    heading: 'A room to rest, recover and feel at home.',
    intro:
      'A patient bedroom is where people spend most of their time, and often where they are alone. It has to be safe without anyone feeling watched or contained. Cranium bedroom furniture is designed for both.',
    image: '/images/rooms/bedroom-natura-wide.webp',
    imageAlt: 'Natura Wide Bed in a bright residential bedroom with a window and artwork',
    gallery: [
      { src: '/images/rooms/bedroom-wardrobe.webp', alt: 'Natura wardrobe with clothing rail beside a bed' },
      { src: '/images/rooms/bedroom-natura-locker.webp', alt: 'Natura bedside locker next to a bed' },
      { src: '/images/rooms/bedroom-desk.webp', alt: 'Floor-mounted desk by a window' },
      { src: '/images/rooms/bedroom-cupboard.webp', alt: 'Six-compartment cupboard in a patient bedroom' },
      { src: '/images/rooms/bedroom-taper.webp', alt: 'Taper Mental Health Bed with mattress' },
    ],
    groups: [
      {
        id: 'acute',
        label: 'Acute and high-risk',
        heading: 'For acute psychiatric wards',
        body: 'Where risk is highest, every piece is one-piece rotomoulded LLDPE with no joins and no exposed fixings, and can be weighted or floor-anchored.',
        image: '/images/rooms/bedroom-restranium.webp',
        products: ['cr-bd2', 'cr-bd2-r', 'cr-mt-w-pr', 'cr-2t', 'cr-st', 'cr-fd'],
      },
      {
        id: 'residential',
        label: 'Residential and longer stay',
        heading: 'For residential and longer-stay care',
        body: 'For recovery-focused settings, the Natura Series adds nature-inspired texture, wider beds and more storage, built to the same safety specification.',
        image: '/images/rooms/bedroom-natura-wide.webp',
        products: ['cr-bd-nw', 'cr-obc2-n', 'cr-wrd-1', 'cr-wrd-2', 'cr-cup-6', 'cr-mt-psy-pr'],
      },
    ],
    risks: [
      commonRisks.ligature,
      { risk: 'Hidden items', answer: 'Sealed construction removes concealment cavities. Open shelving allows quick inspection.' },
      { risk: 'Furniture used as a weapon', answer: 'Beds and stools can be sand-filled. Beds, wardrobes and desks can be anchored to the floor.' },
      commonRisks.cleaning,
      { risk: 'Tampering', answer: 'Tamper-resistant fixings and access on storage, with no exposed hardware inside wardrobes.' },
      { risk: 'An institutional feel', answer: 'Natura textures and a calm colour palette so the room feels like a bedroom, not a cell.' },
    ],
    palettes: [
      { name: 'Forest calm', colours: ['PL-WA', 'PL-BG', 'PL-GW'], note: 'Walk Away green with Birch Grey and Gull Wing.' },
      { name: 'Coastal', colours: ['PL-TB', 'PL-NO', 'PL-BG'], note: 'Torres Blue and Night Out with Birch Grey.' },
      { name: 'Soft warmth', colours: ['PL-PM', 'PL-BG', 'PL-GR'], note: 'Peach Melba accents for younger people’s rooms.' },
    ],
    glance: [
      { value: '2', label: 'bedroom types: acute and residential' },
      { value: '12', label: 'plastic colours, plus woodgrains and textiles' },
      { value: '1', label: 'manufacturer, from design to quality control' },
    ],
  },
  {
    slug: 'lounges',
    name: 'Lounges and day rooms',
    short: 'Soft, configurable seating for communal and therapeutic spaces.',
    title: 'Anti-ligature lounge and day room furniture for mental health units | Cranium',
    description:
      'Modular soft seating, rotomoulded lounge chairs, tables and TV protectors for mental health day rooms and lounges. Safe, durable and designed to feel welcoming.',
    heading: 'Somewhere to sit together, and feel at ease.',
    intro:
      'Lounges and day rooms are where people spend time together, watch television and receive visitors. Furniture needs to be comfortable and welcoming, and still hold up to heavy use and the occasional moment of distress.',
    image: '/images/rooms/lounge-arava.webp',
    imageAlt: 'Arava ottomans and a round table in a bright lounge',
    gallery: [
      { src: '/images/rooms/lounge-taper.webp', alt: 'Taper lounging chairs and Realeaux table' },
      { src: '/images/rooms/lounge-arava-couch.webp', alt: 'Arava modular couch in a day room' },
      { src: '/images/rooms/lounge-tv.webp', alt: 'Wooden TV protector above a lounge' },
      { src: '/images/rooms/lounge-artwork.webp', alt: 'Artwork protector in a lounge' },
      { src: '/images/rooms/lounge-realeaux.webp', alt: 'Realeaux table with Taper chairs' },
    ],
    groups: [
      {
        id: 'soft',
        label: 'Soft seating',
        heading: 'Comfort for communal rooms',
        body: 'The Arava modular range forms L-shaped and U-shaped layouts that suit the room and your supervision lines, with ottomans for flexible seating.',
        image: '/images/rooms/lounge-arava-couch.webp',
        products: ['cr-mdl-str', 'cr-mdl-cnr', 'cr-mdl-ot', 'cr-ot-r', 'cr-ot-ob', 'cr-mdl-otm'],
      },
      {
        id: 'robust',
        label: 'Robust seating and tables',
        heading: 'For higher-acuity lounges',
        body: 'Taper chairs and Realeaux tables are one-piece and sand-filled, for lounges where furniture must not be lifted or thrown.',
        image: '/images/rooms/lounge-taper.webp',
        products: ['cr-tcl', 'cr-tuc', 'cr-rct', 'cr-rct-hpl', 'cr-tv', 'cr-ap'],
      },
    ],
    risks: [
      commonRisks.ligature,
      commonRisks.weapon,
      { risk: 'Televisions and artwork', answer: 'TV and artwork protectors enclose screens and frames, removing a common residual hazard.' },
      commonRisks.cleaning,
      { risk: 'Supervision', answer: 'Modular layouts can be arranged to keep clear sight lines for staff.' },
      commonRisks.institutional,
    ],
    palettes: [
      { name: 'Garden room', colours: ['PL-WA', 'PL-BG', 'PL-PM'], note: 'Soft greens with a warm peach accent.' },
      { name: 'Calm water', colours: ['PL-TB', 'PL-ES', 'PL-GW'], note: 'Blues and teals for a cool, quiet room.' },
      { name: 'Neutral', colours: ['PL-BG', 'PL-GR', 'PL-BAS'], note: 'Stone tones that let artwork lead.' },
    ],
    glance: [
      { value: 'L & U', label: 'shaped layouts with the Arava system' },
      { value: '6', label: 'artwork protector sizes, A4 to A00' },
      { value: '2', label: 'TV protector sizes, 43 and 55-inch' },
    ],
  },
  {
    slug: 'dining',
    name: 'Dining rooms',
    short: 'Stable, easy-clean tables and seating for shared meals.',
    title: 'Mental health and secure dining room furniture | Cranium',
    description:
      'Weighted dining tables and anti-ligature chairs for mental health and secure dining rooms, in LLDPE, stainless steel and timber.',
    heading: 'A shared table that feels like a meal, not a canteen.',
    intro:
      'Mealtimes are among the busiest, most social moments of the day. Dining furniture has to be stable, quick to clean and hard to move, while still feeling like a place people want to sit and eat together.',
    image: '/images/rooms/dining-helix.webp',
    imageAlt: 'Helix tables with blue chairs in a dining room',
    gallery: [
      { src: '/images/rooms/dining-xbase.webp', alt: 'X-Base table in a dining room' },
      { src: '/images/rooms/dining-wood.webp', alt: 'Wooden tables with Taper chairs' },
      { src: '/images/rooms/dining-stainless.webp', alt: 'Stainless steel dining tables with integrated seats' },
      { src: '/images/rooms/lounge-realeaux.webp', alt: 'Realeaux table and Taper chairs' },
      { src: '/images/rooms/dining-helix.webp', alt: 'Helix tables and chairs' },
    ],
    groups: [
      {
        id: 'therapeutic',
        label: 'Therapeutic dining',
        heading: 'For wards and residential units',
        body: 'Sand-filled Helix and X-Base tables with Taper chairs give a stable, warm dining room in healthcare settings.',
        image: '/images/rooms/dining-helix.webp',
        products: ['cr-drt-h', 'cr-drt-h-dbl', 'cr-drt-x', 'cr-tc', 'cr-tc2', 'cr-drt-wood'],
      },
      {
        id: 'secure',
        label: 'High-security dining',
        heading: 'For secure and correctional settings',
        body: 'Tables with integrated seating in stainless steel or wood-top versions, where security is the primary brief.',
        image: '/images/rooms/dining-stainless.webp',
        products: ['cr-drt-ss', 'wood-top-dining', 'cr-st'],
      },
    ],
    risks: [
      commonRisks.weapon,
      { risk: 'Chairs being thrown', answer: 'Taper chairs are sand-filled, and secure tables have integrated seats.' },
      commonRisks.cleaning,
      { risk: 'Frame underhang', answer: 'X-Base tables have no frame underhang, removing a common ligature and stash point.' },
      commonRisks.tamper,
      commonRisks.institutional,
    ],
    palettes: [
      { name: 'Warm table', colours: ['PL-BC', 'PL-BG', 'PL-PM'], note: 'Blue Crane chairs with natural tones.' },
      { name: 'Fresh', colours: ['PL-WA', 'PL-GW', 'PL-BG'], note: 'Greens and soft greys.' },
      { name: 'Bright', colours: ['PL-ES', 'PL-PM', 'PL-BG'], note: 'A cheerful room for younger people.' },
    ],
    glance: [
      { value: '3', label: 'materials: LLDPE, stainless steel and timber' },
      { value: '4–6', label: 'seats on integrated-seat tables' },
      { value: '0', label: 'frame underhang on X-Base tables' },
    ],
  },
  {
    slug: 'sensory',
    name: 'Sensory and de-escalation rooms',
    short: 'Calming pieces for the moments when setting determines outcome.',
    title: 'Sensory room and de-escalation furniture | Calmadillo | Cranium',
    description:
      'Calming furniture for sensory rooms and de-escalation spaces, including the Calmadillo therapeutic rocking chair, beanbags and soft ottomans.',
    heading: 'A calmer room for the hardest moments.',
    intro:
      'In sensory and de-escalation rooms, what surrounds a person can help them regulate. These pieces offer movement, softness and a sense of containment through the environment, rather than through physical restraint.',
    image: '/images/rooms/sensory-calmadillo.webp',
    imageAlt: 'Blue Calmadillo rocking chair beside a window',
    gallery: [
      { src: '/images/rooms/sensory-beanbag.webp', alt: 'Securasack beanbag in a calm room' },
      { src: '/images/rooms/hero-calmadillo-lounge.webp', alt: 'Green Calmadillo and side table' },
      { src: '/images/rooms/lounge-arava.webp', alt: 'Soft ottomans' },
      { src: '/images/rooms/lounge-taper.webp', alt: 'Taper lounge seating' },
      { src: '/images/rooms/sensory-calmadillo.webp', alt: 'Calmadillo rocking chair' },
    ],
    groups: [
      {
        id: 'regulate',
        label: 'Movement and containment',
        heading: 'For de-escalation and self-regulation',
        body: 'The Calmadillo rocks gently and wraps around the person, giving a contained, calming experience.',
        image: '/images/rooms/sensory-calmadillo.webp',
        products: ['cr-ca', 'cr-ca-ups', 'cr-tuc'],
      },
      {
        id: 'soft',
        label: 'Soft and low seating',
        heading: 'For sensory and activity rooms',
        body: 'Beanbags and ottomans offer soft, low seating with no exposed seams or grab points.',
        image: '/images/rooms/sensory-beanbag.webp',
        products: ['securasack', 'cr-bb-slo', 'cr-ot-r', 'cr-mdl-otm', 'cr-ot-ob'],
      },
    ],
    risks: [
      commonRisks.ligature,
      { risk: 'Seams and grab points', answer: 'Smooth, enclosed forms with no exposed seams, edges or grab points.' },
      commonRisks.weapon,
      commonRisks.cleaning,
      { risk: 'Overstimulation', answer: 'Colours chosen from a calm, natural palette to avoid overstimulation.' },
      { risk: 'Restraint', answer: 'Designed to calm through the environment, as an alternative to physical restraint where clinically appropriate.' },
    ],
    palettes: [
      { name: 'Deep calm', colours: ['PL-BC', 'PL-NO', 'PL-GW'], note: 'Blues for a quiet, enclosed feel.' },
      { name: 'Soft', colours: ['PL-DE', 'PL-HMR', 'PL-BG'], note: 'Gentle pastels for younger users.' },
      { name: 'Grounded', colours: ['PL-WA', 'PL-BG', 'PL-GR'], note: 'Natural greens and stone.' },
    ],
    glance: [
      { value: '2', label: 'Calmadillo versions: standard and upholstered' },
      { value: '3', label: 'ottoman shapes for flexible layouts' },
      { value: '0', label: 'exposed seams or grab points on soft pieces' },
    ],
  },
  {
    slug: 'seclusion',
    name: 'Seclusion and low-stimulus rooms',
    short: 'Robust, minimal furnishing for the highest-risk settings.',
    title: 'Seclusion room furniture: anti-vandal mattresses and beds | Cranium',
    description:
      'Robust, minimal furniture for seclusion and low-stimulus rooms, including anti-vandal mattresses and one-piece mental health beds.',
    heading: 'Minimal, robust and still humane.',
    intro:
      'Seclusion and low-stimulus rooms carry the highest risk of all. Furnishing is kept to a minimum and must withstand determined damage, while still giving the person somewhere safe and dignified to rest.',
    image: '/images/rooms/bedroom-taper.webp',
    imageAlt: 'Taper Mental Health Bed with an anti-vandal mattress',
    gallery: [
      { src: '/images/rooms/bedroom-restranium.webp', alt: 'Restranium bed' },
      { src: '/images/rooms/bedroom-luna.webp', alt: 'Luna mattress on a bed' },
      { src: '/images/rooms/bedroom-taper.webp', alt: 'Taper Mental Health Bed' },
      { src: '/images/rooms/bedroom-stool.webp', alt: 'Taper stool' },
      { src: '/images/rooms/bedroom-shelf.webp', alt: 'Taper shelving' },
    ],
    groups: [
      {
        id: 'minimal',
        label: 'Recommended pieces',
        heading: 'For seclusion and low-stimulus rooms',
        body: 'An anti-vandal mattress, used alone or on a one-piece floor-anchored bed. Confirm the final room specification with your clinical team.',
        image: '/images/rooms/bedroom-luna.webp',
        products: ['cr-mt-w-pr', 'cr-bd2', 'cr-bd2-r'],
      },
    ],
    risks: [
      commonRisks.ligature,
      { risk: 'Deliberate damage', answer: 'The anti-vandal mattress is designed to resist intentional damage.' },
      commonRisks.weapon,
      commonRisks.cleaning,
      commonRisks.stash,
      { risk: 'Sensory load', answer: 'Muted colours from the Cranium palette help keep stimulation low.' },
    ],
    palettes: [
      { name: 'Muted blue', colours: ['PL-GW', 'PL-BC', 'PL-BG'], note: 'Low-stimulus greys and blues.' },
      { name: 'Stone', colours: ['PL-BG', 'PL-GR', 'PL-BAS'], note: 'Neutral and quiet.' },
      { name: 'Soft green', colours: ['PL-WA', 'PL-BG', 'PL-GW'], note: 'A natural, calming tone.' },
    ],
    glance: [
      { value: '1', label: 'piece, seamless bed construction' },
      { value: '2', label: 'anti-vandal cover colours' },
      { value: '✓', label: 'clinical review before specification' },
    ],
    needsClinicalReview: true,
  },
  {
    slug: 'reception',
    name: 'Reception and waiting areas',
    short: 'A calm first impression for patients, families and staff.',
    title: 'Hospital reception and waiting room furniture for mental health | Cranium',
    description:
      'Durable waiting room chairs, tables and soft seating for mental health and secure reception areas. Easy to clean and designed to feel calm.',
    heading: 'A calm first impression.',
    intro:
      'Reception is where patients, families and visitors arrive, often anxious. A calm, well-made waiting area sets the tone for care, and still needs to stand up to high traffic and constant cleaning.',
    image: '/images/rooms/waiting-harvest.webp',
    imageAlt: 'Harvest waiting room chairs and table',
    gallery: [
      { src: '/images/rooms/waiting-harvest.webp', alt: 'Waiting room chairs' },
      { src: '/images/rooms/lounge-arava.webp', alt: 'Soft ottomans' },
      { src: '/images/rooms/lounge-taper.webp', alt: 'Taper lounge chairs' },
      { src: '/images/rooms/lounge-artwork.webp', alt: 'Protected artwork' },
      { src: '/images/rooms/dining-xbase.webp', alt: 'X-Base table' },
    ],
    groups: [
      {
        id: 'waiting',
        label: 'Waiting and intake',
        heading: 'For reception and intake areas',
        body: 'Connected waiting chairs, soft ottomans and lounge seating, with tables and protected artwork to finish the space.',
        image: '/images/rooms/waiting-harvest.webp',
        products: ['cr-wrc-3se', 'cr-tcl', 'cr-tuc', 'cr-ot-ob', 'cr-mdl-str', 'cr-drt-x', 'cr-rct', 'cr-ap', 'cr-tv'],
      },
    ],
    risks: [
      commonRisks.ligature,
      commonRisks.cleaning,
      { risk: 'High traffic', answer: 'Connected seating units and robust materials built for high-access public areas.' },
      commonRisks.weapon,
      { risk: 'Artwork and screens', answer: 'Artwork and TV protectors let you keep a welcoming space safely.' },
      commonRisks.institutional,
    ],
    palettes: [
      { name: 'Welcome', colours: ['PL-TB', 'PL-BG', 'PL-PM'], note: 'Teal with warm accents.' },
      { name: 'Quiet', colours: ['PL-GW', 'PL-BG', 'PL-WA'], note: 'Soft and natural.' },
      { name: 'Clear', colours: ['PL-BC', 'PL-NO', 'PL-BG'], note: 'Blues for clear wayfinding.' },
    ],
    glance: [
      { value: '3', label: 'seats per connected waiting unit' },
      { value: '6', label: 'artwork protector sizes' },
      { value: '12', label: 'plastic colours to match your brand' },
    ],
  },
  {
    slug: 'child-and-adolescent',
    name: 'Child and adolescent spaces',
    short: 'Safe, cheerful furniture scaled for younger people.',
    title: 'Child and adolescent mental health furniture (CAMHS) | Cranium',
    description:
      'Safe, cheerful furniture for child and adolescent mental health units, including soft seating, Calmadillo rocking chairs and child-sized Taper furniture in development.',
    heading: 'Bright, safe spaces for younger people.',
    intro:
      'Children and young people need spaces that feel friendly and familiar, not clinical. Furniture here combines the same safety specification with softer forms, cheerful colours and, soon, child-sized pieces.',
    image: '/images/coming-soon/kids-room.webp',
    imageAlt: 'Child at a Kids Taper table with Kids Taper chairs (in development)',
    gallery: [
      { src: '/images/coming-soon/kids-room.webp', alt: 'Kids Taper table and chairs (in development)' },
      { src: '/images/rooms/sensory-beanbag.webp', alt: 'Securasack beanbag' },
      { src: '/images/rooms/hero-calmadillo-lounge.webp', alt: 'Calmadillo' },
      { src: '/images/rooms/lounge-arava.webp', alt: 'Soft ottomans' },
      { src: '/images/rooms/bedroom-desk.webp', alt: 'Floor-mounted desk' },
    ],
    groups: [
      {
        id: 'young',
        label: 'Available now',
        heading: 'For child and adolescent units',
        body: 'Soft seating, calming pieces and robust Taper furniture in a brighter colour palette.',
        image: '/images/rooms/sensory-beanbag.webp',
        products: ['securasack', 'cr-bb-slo', 'cr-ca', 'cr-ot-r', 'cr-mdl-otm', 'cr-tc', 'cr-fd'],
      },
    ],
    risks: [
      commonRisks.ligature,
      { risk: 'Scale', answer: 'Child-sized Taper chairs and tables are in development for younger users.' },
      commonRisks.weapon,
      commonRisks.cleaning,
      { risk: 'Seams and grab points', answer: 'Soft pieces have smooth, enclosed forms with no exposed seams.' },
      { risk: 'A clinical feel', answer: 'Cheerful colours from the Cranium palette make the space feel friendly.' },
    ],
    palettes: [
      { name: 'Playful', colours: ['PL-PM', 'PL-ES', 'PL-BG'], note: 'Peach and turquoise.' },
      { name: 'Gentle', colours: ['PL-HMR', 'PL-DE', 'PL-BG'], note: 'Soft pastels.' },
      { name: 'Outdoors', colours: ['PL-WA', 'PL-NO', 'PL-PM'], note: 'Green, sky and sun.' },
    ],
    glance: [
      { value: '2', label: 'child-sized pieces in development' },
      { value: '12', label: 'plastic colours, including brights' },
      { value: '0', label: 'exposed seams on soft seating' },
    ],
  },
  {
    slug: 'correctional',
    name: 'Correctional cells and day rooms',
    short: 'Secure, tamper-resistant furniture for correctional facilities.',
    title: 'Correctional facility furniture: secure cell and day room furniture | Cranium',
    description:
      'Secure, tamper-resistant furniture for correctional facilities, including stainless steel dining tables, one-piece beds, anti-vandal mattresses and TV protectors.',
    heading: 'Secure by design, built to last.',
    intro:
      'Correctional facilities need furniture that withstands deliberate damage, can be secured in place and is quick to search and clean. Cranium furniture is designed for the same demanding conditions found in secure healthcare.',
    image: '/images/rooms/correctional-dining.webp',
    imageAlt: 'Stainless steel dining tables with integrated seats in a secure day room',
    gallery: [
      { src: '/images/rooms/correctional-dining.webp', alt: 'Secure dining tables' },
      { src: '/images/rooms/dining-stainless.webp', alt: 'Stainless steel dining tables' },
      { src: '/images/coming-soon/correctional-bed-room.webp', alt: 'Correctional Facilities Bed (in development)' },
      { src: '/images/coming-soon/privacy-screen-room.webp', alt: 'Privacy Screen (in development)' },
      { src: '/images/rooms/bedroom-taper.webp', alt: 'Taper Mental Health Bed' },
    ],
    groups: [
      {
        id: 'cell',
        label: 'Cells',
        heading: 'For cells',
        body: 'One-piece beds, anti-vandal mattresses and floor-mounted desks that can be secured in place.',
        image: '/images/coming-soon/correctional-bed-room.webp',
        products: ['cr-bd2', 'cr-mt-w-pr', 'cr-fd', 'cr-st'],
      },
      {
        id: 'dayroom',
        label: 'Day rooms and dining',
        heading: 'For day rooms and dining halls',
        body: 'Tables with integrated seating in stainless steel or wood top, and TV protectors.',
        image: '/images/rooms/dining-stainless.webp',
        products: ['cr-drt-ss', 'wood-top-dining', 'cr-tv'],
      },
    ],
    risks: [
      commonRisks.weapon,
      commonRisks.tamper,
      commonRisks.stash,
      commonRisks.cleaning,
      { risk: 'Deliberate damage', answer: 'One-piece rotomoulded shells and anti-vandal mattress covers.' },
      commonRisks.ligature,
    ],
    palettes: [
      { name: 'Secure neutral', colours: ['PL-GW', 'PL-BAS', 'PL-BG'], note: 'Durable greys.' },
      { name: 'Calm blue', colours: ['PL-BC', 'PL-GW', 'PL-BG'], note: 'Blue to soften the space.' },
      { name: 'Green', colours: ['PL-WA', 'PL-GW', 'PL-BAS'], note: 'A natural, steady tone.' },
    ],
    glance: [
      { value: '2', label: 'correctional pieces in development' },
      { value: '4–6', label: 'seats on secure dining tables' },
      { value: '1', label: 'piece, seamless bed construction' },
    ],
  },
];

export const spaceBySlug = Object.fromEntries(spaces.map((s) => [s.slug, s])) as Record<SpaceSlug, Space>;

export const comingSoon = [
  {
    slug: 'nook-bench',
    name: 'Nook Bench',
    note: 'Straight and corner modules with seat pads and a planter, for bedrooms and lounges.',
    image: '/images/coming-soon/nook-bench-room.webp',
    spaces: ['bedrooms', 'lounges'],
  },
  {
    slug: 'natura-bed',
    name: 'Natura Bed',
    note: 'A single Natura bed with the series’ nature-inspired texture.',
    image: '/images/coming-soon/natura-bed-room.webp',
    spaces: ['bedrooms'],
  },
  {
    slug: 'natura-3-tier-locker',
    name: 'Natura 3-Tier Locker',
    note: 'Bedside storage with an optional door.',
    image: '/images/coming-soon/natura-locker-room.webp',
    spaces: ['bedrooms'],
  },
  {
    slug: 'kids-taper',
    name: 'Kids Taper Chair and Table',
    note: 'Child-sized seating and tables for child and adolescent units.',
    image: '/images/coming-soon/kids-room.webp',
    spaces: ['child-and-adolescent'],
  },
  {
    slug: 'tv-protector',
    name: 'TV Protector',
    note: 'A new rounded rotomoulded housing for televisions.',
    image: '/images/coming-soon/tv-protector-room.webp',
    spaces: ['lounges'],
  },
  {
    slug: 'privacy-screen',
    name: 'Privacy Screen',
    note: 'A moulded privacy screen for bathrooms and cells.',
    image: '/images/coming-soon/privacy-screen-room.webp',
    spaces: ['correctional', 'reception'],
  },
  {
    slug: 'correctional-bed',
    name: 'Correctional Facilities Bed',
    note: 'A double-tier bed with integrated storage and ladder for correctional cells.',
    image: '/images/coming-soon/correctional-bed-room.webp',
    spaces: ['correctional'],
  },
];
