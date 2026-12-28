// Simulación del negocio a 24 meses, con el modelo del autor. Son ESTIMACIONES con supuestos propios, no promesas. Semilla fija: node tools/negocio-sim.mjs [--md]
const N = 40000; let a = 20261228; const rnd = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const U = (l, h) => l + (h - l) * rnd(), LU = (l, h) => Math.exp(U(Math.log(l), Math.log(h))), LN = (m, s) => m * Math.exp(s * Math.sqrt(-2 * Math.log(1 - rnd())) * Math.cos(6.283185 * rnd()));
// Costos de estar en las tiendas dos años: Play 25 una vez, Apple 99 al año, Steam 100, Epic 100, dominio 12 al año. No cuenta el trabajo del autor.
export const FIJOS = 25 + 198 + 100 + 100 + 24;
// Medianas a 24 meses: instalaciones en celular, copias vendidas en computador, visitas a la web.
const ESC = { 'Sin plan': [2500, 80, 5000], 'Con comunidad pequeña': [12000, 400, 20000], 'Con plan completo': [40000, 1500, 60000] };
const q = (x, p) => x.slice().sort((a, b) => a - b)[Math.floor(p * (x.length - 1))], d = n => 'US$ ' + Math.round(n).toLocaleString('es-CO');
const filas = {}; for (const [k, [mi, mp, mw]] of Object.entries(ESC)) { const f = [];
  for (let i = 0; i < N; i++) { const inst = Math.min(5e6, LN(mi, 1.3)), tramos = LU(3, 16), ecpm = LU(.8, 6);   // tramos que camina, en promedio, quien instala; pago por mil avisos, mezcla sobre todo latinoamericana
    const Avisos = inst * tramos * .88 * ecpm / 1000, Todo = inst * LU(.003, .015) * 3.99 * .85, Ropa = inst * LU(.002, .01) * U(1, 2.5) * .59 * .85, Apoyos = inst * LU(.0002, .0015) * 3 * .85 + LN(mw, 1.2) * LU(.0002, .0015) * 4 * .93;
    const c = LN(mp, 1.2), PC = c * 4.99 * U(.62, .78) * U(.7, .8), DLC = c * LU(.03, .15) * 2.99 * .7 * .7 + inst * LU(.0005, .003) * 2.99 * .85; f.push({ Avisos, Todo, Ropa, Apoyos, PC, DLC, Queda: Avisos + Todo + Ropa + Apoyos + PC + DLC - FIJOS }); }
  filas[k] = f; }
const NOM = { Avisos: 'Avisos', Todo: '«Todo abierto» a US$ 3,99', Ropa: 'Ropa y dibujos sueltos', Apoyos: 'Apoyos y donaciones', PC: 'Copias de computador a US$ 4,99', DLC: 'Caminos nuevos (DLC) a US$ 2,99', Queda: '**Lo que queda**' }, E = Object.keys(ESC);
console.log(`| Mediana a 24 meses | ${E.join(' | ')} |\n|---|${E.map(() => '---:|').join('')}`); for (const c in NOM) console.log(`| ${NOM[c]} | ${E.map(e => d(q(filas[e].map(x => x[c]), .5))).join(' | ')} |`);
console.log(`| Si sale mal (1 de cada 10) | ${E.map(e => d(q(filas[e].map(x => x.Queda), .1))).join(' | ')} |\n| Si sale muy bien (1 de cada 10) | ${E.map(e => d(q(filas[e].map(x => x.Queda), .9))).join(' | ')} |\n| Probabilidad de recuperar los costos | ${E.map(e => Math.round(filas[e].filter(x => x.Queda > 0).length / N * 100) + ' %').join(' | ')} |`);
console.log(`\nPor persona: quien camina 7 tramos deja ${(7 * .88 * 2.2 / 1000).toFixed(3)} dólares en avisos; quien camina los 100, ${(100 * .88 * 2.2 / 1000).toFixed(2)}; una compra de «Todo abierto», ${(3.99 * .85).toFixed(2)}; una copia en Steam, ${(4.99 * .7).toFixed(2)}.`);
