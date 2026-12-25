// Les règles du phare, sans aucune image. Les robots (dev/robots.mjs) et le jeu utilisent exactement ce fichier.
// Trois lois, et tout en découle :
//  1. un bateau suit la lumière qui l'a touché ;
//  2. un bateau évite un rocher éclairé, et fonce droit dans un rocher qu'il ne voit pas ;
//  3. la marine va voir ce que tu éclaires, les contrebandiers n'avancent que dans le noir.

import { MATIN, BRIS, DEMANDES } from './histoire.js';

// ---- la carte (mêmes mesures que la scène)
export const ILES = [[-10, -1.5, 8.2, 2.5], [-3, 2.6, 7.2, 2.4], [4, 4.2, 6, 2.3], [4.5, -1.4, 5.6, 2.3], [20.5, -6.5, 6.2, 2], [25, -1.5, 4.6, 1.9], [23.5, 12.5, 3.2, 1.3], [-25, -19, 6.5, 2.8], [-19, -24, 5, 2.2], [34, -24, 7, 3]];
export const PHARE = [-9.4, -3.2], PLAGE = [8.6, 10, 4.6];
// x, z, rayon
export const RECIFS = [[-21, 12, 1.5], [-23.6, 13.8, 1.1], [16.5, -17.5, 1.6], [19.2, -19.2, 1.2], [1.5, 20.4, 1.6], [3.7, 21.6, 1], [34.5, 7, 1.5], [36.4, 8.6, 1], [30, 21, 1.4], [-22.5, .5, .9]];
export const RADE = 5.4, PORT = [16.6, 19.2], CRIQUE = [-18.6, -13.2], FAUXFEU = [27.6, 14.6];
const BORD = { x0: -44, x1: 54, z0: -42, z1: 34 };
const OBST = [...ILES.map(([x, z, r]) => [x, z, r + 1.7]), [PLAGE[0], PLAGE[1], 4.4], [12, 14.6, 1.9]];

// ---- le hasard, toujours le même pour une même graine
export const hasard = g => () => { g = (g + 0x6D2B79F5) | 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// ---- les bateaux
export const TYPES = {
  caboteur: { nom: 'caboteur', taille: 1, peage: 17, cargaison: 34, v: 2.7 },
  brick: { nom: 'brick', taille: 2, peage: 28, cargaison: 60, v: 2.5 },
  galion: { nom: 'trois-mâts', taille: 3, peage: 45, cargaison: 105, v: 2.3 },
  noir: { nom: 'contrebandier', v: 3.3 },
  marine: { nom: 'marine', v: 3.1 },
  attendue: { nom: 'barque', taille: 1, peage: 0, cargaison: 0, v: 2.8 }, // celle que l'oncle attendait
};
const NOMS = { m: ['Le Goéland', "L'Espérance", 'La Belle-Aurore', 'Le Saint-Malo', 'La Fringante', 'Le Cormoran', 'La Marie-Jeanne', 'Le Petit-Duc', "L'Alouette", 'Le Bon-Vent', 'La Coquette', 'Le Tonnelier', "L'Hirondelle", 'La Constance', 'Le Vieux-Loup', 'La Sirène', 'Le Pélican', 'La Tourmente', 'Le Grand-Large', "L'Amiral-Roux"], n: ['Sans-Nom', "L'Anguille", 'La Taupe', 'Le Chat-Noir', "L'Ombre", 'La Rusée', 'Le Muet', 'La Suie'] };
const CARGO = { caboteur: ['du sel', 'du bois', 'du poisson séché', 'de la laine'], brick: ['du vin', 'du blé', 'du drap', 'du cuivre'], galion: ['de la soie', 'des épices', "de l'argent", 'du sucre'], noir: ['du tabac', 'du thé', 'du rhum', 'de la poudre'] };

// ---- les matériaux : l'argent ne suffit pas pour bâtir
export const MATS = { bois: ['planche', 'planches'], toile: ['toile', 'toiles'], fer: ['fer', 'fers'] };
const vide = () => ({ bois: 0, toile: 0, fer: 0 });
// ce qu'on trouve dans une épave, et ce qu'un équipage bien reçu laisse en partant
const EPAVE = { caboteur: { bois: 2, fer: 1 }, brick: { bois: 3, toile: 1, fer: 1 }, galion: { bois: 4, toile: 2, fer: 2 } }, DON = { caboteur: { bois: 1 }, brick: { bois: 1, toile: 1 }, galion: { bois: 1, toile: 1, fer: 1 } };
const donner = (e, n, m) => { for (const k in m) { e.mat[k] += m[k]; n.mat[k] += m[k]; } };
export const dire = m => { const L = Object.keys(MATS).filter(k => m[k]).map(k => `${m[k]} ${MATS[k][m[k] > 1 ? 1 : 0]}`); return L.length > 1 ? L.slice(0, -1).join(', ') + ' et ' + L.at(-1) : L[0] || ''; };
// où la mer pousse le bois flotté
const DERIVE = [[1, 14.5], [-15, 7.5], [-6, 13], [9.5, 19.5], [30, 6], [13, -9], [-18, -8.5], [18, 6]];

// ---- ce qu'on construit
export const BATS = {
  lampe1: { nom: 'Restaurer le phare', prix: 35, mat: { bois: 3 }, dit: 'La lumière est plus large et plus rapide.', met: 'phare' },
  lampe2: { nom: 'Grande lentille', prix: 85, mat: { toile: 2, fer: 4 }, dit: 'La lumière est très large et très vive.', met: 'phare', apres: 'lampe1' },
  quai: { nom: 'Le quai', prix: 36, mat: { bois: 5 }, dit: 'Les deux-mâts et les trois-mâts peuvent accoster.', met: 'port' },
  auberge: { nom: "L'auberge", prix: 48, mat: { bois: 5, toile: 1 }, dit: 'Chaque équipage accosté dépense 8 pièces de plus. On y vend aussi une caisse par jour.', met: 'port' },
  marche: { nom: 'Le marché', prix: 66, mat: { bois: 6, toile: 3 }, dit: 'Péage plus cher. Les marins achètent deux fois plus de caisses.', met: 'port' },
  barques: { nom: 'Les barques', prix: 28, mat: { bois: 4 }, dit: 'Une sortie de plus par jour, et tu ramènes toute la cargaison des épaves.', met: 'naufrage' },
  fauxfeu: { nom: 'Le faux feu', prix: 42, mat: { bois: 4, toile: 1 }, dit: 'Dans le noir, les bateaux proches le prennent pour ton port et vont aux rochers.', met: 'naufrage' },
  hangar: { nom: 'Le hangar', prix: 52, mat: { bois: 6, fer: 2 }, dit: 'Tu vends les épaves au bon prix, et la marine ne les trouve pas.', met: 'naufrage' },
  crique: { nom: 'La crique', prix: 35, mat: { bois: 3 }, dit: 'Plus de contrebandiers, et ils paient mieux.', met: 'contrebande' },
  cave: { nom: 'La cave secrète', prix: 45, mat: { bois: 5, fer: 1 }, dit: 'La marine ne trouve plus tes caisses. Elles se vendent plus cher.', met: 'contrebande' },
  guetteur: { nom: 'Le guetteur', prix: 42, mat: { bois: 4, toile: 1 }, dit: "Tu vois d'où viendront les bateaux et jusqu'où voit la marine. Elle s'inquiète moins du noir.", met: 'contrebande' },
};
export const DETTE = 400, NUITS = 7;

// ---- les nuits : chacune pose une question différente
export const TITRES = [
  ['La première nuit', 'Mer calme.'],
  ['Deux lanternes', 'Deux bateaux à la fois. Tu ne peux pas tout éclairer.'],
  ['Le brouillard', 'Ta lumière porte moins loin. Leurs cloches, si.'],
  ['La marine', 'Un bateau du roi patrouille. Il va voir ce que tu éclaires.'],
  ['Celui qui ment', "Un des trois-mâts n'est pas un marchand. Éclaire-le longtemps pour le savoir."],
  ['La tempête', 'Le vent pousse tout vers le sud.'],
  ['Le convoi', "Les plus gros bateaux de l'année, la marine avec eux. Et une barque sans nom."],
];

const b01 = (x, a = 0, b = 100) => Math.min(b, Math.max(a, x));
const D = (a, b, c, d) => Math.hypot(a - c, b - d);
const angle = a => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };

