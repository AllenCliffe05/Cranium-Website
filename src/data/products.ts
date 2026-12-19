// Product and range records, taken from the 2026 Product Catalogue (Edition 01).
// Only facts stated in the catalogue are used. Dimensions are read from the catalogue's
// line drawings (W × D × H, or Ø × H, in mm) and must be confirmed against the data sheets
// before launch. Where the catalogue does not give a value, the field is left empty and the
// page shows "Data sheet to follow".

export type SpaceSlug =
  | 'bedrooms'
  | 'lounges'
  | 'dining'
  | 'sensory'
  | 'seclusion'
  | 'reception'
  | 'child-and-adolescent'
  | 'correctional';

export type Product = {
  slug: string;
  code: string;
  name: string;
  range: string; // range slug
  image: string;
  summary: string;
  features: string[];
  materials: string[];
  dimensions?: { label: string; value: string }[];
  variants?: { code: string; name: string }[];
  spaces: SpaceSlug[];
  codeToConfirm?: boolean; // catalogue code looks duplicated or unclear
};

export type Range = {
  slug: string;
  name: string;
  tagline: string;
  intro: string;
  image: string;
  materials: string[];
};

export const ranges: Range[] = [
  {
    slug: 'taper',
    name: 'Taper Range',
    tagline: 'Seamless rotomoulded LLDPE across a complete ward, specified from a single system.',
    intro:
      'Cranium’s founding furniture system, built specifically for the hazards of acute psychiatric and high-acuity behavioural health environments. Every piece is rotomoulded from seamless LLDPE polymer, removing the joins, sharp edges and protrusions that standard furniture leaves behind.',
    image: '/images/rooms/lounge-taper.webp',
    materials: ['LLDPE'],
  },
  {
    slug: 'natura',
    name: 'Natura Series',
    tagline: 'Nature-inspired texture and therapeutic colour, built to full safety specification.',
    intro:
      'Drawn from the patterns of rippling water, wind-shaped sand and plant life, the Natura Series brings nature-inspired texture and therapeutic colour to anti-ligature LLDPE construction. For residential psychiatric and longer-stay care environments where calm is part of the brief.',
    image: '/images/rooms/bedroom-wardrobe.webp',
    materials: ['LLDPE', 'MDF laminate tops'],
  },
  {
    slug: 'arava',
    name: 'Arava Modular Range',
    tagline: 'Soft modular couches and ottomans for communal and therapeutic spaces.',
    intro:
      'Some spaces in a care facility should feel genuinely comfortable. The Arava Modular Range brings flexible, upholstered soft seating to communal and therapeutic environments, configurable to suit the room and built to institutional specification.',
    image: '/images/rooms/lounge-arava.webp',
    materials: ['Upholstery', 'Impact-resistant bases'],
  },
  {
    slug: 'harvest',
    name: 'Harvest Range',
    tagline: 'From the dining room to the waiting area.',
    intro:
      'The Harvest Range is the full communal specification, from dining room to waiting area. Tables, integrated seating and waiting room chairs in LLDPE, stainless steel and timber, built for high-use institutional environments.',
    image: '/images/rooms/dining-xbase.webp',
    materials: ['LLDPE', 'Stainless steel', 'Steel', 'Timber', 'MDF laminate'],
  },
  {
    slug: 'luna',
    name: 'Luna Series',
    tagline: 'Three mattresses, each specified by acuity level.',
    intro:
      'Three mattresses, each specified by acuity. The Luna Series covers every care environment from the most acute psychiatric ward to longer-stay residential settings, with a purpose-built sleep surface for each.',
    image: '/images/rooms/bedroom-luna.webp',
    materials: ['PU', 'PVC'],
  },
  {
    slug: 'soft-seating',
    name: 'Soft Supporting Seating',
    tagline: 'Institutional-grade softness for sensory rooms and therapeutic lounges.',
    intro:
      'Safe, institutional-grade soft seating for sensory rooms, activity rooms and therapeutic recreational spaces. Purpose-built for care environments where comfort and containment are both required.',
    image: '/images/rooms/sensory-beanbag.webp',
    materials: ['PU / PVC'],
  },
  {
    slug: 'calmadillo',
    name: 'Calmadillo Range',
    tagline: 'Designed for a single, critical moment: de-escalation.',
    intro:
      'In high-acuity psychiatric, behavioural and addiction environments, what surrounds a person during de-escalation matters. The Calmadillo is a therapeutic rocking unit that creates a contained, calming experience without physical restraint, built to be as robust as the environments that need it most.',
    image: '/images/rooms/sensory-calmadillo.webp',
    materials: ['LLDPE', 'Optional upholstery'],
  },
  {
    slug: 'accessories',
    name: 'Protective Accessories',
    tagline: 'The layer that completes a fully safe space.',
    intro:
      'Protective covers for televisions and artwork in institutional environments, removing the final hazard points so the specification holds all the way to the wall.',
    image: '/images/rooms/lounge-tv.webp',
    materials: ['Timber', 'Protective glazing'],
  },
];

