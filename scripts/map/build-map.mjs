// Builds public/images/map/supplied.svg: a world map with the supplied countries highlighted.
// Small countries (area too small to see) also get a dot so they remain visible.
import fs from 'node:fs';
import { feature } from 'topojson-client';
import { geoEqualEarth, geoPath, geoArea, geoCentroid } from 'd3-geo';

const src = fs.readFileSync(new URL('../../src/data/supplied.ts', import.meta.url), 'utf8');
const ids = new Set([...src.matchAll(/id: '(\d+)'/g)].map((m) => m[1]));
// 110m outlines keep the file small; countries missing at that scale (such as Malta) come from 50m.
const load = (r) => {
  const t = JSON.parse(fs.readFileSync(new URL(`../../node_modules/world-atlas/countries-${r}.json`, import.meta.url)));
  return feature(t, t.objects.countries).features.filter((f) => f.id !== '010'); // no Antarctica
};
const coarse = load('110m');
const inCoarse = new Set(coarse.map((f) => f.id));
const fine = load('50m').filter((f) => ids.has(f.id) && !inCoarse.has(f.id));
const countries = [...coarse, ...fine];

const W = 1000, H = 470;
const projection = geoEqualEarth().fitExtent([[8, 8], [W - 8, H - 8]], { type: 'FeatureCollection', features: countries });
const path = geoPath(projection).digits(0);

const base = [], hit = [], dots = [];
for (const f of countries) {
  const d = path(f);
  if (!d) continue;
  if (ids.has(f.id)) {
    hit.push(`<path d="${d}"><title>${f.properties.name}</title></path>`);
    if (geoArea(f) < 5e-3) {
      const [x, y] = projection(geoCentroid(f));
      dots.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5"><title>${f.properties.name}</title></circle>`);
    }
  } else base.push(d);
}
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="World map highlighting the countries Cranium has supplied">
<path fill="#dcd6cb" stroke="#f6f4ef" stroke-width="0.4" d="${base.join('')}"/>
<g fill="#365d6d" stroke="#f6f4ef" stroke-width="0.4">${hit.join('')}</g>
<g fill="#365d6d" stroke="#ffffff" stroke-width="1.5">${dots.join('')}</g>
</svg>`;
fs.writeFileSync(new URL('../../public/images/map/supplied.svg', import.meta.url), svg);
console.log(`map: ${ids.size} countries, ${dots.length} dots, ${(svg.length / 1024).toFixed(0)} KB`);
