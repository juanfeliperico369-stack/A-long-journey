// Contorno de América desde Natural Earth 1:110m (dominio público). node tools/mapa.mjs ne_110m_land.geojson
import fs from 'node:fs'; const j = JSON.parse(fs.readFileSync(process.argv[2])), o = [];
for (const f of j.features) for (const p of f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates) { const r = p[0]; if (r.every(c => c[0] < -28 && c[0] > -181 && c[1] > -60 && c[1] < 84)) o.push(r.map(c => [+c[1].toFixed(1), +c[0].toFixed(1)])); }
fs.writeFileSync(new URL('../datos/mapa.json', import.meta.url), JSON.stringify(o)); console.log(o.length, 'polígonos');
