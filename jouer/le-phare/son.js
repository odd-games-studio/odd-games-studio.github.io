// Les sons du phare, fabriqués sur place, sans fichier ni notes de musique : on imite la matière (bois frappé, fer, toile, eau, cloche de bord).
// Chaque bruit existe en trois versions, jouées un peu plus vite ou plus lentement, pour ne jamais entendre deux fois le même.
const PI2 = Math.PI * 2, al = (a, b) => a + Math.random() * (b - a), bl = () => Math.random() * 2 - 1;
let F = 44100; const tampon = s => new Float32Array(Math.ceil(s * F));
// un corps qui résonne quand on le frappe : des fréquences, et combien de temps chacune dure
function frappe(d, t, modes, force = 1, dur = .003) { const i0 = t * F | 0, n = Math.max(2, dur * F | 0); for (const [f0, a, t60] of modes) { const f = f0 * al(.985, 1.015), r = Math.pow(.001, 1 / (t60 * F)), c = 2 * r * Math.cos(PI2 * f / F), r2 = r * r, g = a * force * Math.sin(PI2 * f / F) * .5, fin = Math.min(d.length, i0 + t60 * 1.3 * F | 0); let y1 = 0, y2 = 0; for (let i = i0; i < fin; i++) { const k = i - i0, x = k < n ? bl() * (1 - k / n) + (k < 2 ? 1 : 0) : 0, y = x * g + c * y1 - r2 * y2; y2 = y1; y1 = y; d[i] += y; } } }
// un souffle filtré dont la hauteur et la force changent avec le temps ; e et f : fonctions de 0 à 1
function souffle(d, t, s, f, q, e, v = 1) { let lo = 0, ba = 0; const i0 = t * F | 0, n = s * F | 0; for (let i = 0; i < n && i0 + i < d.length; i++) { const u = i / n, w = 2 * Math.sin(Math.PI * Math.min(.22, (typeof f === 'function' ? f(u) : f) / F)), x = bl(), hi = x - lo - q * ba; ba += w * hi; lo += w * ba; if (i0 + i >= 0) d[i0 + i] += ba * e(u) * v; } }
function grave(d, t, s, fc, e, v = 1) { let a = 0, b = 0; const i0 = t * F | 0, n = s * F | 0, k = 1 - Math.exp(-PI2 * fc / F); for (let i = 0; i < n && i0 + i < d.length; i++) { a += (bl() - a) * k; b += (a - b) * k; d[i0 + i] += b * e(i / n) * v * Math.sqrt(2000 / fc); } }
const chute = (k = 5) => u => Math.exp(-k * u) * Math.min(1, u * 60) * (1 - u), gonfle = (p = .35) => u => Math.pow(Math.sin(Math.PI * Math.pow(u, Math.log(.5) / Math.log(p))), 2);
// bois : du petit choc sec à la grosse poutre
const BOIS = k => [[178 * k, 1, .09], [342 * k, .8, .07], [563 * k, .55, .05], [905 * k, .4, .035], [1480 * k, .3, .022], [2350 * k, .18, .014]], bois = (d, t, k = 1, v = 1) => { frappe(d, t, BOIS(k * al(.93, 1.07)), v, .004); souffle(d, t, .02, 1800 * k, .8, chute(6), v * .25); };
// une corde ou une coque qui grince : de tout petits à-coups, irréguliers, dans une caisse en bois
function grince(d, t, s, v = 1, k = 1, r0 = 24, r1 = 52) { let q = t; const M = [[260 * k, 1, .035], [585 * k, .9, .028], [940 * k, .7, .02], [1510 * k, .35, .012]]; while (q < t + s) { const u = (q - t) / s, a = Math.sin(Math.PI * u); frappe(d, q, M, v * a * al(.45, 1) * .55, .0015); q += 1 / ((r0 + (r1 - r0) * Math.sin(Math.PI * Math.pow(u, .7))) * al(.8, 1.25)); } }
// l'eau : un souffle qui retombe et des bulles
function eau(d, t, s, v = 1, f = 900) { souffle(d, t, s, u => f * (1.5 - u), 1.1, chute(4), v * .5); grave(d, t, s * .8, 300, chute(4), v * .35); const n = 14 * s * 2 | 0; for (let i = 0; i < n; i++) { const a = t + Math.pow(Math.random(), 1.5) * s, f0 = al(350, 1300), D = al(.012, .04), i0 = a * F | 0, m = D * 4 * F | 0, g = v * al(.02, .09); let p = 0; for (let j = 0; j < m && i0 + j < d.length; j++) { p += PI2 * f0 * (1 + .5 * j / m) / F; d[i0 + j] += Math.sin(p) * g * Math.exp(-j / (D * F)); } } }
// la toile qui claque au vent
function toile(d, t, s, v = 1) { let q = t; while (q < t + s) { const D = al(.05, .11); grave(d, q, D, 420, chute(3.5), v * al(.4, 1) * (1 - (q - t) / s * .6)); souffle(d, q, D * .7, al(900, 1500), 1.2, chute(5), v * .1); q += al(.07, .15); } }
// une vraie cloche n'est pas juste : ses sons sont inégaux, par paires qui battent, et l'aigu meurt vite
function cloche(d, t, f, v = 1, s = 1) { for (const [k, a, t60] of [[.5, .35, 3.2], [1, 1, 2.6], [1.19, .6, 1.9], [1.503, .28, 1.4], [2.01, .75, 1.2], [2.52, .3, .7], [2.67, .26, .6], [3.03, .25, .45], [4.12, .2, .28], [5.45, .14, .16], [6.9, .1, .09]]) for (const b of [.9985, 1.0017]) { const i0 = t * F | 0, w = PI2 * f * k * b / F, p0 = al(0, 6), D = t60 * s / 6.9 * F; const r = Math.exp(-1 / D), c = 2 * r * Math.cos(w), fin = Math.min(d.length, i0 + D * 8 | 0); let y1 = Math.sin(p0) * a * v * .22, y2 = Math.sin(p0 - w) / r * a * v * .22; for (let i = i0; i < fin; i++) { const y = c * y1 - r * r * y2; y2 = y1; y1 = y; d[i] += y * Math.min(1, (i - i0) / 40); } } souffle(d, t, .012, 3200, .7, chute(5), v * .25); }
const FER = k => [[512 * k, .7, .10], [1187 * k, 1, .13], [1873 * k, .7, .10], [2790 * k, .5, .07], [4120 * k, .3, .045]], tambour = (d, t, v) => { frappe(d, t, [[168, 1, .16], [262, .5, .1], [371, .3, .07]], v, .004); souffle(d, t, .11, 2300, 1.3, chute(5), v * .32); };
const piece = (d, t, v) => frappe(d, t, [[al(2900, 3500), 1, .05], [al(4600, 5300), .8, .07], [al(6500, 7600), .6, .05], [al(8800, 9900), .3, .03]], v, .0008);

