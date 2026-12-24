// Dessin des cartes, des tapis et des icônes. Règle : tout ce qui est écrit sur la table doit se lire de loin.
import * as T from 'three';
import { CARDS, DEEDS, force, risk, adult, able, knows, engaged } from './game.js';

export const ICONS = {
  food: 'M2 12c4-6 10-7 15-3l5-4c-1 3-1 11 0 14l-5-4c-5 4-11 3-15-3zm5-2a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8z', // tracés pleins, grille 24×24
  wood: 'M4 6h13a4.5 6 0 0 1 0 12H4a3.6 6 0 0 1 0-12zm13 2.5a2.4 3.5 0 0 0 0 7 2.4 3.5 0 0 0 0-7z',
  gold: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3.4L17.8 12 12 18.6 6.200 12z',
  kin: 'M12 1.500c1 4 6 6 6 12a6 6.500 0 0 1-12 0c0-3 1.500-4.500 2.500-6 .5 1.500 1 2 2 2.500 0-3 0-6 1.500-8.500zM3 21h18v2H3z',
  raid: 'M11 2h2v2l6 1v8l-6 1v2h8l2-4c.5 6-3 10-8 10H9C4 22 .5 18 1 12l2 4h8v-2l-6-1V5l6-1z',
  war: 'M4 2l9.500 9.500L12 13 2.500 4zM20 2l1.500 2L9 16.500l2 2L9.500 20 7 17.500 3.500 21 3 20.500 6.500 17 4 14.500 5.500 13l2 2zM13.500 14.500l1.500-1.500 3.500 2 1.500-1.500 1.500 1.500-2.500 2.500 3 3-1 1-3-3-2.500 2.500L13 19.500l1.500-1.500z',
  force: 'M12 1.500 21.500 5v7c0 5.500-4.500 9-9.500 11-5-2-9.500-5.500-9.500-11V5z',
  age: 'M5 1h14v3l-5 8 5 8v3H5v-3l5-8-5-8zm3 3 4 6 4-6z',
  people: 'M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM3 23c0-6 4-9.500 9-9.500s9 3.500 9 9.500z',
  saga: 'M12 1l3 7.500 8 .5-6.200 5.200 2 7.800-6.800-4.300L5.200 22l2-7.800L1 9l8-.5z',
  skull: 'M12 1.500C6 1.500 2 5.500 2 11c0 3.500 1.500 6 4 7.500V22h3v-2h1.500v2h3v-2H15v2h3v-3.500c2.500-1.500 4-4 4-7.500 0-5.500-4-9.500-10-9.500zM8 10a2.300 2.300 0 1 1 0 4.600A2.300 2.300 0 0 1 8 10zm8 0a2.300 2.300 0 1 1 0 4.600 2.300 2.300 0 0 1 0-4.600z',
  chest: 'M4 4h16a3 3 0 0 1 3 3v4H14V9h-4v2H1V7a3 3 0 0 1 3-3zM1 12.500h9V15h4v-2.500h9V21H1z',
  guerre: 'M12 1.500 21.500 5v7c0 5.500-4.500 9-9.500 11-5-2-9.500-5.500-9.500-11V5zM11 6v5H7v2h4v6h2v-6h4v-2h-4V6z',
};
ICONS.law = 'M12 1.500c5.200 0 8.500 3.600 8.500 9V22.500h-17V10.500c0-5.400 3.300-9 8.500-9zM7.500 8.500v2.200h9V8.500zm0 4.300V15h9v-2.200zm0 4.300v2.200h5.500v-2.200z';
ICONS.ban = 'M12 1.500a10.500 10.500 0 1 0 0 21 10.500 10.500 0 0 0 0-21zm0 3a7.500 7.500 0 0 1 4.400 1.400L5.900 16.400A7.500 7.500 0 0 1 12 4.500zm6.100 3.100A7.500 7.500 0 0 1 7.600 18.100z';
ICONS.eye = 'M12 4.500c5.500 0 9.500 4 11.500 7.500-2 3.500-6 7.500-11.500 7.500S2.500 15.500.5 12C2.500 8.500 6.500 4.500 12 4.500zm0 2.700a4.800 4.800 0 1 0 0 9.600 4.800 4.800 0 0 0 0-9.600zm0 2.600a2.200 2.200 0 1 1 0 4.400 2.200 2.200 0 0 1 0-4.400z'; ICONS.home = 'M12 2 23 11.500h-3V22h-6v-6h-4v6H4V11.500H1z'; ICONS.isle = 'M13 2c3 0 5.500 1.500 6.500 4-2-.8-3.700-.8-5-.2 2 1 3 2.700 3 5-1.300-1.800-2.700-2.800-4.300-3.200.6 2.600.8 5 .5 7.400 3.300.4 6 1.600 7.300 3H3c1.500-1.700 4.400-2.900 8-3.100.4-2.500.3-4.700-.4-6.900C8.700 8.700 7.500 10.200 7 12.300 6 9.700 6.500 7.500 8.300 6 6.600 5.800 5 6.300 3.500 7.500 4.500 4.600 7 3 9.800 3.600 10.700 2.500 11.800 2 13 2zM1 20h22v2H1z'; ICONS.nb = 'M4 2h3l2 3h6l2-3h3l-1 5 1 4c0 6-3 9-8 11-5-2-8-5-8-11l1-4zM8.500 10.500a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zm7 0a1.500 1.500 0 1 0 0 3 1.500 1.500 0 0 0 0-3zM9 16.500l3 2 3-2z'; ICONS.oath = 'M7 10V4a1.500 1.500 0 0 1 3 0v5h.7V2.500a1.500 1.500 0 0 1 3 0V9h.7V4a1.500 1.500 0 0 1 3 0v9l1.500-2c1-1.300 3-.2 2.300 1.300L18 18c-1.200 2.700-3 4-6 4-4 0-6-2.500-6-6v-5a1 1 0 0 1 1-1z'; ICONS.valhalla = ICONS.saga; ICONS.or = ICONS.gold; ICONS.peuple = ICONS.people; ICONS.mer = ICONS.raid;
ICONS.gel = 'M10.7 1h2.600v3.200l2.200-1.700 1.500 2-3.700 2.900v2.400l2.100-1.200.7-4.700 2.500.4-.4 2.700 2.800-1.600 1.300 2.200-2.800 1.600 2.600 1-.9 2.300L16.800 11l-2.100 1 2.100 1.200 4.400-1.700.9 2.300-2.600 1 2.800 1.600-1.300 2.200-2.800-1.600.4 2.700-2.500.4-.7-4.700-2.100-1.200v2.400l3.700 2.900-1.500 2-2.200-1.700V23h-2.600v-3.200l-2.200 1.700-1.500-2 3.700-2.900v-2.400l-2.100 1.200-.7 4.700-2.500-.4.4-2.700L3 18.600l-1.300-2.200 2.800-1.600-2.600-1 .9-2.300L7.200 13.200l2.100-1.200-2.100-1-4.400 1.700-.9-2.300 2.600-1-2.800-1.600L3 5.600l2.800 1.600-.4-2.700 2.500-.4.7 4.700 2.100 1.200V7.400L7 4.500l1.500-2 2.200 1.700z'; ICONS.heir = 'M12 1.500 15 8l7-2.500-2.500 10.500h-15L2 5.500 9 8zM4.500 18h15v3.500h-15z'; ICONS.trones = 'M4 1.500h3V7h10V1.500h3V13h1.500v3H20v6.500h-3V19H7v3.500H4V16H2.500v-3H4zM7 9.500V13h10V9.500z'; ICONS.boat = 'M11 1.500v11.500H4.500C5 8 7.500 4 11 1.500zM13 4c3.500 1.500 6 5 6.500 9H13zM1.500 15h21c-1 4-4 6.500-7.500 6.500H9c-3.500 0-6.500-2.500-7.500-6.500z';
// L'entente : deux anneaux noués. Un couple, les terres, l'aide, la mort par la faim.
ICONS.bond = 'M8.500 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm0 3a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM15.500 5a7 7 0 0 0-3 .7 9 9 0 0 1 2 2.440 4 4 0 1 1 0 7.720 9 9 0 0 1-2 2.440 7 7 0 1 0 3-13.300z';
ICONS.gear = 'M10.300 2h3.400l.5 2.700 1.900.8 2.300-1.600 2.400 2.400-1.600 2.300.8 1.900 2.700.5v3.400l-2.700.5-.8 1.900 1.600 2.300-2.400 2.400-2.300-1.600-1.900.8-.5 2.700h-3.400l-.5-2.700-1.900-.8-2.300 1.600-2.400-2.400 1.600-2.300-.8-1.900L1.300 14.400V11l2.700-.5.8-1.900-1.600-2.300 2.400-2.400 2.300 1.600 1.900-.8zM12 8.500a4 4 0 1 0 0 8 4 4 0 0 0 0-8z';
ICONS.duo = 'M7.500 4a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200zM.8 20.500c0-4.600 2.700-7.500 6.700-7.500 1.700 0 3.200.5 4.300 1.500-1.200 1.500-1.900 3.600-1.900 6zM16.500 4a3.600 3.600 0 1 1 0 7.200 3.600 3.600 0 0 1 0-7.200zM16.500 13c4 0 6.700 2.900 6.700 7.500h-11.500c0-4.600 1.800-7.500 4.800-7.500z';
ICONS.land = 'M12 1l6 7.500h-2.800L20 15h-6v7h-4v-7H4l4.800-6.500H6z'; ICONS.up = 'M12 2 22 13h-6v9H8v-9H2z'; ICONS.horde = ICONS.guerre; ICONS.wind = 'M2 7h11a2 2 0 1 0-2-2.500H8A5 5 0 1 1 13 10H2zM2 11.500h16a4 4 0 1 1-4 4.500h3a1.200 1.200 0 1 0 1-1.500H2zM2 16h9a3.500 3.500 0 1 1-3.500 4H10a1 1 0 1 0 1-1.200H2z';
export const svg = k => `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="${ICONS[k]}"/></svg>`;
export const CLAN = {
  loups: ['#5a7391', 'M8 3v18M8 5l7 4.500L8 14'], corbeaux: ['#5a4a80', 'M8 3v18M8 3l8 4M8 9l8 4'], ours: ['#96502c', 'M8 3v18M8 3l7 4.500L8 12l7 4.500L8 21'],
  saumons: ['#2c7f98', 'M9 3v18M9 3l7 6'], cerfs: ['#43834f', 'M12 3v18M12 12L5 5M12 12l7-7'], renards: ['#c4652a', 'M8 3v18M8 3l7 4.500L8 12l7 9'],
  sangliers: ['#7d3f48', 'M7 21V3l10 6v12'], serpents: ['#5f7430', 'M16 3L8 9.500l8 4.500-8 7'], chouettes: ['#8a7746', 'M6 21l10-10-4-7-4 7 10 10'],
};
export const crest = (k, s = 64) => `<svg class="crest" viewBox="0 0 24 24" style="width:${s}px;height:${s}px" aria-hidden="true"><path fill="${CLAN[k][0]}" stroke="#f5c64a" stroke-width="1" d="M12 .8 22 4.500v7.500c0 5.800-4.700 9.400-10 11.300C6.700 21.400 2 17.800 2 12V4.500z"/><path transform="translate(4.300 4.200) scale(.64)" fill="none" stroke="#fff1d2" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" d="${CLAN[k][1]}"/></svg>`;

