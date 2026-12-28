// Base: utilidades, azar con semilla, ruido, guardado e idioma.
const $ = (s, d = document) => d.querySelector(s), lim = (v, a, b) => v < a ? a : v > b ? b : v, mez = (a, b, t) => a + (b - a) * t, suave = t => t * t * (3 - 2 * t);
const azar = s => { let a = s | 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const hash = (i, k = 0) => { let h = Math.imul(i | 0, 374761393) + Math.imul(k | 0, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
const ruido = (x, k = 0) => { const i = Math.floor(x), f = suave(x - i); return mez(hash(i, k), hash(i + 1, k), f); };
const rgb = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; }, hex = c => '#' + c.map(v => Math.round(lim(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const _mc = new Map(), mezc = (a, b, t) => { if (t <= 0) return a; if (t >= 1) return b; const q = Math.round(t * 24), k = a + b + q; let r = _mc.get(k); if (!r) { const A = rgb(a), B = rgb(b); r = hex(A.map((v, i) => mez(v, B[i], q / 24))); if (_mc.size > 4000) _mc.clear(); _mc.set(k, r); } return r; };
const uno = (r, l) => l[Math.floor(r() * l.length) % l.length];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// --- Guardado: vive solo en el aparato de quien juega.
const LLAVE = 'alongjourney.v1';
const NUEVA = () => ({ v: 1, nombre: '', look: { piel: 2, pelo: 1, tinte: 0, gorro: 0, abrigo: 0, cuello: 0, morral: 0, botas: 0, audif: 0, lente: 0 }, tramo: 1, x: 0, en: 'inicio', dia: 0, hora: 7.5, plata: 40, cuerpo: 90, animo: 80, favores: 1, cosas: { pan: 3, fruta: 2 }, veh: 'pie', vehs: ['pie'], util: [], km: 0, comp: [], rasgo: { palabra: 0, silencio: 0, manos: 0 }, dado: {}, vistos: [], cos: ['gorro0', 'abrigo0', 'cuello0', 'morral0', 'botas0', 'audif0', 'lente0'], fotos: [], todo: false, vuelta: 0, reloj: '', fin: 0, piedras: 0, peces: 0,
  aj: { idioma: '', texto: 1, solo: false, mov: true, contraste: false, sinprisa: false, voz: false, zurdo: false, vib: true, mus: .8, amb: .7, subt: false } });
let S = NUEVA(), guardaOk = true;
function cargar() { try { const j = JSON.parse(localStorage.getItem(LLAVE)); if (j && j.v === 1) S = sana(j); } catch { guardaOk = false; } }
// Una partida ajena o vieja se completa con lo que falte y nunca rompe el juego.
function sana(j) { const n = NUEVA(), o = { ...n, ...j }; for (const k of ['look', 'aj', 'rasgo']) o[k] = { ...n[k], ...(j[k] || {}) }; for (const k of ['vehs', 'util', 'comp', 'vistos', 'cos', 'fotos']) if (!Array.isArray(o[k])) o[k] = n[k]; for (const k of ['cosas', 'dado']) if (!o[k] || typeof o[k] !== 'object') o[k] = {}; for (const k of ['tramo', 'x', 'dia', 'hora', 'plata', 'cuerpo', 'animo', 'favores', 'km', 'vuelta', 'fin']) if (!Number.isFinite(o[k])) o[k] = n[k]; o.tramo = lim(Math.round(o.tramo), 1, 100); o.x = lim(o.x, 0, 1); if (!VEH[o.veh]) o.veh = 'pie'; for (const k in o.cosas) if (!COSAS[k] || !(o.cosas[k] > 0)) delete o.cosas[k]; o.fotos = o.fotos.filter(f => f && /^data:image\/jpeg;base64,[\w+/=]+$/.test(f.d)); o.nombre = String(o.nombre).slice(0, 24); return o; }
let _gt = 0; function guardar(ya) { clearTimeout(_gt); const f = () => { const D = () => JSON.stringify(modo === 'inicio' && S.xg !== undefined ? { ...S, x: S.xg, xg: undefined } : { ...S, xg: undefined }); try { localStorage.setItem(LLAVE, D()); } catch { if (S.fotos.length) { S.fotos.shift(); try { localStorage.setItem(LLAVE, D()); } catch { guardaOk = false; } } else guardaOk = false; } }; ya ? f() : _gt = setTimeout(f, 400); }

// --- Idioma: la llave es el texto en español. Lo que no esté traducido sale en español.
let DIC = {}; const LENG = { es: 'Español', en: 'English', pt: 'Português', fr: 'Français', it: 'Italiano', de: 'Deutsch', ru: 'Русский', ja: '日本語', zh: '中文', hi: 'हिन्दी' };
const T = (s, x) => { let r = DIC[s] || (S.aj.idioma !== 'es' && IDIOMAS.en?.[s]) || s; if (x) for (const k in x) r = r.replaceAll(`{${k}}`, x[k]); return r; };
let PAIS0 = {}; function ponerIdioma(l) { if (!LENG[l]) { const n = (navigator.language || 'es').slice(0, 2); l = LENG[n] ? n : 'en'; } S.aj.idioma = l; DIC = (typeof IDIOMAS !== 'undefined' && IDIOMAS[l]) || {}; document.documentElement.lang = l; for (const k in PAIS0) { let n; try { n = new Intl.DisplayNames([l], { type: 'region' }).of(k); } catch { n = ''; } if (l !== 'es' && n && n !== k) DIC[PAIS0[k]] = n; } armarCuento(l); }
const num = n => Math.round(n).toLocaleString(S.aj.idioma || 'es');
