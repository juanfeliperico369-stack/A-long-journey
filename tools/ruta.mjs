// Craquea el camino: carreteras reales (OSRM sobre OpenStreetMap, ODbL) y altura real (Terrain Tiles de AWS/Mapzen).
// Escribe datos/ruta.json. Solo se corre si cambia la ruta: el juego ya lleva el resultado y nunca pide nada a internet.
// node tools/ruta.mjs <carpeta-cache>   (necesita ImageMagick para leer los PNG de altura)
import fs from 'node:fs'; import { execFileSync } from 'node:child_process';
const C = process.argv[2]; fs.mkdirSync(C, { recursive: true });
const P = fs.readFileSync(new URL('../datos/paradas.txt', import.meta.url), 'utf8').trim().split('\n').map(l => { const [n, p, lat, lon, modo, bio, hito, via] = l.split('|'); return { n, p, c: [+lat, +lon], modo, bio, hito, via: via ? via.split(';').map(v => v.split(',').map(Number)) : [] }; });
const baja = (u, f) => { if (!fs.existsSync(f)) execFileSync('curl', ['-sSf', '--retry', '4', '--retry-delay', '2', '-m', '60', '-o', f, u]); return f; };
const R = 6371, rad = Math.PI / 180, dist = (a, b) => { const h = Math.sin((b[0] - a[0]) * rad / 2) ** 2 + Math.cos(a[0] * rad) * Math.cos(b[0] * rad) * Math.sin((b[1] - a[1]) * rad / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
const Z = 8, tiles = {};
function alto([la, lo]) { const n = 2 ** Z, x = (lo + 180) / 360 * n, y = (1 - Math.asinh(Math.tan(la * rad)) / Math.PI) / 2 * n, X = Math.floor(x), Y = Math.floor(y), k = `${Z}/${X}/${Y}`;
  if (!tiles[k]) tiles[k] = execFileSync('convert', [baja(`https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${k}.png`, `${C}/t_${k.replace(/\//g, '_')}.png`), '-depth', '8', 'rgb:-'], { maxBuffer: 1e7 });
  const i = 3 * (Math.floor((y - Y) * 256) * 256 + Math.floor((x - X) * 256)), b = tiles[k]; return b[i] * 256 + b[i + 1] + b[i + 2] / 256 - 32768; }
function camina(pts, n) { const ac = [0]; for (let i = 1; i < pts.length; i++) ac.push(ac[i - 1] + dist(pts[i - 1], pts[i])); const T = ac.at(-1), o = []; let j = 1; for (let i = 0; i < n; i++) { const d = T * i / (n - 1); while (j < pts.length - 1 && ac[j] < d) j++; const f = (d - ac[j - 1]) / ((ac[j] - ac[j - 1]) || 1); o.push([0, 1].map(k => pts[j - 1][k] + f * (pts[j][k] - pts[j - 1][k]))); } return { T, o }; }
const sale = []; let total = 0;
for (let i = 1; i < P.length; i++) {
  const a = P[i - 1], b = P[i], pts = [a.c, ...b.via, b.c]; let linea = pts, km, real = 0;
  if (b.modo !== 'mar') { const f = `${C}/r_${i}.json`; try { baja(`https://router.project-osrm.org/route/v1/driving/${pts.map(p => p[1] + ',' + p[0]).join(';')}?overview=full&geometries=geojson`, f); const r = JSON.parse(fs.readFileSync(f)).routes[0]; linea = r.geometry.coordinates.map(c => [c[1], c[0]]); km = r.distance / 1000; real = 1; } catch (e) { console.log('sin carretera', i, b.n, e.message.slice(0, 80)); } }
  const { T, o } = camina(linea, 48), h = o.map(p => Math.max(0, Math.round(alto(p)))); km = Math.round(km || T); total += km;
  sale.push({ km, real, h, t: camina(linea, 14).o.map(p => p.map(v => +v.toFixed(2))) }); console.log(i, a.n, '→', b.n, km, 'km', real ? '' : '(recta)', 'alt', Math.min(...h), Math.max(...h));
}
fs.writeFileSync(new URL('../datos/ruta.json', import.meta.url), JSON.stringify({ total, paradas: P.map(({ n, p, c, modo, bio, hito }) => ({ n, p, c, modo, bio, hito })), tramos: sale })); console.log('TOTAL', total);