export const DISPLAY = 'Grenze, Georgia, serif', TEXT = '"Alegreya Sans", "Trebuchet MS", sans-serif';
const P2D = {};
export function icon(c, k, x, y, s, color) { c.save(); c.translate(x - s / 2, y - s / 2); c.scale(s / 24, s / 24); c.fillStyle = color; c.fill(P2D[k] ??= new Path2D(ICONS[k]), 'evenodd'); c.restore(); }
export function fit(c, txt, max, size, w, f) { do c.font = `${w} ${size}px ${f}`; while (c.measureText(txt).width > max && --size > 20); return size; }
export const lines = (c, txt, max) => { let line = '', out = []; for (const w of txt.split(' ')) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; } out.push(line); return out; };
let seed = 5; const rn = () => (seed = seed * 16807 % 2147483647) / 2147483647;
let paperC; // grain de parchemin, dessiné une fois
function paper() { if (paperC) return paperC; const cv = document.createElement('canvas'); cv.width = cv.height = 512; const c = cv.getContext('2d'); c.fillStyle = '#ecdcb8'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 90; i++) { const x = rn() * 512, y = rn() * 512, r = 30 + rn() * 90, g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rn() < .5 ? '#c8a96a22' : '#fff6dc2a'); g.addColorStop(1, '#0000'); c.fillStyle = g; c.fillRect(0, 0, 512, 512); } for (let i = 0; i < 900; i++) { c.strokeStyle = rn() < .5 ? '#8a673022' : '#fffbe822'; c.lineWidth = .6 + rn(); const x = rn() * 512, y = rn() * 512; c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rn() - .5) * 26, y + (rn() - .5) * 8); c.stroke(); } return paperC = cv; }
const EDGE = { place: '#3d5a34', pass: '#4a4668', person: '#8a6236', chief: '#c08a22', enemy: '#6e1c1e', raid: '#1f5a74', legend: '#c99a35' };
const BAND = { place: '#355c38', pass: '#474370', person: '#6d4a28', chief: '#8e2422', enemy: '#7e1f1f', raid: '#1d5673', legend: '#1b1c26' };
export const edge = k => EDGE[k];
function base(W, H, k, bandY, bandH) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); c.fillStyle = c.createPattern(paper(), 'repeat'); c.fillRect(0, 0, W, H);
  c.strokeStyle = BAND[k]; c.lineWidth = 12; c.strokeRect(6, 6, W - 12, H - 12); c.strokeStyle = '#0000002a'; c.lineWidth = 3; c.strokeRect(15, 15, W - 30, H - 30);
  c.fillStyle = BAND[k]; c.fillRect(0, bandY, W, bandH); c.fillStyle = '#ffffff1c'; c.fillRect(0, bandY, W, 4); c.fillStyle = '#0003'; c.fillRect(0, bandY + bandH - 5, W, 5); c.textAlign = 'center'; c.textBaseline = 'alphabetic'; return [cv, c];
}
function tex(cv) { const t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t; }
const title = (c, txt, W, y, h, size = 80) => { const s = fit(c, txt, W - 44, size, 700, DISPLAY); c.fillStyle = '#fff3d6'; c.fillText(txt, W / 2, y + h / 2 + s * .27); };