// nom : [durée, force, lointain (0 près, 1 au large), fabrication]
const S = {
  arrive: [3, .17, .8, d => { const f = al(560, 660); cloche(d, 0, f, 1); cloche(d, al(.5, .6), f, .7); }],
  suit: [1.6, .17, .55, d => { toile(d, 0, .45, .9); grince(d, .2, .6, .8, .9); eau(d, .3, .9, .35, 600); }],
  perd: [1.1, .15, .55, d => { toile(d, 0, .8, 1); grince(d, .3, .4, .4, 1.1); }],
  piece: [.8, .13, 0, d => { let t = .01; for (let i = 0; i < 4 + Math.random() * 3; i++) { piece(d, t, al(.4, 1)); t += al(.03, .11); } souffle(d, 0, .16, 900, 1.2, chute(4), .06); }],
  bourse: [.9, .16, 0, d => { grave(d, 0, .14, 260, chute(4), .7); for (let i = 0; i < 11; i++) piece(d, .02 + Math.random() * .3, al(.2, .7)); souffle(d, 0, .22, 1100, 1.2, chute(4), .1); }],
  quai: [2.2, .24, .3, d => { bois(d, .02, .5, 1); grave(d, .02, .3, 130, chute(5), .9); grince(d, .12, .9, .9, .75, 16, 34); eau(d, .1, 1.1, .4, 700); bois(d, .95, .8, .4); for (let i = 0; i < 5; i++) piece(d, 1.35 + i * al(.05, .09), .16); }],
  casse: [3.4, .42, .25, d => { grave(d, 0, .9, 95, chute(4.5), 2.4); for (let i = 0; i < 26; i++) { const t = Math.pow(Math.random(), 1.8) * 1.7, k = al(.55, 1.9); frappe(d, t, BOIS(k), al(.3, 1.3) * Math.exp(-t), .002); souffle(d, t, al(.02, .06), al(900, 2800), .8, chute(6), al(.1, .5) * Math.exp(-t)); } grince(d, .5, 1.5, 1.2, .55, 11, 30); eau(d, .25, 2.4, .9, 700); }],
  ferme: [.5, .24, 0, d => { souffle(d, 0, .05, 2400, .9, gonfle(.6), .15); frappe(d, .05, FER(.82), 1, .002); frappe(d, .062, [[205, 1, .07], [330, .6, .05]], 1.1, .004); frappe(d, .1, FER(.86), .25, .002); }],
  ouvre: [.8, .20, 0, d => { frappe(d, .01, FER(1.08), .7, .002); souffle(d, .02, .09, 1900, .9, gonfle(.5), .16); grave(d, .05, .6, 240, gonfle(.22), 1.1); }],
  marine: [2.4, .20, .75, d => { let t = .02; for (const [p, v] of [[0, 1], [.36, .7], [.54, .7], [.72, 1], [1.08, .6], [1.17, .6], [1.26, .7], [1.44, 1.1]]) tambour(d, t + p + al(-.008, .008), v); }],
  chasse: [2, .26, .6, d => { for (let i = 0; i < 15; i++) tambour(d, i * .068 + al(-.005, .005), .35 + i * .04); tambour(d, 1.06, 1.3); toile(d, 1, .5, .5); }],
  noir: [2.4, .18, .5, d => { for (const t of [.02, .95]) { bois(d, t, 1.25, .35); grince(d, t + .05, .3, .5, 1.2, 20, 36); eau(d, t + .22, .65, .55, 480); } }],
  caisse: [1.9, .30, .2, d => { for (const [t, v] of [[.02, 1], [.52, .85], [1.0, .7]]) { bois(d, t, al(.5, .62), v); grave(d, t, .16, 170, chute(5), v * .9); bois(d, t + al(.05, .08), .95, v * .3); } }],
  mal: [1.2, .22, 0, d => { grave(d, 0, .4, 110, chute(4.5), 1.6); bois(d, .01, .42, .8); grince(d, .18, .7, .5, .6, 13, 24); }],
  non: [.3, .17, 0, d => { bois(d, .01, .72, .8); bois(d, .11, .66, .5); }],
  chantier: [2.1, .27, 0, d => { const f = al(.95, 1.1); let t = .02; for (let i = 0; i < 5; i++) { bois(d, t, f * (1 + i * .03), al(.75, 1)); frappe(d, t, [[2650 * f, .22, .05], [3920 * f, .14, .03]], 1, .001); t += al(.19, .25); } for (const q of [t + .12, t + .42]) { const i0 = q * F | 0; const e = tampon(.27); souffle(e, 0, .26, 2700, .7, gonfle(.45), .5); for (let i = 0; i < e.length && i0 + i < d.length; i++) d[i0 + i] += e[i] * (.35 + .65 * Math.abs(Math.sin(Math.PI * 74 * i / F))); } }],
  rames: [2.6, .20, 0, d => { for (const t of [.02, .85, 1.7]) { bois(d, t, 1.35, .5); grince(d, t + .03, .2, .4, 1.3, 26, 40); eau(d, t + .12, .6, .75, 760); } }],
  bois: [1.2, .24, .3, d => { for (const t of [.02, .2, .33, .62]) { bois(d, t + al(0, .04), al(.8, 1.3), al(.5, 1)); bois(d, t + al(.04, .07), al(1.1, 1.6), .35); } eau(d, .3, .7, .35, 700); }],
  depot: [1.2, .28, 0, d => { for (const t of [.02, .14, .25, .47]) bois(d, t + al(0, .03), al(.75, 1.15), al(.6, 1)); grave(d, .02, .2, 150, chute(5), .7); }],
  tonnerre: [5, .40, 0, d => { for (let i = 0; i < 9; i++) { const t = .15 + Math.pow(Math.random(), 1.3) * 2.6; grave(d, t, al(.8, 1.9), al(60, 190), chute(al(2.5, 5)), al(.5, 1.2) * Math.exp(-t * .5)); } souffle(d, .1, .5, 700, 1, chute(5), .22); }],
  page: [.7, .16, 0, d => { souffle(d, .01, .22, 3200, .8, gonfle(.35), .5); souffle(d, .24, .3, 2300, .7, gonfle(.3), .6); bois(d, .5, 1.5, .18); }],
  clic: [.12, .10, 0, d => bois(d, .004, 1.7, .6)],
  fin: [6, .26, .35, d => { for (const [t, v] of [[0, 1], [1.5, .85], [3, .7]]) cloche(d, t, 392, v, 1.5); }],
  perdu: [5, .26, .35, d => { cloche(d, 0, 262, 1, 1.7); grave(d, .4, 3.8, 260, gonfle(.4), .8); }],
};

