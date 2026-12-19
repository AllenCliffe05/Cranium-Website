// Countries Cranium Medical Products has supplied (as confirmed by Cranium, December 2026).
// `id` is the ISO 3166-1 numeric code used by the map data. Update this list and run
// `node scripts/map/build-map.mjs` to regenerate the map.
export const supplied = [
  { name: 'South Africa', id: '710', region: 'Africa' },
  { name: 'Botswana', id: '072', region: 'Africa' },
  { name: 'Morocco', id: '504', region: 'Africa' },
  { name: 'Saudi Arabia', id: '682', region: 'Middle East' },
  { name: 'United Arab Emirates', id: '784', region: 'Middle East' },
  { name: 'Qatar', id: '634', region: 'Middle East' },
  { name: 'United Kingdom', id: '826', region: 'Europe' },
  { name: 'Poland', id: '616', region: 'Europe' },
  { name: 'Malta', id: '470', region: 'Europe' },
  { name: 'Canada', id: '124', region: 'Americas' },
  { name: 'Chile', id: '152', region: 'Americas' },
  { name: 'Australia', id: '036', region: 'Oceania' },
  { name: 'New Zealand', id: '554', region: 'Oceania' },
] as const;
