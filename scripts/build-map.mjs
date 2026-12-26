// Turns the district boundaries into SVG paths for the map.
// Run with `npm run map` after changing data/odisha-districts.geojson.
// Output: src/data/map.json

import { readFileSync, writeFileSync } from 'node:fs';

const WIDTH = 800;
const PAD = 12;

const geo = JSON.parse(readFileSync(new URL('../data/odisha-districts.geojson', import.meta.url), 'utf8'));

const polygonsOf = (geometry) =>
  geometry.type === 'Polygon' ? [geometry.coordinates] : geometry.coordinates;

// Equirectangular projection, corrected for latitude. Odisha is small enough
// that this looks the same as Mercator.
let minLon = Infinity, maxLon = -Infinity, minLat = Infinity, maxLat = -Infinity;
for (const f of geo.features)
  for (const poly of polygonsOf(f.geometry))
    for (const [lon, lat] of poly[0]) {
      minLon = Math.min(minLon, lon); maxLon = Math.max(maxLon, lon);
      minLat = Math.min(minLat, lat); maxLat = Math.max(maxLat, lat);
    }

const k = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
const scale = (WIDTH - PAD * 2) / ((maxLon - minLon) * k);
const HEIGHT = Math.ceil((maxLat - minLat) * scale + PAD * 2);
const project = ([lon, lat]) => [PAD + (lon - minLon) * k * scale, PAD + (maxLat - lat) * scale];
const r = (n) => Math.round(n * 10) / 10;

// Drops points closer than MIN_STEP pixels to the last one kept. At this size the
// map looks the same, and each page gets much lighter.
// The small maps (division cards, district locators) use a coarser version.
const MIN_STEP = 1.5;
const MIN_STEP_SMALL = 7;
function simplify(pts, step = MIN_STEP) {
  const out = [pts[0]];
  for (const p of pts.slice(1)) {
    const q = out[out.length - 1];
    if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= step) out.push(p);
  }
  return out;
}
const pathOf = (pts) => 'M' + pts.map(([x, y]) => `${Math.round(x)},${Math.round(y)}`).join('L') + 'Z';

// Area weighted centroid of a ring, used to place labels.
function centroid(ring) {
  let a = 0, cx = 0, cy = 0;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [x0, y0] = ring[j], [x1, y1] = ring[i];
    const f = x0 * y1 - x1 * y0;
    a += f; cx += (x0 + x1) * f; cy += (y0 + y1) * f;
  }
  return { area: Math.abs(a / 2), x: cx / (3 * a), y: cy / (3 * a) };
}

const districts = {};
for (const f of geo.features) {
  let d = '';
  let small = '';
  let biggest = { area: 0 };
  for (const poly of polygonsOf(f.geometry)) {
    for (const ring of poly) {
      const projected = ring.map(project);
      const pts = simplify(projected);
      if (pts.length >= 3) d += pathOf(pts);
      const coarse = simplify(projected, MIN_STEP_SMALL);
      if (coarse.length >= 4) small += pathOf(coarse);
    }
    const c = centroid(poly[0].map(project));
    if (c.area > biggest.area) biggest = c;
  }
  const lon = minLon + (biggest.x - PAD) / (k * scale);
  const lat = maxLat - (biggest.y - PAD) / scale;
  districts[f.properties.name] = { d, small: small || d, x: r(biggest.x), y: r(biggest.y), lat: +lat.toFixed(3), lon: +lon.toFixed(3) };
}

// Towns used on the map, such as the stops of the first trip route. Longitude, latitude.
const towns = {
  bhubaneswar: [85.82, 20.3],
  konark: [86.09, 19.89],
  puri: [85.83, 19.81],
  satapada: [85.44, 19.67],
};
const points = Object.fromEntries(
  Object.entries(towns).map(([name, ll]) => {
    const [x, y] = project(ll);
    return [name, { x: r(x), y: r(y) }];
  }),
);

writeFileSync(
  new URL('../src/data/map.json', import.meta.url),
  JSON.stringify({ width: WIDTH, height: HEIGHT, districts, points }),
);
console.log(`map.json: ${Object.keys(districts).length} districts, ${WIDTH}x${HEIGHT}`);