// Résumé lisible de loin : [symbole, icône]
export const SUM = {
  fjord: ['+3', 'food'], baies: ['+2', 'food'], foret: ['+2', 'wood'], foyer: ['+1', 'people'], champ: ['+3', 'food'], drakkar: ['+', 'gold'], forge: ['+1', 'force'], autel: ['−2', 'war'], skald: ['+2', 'saga'], marche: ['+4', 'gold'],
  maison: ['+3', 'people'], palissade: ['+3', 'force'], fumoir: ['+1', 'food'], scierie: ['+1', 'wood'], guerisseuse: ['+10', 'age'], cor: ['×2', 'people'], stele: ['+1', 'saga'], mercenaire: ['3', 'force'], provisions: ['+5', 'food'],
  moutons: ['+1', 'food'], ruche: ['+1', 'gold'], moulin: ['+2', 'food'], chenil: ['+2', 'force'], tumulus: ['+2', 'gold'], nourrice: ['×2', 'age'], phare: ['1', 'raid'], coffre: ['+', 'gold'],
};
const ICOL = { bond: '#2f6480', duo: '#a8322a', food: '#b5522a', wood: '#7a4f26', gold: '#b57a12', force: '#8c2226', war: '#8c2226', people: '#2f6480', age: '#5a4a86', saga: '#a8700f', raid: '#1d5673', kin: '#a8322a' };
// Carte lieu : le diorama occupe le haut, le bas porte le nom, l'effet et les places (ou le prix).
export function placeFace(kind, { slots = 0, used = 0, n = 1, herd = 0, cost = false, poor = false, price, seal = false, short = false, ice = false } = {}) {
  const d = CARDS[kind], W = 550, H = short ? 496 : 600, y = short ? 270 : 374, k = d.slots ? 'place' : 'pass', [cv, c] = base(W, H, k, y, 92); title(c, d.name, W, y, 92); if (short) c.translate(0, -104);
  let [sy, ic] = SUM[kind]; if (herd) sy = '+' + herd; const side = cost || slots, cx = side ? 150 : W / 2; c.fillStyle = '#33210f'; c.font = `800 104px ${TEXT}`; const sw = c.measureText(sy).width, tot = sw + 100; c.textAlign = 'left'; c.fillText(sy, cx - tot / 2, 560); icon(c, ic, cx - tot / 2 + sw + 54, 526, 88, ICOL[ic]); c.textAlign = 'center';
  if (cost) { c.fillStyle = poor ? '#7e2a26' : '#2e5a34'; c.beginPath(); c.roundRect(286, 478, 246, 106, 16); c.fill(); const e = Object.entries(price || d.cost), st = 118; e.forEach(([r, v], i) => { const x = 409 + (i - (e.length - 1) / 2) * st; c.fillStyle = '#fff3d6'; c.font = `800 ${e.length > 1 ? 74 : 90}px ${TEXT}`; c.textAlign = 'right'; c.fillText(v, x - 2, e.length > 1 ? 556 : 561); icon(c, r, x + 32, 531, e.length > 1 ? 56 : 74, { food: '#ffb48c', wood: '#eabf87', gold: '#ffd35a' }[r]); }); c.textAlign = 'center'; }
  else if (slots > 3) { const fr = slots - used; c.fillStyle = fr ? '#2e6a3a' : '#0000'; c.strokeStyle = fr ? '#2e6a3a' : '#a08a62'; c.lineWidth = 6; c.beginPath(); c.roundRect(304, 484, 218, 94, 47); c.fill(); c.stroke(); icon(c, 'people', 354, 527, 62, fr ? '#fff3d6' : '#a08a62'); c.font = `800 76px ${TEXT}`; c.fillStyle = fr ? '#fff3d6' : '#a08a62'; c.fillText(`${fr}/${slots}`, 445, 557); }
  else for (let i = 0; i < slots; i++) { const x = 412 + (i - (slots - 1) / 2) * 84, free = i >= used; c.fillStyle = free ? '#2e6a3a' : '#0000'; c.strokeStyle = free ? '#2e6a3a' : '#a08a62'; c.lineWidth = 6; c.beginPath(); c.arc(x, 531, 37, 0, 7); c.fill(); c.stroke(); icon(c, kind === 'foyer' ? 'duo' : 'people', x, 528, 46, free ? '#fff3d6' : '#a08a62'); }
  if (seal) { const x = cost ? 268 : 412, z = 530, q = cost ? .56 : .74; if (!cost) { c.fillStyle = '#e9dcb8'; c.fillRect(310, 482, 210, 96); } c.fillStyle = '#6d1414'; c.beginPath(); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, r = (i % 2 ? 88 : 77) * q; c.lineTo(x + Math.cos(a) * r, z + Math.sin(a) * r); } c.closePath(); c.fill(); c.fillStyle = '#b3261f'; c.beginPath(); c.arc(x, z, 66 * q, 0, 7); c.fill(); icon(c, 'law', x, z, 80 * q, '#ffe2c4'); } // le sceau de cire d'une loi
  if (ice) { c.fillStyle = '#d3e6ee'; c.fillRect(8, 466, W - 16, 126); icon(c, 'gel', 128, 530, 92, '#2d6c88'); c.fillStyle = '#23566e'; c.font = `800 82px ${TEXT}`; c.fillText('Gelé', 318, 557); }
  if (n > 1) { c.beginPath(); c.arc(W - 66, H - 66, 52, 0, 7); c.fillStyle = '#c08a22'; c.fill(); c.fillStyle = '#fff6df'; c.font = `800 66px ${TEXT}`; c.fillText('×' + n, W - 68, H - 44); }
  return tex(cv);
}
// Un bâtiment au village : son niveau, ce qu'il apporte en tout, et ce que coûte le niveau suivant.
const TIMES = { maison: 3, palissade: 3, ruche: 1, chenil: 2 };
export function buildFace(kind, { n = 1, max = 1, price, poor, seal, slots = 0, herd = 0 }) {
  const d = CARDS[kind], W = 550, H = 600, y = 374, [cv, c] = base(W, H, d.slots ? 'place' : 'pass', y, 92); title(c, d.name + (max > 1 && n ? ' ' + roman(n) : ''), W, y, 92);
  let [sy, ic] = SUM[kind]; if (TIMES[kind] && n) sy = '+' + TIMES[kind] * n; if (herd) sy = '+' + herd; if (slots > 0) { sy = slots; ic = 'people'; } c.fillStyle = '#33210f'; c.font = `800 100px ${TEXT}`; const sw = c.measureText(sy).width, tot = sw + 96, cx = 148; c.textAlign = 'left'; c.fillText(sy, cx - tot / 2, 560); icon(c, ic, cx - tot / 2 + sw + 52, 526, 84, ICOL[ic]); c.textAlign = 'center';
  if (n >= max) { c.fillStyle = '#c08a22'; c.beginPath(); c.roundRect(286, 484, 246, 94, 16); c.fill(); c.fillStyle = '#fff6df'; c.font = `800 62px ${TEXT}`; c.fillText(max > 1 ? 'Complet' : 'Bâti', 409, 552); return tex(cv); }
  c.fillStyle = poor ? '#7e2a26' : '#2e5a34'; c.beginPath(); c.roundRect(272, 478, 260, 106, 16); c.fill(); icon(c, 'up', 316, 531, 58, '#fff3d6'); const e = Object.entries(price), st = 92; e.forEach(([r, v], i) => { const x = (e.length > 1 ? 426 : 442) + (i - (e.length - 1) / 2) * st; c.fillStyle = '#fff3d6'; c.font = `800 ${e.length > 1 ? 58 : 84}px ${TEXT}`; c.textAlign = 'right'; c.fillText(v, x, e.length > 1 ? 553 : 560); icon(c, r, x + (e.length > 1 ? 23 : 36), 531, e.length > 1 ? 40 : 68, { food: '#ffb48c', wood: '#eabf87', gold: '#ffd35a' }[r]); });
  if (seal) { c.fillStyle = '#b3261f'; c.beginPath(); c.arc(262, 486, 40, 0, 7); c.fill(); icon(c, 'law', 262, 486, 48, '#ffe2c4'); } return tex(cv);
}
export function plotFace() { const W = 550, H = 600, y = 374, [cv, c] = base(W, H, 'pass', y, 92); title(c, 'Terrain libre', W, y, 92); icon(c, 'chest', 96, 530, 84, '#474370'); c.fillStyle = '#33210f'; c.font = `800 62px ${TEXT}`; c.textAlign = 'left'; c.fillText('Au marchand', 162, 551); return tex(cv); }
export function countTag(n) { const cv = document.createElement('canvas'); cv.width = 200; cv.height = 131; const c = cv.getContext('2d'); c.fillStyle = '#16222b'; c.beginPath(); c.roundRect(4, 4, 192, 123, 34); c.fill(); c.fillStyle = '#ffe3b0'; c.font = `800 104px ${TEXT}`; c.textAlign = 'center'; c.fillText('×' + n, 100, 101); return tex(cv); }
export function personFace(s, p) {
  const ch = p.id === s.chief, W = 400, H = 540, y = 318, [cv, c] = base(W, H, ch ? 'chief' : 'person', y, 96), kid = !adult(p), r = risk(s, p); title(c, p.name, W, y, 96, 86);
  if (p.blood) { c.fillStyle = '#a8322a'; c.beginPath(); c.arc(58, 58, 40, 0, 7); c.fill(); icon(c, 'kin', 58, 55, 48, '#ffe3b0'); }
  if (knows(s, p.id)) { c.fillStyle = '#4a3a78'; c.beginPath(); c.arc(W - 58, 58, 40, 0, 7); c.fill(); icon(c, 'eye', W - 58, 58, 54, '#e9dcff'); }
  c.textAlign = 'left'; c.fillStyle = r ? '#a01f1c' : '#33210f'; if (kid) { c.font = `800 70px ${TEXT}`; c.textAlign = 'center'; c.fillText(`${p.age} ans`, W / 2, 498); return tex(cv); }
  if (r) { icon(c, 'skull', 58, 474, 66, '#a01f1c'); c.font = `800 68px ${TEXT}`; c.fillText(`${r * 100}%`, 98, 497); } else { c.font = `800 74px ${TEXT}`; c.fillText(p.age, 30, 499); const w = c.measureText(p.age).width; c.font = `700 46px ${TEXT}`; c.fillText('ans', 40 + w, 499); }
  const f = force(s, p); icon(c, 'force', W - 82, 474, 108, '#8c2226'); c.textAlign = 'center'; c.fillStyle = '#fff3d6'; c.font = `800 68px ${TEXT}`; c.fillText(f, W - 82, 495); return tex(cv);
}
// Un métier entier sur une seule carte, quand le clan devient nombreux.
export const CREW = { pecheur: 'Pêcheurs', bucheron: 'Bûcherons', guerrier: 'Guerriers', pillard: 'Pillards', fecond: 'Parents', robuste: 'Costauds', parleur: 'Beaux parleurs', kids: 'Enfants' };
export function groupFace(s, u) {
  const W = 640, H = 540, y = 318, [cv, c] = base(W, H, 'person', y, 96), kids = u.trait === 'kids', L = u.list, n = L.length, free = L.filter(p => p.acts > 0 && able(s, p) && !engaged(s, p.id)).length; title(c, `${n} ${CREW[u.trait]}`, W, y, 96, 86);
  let x = 58; const dot = (k, bg, fg, v) => { c.fillStyle = bg; c.beginPath(); c.roundRect(x - 40, 18, v > 1 ? 118 : 80, 80, 40); c.fill(); icon(c, k, x, 56, 48, fg); if (v > 1) { c.fillStyle = fg; c.font = `800 52px ${TEXT}`; c.textAlign = 'center'; c.fillText(v, x + 44, 75); } x += v > 1 ? 128 : 90; };
  const b = L.filter(p => p.blood).length, k = L.filter(p => knows(s, p.id)).length, r = L.filter(p => risk(s, p) > 0).length; if (b) dot('kin', '#a8322a', '#ffe3b0', b); if (k) dot('eye', '#4a3a78', '#e9dcff', k); if (r) dot('skull', '#3a1716', '#ffc9b8', r);
  c.fillStyle = '#33210f'; c.textAlign = 'left'; c.font = `800 70px ${TEXT}`; if (kids && !free) { const a = Math.min(...L.map(p => p.age)), z = Math.max(...L.map(p => p.age)); c.textAlign = 'center'; c.fillText(a === z ? `${a} ans` : `${a} à ${z} ans`, W / 2, 498); return tex(cv); }
  icon(c, 'people', 62, 472, 62, free ? '#2e6a3a' : '#a08a62'); c.fillStyle = free ? '#2e6a3a' : '#a08a62'; c.fillText(free ? `${free} libre${free > 1 ? 's' : ''}` : 'occupés', 104, 497);
  icon(c, 'force', W - 82, 474, 108, '#8c2226'); c.textAlign = 'center'; c.fillStyle = '#fff3d6'; c.font = `800 62px ${TEXT}`; c.fillText(L.reduce((a, p) => a + force(s, p), 0), W - 82, 494); return tex(cv);
}
export function enemyFace(e) {
  const W = 550, H = 496, y = 270, [cv, c] = base(W, H, 'enemy', y, 92); title(c, e.name, W, y, 92); c.translate(0, -104);
  if (e.needs) { e.needs.forEach((n, i) => { const x = 84 + i * 254; icon(c, i ? 'wood' : 'food', x, 530, 100, ICOL[i ? 'wood' : 'food']); c.fillStyle = '#33210f'; c.font = `800 86px ${TEXT}`; c.fillText(n, x + 112, 559); }); return tex(cv); }
  icon(c, 'force', 112, 530, 132, '#8c2226'); c.fillStyle = '#fff3d6'; c.font = `800 80px ${TEXT}`; c.fillText(e.force, 112, 556); c.fillStyle = '#4d120f'; const t = e.inYears ? `dans ${e.inYears} hiver${e.inYears > 1 ? 's' : ''}` : 'cet hiver'; fit(c, t, 320, 66, 800, TEXT); c.fillText(t, 362, 550); return tex(cv);
}
export function raidFace(r) { const W = 550, H = 496, y = 270, [cv, c] = base(W, H, 'raid', y, 92); title(c, r.name, W, y, 92); c.translate(0, -104); r.stages.forEach((q, i) => { const x = 108 + i * 168; icon(c, 'force', x, 530, 112, i < r.step ? '#a08a62' : '#1d5673'); c.fillStyle = '#fff3d6'; c.font = `800 66px ${TEXT}`; c.fillText(q.f, x, 552); }); return tex(cv); }
// Un clan voisin : l'entente en pastilles, et ce que son chef attend.
export function clanFace(name, col, rel, ic, bad) {
  const W = 550, H = 600, y = 374, [cv, c] = base(W, H, 'pass', y, 92); c.strokeStyle = col; c.lineWidth = 12; c.strokeRect(6, 6, W - 12, H - 12); c.fillStyle = col; c.fillRect(0, y, W, 92); c.fillStyle = '#0004'; c.fillRect(0, y, W, 92); title(c, name, W, y, 92);
  for (let i = 0; i < 4; i++) { const x = 72 + i * 80; c.beginPath(); c.arc(x, 531, 29, 0, 7); c.lineWidth = 7; c.strokeStyle = rel < 1 ? '#8c2226' : '#33210f'; c.fillStyle = i < rel ? rel > 2 ? '#2e6a3a' : '#b57a12' : '#0000'; c.fill(); c.stroke(); }
  c.fillStyle = bad ? '#8c2226' : '#3a2a18'; c.beginPath(); c.roundRect(402, 480, 118, 102, 16); c.fill(); icon(c, ic, 461, 531, 74, '#ffe3b0'); return tex(cv);
}
// Un obstacle : la Force qu'il demande, l'or qu'il rapporte.
export function obstacleFace(name, need, loot, done) {
  const W = 550, H = 600, y = 374, [cv, c] = base(W, H, 'raid', y, 92); title(c, name, W, y, 92); if (done) { c.fillStyle = '#2e6a3a'; c.font = `800 74px ${TEXT}`; c.fillText('Franchi', W / 2, 556); return tex(cv); }
  icon(c, 'force', 128, 530, 128, '#8c2226'); c.fillStyle = '#fff3d6'; c.font = `800 78px ${TEXT}`; c.fillText(need, 128, 556); c.fillStyle = '#8a6416'; c.beginPath(); c.roundRect(258, 480, 262, 102, 16); c.fill(); c.fillStyle = '#fff3d6'; c.font = `800 84px ${TEXT}`; c.textAlign = 'right'; c.fillText('+' + loot, 412, 559); icon(c, 'gold', 462, 531, 72, '#ffd35a'); c.textAlign = 'center'; return tex(cv);
}
export function treasureFace(open) { const W = 550, H = 600, y = 374, [cv, c] = base(W, H, 'raid', y, 92); title(c, 'Le trésor', W, y, 92); icon(c, 'chest', 112, 530, 96, '#a8700f'); c.fillStyle = '#33210f'; c.font = `800 62px ${TEXT}`; c.textAlign = 'left'; c.fillText(open ? 'À vous' : '1 carte', 190, 552); return tex(cv); }
export const roman = n => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][Math.min(n, 10)];
export function legendFace(l) {
  const W = 520, H = 330, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), d = DEEDS[l.deed]; c.fillStyle = '#1b1c26'; c.fillRect(0, 0, W, H); c.strokeStyle = '#c99a35'; c.lineWidth = 12; c.strokeRect(8, 8, W - 16, H - 16); c.textAlign = 'center';
  fit(c, l.name, l.lie ? 250 : 330, 96, 700, DISPLAY); c.fillStyle = '#ffdc86'; c.fillText(l.name, l.lie ? 290 : 330, 122); if (l.lie) { c.fillStyle = '#6a56a8'; c.beginPath(); c.arc(W - 62, 66, 42, 0, 7); c.fill(); icon(c, 'eye', W - 62, 66, 58, '#efe6ff'); } icon(c, l.deed, 84, 92, 104, '#ffd66e'); c.textAlign = 'left'; c.fillStyle = '#f4e6c4'; c.font = `800 118px ${TEXT}`;
  const v = { food: `−${2 * l.lvl}`, wood: `+${l.lvl + 1}`, kin: l.lvl > 2 ? '15' : `${5 * l.lvl}`, raid: `+${l.lvl}`, war: `+${2 * l.lvl}` }[l.deed], u = { food: 'bouches', wood: 'bois', kin: 'ans', raid: 'or', war: 'Force' }[l.deed]; c.fillText(v, 30, 280); const w = c.measureText(v).width; fit(c, u, W - 78 - w, 92, 800, TEXT); c.textAlign = 'left'; c.fillText(u, 46 + w, 278); return tex(cv);
}