const p = (x: Product) => x;

export const productList: Product[] = [
  // TAPER
  p({
    slug: 'cr-bd2',
    code: 'CR-BD2',
    name: 'Mental Health Bed',
    range: 'taper',
    image: '/images/products/cr-bd2.webp',
    summary:
      'A single-form sleeping platform for acute psychiatric environments. No joins, no exposed edges, no anchor points.',
    features: ['Seamless one-piece form', 'Sand-fillable for weighted stability', 'Floor-anchorable for maximum security'],
    materials: ['Rotomoulded LLDPE'],
    spaces: ['bedrooms', 'seclusion', 'correctional'],
  }),
  p({
    slug: 'cr-bd2-r',
    code: 'CR-BD2-R',
    name: 'Restranium™ Mental Health Bed',
    range: 'taper',
    image: '/images/products/cr-bd2-r.webp',
    summary:
      'The Mental Health Bed with an integrated adjustable restraint system, for clinically prescribed restraint built into the bed structure.',
    features: ['Sliding rails', 'Multiple anchor configurations', 'Restraint built into the bed structure'],
    materials: ['Rotomoulded LLDPE'],
    spaces: ['bedrooms', 'seclusion'],
  }),
  p({
    slug: 'cr-tc',
    code: 'CR-TC',
    name: 'Taper Dining Chair',
    range: 'taper',
    image: '/images/products/cr-tc.webp',
    summary: 'A one-piece dining chair for psychiatric wards, sand-filled for weighted stability.',
    features: ['Sand-filled for weighted stability', 'No exposed fixings', 'No sharp edges or anchor points'],
    materials: ['Rotomoulded LLDPE'],
    dimensions: [{ label: 'W × D × H', value: '600 × 655 × 845 mm' }],
    spaces: ['dining', 'lounges', 'child-and-adolescent'],
  }),
  p({
    slug: 'cr-tc2',
    code: 'CR-TC2',
    name: 'Taper Dining Chair with Arms',
    range: 'taper',
    image: '/images/products/cr-tc2.webp',
    summary: 'The Taper dining chair with integrated arms for added support.',
    features: ['Sand-filled for weighted stability', 'Integrated arms', 'No exposed fixings'],
    materials: ['Rotomoulded LLDPE'],
    dimensions: [{ label: 'W × D × H', value: '717 × 650 × 838 mm' }],
    spaces: ['dining', 'lounges'],
  }),
  p({
    slug: 'cr-tcl',
    code: 'CR-TCL',
    name: 'Taper Lounging Chair',
    range: 'taper',
    image: '/images/products/cr-tcl.webp',
    summary: 'A low, relaxed lounge chair for communal and therapeutic spaces.',
    features: ['Sand-filled for weighted stability', 'Seamless one-piece form', 'No exposed fixings'],
    materials: ['Rotomoulded LLDPE'],
    dimensions: [{ label: 'W × D × H', value: '715 × 725 × 775 mm' }],
    spaces: ['lounges', 'reception', 'sensory'],
  }),
  p({
    slug: 'cr-tuc',
    code: 'CR-TUC',
    name: 'Taper Tub Chair',
    range: 'taper',
    image: '/images/products/cr-tuc.webp',
    summary: 'An enclosing tub chair that offers a sense of shelter in lounges and day rooms.',
    features: ['Sand-filled for weighted stability', 'Rounded, enclosing form', 'No exposed fixings'],
    materials: ['Rotomoulded LLDPE'],
    dimensions: [{ label: 'W × D × H', value: '810 × 690 × 756 mm' }],
    spaces: ['lounges', 'reception', 'sensory'],
  }),
  p({
    slug: 'cr-st',
    code: 'CR-ST',
    name: 'Taper Stool',
    range: 'taper',
    image: '/images/products/cr-st.webp',
    summary: 'A rotomoulded stool designed to pair with the floor-mounted desk as a complete workspace.',
    features: ['Sand-fillable for weighted stability', 'One-piece form'],
    materials: ['Rotomoulded LLDPE'],
    spaces: ['bedrooms', 'dining', 'correctional'],
  }),
  p({
    slug: 'cr-2t',
    code: 'CR-2T / CR-4T',
    name: '2 and 4-Tier Shelf',
    range: 'taper',
    image: '/images/products/cr-2t.webp',
    summary: 'Wall-mounted shelving for psychiatric ward patient rooms, in two or four tiers.',
    features: ['No exposed hardware or protrusions', 'Wall-anchored with tamper-resistant fixings', 'Seamless construction'],
    materials: ['Rotomoulded LLDPE'],
    variants: [
      { code: 'CR-2T', name: '2-tier shelf' },
      { code: 'CR-4T', name: '4-tier shelf' },
    ],
    spaces: ['bedrooms'],
  }),
  p({
    slug: 'cr-rct',
    code: 'CR-RCT1 / CR-RCT2',
    name: 'Realeaux Table',
    range: 'taper',
    image: '/images/products/cr-rct.webp',
    summary: 'A soft, three-sided table for lounges and communal spaces, in two sizes.',
    features: ['Seamless base construction', 'No sharp corners', 'Pairs with Taper seating'],
    materials: ['Rotomoulded LLDPE'],
    dimensions: [
      { label: 'Small (W × H)', value: '690 × 413 mm' },
      { label: 'Large (W × H)', value: '995 × 413 mm' },
    ],
    variants: [
      { code: 'CR-RCT1', name: 'Realeaux table, small' },
      { code: 'RC-RCT-2', name: 'Realeaux table, large' },
    ],
    spaces: ['lounges', 'reception'],
    codeToConfirm: true,
  }),
  p({
    slug: 'cr-rct-hpl',
    code: 'CR-RCT1-HPL / CR-RCT2-HPL',
    name: 'Realeaux Table with HPL',
    range: 'taper',
    image: '/images/products/cr-rct-hpl.webp',
    summary: 'The Realeaux table with a high-pressure laminate top for high-use areas with elevated hygiene requirements.',
    features: ['High-pressure laminate (HPL) top', 'Same seamless base', 'For high-use communal areas'],
    materials: ['Rotomoulded LLDPE', 'HPL'],
    dimensions: [
      { label: 'Small (W × H)', value: '690 × 413 mm' },
      { label: 'Large (W × H)', value: '995 × 413 mm' },
    ],
    variants: [
      { code: 'CR-RCT1-HPL', name: 'Small, HPL top' },
      { code: 'CR-RCT2-HPL', name: 'Large, HPL top' },
    ],
    spaces: ['lounges', 'dining'],
  }),

  // NATURA
  p({
    slug: 'cr-bd-nw',
    code: 'CR-BD-NW',
    name: 'Natura Wide Bed',
    range: 'natura',
    image: '/images/products/cr-bd-nw.webp',
    summary:
      'A 1 200 mm wide bed with nature-inspired surface texture for recovery-focused psychiatric environments.',
    features: ['1 200 mm wide', 'No exposed rails or stash points', 'Nature-textured surface'],
    materials: ['Rotomoulded LLDPE'],
    dimensions: [{ label: 'Width', value: '1 200 mm' }],
    spaces: ['bedrooms'],
  }),
  p({
    slug: 'cr-obc2-n',
    code: 'CR-OBC2-N',
    name: '2-Tier Bedside Locker',
    range: 'natura',
    image: '/images/products/cr-obc2-n.webp',
    summary: 'A two-tier bedside storage unit designed as a coordinated pair with the Natura Wide Bed.',
    features: ['Seamless construction', 'Tamper-resistant access', 'No exposed fixings'],
    materials: ['Rotomoulded LLDPE'],
    spaces: ['bedrooms'],
  }),
  p({
    slug: 'cr-drt-h',
    code: 'CR-DRT-H',
    name: 'Helix Table',
    range: 'natura',
    image: '/images/products/cr-drt-h.webp',
    summary: 'A round dining table with a nature-textured, sand-filled base and laminate top.',
    features: ['Sand-filled base', 'Tamper-resistant construction', 'Stable under institutional use'],
    materials: ['LLDPE base', 'MDF laminate top'],
    dimensions: [{ label: 'Ø × H', value: '1 130 × 775 mm' }],
    spaces: ['dining', 'lounges'],
  }),
  p({
    slug: 'cr-drt-h-dbl',
    code: 'CR-DRT-H-DBL',
    name: 'Double Helix Table',
    range: 'natura',
    image: '/images/products/cr-drt-h-dbl.webp',
    summary: 'A larger table for communal dining rooms with higher seating capacity.',
    features: ['Twin Helix bases', 'For group dining', 'Same safety specification as the Helix'],
    materials: ['LLDPE base', 'MDF laminate top'],
    dimensions: [{ label: 'L × W × H', value: '2 000 × 1 000 × 775 mm' }],
    spaces: ['dining'],
  }),
  p({
    slug: 'cr-cup-6',
    code: 'CR-CUP-4 / CR-CUP-6',
    name: 'Cupboard, 4 and 6 Compartments',
    range: 'natura',
    image: '/images/products/cr-cup-6.webp',
    summary: 'Wall-fixed storage units for patient rooms, with open shelving for easy inspection.',
    features: ['Open shelving for quick inspection', 'Wall-fixed', 'No exposed fixings'],
    materials: ['Rotomoulded LLDPE'],
    variants: [
      { code: 'CR-CUP-4', name: 'Four compartments' },
      { code: 'CR-CUP-6', name: 'Six compartments' },
    ],
    spaces: ['bedrooms'],
  }),
  p({
    slug: 'cr-wrd-1',
    code: 'CR-WRD-1',
    name: 'Wardrobe, Five Compartments',
    range: 'natura',
    image: '/images/products/cr-wrd-1.webp',
    summary: 'A full-height five-compartment wardrobe for residential psychiatric bedrooms.',
    features: ['Enclosed construction', 'Floor-anchorable', 'No internal ligature points or exposed hardware'],
    materials: ['Rotomoulded LLDPE'],
    spaces: ['bedrooms'],
  }),
  p({
    slug: 'cr-wrd-2',
    code: 'CR-WRD-2',
    name: 'Wardrobe with Clothing Rail',
    range: 'natura',
    image: '/images/products/cr-wrd-2.webp',
    summary: 'A wardrobe with an integrated clothing rail for longer-stay residential care.',
    features: ['Secure rail mounting', 'Contained interior', 'Floor-anchorable'],
    materials: ['Rotomoulded LLDPE'],
    spaces: ['bedrooms'],
  }),
  p({
    slug: 'cr-fd',
    code: 'CR-FD',
    name: 'Floor Mounted Desk',
    range: 'natura',
    image: '/images/products/cr-fd.webp',
    summary: 'A floor-anchored desk for patient bedrooms and supervised study environments.',
    features: ['Secured to the floor', 'Reduces the risk of lifting or repositioning', 'Pairs with the Taper stool'],
    materials: ['Rotomoulded LLDPE'],
    spaces: ['bedrooms', 'child-and-adolescent', 'correctional'],
  }),

  // ARAVA
  p({
    slug: 'cr-mdl-str',
    code: 'CR-MDL-STR',
    name: 'Modular Couch, Straight',
    range: 'arava',
    image: '/images/products/cr-mdl-str.webp',
    summary: 'A straight couch section that combines with corners and ottomans into L and U layouts.',
    features: ['Configurable layouts', 'Institutional upholstery', 'Impact-resistant base'],
    materials: ['Upholstery'],
    dimensions: [{ label: 'W × D × H', value: '860 × 960 × 710 mm' }],
    spaces: ['lounges', 'reception'],
  }),
  p({
    slug: 'cr-mdl-cnr',
    code: 'CR-MDL-CNR',
    name: 'Modular Couch, Corner',
    range: 'arava',
    image: '/images/products/cr-mdl-cnr.webp',
    summary: 'A corner section for L-shaped and U-shaped Arava layouts.',
    features: ['Configurable layouts', 'Institutional upholstery', 'Impact-resistant base'],
    materials: ['Upholstery'],
    dimensions: [{ label: 'W × D × H', value: '960 × 960 × 710 mm' }],
    spaces: ['lounges', 'reception'],
  }),
  p({
    slug: 'cr-mdl-ot',
    code: 'CR-MDL-OT',
    name: 'Modular Couch, Ottoman',
    range: 'arava',
    image: '/images/products/cr-mdl-ot.webp',
    summary: 'An ottoman section that integrates with the Arava couch system.',
    features: ['Integrates with couch sections', 'Institutional upholstery'],
    materials: ['Upholstery'],
    dimensions: [{ label: 'W × D × H', value: '860 × 960 × 420 mm' }],
    spaces: ['lounges', 'reception'],
  }),
  p({
    slug: 'cr-ot-r',
    code: 'CR-OT-R',
    name: 'Round Ottoman',
    range: 'arava',
    image: '/images/products/cr-ot-r.webp',
    summary: 'A smooth, enclosed round ottoman for sensory rooms and lounges.',
    features: ['No exposed edges or grab points', 'Specifies on its own or with the couch system'],
    materials: ['Upholstery'],
    dimensions: [{ label: 'Ø × H', value: '750 × 450 mm' }],
    spaces: ['lounges', 'sensory', 'child-and-adolescent'],
  }),
  p({
    slug: 'cr-ot-ob',
    code: 'CR-OT-OB',
    name: 'Oblong Ottoman',
    range: 'arava',
    image: '/images/products/cr-ot-ob.webp',
    summary: 'A long, low ottoman for communal and therapeutic spaces.',
    features: ['No exposed edges or grab points', 'Specifies on its own or with the couch system'],
    materials: ['Upholstery'],
    dimensions: [{ label: 'L × W × H', value: '1 500 × 750 × 450 mm' }],
    spaces: ['lounges', 'sensory', 'reception'],
  }),
  p({
    slug: 'cr-mdl-otm',
    code: 'CR-MDL-OTM',
    name: 'Modular Ottoman',
    range: 'arava',
    image: '/images/products/cr-mdl-otm.webp',
    summary: 'A shaped ottoman that groups with others into flexible seating islands.',
    features: ['Groups into seating islands', 'No exposed edges or grab points'],
    materials: ['Upholstery'],
    dimensions: [{ label: 'W × D × H', value: '750 × 710 × 450 mm' }],
    spaces: ['lounges', 'sensory', 'child-and-adolescent'],
  }),

  // LUNA
  p({
    slug: 'cr-mt-w-pr',
    code: 'CR-MT-w-PR',
    name: 'Anti-Vandal Mattress',
    range: 'luna',
    image: '/images/products/cr-mt-w-pr.webp',
    summary: 'A high-resistance mattress for the most acute psychiatric environments, designed to resist intentional damage.',
    features: ['Designed to resist intentional damage', 'For the most acute wards', 'PVC cover options'],
    materials: ['PVC cover'],
    dimensions: [{ label: 'W × L × H', value: '890 × 1 980 × 150 mm' }],
    spaces: ['bedrooms', 'seclusion', 'correctional'],
  }),
  p({
    slug: 'cr-psy-psc',
    code: 'CR-PSY-PSC',
    name: 'Pressure Care Mattress',
    range: 'luna',
    image: '/images/products/cr-psy-psc.webp',
    summary: 'For patients with complex clinical needs requiring pressure redistribution and behavioural environment suitability.',
    features: ['Pressure redistribution', 'Suited to behavioural environments'],
    materials: ['PU cover'],
    dimensions: [{ label: 'W × L × H', value: '890 × 1 980 × 150 mm' }],
    spaces: ['bedrooms'],
  }),
  p({
    slug: 'cr-mt-psy-pr',
    code: 'CR-MT-PSY-PR',
    name: 'Premium Mental Health Mattress',
    range: 'luna',
    image: '/images/products/cr-mt-psy-pr.webp',
    summary: 'A higher-comfort mattress for longer-stay therapeutic and residential settings.',
    features: ['Higher comfort for longer stays', 'For therapeutic and residential settings'],
    materials: ['PU'],
    dimensions: [{ label: 'W × L × H', value: '890 × 1 980 × 150 mm' }],
    spaces: ['bedrooms'],
  }),

  // HARVEST
  p({
    slug: 'cr-drt-x',
    code: 'CR-DRT-XR / CR-DRT-XS',
    name: 'X-Base Table',
    range: 'harvest',
    image: '/images/products/cr-drt-xr.webp',
    summary: 'A dining table with a sand-filled X-base and a round or square laminate top.',
    features: ['Sand-filled base', 'No frame underhang', 'Tamper-resistant fixing'],
    materials: ['LLDPE base', 'MDF laminate top'],
    dimensions: [
      { label: 'Round (Ø × H)', value: '1 200 × 740 mm' },
      { label: 'Square (W × D × H)', value: '1 200 × 1 200 × 740 mm' },
    ],
    variants: [
      { code: 'CR-DRT-XR', name: 'Round top' },
      { code: 'CR-DRT-XS', name: 'Square top' },
    ],
    spaces: ['dining', 'reception', 'lounges'],
  }),
  p({
    slug: 'cr-drt-ss',
    code: 'CR-DRT-SS-4SE / 6SE',
    name: 'Stainless Steel Dining Table',
    range: 'harvest',
    image: '/images/products/cr-drt-ss-4se.webp',
    summary: 'A dining table with integrated seats for high-security institutional environments.',
    features: ['Integrated seating', 'Stainless steel top', 'Withstands institutional cleaning chemicals'],
    materials: ['Stainless steel', 'Steel frame'],
    dimensions: [
      { label: '4 seater (W × D × H)', value: '1 866 × 1 866 × 832 mm' },
      { label: '6 seater (W × D × H)', value: '1 600 × 1 670 × 825 mm' },
    ],
    variants: [
      { code: 'CR-DRT-SS-4SE', name: '4 seater' },
      { code: 'CR-DRT-SS-6SE', name: '6 seater' },
    ],
    spaces: ['correctional', 'dining'],
  }),
  p({
    slug: 'wood-top-dining',
    code: 'Codes to be confirmed',
    name: 'Dining Table with Wood Top',
    range: 'harvest',
    image: '/images/products/wood-top-6-round.webp',
    summary: 'A dining table with integrated seats and a wooden top, in round and square, 4 and 6 seater versions.',
    features: ['Integrated seating', 'Round or square top', '4 or 6 seats'],
    materials: ['Wood top', 'Steel frame'],
    dimensions: [
      { label: 'Round 4 seater', value: 'Ø 900 × 825 mm' },
      { label: 'Round 6 seater', value: 'Ø 2 030 × 832 mm (overall)' },
    ],
    spaces: ['dining', 'correctional'],
    codeToConfirm: true,
  }),
  p({
    slug: 'cr-drt-wood',
    code: 'CR-DRT-R / CR-DRT-S',
    name: '4 Seater Wooden Table',
    range: 'harvest',
    image: '/images/products/cr-drt-r.webp',
    summary: 'A four-seat wooden table, round or square, for dining rooms and activity areas.',
    features: ['Round or square top', 'Steel legs'],
    materials: ['Wood top', 'Steel legs'],
    dimensions: [
      { label: 'Round (Ø × H)', value: '900 × 832 mm' },
      { label: 'Square (W × D × H)', value: '900 × 900 × 832 mm' },
    ],
    variants: [
      { code: 'CR-DRT-R', name: 'Round top' },
      { code: 'CR-DRT-S', name: 'Square top' },
    ],
    spaces: ['dining', 'reception'],
  }),
  p({
    slug: 'cr-wrc-3se',
    code: 'CR-WRC-3SE / CR-WRC-3SE-AR',
    name: '3 Seater Waiting Room Chair',
    range: 'harvest',
    image: '/images/products/cr-wrc-3se.webp',
    summary: 'A connected three-seat unit for reception and intake areas, with or without arms.',
    features: ['Connected three-seat unit', 'Easy-clean surfaces', 'With or without arms'],
    materials: ['Steel frame'],
    dimensions: [
      { label: 'Without arms (W × H)', value: '1 750 × 864 mm' },
      { label: 'With arms (W × H)', value: '1 830 × 865 mm' },
    ],
    variants: [
      { code: 'CR-WRC-3SE', name: 'Without arms' },
      { code: 'CR-WRC-3SE-AR', name: 'With arms' },
    ],
    spaces: ['reception'],
  }),

  // SOFT SEATING
  p({
    slug: 'securasack',
    code: 'Code to be confirmed',
    name: 'Securasack',
    range: 'soft-seating',
    image: '/images/products/securasack.webp',
    summary: 'An institutional-grade large beanbag for sensory rooms and therapeutic lounges.',
    features: ['Weighted and stable', 'No exposed seams or ligature points'],
    materials: ['PU / PVC'],
    dimensions: [{ label: 'W × D × H', value: '1 050 × 1 070 × 740 mm' }],
    spaces: ['sensory', 'lounges', 'child-and-adolescent'],
    codeToConfirm: true,
  }),
  p({
    slug: 'cr-bb-slo',
    code: 'CR-BB-SLO',
    name: 'Slounger Beanbag',
    range: 'soft-seating',
    image: '/images/products/cr-bb-slo.webp',
    summary: 'A lounger-profile beanbag for therapeutic recreational spaces where a reclining option is needed.',
    features: ['Reclining profile', 'Same cover specification as the Securasack'],
    materials: ['PU / PVC'],
    dimensions: [{ label: 'W × D × H', value: '1 150 × 1 450 × 740 mm' }],
    spaces: ['sensory', 'lounges', 'child-and-adolescent'],
  }),

  // CALMADILLO
  p({
    slug: 'cr-ca',
    code: 'CR-CA',
    name: 'Calmadillo',
    range: 'calmadillo',
    image: '/images/products/cr-ca.webp',
    summary: 'A therapeutic rocking chair for de-escalation and self-regulation environments.',
    features: ['Gentle rocking motion', 'Fully wipeable surfaces', 'No exposed fixings or ligature points'],
    materials: ['Rotomoulded LLDPE'],
    dimensions: [{ label: 'W × D × H', value: '870 × 955 × 750 mm' }],
    spaces: ['sensory', 'lounges', 'child-and-adolescent'],
  }),
  p({
    slug: 'cr-ca-ups',
    code: 'CR-CA-UPS',
    name: 'Calmadillo with Upholstery',
    range: 'calmadillo',
    image: '/images/products/cr-ca-ups.webp',
    summary: 'The Calmadillo with upholstered seating for longer-stay therapeutic settings.',
    features: ['Upholstered seat', 'Replaceable upholstery panels', 'Straightforward maintenance'],
    materials: ['Rotomoulded LLDPE', 'Upholstery'],
    dimensions: [{ label: 'W × D × H', value: '870 × 955 × 750 mm' }],
    spaces: ['sensory', 'lounges'],
  }),

  // ACCESSORIES
  p({
    slug: 'cr-tv',
    code: 'CR-TV-43 / CR-TV-55',
    name: 'Wooden TV Protector',
    range: 'accessories',
    image: '/images/products/cr-tv.webp',
    summary: 'A wall-mounted housing that encloses a television, removing a residual hazard point.',
    features: ['Encloses the screen', 'Reduces exposed fixings', 'For 43 and 55-inch screens'],
    materials: ['Timber'],
    dimensions: [
      { label: '43-inch (W × D × H)', value: '1 150 × 170 × 1 080 mm' },
      { label: '55-inch (W × D × H)', value: '1 420 × 170 × 1 220 mm' },
    ],
    variants: [
      { code: 'CR-TV-43', name: '43-inch' },
      { code: 'CR-TV-55', name: '55-inch' },
    ],
    spaces: ['lounges', 'reception', 'correctional'],
  }),
  p({
    slug: 'cr-ap',
    code: 'CR-AP-A4 to CR-AP-A00',
    name: 'Artwork Protector',
    range: 'accessories',
    image: '/images/products/cr-ap.webp',
    summary: 'A wall-mounted protective frame that lets artwork stay on the walls of high-risk spaces.',
    features: ['Six sizes from A4 to A00', '19 mm profile'],
    materials: ['Protective frame'],
    dimensions: [
      { label: 'A4', value: '366 × 280 mm' },
      { label: 'A3', value: '490 × 366 mm' },
      { label: 'A2', value: '633 × 490 mm' },
      { label: 'A1', value: '910 × 663 mm' },
      { label: 'A0', value: '1 258 × 910 mm' },
      { label: 'A00', value: '1 751 × 1 258 mm' },
    ],
    variants: ['A4', 'A3', 'A2', 'A1', 'A0', 'A00'].map((s) => ({ code: `CR-AP-${s}`, name: `${s} size` })),
    spaces: ['lounges', 'bedrooms', 'reception', 'dining'],
  }),
];