export function nouvelle(graine = 1) {
  return { graine, nuit: 1, pieces: 15, gagne: 0, marchands: 50, marine: 5, noirs: 40, bat: {}, mat: vide(), carcasses: [], flots: [], sorties: 0, pages: [], fouillees: 0, bris: null, issue: null, demandes: {}, caisses: 0, epaves: 0, actes: { port: 0, naufrage: 0, contrebande: 0 }, sous: { port: 0, naufrage: 0, contrebande: 0 }, total: { accostes: 0, naufrages: 0, passages: 0, captures: 0, fouilles: 0 }, fin: null, histoire: [] };
}
export const rayon = (e, met) => (e.bat.lampe2 ? 6.2 : e.bat.lampe1 ? 5.1 : 4.1) * (met === 'brouillard' ? .72 : 1);
export const vitesseLampe = e => e.bat.lampe2 ? 44 : e.bat.lampe1 ? 34 : 24;

// ---- les routes : départ, un point de passage (souvent un rocher), arrivée
const ROUTES = {
  ouest: { d: [-43, 19], f: [53, 27], sur: [[-21, 12], [1.5, 20.4]], libre: [-8, 26.5] },
  est: { d: [52, 25], f: [-43, 24], sur: [[30, 21], [1.5, 20.4]], libre: [12, 28] },
  nord: { d: [2, -41], f: [53, -9], sur: [[16.5, -17.5], [19.2, -19.2]], libre: [23.5, -22] },
  levant: { d: [53, -11], f: [0, -41], sur: [[16.5, -17.5], [19.2, -19.2]], libre: [23.5, -22] },
};
// t, type, route, danger (true : sa route passe sur un rocher)
const SCRIPT = [
  () => [[1, 'caboteur', 'ouest', true], [25, 'caboteur', 'est', false], [44, 'brick', 'nord', true]],
  () => [[1, 'caboteur', 'ouest', false], [3, 'brick', 'nord', true], [12, 'noir'], [30, 'caboteur', 'est', true], [40, 'brick', 'ouest', false]],
  () => [[1, 'brick', 'est', true], [9, 'caboteur', 'ouest', false], [16, 'noir'], [28, 'brick', 'nord', false], [38, 'galion', 'est', true]],
  () => [[1, 'marine'], [2, 'brick', 'ouest', true], [10, 'noir'], [22, 'galion', 'levant', false], [31, 'noir'], [38, 'brick', 'est', false]],
  r => { const k = r() < .5; return [[1, 'galion', 'ouest', true, k], [5, 'galion', 'est', false, !k], [16, 'noir'], [30, 'brick', 'nord', false], [40, 'caboteur', 'ouest', true]]; },
  () => [[1, 'brick', 'est', false], [7, 'galion', 'nord', false], [13, 'noir'], [22, 'brick', 'ouest', false], [31, 'galion', 'est', true]],
  () => [[1, 'galion', 'ouest', true], [4, 'marine'], [9, 'noir'], [15, 'galion', 'est', false], [27, 'galion', 'nord', false], [34, 'noir'], [42, 'galion', 'ouest', false], [54, 'attendue']],
];
// la lettre du jour, s'il y en a une
export const demande = e => { const k = Object.keys(DEMANDES).find(k => DEMANDES[k].nuit === e.nuit); return k && (k !== 'passeurs' && k !== 'marine' || e.noirs >= 22) ? k : null; };
// ce qu'on attend ce soir, pour préparer sa nuit
export function annonce(e) { const c = { caboteur: 0, brick: 0, galion: 0, marine: 0, noir: 0 }; for (const p of ouvrirNuit(structuredClone(e)).prevus) if (p.type in c) c[p.type]++; return c; }
// ce que chacun pense de toi, en un mot. Les mots changent là où les règles changent
export function humeur(e, k) { const v = e[k], q = L => L.find(([s]) => v < s)[1]; return k === 'marchands' ? q([[14, 'te fuient'], [40, 'se méfient'], [62, 'prudents'], [72, 'confiants'], [101, 'accourent']]) : k === 'marine' ? q([[40, 'tranquille'], [58, 'prend sa part'], [101, 'va fouiller']]) : q([[22, 'ne viennent plus'], [50, 'prudents'], [101, 'fidèles']]); }
export function ouvrirNuit(e) {
  const r = hasard(e.graine * 7919 + e.nuit * 104729), k = e.nuit - 1; let L = SCRIPT[k](r).map(([t, type, route, danger, ment]) => ({ t, type, route, danger, ment }));
  const M = () => L.filter(b => b.route && !b.ment), monte = b => { b.type = b.type === 'caboteur' ? 'brick' : 'galion'; }, baisse = b => { b.type = b.type === 'galion' ? 'brick' : 'caboteur'; };
  // les marchands parlent entre eux : la confiance change qui passe, et combien
  if (k > 0) {
    if (e.marchands >= 62) { const c = M().find(b => b.type !== 'galion'); if (c) monte(c); }
    if (e.marchands >= 72) L.push({ t: 20 + r() * 6, type: e.marchands >= 86 ? 'galion' : 'brick', route: r() < .5 ? 'ouest' : 'est', danger: r() < .6 });
    if (e.marchands < 40) { const c = M().sort((a, b) => TYPES[b.type].taille - TYPES[a.type].taille)[0]; if (c) baisse(c); }
    if (e.marchands < 27) { const m = M(); if (m.length > 2) L.splice(L.indexOf(m[m.length - 1]), 1); }
    if (e.marchands < 14) { M().forEach(baisse); }
    // la marine vient d'elle-même quand elle se méfie
    const pat = L.filter(b => b.type === 'marine').length + (e.marine >= 45 ? 1 : 0) + (e.marine >= 78 ? 1 : 0) + (e.garde || 0); e.garde = 0; L = L.filter(b => b.type !== 'marine'); for (let i = 0; i < Math.min(2, pat); i++) L.push({ t: 1 + i * 18, type: 'marine' });
    // les contrebandiers viennent s'ils ont confiance
    if (e.bat.crique && e.nuit % 2) L.push({ t: 26 + r() * 8, type: 'noir' });
    if (e.noirs < 22) { const i = L.findIndex(b => b.type === 'noir'); if (i >= 0) L.splice(i, 1); }
  }
  L.sort((a, b) => a.t - b.t);
  const meteo = k === 2 ? 'brouillard' : k === 5 ? 'tempete' : 'calme';
  const nm = [...NOMS.m].sort(() => r() - .5), nn = [...NOMS.n].sort(() => r() - .5);
  L.forEach((b, i) => { b.id = e.nuit * 100 + i; b.nom = b.type === 'marine' ? 'La marine' : b.type === 'noir' ? nn[i % nn.length] : nm[i % nm.length]; if (CARGO[b.type]) b.porte = CARGO[b.type][Math.floor(r() * 4)]; b.g = r(); });
  // la capitaine Le Bris : la première à passer, et elle se souvient
  if (e.nuit === 1) Object.assign(L[0], { nom: 'La Tenace', role: 'bris' });
  if (e.nuit === 5 && e.bris) { L.push({ t: 23, type: e.bris === 'amie' && e.bat.quai ? 'brick' : 'caboteur', route: 'ouest', role: e.bris, nom: 'La Tenace', porte: 'des outils', id: 599, g: .5 }); L.sort((a, b) => a.t - b.t); }
  // celui dont parle la lettre du matin
  { const k = demande(e), q = DEMANDES[k]?.nom; if (q) { const c = L.filter(b => b.route && !b.ment && !b.role), b = k === 'veuve' ? c.find(b => b.type === 'caboteur') || c[0] : c.find(b => b.route === 'ouest') || c[0]; if (b) { b.nom = q; b.role = k; if (k === 'veuve') b.type = 'caboteur'; } } }
  return { nuit: e.nuit, demande: demande(e), t: 0, prevus: L, bateaux: [], lampe: { x: -2, z: 15, ferme: false, noir: 0 }, meteo, vent: meteo === 'tempete' ? [.1, .62] : [0, 0], r, ev: [], bilan: { peage: [], epave: [], noir: [], prime: [], dit: [] }, finie: false, coupes: 0, mat: vide() };
}
function naitre(e, n, p) {
  const T = TYPES[p.type], b = { id: p.id, type: p.type, nom: p.nom, porte: p.porte, v: T.v, taille: T.taille || 0, vu: 0, lu: false, eclaire: false, etat: 'route', tl: 0, ment: !!p.ment, su: !!p.ment && e.bris === 'amie', route: p.route, role: p.role };
  if (p.type === 'noir') { let [x, z] = p.g < .5 ? [-35, -6 + p.g * 6] : [-33, 3 + p.g * 6]; while (n.bateaux.some(q => q.etat === 'attend' && D(q.x, q.z, x, z) < 5)) z += 5; Object.assign(b, { x, z, x0: x, z0: z, cap: Math.atan2(CRIQUE[1] - z, CRIQUE[0] - x), etat: 'attend', tl: 0 }); }
  else if (p.type === 'attendue') Object.assign(b, { nom: 'Une barque sans nom', fin: [42, 24], x: -29, z: 19.5, x0: -29, z0: 19.5, cap: -.2, etat: 'attend' });
  else if (p.type === 'marine') { const i = n.bateaux.some(q => q.type === 'marine') ? 1 : 0, [, z] = RONDES[i][0]; Object.assign(b, { x: i ? 50 : -42, z, tour: i, pt: 0, cap: i ? Math.PI : 0, etat: 'ronde', vue: n.meteo === 'brouillard' ? 6.5 : 9.5 }); }
  else { const R = ROUTES[p.route], v = p.danger ? R.sur[p.g < .6 ? 0 : 1] : R.libre; Object.assign(b, { x: R.d[0], z: R.d[1] + (p.g - .5) * 5, via: [...v], fin: R.f }); b.cap = Math.atan2(v[1] - b.z, v[0] - b.x); if (b.role === 'amie' || b.role === 'rancune') b.lu = true; }
  n.bateaux.push(b); n.ev.push({ k: 'arrive', b }); return b;
}
// la première patrouille garde l'ouest et la crique, la seconde le sud et l'est
export const RONDES = [[[-31, 7], [-30, -6], [-13.5, -14], [-29, -7], [-31, 7], [-13, 22]], [[40, 14], [14, 26], [-10, 25], [14, 27]]];