// ---------- Tapis : chaque zone de jeu a sa couleur, son nom brodé et, si elle est vide, ce qu'on y pose ----------
let weaveC; function weave() { if (weaveC) return weaveC; const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d'); for (let y = 0; y < 64; y += 4) for (let x = 0; x < 64; x += 4) { c.fillStyle = (x + y) / 4 % 2 ? `rgba(0,0,0,${.07 + rn() * .1})` : `rgba(255,240,210,${.03 + rn() * .08})`; c.fillRect(x, y, 4, 4); } return weaveC = cv; }
export function rugTex({ w, d, color, trim = '#f0d9a4', label, hint, ls = .44, px = 76, lx = .34 }) {
  const W = Math.round(w * px), H = Math.round(d * px), cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), u = px;
  c.fillStyle = color; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * .2, W / 2, H / 2, Math.max(W, H) * .7); g.addColorStop(0, '#ffffff14'); g.addColorStop(1, '#0000004a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = '#0000002e'; c.fillRect(0, 0, W, .17 * u); c.fillRect(0, H - .17 * u, W, .17 * u); c.fillRect(0, 0, .17 * u, H); c.fillRect(W - .17 * u, 0, .17 * u, H);
  c.fillStyle = trim; const st = .17 * u; for (const [L, f] of [[W, (a, b) => [a, b]], [W, (a, b) => [a, H - b]], [H, (a, b) => [b, a]], [H, (a, b) => [W - b, a]]]) for (let n = Math.round(L / st), i = 0; i < n; i++) { const a = (i + .5) * L / n, q = st * .42; c.beginPath(); c.moveTo(...f(a - q, .135 * u)); c.lineTo(...f(a + q, .135 * u)); c.lineTo(...f(a, .035 * u)); c.fill(); }
  c.strokeStyle = trim; c.lineWidth = .025 * u; c.strokeRect(.19 * u, .19 * u, W - .38 * u, H - .38 * u);
  if (label) { const s = ls * u * .92; c.font = `700 ${s}px ${DISPLAY}`; c.textBaseline = 'alphabetic'; c.fillStyle = '#0007'; c.fillText(label, (lx + .02) * u, .25 * u + s * .86 + .025 * u); c.fillStyle = '#fff0cd'; c.fillText(label, lx * u, .25 * u + s * .86); }
  for (const q of !hint ? [] : Array.isArray(hint[0]) ? hint : [hint]) { const [x0, z0, x1, z1, txt] = q, X = x0 * u, Y = z0 * u, w2 = (x1 - x0) * u, h2 = (z1 - z0) * u; c.setLineDash([.16 * u, .11 * u]); c.lineWidth = .05 * u; c.strokeStyle = '#ffe9bd'; c.fillStyle = '#ffffff12'; c.beginPath(); c.roundRect(X, Y, w2, h2, .18 * u); c.fill(); c.stroke(); c.setLineDash([]); if (txt) { let s = ls * u * .95; c.font = `700 ${s}px ${TEXT}`; const mw = Math.max(...txt.split(' ').map(t => c.measureText(t).width)), k = (w2 - .16 * u) / mw; if (k < 1) c.font = `700 ${s *= k}px ${TEXT}`; const l = lines(c, txt, Math.max(mw * Math.min(1, k) + 1, w2 - .3 * u)); c.textAlign = 'center'; c.fillStyle = '#fff0cd'; l.forEach((t, i) => c.fillText(t, X + w2 / 2, Y + h2 / 2 + (i - (l.length - 1) / 2) * s * 1.05 + s * .33)); } }
  c.fillStyle = c.createPattern(weave(), 'repeat'); c.fillRect(0, 0, W, H); return tex(cv);
}