// Furniture type, used for the "Shop by category" menu and filters.
export const categories = [
  { slug: 'beds', name: 'Beds', image: '/images/products/cr-bd-nw.webp' },
  { slug: 'mattresses', name: 'Mattresses', image: '/images/products/cr-mt-psy-pr.webp' },
  { slug: 'storage', name: 'Storage', image: '/images/products/cr-wrd-1.webp' },
  { slug: 'seating', name: 'Chairs and stools', image: '/images/products/cr-tuc.webp' },
  { slug: 'soft-seating', name: 'Sofas and soft seating', image: '/images/products/cr-mdl-cnr.webp' },
  { slug: 'tables', name: 'Tables and desks', image: '/images/products/cr-drt-h.webp' },
  { slug: 'calming', name: 'Calming and sensory', image: '/images/products/cr-ca.webp' },
  { slug: 'accessories', name: 'Protective accessories', image: '/images/products/cr-tv.webp' },
] as const;
export type CategorySlug = (typeof categories)[number]['slug'];

const categoryOf: Record<string, CategorySlug> = {
  'cr-bd2': 'beds', 'cr-bd2-r': 'beds', 'cr-bd-nw': 'beds',
  'cr-mt-w-pr': 'mattresses', 'cr-psy-psc': 'mattresses', 'cr-mt-psy-pr': 'mattresses',
  'cr-2t': 'storage', 'cr-obc2-n': 'storage', 'cr-cup-6': 'storage', 'cr-wrd-1': 'storage', 'cr-wrd-2': 'storage',
  'cr-tc': 'seating', 'cr-tc2': 'seating', 'cr-tcl': 'seating', 'cr-tuc': 'seating', 'cr-st': 'seating', 'cr-wrc-3se': 'seating',
  'cr-mdl-str': 'soft-seating', 'cr-mdl-cnr': 'soft-seating', 'cr-mdl-ot': 'soft-seating', 'cr-ot-r': 'soft-seating',
  'cr-ot-ob': 'soft-seating', 'cr-mdl-otm': 'soft-seating', 'securasack': 'soft-seating', 'cr-bb-slo': 'soft-seating',
  'cr-rct': 'tables', 'cr-rct-hpl': 'tables', 'cr-drt-h': 'tables', 'cr-drt-h-dbl': 'tables', 'cr-fd': 'tables',
  'cr-drt-x': 'tables', 'cr-drt-ss': 'tables', 'wood-top-dining': 'tables', 'cr-drt-wood': 'tables',
  'cr-ca': 'calming', 'cr-ca-ups': 'calming',
  'cr-tv': 'accessories', 'cr-ap': 'accessories',
};
export const categoryFor = (slug: string): CategorySlug => categoryOf[slug] ?? 'accessories';
export const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
export const productsInCategory = (c: CategorySlug) => productList.filter((x) => categoryFor(x.slug) === c);

export const products: Record<string, Product> = Object.fromEntries(productList.map((x) => [x.slug, x]));
export const rangeBySlug: Record<string, Range> = Object.fromEntries(ranges.map((r) => [r.slug, r]));
export const productsInRange = (slug: string) => productList.filter((x) => x.range === slug);
export const productsInSpace = (slug: SpaceSlug) => productList.filter((x) => x.spaces.includes(slug));