// une direction libre la plus proche de celle voulue
export function chemin(b, veut, obst, loin = 7) {
  const libre = a => { const c = Math.cos(a), s = Math.sin(a); for (const [x, z, r] of obst) { const dx = x - b.x, dz = z - b.z, d2 = dx * dx + dz * dz; if (d2 < r * r) { if (dx * c + dz * s > 0) return false; continue; } const p = dx * c + dz * s; if (p <= 0 || p > loin + r) continue; if (Math.abs(dx * s - dz * c) < r) return false; } return true; };
  if (libre(veut)) return veut; for (let i = 1; i <= 12; i++) { const k = i * .22; const p = Math.abs(angle(veut + k - b.cap)) <= Math.abs(angle(veut - k - b.cap)) ? 1 : -1; for (const s of [p, -p]) if (libre(veut + s * k)) { let a = k - .22, c = k; for (let j = 0; j < 4; j++) { const q = (a + c) / 2; if (libre(veut + s * q)) c = q; else a = q; } return veut + s * c; } } return veut + Math.PI;
}
// devant un rocher qu'il connaît, il choisit un côté et s'y tient, même si la lumière hésite
function cote(b, veut, obst, t) {
  let q = null, m = 1e9; for (const o of obst) { const d = D(o[0], o[1], b.x, b.z) - o[2]; if (d < 6.5 && d < m && Math.cos(Math.atan2(o[1] - b.z, o[0] - b.x) - b.cap) > .2) { m = d; q = o; } } if (!q) { b.tient = null; return veut; }
  const d = D(q[0], q[1], b.x, b.z), v = Math.atan2(q[1] - b.z, q[0] - b.x), bord = Math.asin(Math.min(1, q[2] / d)) + (d < q[2] ? .35 : 0), e = angle(veut - v); if (Math.abs(e) > 1.7) { b.tient = null; return veut; }
  if (!b.tient || D(b.tient.x, b.tient.z, q[0], q[1]) > 3.5 || t > b.tient.t) b.tient = { x: q[0], z: q[1], s: Math.sign(angle(chemin(b, veut, obst) - v)) || 1, t: t + 3.5 }; const s = b.tient.s; return e * s < bord ? v + s * bord : veut;
}
// un bateau est lourd : il met du temps à virer, et vire mal quand il n'avance pas
const tourne = (b, veut, dt, w) => { const m = w * (.3 + .7 * b01((b.vit ?? b.v) / b.v, 0, 1)), k = b01(angle(veut - b.cap) * 2.4, -m, m); b.w = (b.w || 0) + (k - (b.w || 0)) * Math.min(1, dt * 4); b.cap += b.w * dt; };

// ---- les bateaux entre eux : ils se voient, cèdent le passage, et leurs coques ne se traversent jamais
export const COQUE = { caboteur: [1.9, .8], brick: [2.6, 1], galion: [3.4, 1.2], noir: [2, .7], marine: [2.9, 1], attendue: [1.5, .6] };
// l'écart entre deux coques et la direction pour s'éloigner
export function ecart(a, b) {
  const [la, ra] = COQUE[a.type], [lb, rb] = COQUE[b.type], ha = la - ra * .6, hb = lb - rb * .6, ca = Math.cos(a.cap), sa = Math.sin(a.cap), cb = Math.cos(b.cap), sb = Math.sin(b.cap); let m = 1e9, nx = 1, nz = 0;
  const vers = (px, pz, o, h, c, s, sg) => { const t = b01((px - o.x) * c + (pz - o.z) * s, -h, h), x = px - o.x - c * t, z = pz - o.z - s * t, d = Math.hypot(x, z); if (d < m) { m = d; if (d > .05) { nx = sg * x / d; nz = sg * z / d; } } };
  for (const k of [-1, 1]) { vers(a.x + ca * ha * k, a.z + sa * ha * k, b, hb, cb, sb, 1); vers(b.x + cb * hb * k, b.z + sb * hb * k, a, ha, ca, sa, -1); }
  const dx = a.x - b.x, dz = a.z - b.z, det = ca * sb - sa * cb; if (Math.abs(det) > .01) { const u = (-dx * sb + dz * cb) / det, v = (-dx * sa + dz * ca) / det; if (Math.abs(u) < ha && Math.abs(v) < hb) { m = 0; const d = Math.hypot(dx, dz) || 1; nx = dx / d; nz = dz / d; } }
  return [m - ra - rb, nx, nz];
}
const fixe = b => b.etat === 'attend' && !b.libre || b.etat === 'decharge' || b.etat === 'accoste' && b.pose, ABSENT = ['parti', 'pris', 'echoue', 'cachee'], rang = b => fixe(b) ? 9 : b.etat === 'accoste' ? 6 : b.etat === 'droit' ? 5 : b.etat === 'chasse' || b.etat === 'fuit' ? 4 : b.etat === 'suit' ? 3 - .1 * (b.file || 0) : b.type === 'marine' ? 1 : 2;
function trafic(n, dt) {
  const V = n.bateaux.filter(b => !ABSENT.includes(b.etat)); for (const b of V) { b.frein = 1; b.barre = 0; }
  for (let i = 0; i < V.length; i++) for (let j = i + 1; j < V.length; j++) {
    const a = V[i], b = V[j]; if (a.proie === b || b.proie === a || Math.abs(a.x - b.x) > 16 || Math.abs(a.z - b.z) > 16) continue;
    // ils vont se croiser de trop près : le moins pressé ralentit et passe derrière
    const va = fixe(a) ? 0 : a.vit ?? a.v, vb = fixe(b) ? 0 : b.vit ?? b.v, rx = b.x - a.x, rz = b.z - a.z, wx = Math.cos(b.cap) * vb - Math.cos(a.cap) * va, wz = Math.sin(b.cap) * vb - Math.sin(a.cap) * va, w2 = wx * wx + wz * wz, [la, ra] = COQUE[a.type], [lb, rb] = COQUE[b.type];
    if (w2 > .05) { const tc = -(rx * wx + rz * wz) / w2; if (tc > 0 && tc < 4.5 && Math.hypot(rx + wx * tc, rz + wz * tc) < (la + lb) * .55 + ra + rb) { const u = 1 - tc / 4.5, face = Math.cos(a.cap - b.cap) < -.4, qa = rang(a) - a.id * 1e-5, qb = rang(b) - b.id * 1e-5;
        for (const [c, o, cede] of [[a, b, qa < qb], [b, a, qb < qa]]) { const cote = Math.cos(c.cap) * (o.z - c.z) - Math.sin(c.cap) * (o.x - c.x); if (face) c.barre += .8 * u * (cede ? 1 : .5); else if (cede) { c.barre += (cote > 0 ? -.8 : .8) * u; c.frein = Math.min(c.frein, 1 - .8 * u); } } } }
    // tout près : une poussée douce de l'eau, sans rebond
    const [m, nx, nz] = ecart(a, b), manque = .75 - m; if (manque > 0) { const fa = fixe(a) ? 0 : fixe(b) ? 1 : .5, fb = fixe(b) ? 0 : 1 - fa, f = Math.min(3.2, manque * 2.6) * 2; for (const [c, k, s] of [[a, fa, 1], [b, fb, -1]]) { c.pvx = (c.pvx || 0) + nx * s * f * k; c.pvz = (c.pvz || 0) + nz * s * f * k; } const devant = Math.cos(a.cap) * rx + Math.sin(a.cap) * rz > 0; if (devant && fa) a.frein = Math.min(a.frein, .35); if (Math.cos(b.cap) * -rx + Math.sin(b.cap) * -rz > 0 && fb) b.frein = Math.min(b.frein, .35); }
  }
  for (const b of V) { b.px = (b.px || 0) + ((b.pvx || 0) - (b.px || 0)) * Math.min(1, dt * 5); b.pz = (b.pz || 0) + ((b.pvz || 0) - (b.pz || 0)) * Math.min(1, dt * 5); b.pvx = b.pvz = 0; if (!fixe(b)) { b.x += b.px * dt; b.z += b.pz * dt; } }
  // ceux qui suivent la lumière font la queue : le plus proche mène, les autres prennent son sillage
  const l = n.lampe, d = b => D(b.x, b.z, l.x, l.z), S = V.filter(b => b.etat === 'suit'); n.file = (n.file || []).filter(b => S.includes(b)); for (const b of S) if (!n.file.includes(b)) n.file.push(b);
  for (let i = 1; i < n.file.length; i++) if (d(n.file[i]) + 3 < d(n.file[i - 1])) [n.file[i], n.file[i - 1]] = [n.file[i - 1], n.file[i]];
  n.file.forEach((b, i) => { b.file = i; b.devant = i ? n.file[i - 1] : null; });
}
// les places à quai : x, z, cap. Assez loin les unes des autres pour deux trois-mâts
export const QUAIS = [[17.2, 20.4, .06], [16, 24.2, .06], [8.9, 20.9, .06], [25.1, 24.2, .06], [7.2, 24.8, .06], [15.4, 28, .06], [24.4, 28, .06]];
export function amarrer(b, dt) { const [x, z, c] = QUAIS[b.place], dx = x - b.x, dz = z - b.z, d = Math.hypot(dx, dz), v = Math.min(2.4, d * .9), k = b01(d - 1, 0, 1); if (d > .01) { b.x += dx / d * v * dt; b.z += dz / d * v * dt; } b.cap += b01(angle((k > .5 ? Math.atan2(dz, dx) : c) - b.cap), -.9 * dt, .9 * dt); b.vit = v; b.pose = d < .4 && Math.abs(angle(c - b.cap)) < .15; }
const gagner = (e, n, metier, x) => { e.pieces += x; e.gagne += x; e.sous[metier] += x; };
export const recifEclaire = (l, R, [x, z, r]) => !l.ferme && D(x, z, l.x, l.z) < R + r * .6;

