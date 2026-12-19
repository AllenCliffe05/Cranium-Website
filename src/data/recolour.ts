// Live recolouring on product pages. For each plastic product image: a mask of the
// LLDPE body (public/images/products/masks/<image>.png) and the body's reference brightness.
// Generated from the catalogue renders; regenerate if a product image changes.
export const recolour: Record<string, { ref: number }> = {
  'cr-bd2': { ref: 236.8 },
  'cr-bd2-r': { ref: 238.1 },
  'cr-tc': { ref: 76.6 },
  'cr-tc2': { ref: 76.8 },
  'cr-tcl': { ref: 79.6 },
  'cr-tuc': { ref: 72.9 },
  'cr-st': { ref: 120.7 },
  'cr-2t': { ref: 107.6 },
  'cr-rct': { ref: 136.1 },
  'cr-rct-hpl': { ref: 135.5 },
  'cr-bd-nw': { ref: 162.7 },
  'cr-obc2-n': { ref: 73.1 },
  'cr-drt-h': { ref: 80.5 },
  'cr-drt-h-dbl': { ref: 67.0 },
  'cr-cup-6': { ref: 124.1 },
  'cr-wrd-1': { ref: 136.0 },
  'cr-wrd-2': { ref: 137.0 },
  'cr-fd': { ref: 74.3 },
  'cr-drt-xr': { ref: 66.8 },
  'cr-ca': { ref: 158.1 },
  'cr-ca-ups': { ref: 158.1 },
};
