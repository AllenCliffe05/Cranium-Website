// Product records, taken from the 2026 Product Catalogue (Edition 01).
// Only facts stated in the catalogue are used. Dimensions, weights and test data
// will be added from the data sheets once they are confirmed.

export type Product = {
  code: string;
  name: string;
  range: string;
  image: string;
  summary: string;
  features: string[];
};

export const products: Record<string, Product> = {
  'cr-bd2': {
    code: 'CR-BD2',
    name: 'Mental Health Bed',
    range: 'Taper Range',
    image: '/images/products/cr-bd2.webp',
    summary:
      'A single-form sleeping platform for acute psychiatric environments. No joins, no exposed edges, no anchor points.',
    features: ['Seamless rotomoulded LLDPE', 'Sand-fillable for weighted stability', 'Floor-anchorable'],
  },
  'cr-bd2-r': {
    code: 'CR-BD2-R',
    name: 'Restranium™ Mental Health Bed',
    range: 'Taper Range',
    image: '/images/products/cr-bd2-r.webp',
    summary:
      'The Mental Health Bed with an integrated adjustable restraint system for clinically prescribed restraint.',
    features: ['Sliding rails', 'Multiple anchor configurations', 'Restraint built into the bed structure'],
  },
  'cr-bd-nw': {
    code: 'CR-BD-NW',
    name: 'Natura Wide Bed',
    range: 'Natura Series',
    image: '/images/products/cr-bd-nw.webp',
    summary:
      'A 1 200 mm wide bed with nature-inspired surface texture for recovery-focused psychiatric environments.',
    features: ['No exposed rails', 'No stash points', 'Nature-textured LLDPE'],
  },
  'cr-obc2-n': {
    code: 'CR-OBC2-N',
    name: '2-Tier Bedside Locker',
    range: 'Natura Series',
    image: '/images/products/cr-obc2-n.webp',
    summary: 'A two-tier bedside storage unit designed as a coordinated pair with the Natura Wide Bed.',
    features: ['Seamless LLDPE construction', 'Tamper-resistant access', 'No exposed fixings'],
  },
  'cr-wrd-1': {
    code: 'CR-WRD-1',
    name: 'Wardrobe, Five Compartments',
    range: 'Natura Series',
    image: '/images/products/cr-wrd-1.webp',
    summary: 'A full-height five-compartment wardrobe for residential psychiatric bedrooms.',
    features: ['Enclosed LLDPE construction', 'Floor-anchorable', 'No exposed hardware'],
  },
  'cr-wrd-2': {
    code: 'CR-WRD-2',
    name: 'Wardrobe with Clothing Rail',
    range: 'Natura Series',
    image: '/images/products/cr-wrd-2.webp',
    summary: 'A wardrobe with an integrated clothing rail for longer-stay residential care environments.',
    features: ['Secure rail mounting', 'Contained interior', 'LLDPE construction'],
  },
  'cr-cup-6': {
    code: 'CR-CUP-6',
    name: 'Cupboard, Six Compartments',
    range: 'Natura Series',
    image: '/images/products/cr-cup-6.webp',
    summary: 'A wall-fixed six-compartment storage unit for patient rooms in residential facilities.',
    features: ['Open shelving for easy inspection', 'No exposed fixings', 'Also in four compartments (CR-CUP-4)'],
  },
  'cr-fd': {
    code: 'CR-FD',
    name: 'Floor Mounted Desk',
    range: 'Natura Series',
    image: '/images/products/cr-fd.webp',
    summary: 'A floor-anchored desk for patient bedrooms and supervised study environments.',
    features: ['Secured to the floor', 'Reduces risk of lifting or repositioning', 'Pairs with the Taper stool'],
  },
  'cr-2t': {
    code: 'CR-2T / CR-4T',
    name: '2 and 4-Tier Shelf',
    range: 'Taper Range',
    image: '/images/products/cr-2t.webp',
    summary: 'Wall-mounted shelving for psychiatric ward patient rooms.',
    features: ['No exposed hardware', 'Tamper-resistant wall fixings', 'Seamless LLDPE'],
  },
  'cr-st': {
    code: 'CR-ST',
    name: 'Stool',
    range: 'Taper Range',
    image: '/images/products/cr-st.webp',
    summary: 'A rotomoulded LLDPE stool, designed to pair with the floor-mounted desk.',
    features: ['Sand-fillable for weighted stability', 'One-piece form'],
  },
  luna: {
    code: 'Luna Series',
    name: 'Mattresses by acuity',
    range: 'Luna Series',
    image: '/images/products/luna-mattress.webp',
    summary:
      'Anti-vandal (CR-MT-w-PR), pressure care (CR-PSY-PSC) and premium mental health (CR-MT-PSY-PR) mattresses.',
    features: ['Specified by acuity level', 'Anti-vandal option for the most acute wards'],
  },
};