let ac = null, sortie, effets, salle, mer = {}, fort = 1;
const FAITS = {}; export const NOMS = Object.keys(S);
// une version d'un bruit ; la force se règle sur ce qu'on entend (l'énergie), pas sur le plus haut pic
function faire(k) { const [s, force, , f] = S[k], d = tampon(s); f(d); const w = .2 * F | 0, p = w >> 2; let m = 1e-9; for (let i = 0; i < d.length; i += p) { let e = 0; for (let j = i; j < i + w && j < d.length; j++) e += d[j] * d[j]; m = Math.max(m, Math.sqrt(e / w)); } const n = Math.min(d.length, .25 * F | 0), g = force * .42 / m; for (let i = 0; i < d.length; i++) d[i] = .62 * Math.tanh(d[i] * g / .62) * Math.min(1, (d.length - i) / n); const b = ac.createBuffer(1, d.length, F); b.copyToChannel(d, 0); return b; }
function brut(s, brun) { const b = ac.createBuffer(2, s * F, F); for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let a = 0; for (let i = 0; i < d.length; i++) d[i] = brun ? (a = a * .985 + bl() * .13) : bl() * .5; const n = F * .5 | 0; for (let i = 0; i < n; i++) { const k = i / n; d[i] = d[i] * k + d[d.length - n + i] * (1 - k); } } return b; }
export function reveiller(avecMer = true) {
  if (ac) { ac.resume(); return; } try { ac = new AudioContext(); } catch { return; } F = ac.sampleRate; sortie = ac.createGain(); sortie.gain.value = fort; const c = ac.createDynamicsCompressor(); c.threshold.value = -14; c.ratio.value = 3; c.attack.value = .004; c.release.value = .25; sortie.connect(c); c.connect(ac.destination); effets = ac.createGain(); effets.connect(sortie);
  // l'air du large : un écho court et sourd, sur les bruits lointains
  salle = ac.createConvolver(); { const b = ac.createBuffer(2, 2.2 * F, F); for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let y = 0; for (let i = 0; i < d.length; i++) { const t = i / F; y += (bl() - y) * (.5 * Math.exp(-t * 1.6) + .05); d[i] = y * Math.exp(-t * 3.1) * Math.min(1, t * 40); } } salle.buffer = b; } salle.connect(effets);
  if (!avecMer) return;
  // la mer : une houle sourde, le ressac qui va et vient, le vent
  const BR = brut(9.7, true), BL = brut(7.3, false), nappe = (b, type, f, q, g) => { const s = ac.createBufferSource(), fi = ac.createBiquadFilter(), ga = ac.createGain(); s.buffer = b; s.loop = true; fi.type = type; fi.frequency.value = f; fi.Q.value = q; ga.gain.value = g; s.connect(fi).connect(ga).connect(sortie); s.start(0, al(0, 5)); return { fi, ga }; };
  mer = { houle: nappe(BR, 'lowpass', 260, .3, .05), ressac: nappe(BL, 'bandpass', 700, .35, .006), vent: nappe(BL, 'bandpass', 420, 1.6, .006), pluie: nappe(BL, 'highpass', 2400, .3, 0) }; mer.fort = 0; if (ac.resume && !(ac instanceof (globalThis.OfflineAudioContext || class {}))) { vague(); rafale(); let i = 0; const suite = () => { const k = NOMS[i++]; if (!k) return; if (!FAITS[k]) FAITS[k] = [faire(k)]; setTimeout(suite, 30); }; setTimeout(suite, 200); }
}
function vague() { const t = ac.currentTime, s = al(4.5, 8), h = al(.6, 1.3) * (1 + mer.fort * 1.3), g = mer.ressac.ga.gain, f = mer.ressac.fi.frequency; g.setTargetAtTime(.022 * h, t, s * .16); f.setTargetAtTime(950, t, s * .16); g.setTargetAtTime(.005, t + s * .42, s * .2); f.setTargetAtTime(480, t + s * .42, s * .2); mer.houle.ga.gain.setTargetAtTime(.045 * h, t, s * .3); setTimeout(vague, s * 1000); }
function rafale() { const t = ac.currentTime, s = al(3, 8); mer.vent.ga.gain.setTargetAtTime(al(.003, .010) + mer.fort * al(.02, .055), t, s * .35); mer.vent.fi.frequency.setTargetAtTime(al(300, 520) + mer.fort * al(0, 260), t, s * .4); setTimeout(rafale, s * 1000); }
export function volume(v) { fort = v; if (sortie) sortie.gain.setTargetAtTime(v, ac.currentTime, .05); }
export const pluie = k => { mer.fort = k; if (mer.pluie) mer.pluie.ga.gain.setTargetAtTime(k * .03, ac.currentTime, 1); };
const dernier = {};
// cote : -1 à gauche, 1 à droite ; loin : ajoute de la distance ; dans : retard en secondes
export function son(k, { cote = 0, loin = 0, dans = 0 } = {}) {
  if (!ac || !fort || !S[k]) return; const L = FAITS[k] ||= []; if (L.length < 3 && (!L.length || Math.random() < .5)) L.push(faire(k)); let i = Math.random() * L.length | 0; if (L.length > 1 && i === dernier[k]) i = (i + 1) % L.length; dernier[k] = i;
  const s = ac.createBufferSource(), g = ac.createGain(), f = ac.createBiquadFilter(), p = ac.createStereoPanner(), e = ac.createGain(), D = Math.min(1, S[k][2] + loin * .5), t = ac.currentTime + dans; s.buffer = L[i]; s.playbackRate.value = al(.95, 1.05); g.gain.value = al(.85, 1.08) * (1 - loin * .3); f.type = 'lowpass'; f.frequency.value = 15000 * Math.pow(.17, D); p.pan.value = Math.max(-.8, Math.min(.8, cote)); e.gain.value = .12 + D * .55; s.connect(g).connect(f).connect(p); p.connect(effets); p.connect(e).connect(salle); s.start(t);
}