// celui qui suit un autre bateau passe où il est passé : il ne coupe pas à travers les rochers
const SILLAGE = RECIFS.map(([x, z, r]) => [x, z, r + 1.6]);

// ---- un petit pas de temps. cmd : { x, z, ferme }, ce que fait la main du joueur
export function pas(e, n, dt, cmd) {
  if (n.finie) return n; n.t += dt; n.ev.length = 0; const l = n.lampe, R = rayon(e, n.meteo);
  // la lampe est lourde : elle suit la main avec un peu de retard
  { const v = vitesseLampe(e), dx = cmd.x - l.x, dz = cmd.z - l.z, d = Math.hypot(dx, dz), p = Math.min(d, Math.min(v, d * 7 + 1) * dt); if (d > 1e-4) { l.x += dx / d * p; l.z += dz / d * p; } if (n.meteo === 'tempete') { l.x += Math.sin(n.t * 2.3) * .9 * dt; l.z += Math.cos(n.t * 3.1) * .9 * dt; } }
  if (cmd.ferme && !l.ferme) { n.coupes++; n.ev.push({ k: 'ferme' }); } if (!cmd.ferme && l.ferme) n.ev.push({ k: 'ouvre' }); l.ferme = !!cmd.ferme; l.noir = l.ferme ? l.noir + dt : 0; if (l.ferme) n.tNoir = n.t;
  if (n.prevus[0]?.type === 'attendue' && !n.bateaux.some(b => b.type !== 'marine' && b.etat !== 'accoste' && !ABSENT.includes(b.etat))) n.prevus[0].t = Math.min(n.prevus[0].t, n.t + 2.5);
  while (n.prevus.length && n.prevus[0].t <= n.t) { const p = n.prevus[0], d = ROUTES[p.route]?.d; if (d && n.bateaux.some(b => !ABSENT.includes(b.etat) && D(b.x, b.z, ...d) < 11)) { p.t = n.t + 1.5; n.prevus.sort((a, b) => a.t - b.t); continue; } naitre(e, n, n.prevus.shift()); }
  const mar = n.bateaux.filter(b => b.type === 'marine' && b.etat !== 'parti'), vus = RECIFS.filter(q => recifEclaire(l, R, q)).map(([x, z, r]) => [x, z, r + 1.6]), epaves = [...n.bateaux, ...(e.carcasses || [])].filter(q => q.etat === 'echoue').map(q => [q.x, q.z, 3.6]);
  // un phare noir inquiète la marine
  if (l.ferme && mar.length && l.noir > (e.bat.guetteur ? 8 : 3.5)) { e.marine = b01(e.marine + 1.1 * dt); if (!n.ditNoir) { n.ditNoir = 1; n.ev.push({ k: 'inquiet', b: mar[0] }); } }
  const portee = n.meteo === 'brouillard' ? 12 : 17;
  { // deux bateaux qui se croisent à quai échangent leurs places si c'est plus court
    const A = n.bateaux.filter(b => b.etat === 'accoste' && !b.pose), d = (b, i) => D(b.x, b.z, QUAIS[i][0], QUAIS[i][1]); for (let i = 0; i < A.length; i++) for (let j = i + 1; j < A.length; j++) { const a = A[i], b = A[j]; if (d(a, b.place) + d(b, a.place) < d(a, a.place) + d(b, b.place) - 1) [a.place, b.place] = [b.place, a.place]; } }
  trafic(n, dt);
  for (const b of n.bateaux) {
    if (b.etat === 'accoste') { amarrer(b, dt); b.tl += dt; continue; }
    if (b.etat === 'parti' || b.etat === 'echoue' || b.etat === 'cachee' || b.etat === 'pris') { b.tl += dt; continue; }
    const dl = D(b.x, b.z, l.x, l.z); b.eclaire = !l.ferme && dl < R; b.tl += dt;
    if (b.eclaire) { b.vu += dt; if (!b.lu && b.vu > .45) { b.lu = true; n.ev.push({ k: 'revele', b }); } if (b.ment && !b.su && b.vu > 4) { b.su = true; n.ev.push({ k: 'demasque', b }); } }
    if (b.type === 'noir') noir(e, n, b, dt, l, dl, mar);
    else if (b.type === 'marine') marine(e, n, b, dt, l, R);
    else if (b.role === 'amie' || b.role === 'rancune') lebris(e, n, b, dt, [...OBST, ...SILLAGE, ...epaves]);
    else { // un bateau guidé se souvient quelques secondes des rochers que la lumière lui a montrés
      const M = b.memo ||= []; RECIFS.forEach((q, i) => { if (recifEclaire(l, R, q) && D(b.x, b.z, q[0], q[1]) < 22) M[i] = n.t; }); const vu = b.etat === 'suit' ? SILLAGE.filter((_, i) => vus.length && recifEclaire(l, R, RECIFS[i]) || n.t - (M[i] ?? -99) < 7) : vus;
      const E = epaves.filter(([x, z]) => b.etat === 'suit' || !l.ferme && D(x, z, l.x, l.z) < R + 1); (b.type === 'attendue' ? attendue : marchand)(e, n, b, dt, l, dl, R, b.etat === 'suit' && b.file ? [...SILLAGE, ...E] : E.length ? [...vu, ...E] : vu, portee, mar); }
  }
  const reste = n.bateaux.some(b => !['parti', 'echoue', 'accoste', 'pris', 'sort', 'cachee'].includes(b.etat) && b.type !== 'marine'); if (!reste && !n.prevus.some(p => p.type !== 'marine')) { n.apres = (n.apres || 0) + dt; if (n.apres > 2.5) n.finie = true; } if (n.t > (n.nuit === NUITS ? 160 : 120)) n.finie = true;
  return n;
}
const sort = b => b.x < BORD.x0 || b.x > BORD.x1 || b.z < BORD.z0 || b.z > BORD.z1;
function avance(n, b, dt, v) { v *= b.frein ?? 1; b.vit = (b.vit ?? v) + (v - (b.vit ?? v)) * Math.min(1, dt * 1.6); b.x += Math.cos(b.cap) * b.vit * dt; b.z += Math.sin(b.cap) * b.vit * dt; if (b.type !== 'marine') { b.x += n.vent[0] * dt; b.z += n.vent[1] * dt; } }

function marchand(e, n, b, dt, l, dl, R, vus, portee, mar) {
  // il prend confiance dans la lumière, vite ou lentement selon ta réputation
  const mefiant = e.marchands < 30 ? 1.7 : e.marchands < 50 ? 1 : .6;
  if (b.eclaire) { b.conf = (b.conf || 0) + dt; if (b.etat !== 'suit' && b.conf > mefiant) { b.etat = 'suit'; b.tl = 0; b.pt0 = null; b.guide = true; n.ev.push({ k: 'suit', b }); } }
  if (b.etat === 'suit' && (l.ferme || dl > portee + 7 * (b.file || 0))) { b.etat = 'droit'; b.tl = 0; n.ev.push({ k: 'perd', b }); }
  if (b.etat === 'droit' && b.tl > 6.5) { b.etat = 'route'; b.via = null; b.conf = 0; }
  if (b.etat === 'droit' && b.tl > .8 && !l.ferme && dl < R + 1) { b.etat = 'suit'; b.tl = 0; b.pt0 = null; n.ev.push({ k: 'suit', b }); }
  let veut, v = b.v;
  if (b.etat === 'suit') { // le premier s'arrête sous la lumière, sans tourner autour ; les autres se rangent derrière lui
    const q = b.devant, e2 = q ? COQUE[q.type][0] + COQUE[b.type][0] + 1.6 : 0, gx = q ? q.x - Math.cos(q.cap) * e2 : l.x, gz = q ? q.z - Math.sin(q.cap) * e2 : l.z, dg = D(b.x, b.z, gx, gz); veut = dg < 1.8 ? (q ? q.cap : b.cap) : Math.atan2(gz - b.z, gx - b.x); v = b.v * 1.35 * b01((dg - .6) / 3, 0, 1); if (q && dg < 11 && Math.cos(veut - b.cap) < -.1) { veut = b.cap; v = b.v * .12; } if (!b.pt0 || D(b.x, b.z, ...b.pt0) > 4.5) { b.pt0 = [b.x, b.z]; b.immo = 0; } b.immo = !q ? b.immo + dt : 0; if (b.immo > 8) { b.etat = 'route'; b.via = null; b.conf = -4; b.immo = 0; n.ev.push({ k: 'ennui', b }); } }
  else if (b.etat === 'droit') veut = b.cap;
  else {
    if (b.via && (D(b.x, b.z, ...b.via) < 3 || (b.via[0] - b.x) * (b.fin[0] - b.x) < 0 && Math.abs(b.via[0] - b.x) > 1)) b.via = null; const g = b.via || b.fin; veut = Math.atan2(g[1] - b.z, g[0] - b.x);
    // le faux feu attire ceux que rien n'éclaire
    if (e.bat.fauxfeu && !b.eclaire && D(b.x, b.z, ...FAUXFEU) < 17 && b.x > 14) { veut = Math.atan2(21 - b.z, 30 - b.x); if (!b.dupe) { b.dupe = true; n.ev.push({ k: 'dupe', b }); } }
  }
  if (b.etat === 'suit' && vus.length) veut = cote(b, veut, vus, n.t);
  const cap = chemin(b, veut + (b.etat === 'droit' ? 0 : b.barre), vus.length ? [...OBST, ...vus] : OBST); tourne(b, cap, dt, b.etat === 'suit' ? 1.05 : .7); avance(n, b, dt, v);
  // rochers
  for (const [x, z, r] of RECIFS) if (D(b.x, b.z, x, z) < r + .75) return echoue(e, n, b, mar);
  // une épave est aussi un rocher
  for (const q of [...n.bateaux, ...(e.carcasses || [])]) if (q.etat === 'echoue' && D(b.x, b.z, q.x, q.z) < 2.3) return echoue(e, n, b, mar);
  // port
  const dp = D(b.x, b.z, ...PORT); if (b.guide && (dp < RADE || dp < 13 && b.etat === 'suit' && D(l.x, l.z, ...PORT) < 9 && n.bateaux.some(q => q.etat === 'accoste' && ecart(b, q)[0] < 1.3))) { if (b.taille > 1 && !e.bat.quai) { if (!b.tropgros) { b.tropgros = true; n.ev.push({ k: 'tropgros', b }); } } else return accoste(e, n, b); }
  if (sort(b)) { b.etat = 'parti'; b.tl = 0; if (b.type === 'attendue') return; if (b.role === 'bris' && b.guide) e.bris = 'amie'; if (b.guide && !b.ment) { e.marchands = b01(e.marchands + 1.5); gagner(e, n, 'port', 4); n.bilan.peage.push({ nom: b.nom, x: 4, passe: true }); n.ev.push({ k: 'salue', b, x: 4 }); } else n.ev.push({ k: 'passe', b }); }
}
function accoste(e, n, b) {
  b.etat = 'accoste'; b.tl = 0; if (b.type !== 'attendue') { e.actes.port++; e.total.accostes++; } n.quai = (n.quai || 0) + 1; { const pris = n.bateaux.filter(q => q !== b && q.etat === 'accoste').map(q => q.place); b.place = QUAIS.map((q, i) => [pris.includes(i) ? 1e9 : D(b.x, b.z, q[0], q[1]) + i * 1.5, i]).sort((x, y) => x[0] - y[0])[0][1]; }
  if (b.type === 'attendue') return issue(e, n, b, 'port');
  if (b.role === 'bris') e.bris = 'amie';
  if (b.ment) { // la marine déguisée visite le port
    const cache = (e.bat.cave ? 0 : e.caisses) + (e.bat.hangar ? 0 : e.epaves); if (cache > 0) { const x = Math.min(e.pieces, 30); e.pieces -= x; if (!e.bat.cave) e.caisses = 0; if (!e.bat.hangar) e.epaves = 0; e.marine = b01(e.marine + 10); n.bilan.dit.push(['mal', `${b.nom} était la marine. Elle a fouillé et tout pris.`, -x]); n.ev.push({ k: 'piege', b, x: -x }); }
    else { e.marine = b01(e.marine - 18); gagner(e, n, 'port', 25); n.bilan.dit.push(['bien', `${b.nom} était la marine. Elle te remercie du bon accueil.`, 25]); n.ev.push({ k: 'piege', b, x: 25 }); } return; }
  let x = TYPES[b.type].peage; if (e.bat.marche) x = Math.round(x * 1.35); if (e.bat.auberge) x += 8; const taxe = e.marine >= 40; if (taxe) x = Math.round(x * .6);
  // ils achètent tes caisses en passant
  let c = Math.min(e.caisses, e.bat.marche ? 2 : 1), y = 0; if (c) { e.caisses -= c; y = c * (e.bat.cave ? 15 : 11); gagner(e, n, 'contrebande', y); }
  gagner(e, n, 'port', x); e.marchands = b01(e.marchands + 4.5); const don = b.role === 'amie' ? { bois: 3, toile: 2, fer: 2 } : DON[b.type]; donner(e, n, don); n.bilan.peage.push({ nom: b.nom, x, c, y, taxe }); n.ev.push({ k: 'accoste', b, x: x + y, c, mat: don });
}
function echoue(e, n, b, mar) {
  b.etat = 'echoue'; b.tl = 0; if (b.type === 'attendue') return issue(e, n, b, 'rocher'); if (b.role === 'bris') e.bris = 'rancune'; e.total.naufrages++; const temoin = mar.some(m => D(m.x, m.z, b.x, b.z) < 17), // le geste dit l'intention : mené puis lâché dans le noir, c'est voulu ; lampe allumée, c'est un accident
    voulu = !!b.guide && n.t - (n.tNoir ?? -99) < 6, noirci = !voulu && n.lampe.ferme;
  if (b.ment) { e.marine = b01(e.marine + 42); n.bilan.dit.push(['mal', `${b.nom} était un bateau de la marine. Elle ne l'oubliera pas.`, 0]); n.ev.push({ k: 'echoue', b, x: 0, temoin: true }); return; }
  const x = Math.round(TYPES[b.type].cargaison * (e.bat.barques ? 1 : .6) * (voulu ? 1 : .6)); e.epaves += x; if (voulu) e.actes.naufrage++;
  e.marchands = b01(e.marchands - (voulu ? 5 : noirci ? 5 : 3)); e.marine = b01(e.marine + (temoin ? 22 : 0) + (voulu ? (e.marchands > 60 ? 16 : 5) : noirci ? 7 : 2)); n.bilan.epave.push({ nom: b.nom, x, temoin, voulu, noirci }); n.ev.push({ k: 'echoue', b, x, temoin, voulu });
}
// ---- celle que l'oncle attendait. La lumière la guide, le noir la laisse entrer par la crique, et la marine la cherche encore
function issue(e, n, b, k) { e.issue = k; const [g, t, x] = MATIN[k]; if (x) gagner(e, n, k === 'rocher' ? 'naufrage' : k === 'crique' ? 'contrebande' : 'port', x); n.bilan.dit.push([g, t, x]); n.ev.push({ k: 'issue', b, x, issue: k }); }
function attendue(e, n, b, dt, l, dl, R, vus, portee, mar) {
  if (b.chasse) { // dans le noir, la marine finit par la perdre
    b.cachette = b.eclaire ? 0 : (b.cachette || 0) + dt; const m = b.chasse; if (b.cachette > 1.8 && D(m.x, m.z, b.x, b.z) > 2.6) { m.etat = 'ronde'; m.proie = null; b.chasse = null; b.etat = 'attend'; b.tl = 0; b.repit = n.t + 8; m.perdue = 7; n.ev.push({ k: 'semee', b }); return; }
    { // elle fuit, mais jamais vers le large
      b.fuite = b.x < -36 || b.x > 44 || b.z > 30 || b.z < -34 ? Math.atan2(20 - b.z, 0 - b.x) : Math.atan2(b.z - m.z, b.x - m.x); } tourne(b, chemin(b, b.fuite, [...OBST, ...SILLAGE]), dt, 1.5); avance(n, b, dt, b.v * 1.25); if (sort(b)) { b.etat = 'parti'; m.etat = 'ronde'; m.proie = null; } return; }
  b.libre = n.t < (b.repit || 0); // elle vient de semer la marine : elle s'écarte si on la pousse
  const m = n.t > (b.repit || 0) && mar.find(m => m.etat !== 'chasse' && D(m.x, m.z, b.x, b.z) < (b.eclaire ? m.vue - 1.5 : 3)); if (m) { b.chasse = m; b.cachette = 0; m.proie = b; m.etat = 'chasse'; b.etat = 'fuit'; b.tl = 0; n.ev.push({ k: 'cherchee', b }); return; }
  if (b.etat === 'attend' || b.etat === 'entre') { if (b.eclaire) { b.jour = (b.jour || 0) + dt; if (b.jour > .6) { b.etat = 'suit'; b.guide = true; b.tl = b.jour = 0; b.pt0 = null; n.ev.push({ k: 'suit', b }); return; } } else b.jour = 0; }
  if (b.etat === 'attend') { b.vit = 0; if (l.ferme && l.noir > 1.8 && b.tl > 1) { b.etat = 'entre'; b.tl = 0; n.ev.push({ k: 'entre', b }); } else if (b.tl > 70) b.etat = 'parti'; return; }
  if (b.etat === 'entre' || b.etat === 'decharge') { if (b.tl > 23 && b.etat === 'entre') { b.etat = 'attend'; b.tl = 0; return; } return noir(e, n, b, dt, l, dl, []); }
  marchand(e, n, b, dt, l, dl, R, vus, portee, mar); if (b.etat === 'route') { b.etat = 'attend'; b.tl = b.conf = 0; }
}
// ---- la capitaine Le Bris revient : en amie elle accoste seule, en ennemie elle fuit la lumière
function lebris(e, n, b, dt, obst) {
  if (b.etat === 'fuit') { tourne(b, chemin(b, Math.atan2(24 - b.z, -70 - b.x), obst), dt, 1.2); avance(n, b, dt, b.v * 1.35); if (sort(b)) { b.etat = 'parti'; b.tl = 0; } return; }
  const d = D(b.x, b.z, ...PORT), mal = b.role === 'rancune'; if (mal) { b.peur = Math.max(0, (b.peur || 0) + (b.eclaire ? dt : -dt * .4)); if (b.peur > 2.2) { b.etat = 'fuit'; b.tl = 0; n.ev.push({ k: 'recule', b }); return; } }
  tourne(b, chemin(b, Math.atan2(PORT[1] - b.z, PORT[0] - b.x) + (b.barre || 0), obst), dt, .9); avance(n, b, dt, b.v * (mal ? b.eclaire ? .45 : 1.15 : 1.3));
  if (d < RADE) { if (!mal) { b.guide = true; return accoste(e, n, b); } const x = Math.min(e.pieces, Math.round(25 + e.pieces * .2)); e.pieces -= x; b.etat = 'fuit'; b.tl = 0; n.bilan.dit.push(['mal', 'La capitaine Le Bris a vidé ta caisse du port. « Pour La Tenace. »', -x]); n.ev.push({ k: 'vole', b, x }); }
}
function noir(e, n, b, dt, l, dl, mar) {
  if (b.etat === 'attend') { b.cap = Math.atan2(CRIQUE[1] - b.z, CRIQUE[0] - b.x); if (b.eclaire && b.vu > .5) return fuit(e, n, b, true); if (l.ferme && l.noir > 1.8 && b.tl > 1) { b.etat = 'entre'; b.tl = 0; n.ev.push({ k: 'entre', b }); } if (b.tl > 24) { b.etat = 'parti'; n.ev.push({ k: 'lasse', b }); } return; }
  const m = mar.find(m => { const d = D(m.x, m.z, b.x, b.z); return d < m.vue && b.etat !== 'attend' || b.eclaire && d < 24; });
  if (m && !b.chasse && b.etat !== 'sort') { b.chasse = m; m.proie = b; m.etat = 'chasse'; b.vendu = b.eclaire || b.vuPar; b.etat = 'fuit'; b.tl = 0; n.ev.push({ k: 'chasse', b }); }
  if (b.eclaire) { b.peur = (b.peur || 0) + dt; b.vuPar = true; if (b.peur > 1.1 && b.etat !== 'fuit') return fuit(e, n, b, true); }
  if (b.etat === 'entre') {
    const sombre = l.ferme || dl > 12.5; b.arret = !sombre; if (sombre) { tourne(b, chemin(b, Math.atan2(CRIQUE[1] - b.z, CRIQUE[0] - b.x), OBST.map(o => o[0] === -25 || o[0] === -19 ? [o[0], o[1], o[2] - 1.9] : o), 5), dt, 1.4); const devant = n.bateaux.some(q => q !== b && q.type === 'noir' && ['entre', 'decharge', 'sort', 'fuit'].includes(q.etat) && D(q.x, q.z, b.x, b.z) < 7.5 && D(q.x, q.z, ...CRIQUE) < D(b.x, b.z, ...CRIQUE)); if (devant) b.tl -= dt; avance(n, b, dt, devant ? 0 : b.v * (l.ferme ? 1.2 : .35)); if (b.tl > 24) { fuit(e, n, b); n.ev.push({ k: 'maree', b }); return; }; } else avance(n, b, dt, .2);
    if (D(b.x, b.z, ...CRIQUE) < 2.2) { b.etat = 'decharge'; b.tl = 0; }
  } else if (b.etat === 'decharge') { if (b.tl > 2.4) livre(e, n, b); }
  else { // il repart, ou il s'enfuit
    tourne(b, chemin(b, Math.atan2(b.z0 - b.z, -70 - b.x), OBST), dt, 1.5); avance(n, b, dt, b.v * (b.chasse ? b.eclaire ? .5 : .95 : 1.35)); if (sort(b)) { b.etat = 'parti'; b.tl = 0; } // pris dans la lumière, il est ébloui
  }
}
function fuit(e, n, b, toi) { b.etat = 'fuit'; b.tl = 0; if (toi) { e.noirs = b01(e.noirs - 7); n.ev.push({ k: 'fuit', b }); } }
function livre(e, n, b) {
  if (b.type === 'attendue') { b.etat = 'cachee'; return issue(e, n, b, 'crique'); }
  b.etat = 'sort'; b.tl = 0; e.actes.contrebande++; e.total.passages++; const gros = n.nuit === 7 ? 2 : n.meteo === 'tempete' ? 1.5 : 1, x = Math.round((e.bat.crique ? 35 : 22) * gros), c = gros > 1 ? 3 : 2;
  gagner(e, n, 'contrebande', x); e.caisses += c; e.noirs = b01(e.noirs + 9); e.marine = b01(e.marine + 5); n.livres = (n.livres || 0) + 1; { const m = e.total.passages % 2 ? { fer: 1 } : { toile: 1 }; donner(e, n, m); } n.bilan.noir.push({ nom: b.nom, x, c, porte: b.porte }); n.ev.push({ k: 'livre', b, x, c });
}
function marine(e, n, b, dt, l, R) {
  if (b.etat === 'chasse') { const p = b.proie; if (!p || p.etat === 'parti' || p.etat === 'pris') { b.etat = 'ronde'; b.proie = null; if (p) p.chasse = null; } else {
      tourne(b, chemin(b, Math.atan2(p.z - b.z, p.x - b.x), OBST, 5), dt, 1.5); avance(n, b, dt, 4.1);
      if (D(b.x, b.z, p.x, p.z) < 1.8) { p.etat = 'pris'; p.tl = 0; if (p.type === 'attendue') { issue(e, n, p, 'prise'); b.etat = 'ronde'; b.proie = null; return; } e.total.captures++; e.noirs = b01(e.noirs - 12); if (p.vendu) { e.marine = b01(e.marine - 16); gagner(e, n, 'port', 22); n.bilan.prime.push({ nom: p.nom, x: 22 }); n.ev.push({ k: 'prime', b: p, x: 22 }); } else { e.marine = b01(e.marine + 7); n.bilan.dit.push(['mal', `${p.nom} a été pris par la marine.`, 0]); n.ev.push({ k: 'pris', b: p }); } b.etat = 'ronde'; b.proie = null; } return; } }
  if (b.perdue > 0) { b.perdue -= dt; const T = RONDES[b.tour][b.pt]; tourne(b, chemin(b, Math.atan2(T[1] - b.z, T[0] - b.x) + (b.barre || 0), [...OBST, ...SILLAGE]), dt, 1.1); avance(n, b, dt, b.v); return; } // elle a perdu la barque, elle reprend sa ronde
  // elle va voir ce que la lumière montre
  const d = D(b.x, b.z, l.x, l.z); if (!l.ferme && d < 32) { b.voit = 5; b.but = [l.x, l.z]; } else b.voit = Math.max(0, (b.voit || 0) - dt); if (b.voit > 0 && !b.curieux) { b.curieux = true; n.ev.push({ k: 'curieux', b }); } if (!b.voit) b.curieux = false;
  let g; if (b.voit > 0) g = b.but; else { const T = RONDES[b.tour]; g = T[b.pt]; if (D(b.x, b.z, ...g) < 4) { b.pt = (b.pt + 1) % T.length; g = T[b.pt]; } }
  const dg = D(b.x, b.z, ...g); tourne(b, dg < 2 ? b.cap : chemin(b, Math.atan2(g[1] - b.z, g[0] - b.x) + (b.barre || 0), [...OBST, ...RECIFS.map(([x, z, r]) => [x, z, r + 1.8])]), dt, 1.1); avance(n, b, dt, b.voit > 0 ? b.v * b01((dg - 1.6) / 4, 0, 1) : b.v);
}

// ---- le matin : on vend, on compte, la marine fouille peut-être
export function aube(e, n) {
  const L = [], B = n.bilan;
  const et = P => { const N = P.map(p => p.nom); return N.length > 1 ? N.slice(0, -1).join(', ') + ' et ' + N[N.length - 1] : N[0]; }, tot = P => P.reduce((s, p) => s + p.x, 0);
  { const P = B.peage.filter(p => !p.passe), Q = B.peage.filter(p => p.passe); if (P.length) L.push({ m: 'port', t: `${et(P)} ${P.length > 1 ? 'ont payé leur' : 'a payé son'} passage.${P.some(p => p.taxe) ? ' La marine en a pris une part.' : ''}`, x: tot(P) }); if (Q.length) L.push({ m: 'port', t: `${et(Q)} ${Q.length > 1 ? 'sont passés sans mal et te saluent' : 'est passé sans mal et te salue'}.`, x: tot(Q) }); }
  { const c = B.peage.reduce((s, p) => s + (p.c || 0), 0), y = B.peage.reduce((s, p) => s + (p.y || 0), 0); if (c) L.push({ m: 'contrebande', t: `Les marins ont acheté ${c} caisse${c > 1 ? 's' : ''} sous le comptoir.`, x: y }); }
  for (const p of B.noir) L.push({ m: 'contrebande', t: `${p.nom} a déchargé ${p.porte} dans la crique (${p.c} caisses).`, x: p.x });
  for (const p of B.prime) L.push({ m: 'port', t: `Tu as livré ${p.nom} à la marine. Une prime.`, x: p.x });
  if (B.epave.length) L.push({ m: 'naufrage', t: `${et(B.epave)} ${B.epave.length > 1 ? 'se sont brisés' : 's\'est brisé'} sur les rochers.${B.epave.some(p => p.temoin) ? ' La marine a tout vu.' : ''}` });
  for (const [g, t, x] of B.dit) L.push({ m: g, t, x: x || undefined });
  if (n.nuit === NUITS && !e.issue) { e.issue = 'repartie'; const [g, t] = MATIN.repartie; L.push({ m: g, t }); }
  { const k = n.demande, q = DEMANDES[k], b = q?.nom && n.bateaux.find(b => b.role === k); if (q) { // la lettre du matin a-t-elle eu sa réponse ?
      const r = k === 'veuve' ? (b?.etat === 'accoste' ? 'oui' : b?.etat === 'echoue' ? 'non' : 'rien') : (k === 'passeurs' ? B.noir.length : k === 'marine' ? B.prime.length : b?.etat === 'echoue') ? 'oui' : 'rien', [m, t, x] = q[r]; (e.demandes ||= {})[k] = r; L.push({ m, t, x, demande: k });
      if (r === 'oui') { if (x) gagner(e, n, m, x); if (k === 'veuve') { e.mat.toile += 3; e.marchands = b01(e.marchands + 5); } if (k === 'passeurs') e.noirs = b01(e.noirs + 8); if (k === 'marine') e.marine = b01(e.marine - 15); } else if (r === 'non') e.marchands = b01(e.marchands - 5); else if (k === 'marine') e.marine = b01(e.marine + 5); else if (k === 'passeurs') e.noirs = b01(e.noirs - 4); } }
  if (n.nuit === 1 && e.bris) L.push({ m: e.bris === 'amie' ? 'bien' : 'mal', t: e.bris === 'amie' ? BRIS.sauvee : BRIS.coulee });
  { const x = dire(n.mat); if (x) L.push({ m: 'rien', t: `On t'a laissé ${x}.` }); }
  // la fouille
  let fouille = null;
  if (e.marine >= 58) { const pc = e.bat.cave ? 0 : e.caisses, pe = e.bat.hangar ? 0 : Math.round(e.epaves * .7), am = Math.min(e.pieces, Math.round(12 + e.pieces * .16)); e.caisses -= pc; e.epaves -= pe; e.pieces -= am; e.marine = b01(e.marine - 24); e.total.fouilles++; e.garde = 1; e.marchands = b01(e.marchands - 6); fouille = { pc, pe, am }; L.push({ m: 'mal', t: `La marine a fouillé l'île.${pc ? ` Elle a pris ${pc} caisse${pc > 1 ? 's' : ''}.` : ''}${pe ? " Elle a repris une partie de l'épave." : ''}${!pc && !pe ? " Elle n'a rien trouvé." : ''}`, x: -am }); }
  if (e.epaves > 0) { const bon = e.bat.hangar || n.livres; const x = Math.round(e.epaves * (e.bat.hangar ? 1.2 : bon ? 1 : .75)); gagner(e, n, 'naufrage', x); L.push({ m: 'naufrage', t: n.livres ? 'Les contrebandiers ont racheté le butin des épaves, au bon prix.' : e.bat.hangar ? 'Le butin des épaves est vendu au bon prix.' : 'Le butin des épaves est vendu au rabais.', x }); e.epaves = 0; }
  { const c = Math.min(e.caisses, 1 + (e.bat.auberge ? 1 : 0) + (e.bat.cave ? 1 : 0)); if (c) { const x = c * (e.bat.cave ? 11 : 8); e.caisses -= c; gagner(e, n, 'contrebande', x); L.push({ m: 'contrebande', t: `${c} caisse${c > 1 ? 's' : ''} vendue${c > 1 ? 's' : ''} dans l'île.`, x }); } }
  // le dernier matin, le reste des réserves se vend
  if (e.nuit >= NUITS) { const x = e.mat.bois + 2 * e.mat.toile + 2 * e.mat.fer; if (x) { e.pieces += x; e.gagne += x; L.push({ m: 'rien', t: `Tu vends ce qui restait dans tes réserves : ${dire(e.mat)}.`, x }); e.mat = vide(); } }
  // les épaves restent deux matins sur les rochers, puis la mer les reprend ; le bois flotté change chaque nuit
  e.carcasses = e.carcasses.filter(c => c.nuit > n.nuit - 2 && !c.pris); for (const b of n.bateaux) if (b.etat === 'echoue' && !b.ment && b.type !== 'attendue') e.carcasses.push({ id: b.id, type: b.type, nom: b.nom, x: b.x, z: b.z, cap: b.cap, etat: 'echoue', nuit: n.nuit, mat: { ...EPAVE[b.type] } });
  { const r = hasard(e.graine * 331 + n.nuit * 977), o = DERIVE.map((p, i) => [r(), i]).sort((a, b) => a[0] - b[0]), k = n.meteo === 'tempete' ? 3 : 2; e.flots = o.slice(0, k).map(([, i]) => ({ id: 'f' + i, nom: 'Bois flotté', x: DERIVE[i][0], z: DERIVE[i][1], mat: { bois: 2 } })); e.sorties = sortiesParJour(e); }
  // le temps calme les esprits
  e.marine = b01(e.marine - 5); if (e.marchands < 50) e.marchands = b01(e.marchands + 6); if (!L.length) L.push({ m: 'rien', t: "Personne ne s'est arrêté cette nuit." });
  e.histoire.push({ nuit: n.nuit, pieces: e.pieces, lignes: L.length, naufrages: B.epave.length, accostes: B.peage.filter(p => !p.passe).length, passages: B.noir.length });
  if (e.nuit >= NUITS) { e.fin = e.pieces >= DETTE ? 'libre' : 'saisi'; } else e.nuit++;
  // ce qu'on te raconte ce matin : une page du carnet, une lettre
  const recits = []; if (e.total.accostes >= 3) page(e, 'port', recits); if (e.total.passages >= 2) page(e, 'contrebande', recits);
  if (!e.fin && e.nuit === 5 && e.bris) recits.push({ lettre: e.bris === 'amie' ? BRIS.amie(menteur(e)) : BRIS.rancune });
  if (!e.fin && demande(e)) recits.push({ demande: demande(e) });
  return { lignes: L, fouille, recits };
}
// les pages du carnet : une par métier. Personne n'est obligé de toutes les trouver
function page(e, k, recits) { if (e.pages.includes(k)) return null; e.pages.push(k); recits?.push({ page: k }); return k; }
export const menteur = e => ({ ouest: 'ouest', est: 'est' })[SCRIPT[4](hasard(e.graine * 7919 + 5 * 104729)).find(b => b[4])[2]];
// tout n'est pas proposé le premier jour, pour ne pas noyer le joueur
const DES = { lampe1: 2, quai: 2, barques: 2, crique: 3, auberge: 3, guetteur: 3, hangar: 3 };
export const sortiesParJour = e => e.bat.barques ? 3 : 2;
export const lieux = e => [...e.carcasses, ...e.flots].filter(q => !q.pris);
// le chemin de la barque, du ponton jusqu'à l'épave, sans passer à travers une île, un rocher ou un bateau à quai
export function trajet(q, bateaux = []) {
  const quai = bateaux.filter(b => b.etat === 'accoste').flatMap(b => { const h = COQUE[b.type][0]; return [-.8, -.27, .27, .8].map(k => [b.x + Math.cos(b.cap) * h * k, b.z + Math.sin(b.cap) * h * k, 1.9]); }), ob = [...ILES.map(([x, z, r]) => [x, z, r + 1.2]), ...RECIFS.map(([x, z, r]) => [x, z, r + .9]), ...quai].map(([x, z, r]) => [x, z, Math.min(r, D(x, z, q.x, q.z) - .4, D(x, z, 12.2, 17.2) - .1)]).filter(o => o[2] > .3);
  const b = { x: 12.2, z: 17.2, cap: Math.PI / 3 }, L = [[11.4, 15.2], [b.x, b.z]]; for (let i = 0; i < 700 && D(b.x, b.z, q.x, q.z) > 1.9; i++) { b.cap = chemin(b, Math.atan2(q.z - b.z, q.x - b.x), ob, 9); b.x += Math.cos(b.cap) * .25; b.z += Math.sin(b.cap) * .25; if (i % 4 === 3) L.push([b.x, b.z]); }
  L.ok = D(b.x, b.z, q.x, q.z) <= 1.9; L.push([b.x, b.z]); return L;
}
export function recuperer(e, id) { const q = lieux(e).find(q => q.id === id); if (!q || e.sorties < 1) return null; e.sorties--; q.pris = true; for (const k in q.mat) e.mat[k] += q.mat[k]; const pg = q.type && ++e.fouillees >= 2 ? page(e, 'naufrage') : null; return Object.assign(q, { page: pg }); }
// ce qu'il manque pour bâtir : null si on a tout
export function manque(e, id) { const b = BATS[id], m = {}; if (e.pieces < b.prix) m.pieces = b.prix - e.pieces; for (const k in b.mat) if (e.mat[k] < b.mat[k]) m[k] = b.mat[k] - e.mat[k]; return Object.keys(m).length ? m : null; }
export const achetable = (e, id) => !e.bat[id] && e.nuit >= (DES[id] || 4) && (!BATS[id].apres || e.bat[BATS[id].apres]);
export function acheter(e, id) { if (!achetable(e, id) || manque(e, id)) return false; e.pieces -= BATS[id].prix; for (const k in BATS[id].mat) e.mat[k] -= BATS[id].mat[k]; if (id === 'barques') e.sorties++; e.bat[id] = e.nuit; if (id === 'crique') e.noirs = b01(e.noirs + 12); return true; }
export const prixSilence = e => 14 + Math.round(e.marine * .25 + e.pieces * .05);
export function soudoyer(e) { const p = prixSilence(e); if (e.pieces < p || e.marine < 15) return false; e.pieces -= p; e.marine = b01(e.marine - 25); return true; }
export const fortune = e => e.pieces + Object.keys(e.bat).reduce((s, id) => s + BATS[id].prix, 0);
// ce que tu es devenu : personne ne l'a choisi au départ
export function metier(e) {
  const s = e.sous, t = s.port + s.naufrage + s.contrebande; if (t < 40) return ['Le gardien oublié', "Les bateaux passent, et personne ne sait ton nom."]; const p = k => s[k] / t, o = ['port', 'naufrage', 'contrebande'].sort((a, b) => s[b] - s[a]), [a, b] = o;
  if (p(o[2]) > .2) return ['Le maître de la nuit', 'Marchands, épaves, caisses sans nom : tout ce qui flotte te rapporte.'];
  if (p(a) > .64) return { port: ['Le maître du port', 'Les capitaines règlent leur route sur ta lumière.'], naufrage: ['Le naufrageur', "On dit que ta lumière ment. On a raison."], contrebande: ["L'ami du noir", 'La nuit, ton phare sait se taire.'] }[a];
  const k = [a, b].sort().join('+'); return { 'naufrage+port': ['Le gardien à deux visages', "Tu sauves ceux qui paient. Les autres, moins."], 'contrebande+port': ['Le port discret', 'Un quai devant, une crique derrière.'], 'contrebande+naufrage': ['Le roi des rochers', "La marine a ton nom sur une liste."] }[k];
}
