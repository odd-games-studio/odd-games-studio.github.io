// Les habitants : ce que chacun porte selon son métier, ses outils et ses gestes. Le modelé est dans poly.js.
import * as T from 'three';
import { Parts, M, C, rand, solid, box, cyl, cone, ico, sph, tor, rbox, loft } from './kit.js';
import * as Model from './poly.js';

const HAIR = ['#c98a3e', '#a33d17', '#5a3222', '#d2a35a', '#33262a', '#b5562a', '#7a4a2c'], SKIN = ['#e3a67e', '#dd9d74', '#cf8d66', '#ecb490'], LEATHER = ['#7b4128', '#6c3f2c', '#5f4632', '#83502f'];
const TUNIC = ['#3f6472', '#5d6b48', '#8a5a34', '#565a78', '#9a7a3c', '#4a7062', '#7a4658', '#94503a'];
const hc = (color, m = M.fur) => ({ color, m });

const tools = {};
const TOOL = {
  axe: p => { p.add(cyl(.018, .021, .62, 6), C.dark, [0, .12, 0]); p.add(rbox(.075, .12, .06, .012), C.black, [0, .36, 0]); p.add(loft([[-.055, .05, .012], [.0, .035, .02], [.055, .05, .012]], 4), C.iron, [.07, .36, 0]); p.add(new T.CylinderGeometry(.13, .13, .02, 7, 1, false, .5, 2.1), { color: '#c3ccd2', m: M.metal }, [.05, .36, 0], [Math.PI / 2, 0, 0]); },
  rod: p => { p.add(cyl(.008, .015, .95, 6), C.pale, [0, .4, .14], [.32, 0, 0]); p.add(cyl(.003, .003, .75, 4), C.cream, [0, .47, .29], [], 1, { ink: false }); p.add(sph(.025, 8, 6), C.red, [0, .1, .29]); },
  sickle: p => { p.add(cyl(.016, .018, .16, 8), C.pale, [0, .02, 0]); p.add(tor(.12, .014, 12, 3.6), C.iron, [.1, .13, 0], [0, 0, -.6]); },
  hammer: p => { p.add(cyl(.016, .018, .36, 8), C.pale, [0, .08, 0]); p.add(rbox(.18, .1, .1, .02), C.black, [0, .26, 0]); },
  sword: p => { p.add(rbox(.034, .15, .034, .008), C.dark, [0, 0, 0]); p.add(cyl(.032, .032, .04, 6), C.black, [0, -.09, 0]); p.add(rbox(.19, .045, .05, .012), C.black, [0, .085, 0]); p.add(loft([[.10, .046, .015], [.52, .040, .013], [.66, .003, .003]], 4), { color: '#c3ccd2', m: M.metal }, [], [], 1, { j: .3 }); },
  oar: p => { p.add(cyl(.015, .015, .95, 8), C.pale, [0, .1, 0]); p.add(rbox(.1, .24, .025, .02), C.pale, [0, -.42, 0]); },
  lyre: p => { p.add(rbox(.2, .12, .05, .04), C.wood, [0, 0, .06]); for (const s of [-1, 1]) p.add(cyl(.014, .018, .2, 6), C.wood, [s * .08, .13, .06]); p.add(cyl(.012, .012, .2, 6), C.gold, [0, .23, .06], [0, 0, Math.PI / 2]); },
  staff: p => { p.add(cyl(.016, .020, .98, 6), C.dark, [0, .06, 0]); p.add(loft([[.50, .030, .030], [.56, .050, .046], [.62, .020, .020]], 6, { jit: .2, seed: 3 }), C.dark); },
  torch: p => { p.add(cyl(.018, .014, .36, 8), C.dark, [0, .1, 0]); p.add(ico(.06, 1), C.fire, [0, .32, 0]); p.add(cone(.05, .16, 8), C.lamp, [0, .4, 0]); },
};
const toolGeo = k => tools[k] ??= (() => { const p = new Parts(3, .011); TOOL[k](p); return p.geo(); })();
let shieldGeos = {};
const shieldGeo = (a, b) => shieldGeos[a + b] ??= (() => { const p = new Parts(5, 0); p.add(cyl(.25, .27, .05, 20), hc('#a08f74', M.wood), [0, 0, 0], [Math.PI / 2, 0, 0]); for (let i = 0; i < 5; i++) { const x = (i - 2) * .088, h = 2 * Math.sqrt(.225 ** 2 - x * x); p.add(box(.082, h, .03), hc(i % 2 ? a : b, M.wood), [x, 0, .022], [], 1, { j: .3 }); } p.add(cyl(.05, .075, .05, 6), C.iron, [0, 0, .055], [Math.PI / 2, 0, 0]); return p.geo(); })();
const M1 = solid;

// Un habitant du jeu (âge, force, métier, clan) devient une figurine : la silhouette dit qui il est, la tenue dit ce qu'il sait faire.
export function build({ look = 1, g = 'm', age = 25, force = 1, trait = '', chief = false, foe = false, col = '#a3262b' }) {
  const r = rand(look + 3), pick = a => a[r() * a.length | 0], kid = age < 15, old = !foe && age >= 50, f = g === 'f', warrior = !kid && (foe || force >= 3 || trait === 'guerrier'), tun = pick(TUNIC), seed = look % 997 + 1;
  const o = { seed, f, foe, role: kid ? 'enfant' : old ? 'ancien' : chief ? 'chef' : 'habitant', skin: pick(SKIN), hair: old ? pick(['#cfcabd', '#b9b6ad', '#ddd8ca']) : pick(HAIR), col: pick(LEATHER), under: tun, pants: pick(['#3a2b33', '#453a30', '#3b424a']), cuff: pick(['#cdb895', '#b9a27c', '#d9c9a8']), beard: .07 + r() * .12, shaved: !f && !old && !chief && r() < .16, straps: r() < .72, strap2: r() < .5, knife: r() < .5 };
  o.brow = o.hair; if (trait === 'pillard') o.scarf = '#4a5a49';
  if (foe) { const v = look % 3; Object.assign(o, { role: 'ennemi', hair: pick(['#33211e', '#4a2a20', '#251c1e']), skin: pick(['#c98a66', '#d08f67', '#bb7f5e']), under: pick(['#44332f', '#3a2b36', '#4b3428']), col: '#5a2f26', pants: '#3f3b34', cuff: pick(['#4a2d24', '#3c3130']), studs: 1, beard: .06 + r() * .05, scarf: null, shaved: false, knife: 0 }); o.brow = o.hair; if (f) Object.assign(o, { helm: 'ouvert', cape: '#5a2023', barearm: 1 }); else if (v === 0) Object.assign(o, { helm: 'clos', pauldron: 1, barearm: 1, mantle: look % 2, fur: '#4b3f3c', cape: '#4a1c1f' }); else if (v === 1) Object.assign(o, { bare: 1, straps: true, strap2: true, pouch: [-1, 1] }); else Object.assign(o, { helm: 'ouvert', mail: 1, straps: false, mantle: 1, fur: '#544541' }); }
  else if (kid) Object.assign(o, { straps: false, strips: false, pouch: [], knife: 0, col: pick(['#8a6a3a', '#7d5a3c', '#6f6a45']), base: .52 + age * .014 });
  else {
    if (trait === 'pecheur') Object.assign(o, { cap: '#a5482c', col: '#56707a', straps: false }); if (trait === 'bucheron') Object.assign(o, { col: '#8e3a28', barearm: 1, straps: true, strap2: false, band: '#a5382a' });
    if (trait === 'pillard') Object.assign(o, { hood: '#46574a', cape: '#3d4d42' }); if (trait === 'robuste') Object.assign(o, { mantle: 1, fur: '#7d6249', big: 1 }); if (trait === 'fecond') Object.assign(o, { flowers: 1, col: '#8b4a52' }); if (trait === 'guerrier') Object.assign(o, { mail: 1, straps: false }); if (trait === 'parleur') Object.assign(o, { col: '#5d4a6b', cape: '#4a3d57', clasp: 1, straps: false });
    if (old) { if (!o.cap && !o.band && !o.flowers) o.hood = o.hood || '#4f4a44'; o.beard = .22 + r() * .06; o.cape = o.cape || '#4b4640'; }
    if (warrior && !chief) { o.helm = 'ouvert'; o.cap = o.band = o.hood = o.flowers = null; }
    if (chief) Object.assign(o, { mantle: 1, clasp: 1, fur: '#e6d8b8', cape: col, crown: 1, helm: null, hood: null, cap: null, band: null, flowers: null, straps: true, strap2: true, mail: 0, knife: 1, big: 1, beard: old ? .26 : .17, shaved: false, sc: [col, '#d9b45a'] });
  }
  if (foe && chief) Object.assign(o, { helm: null, hood: null, cap: null, band: null, crown: 1, mantle: 1, clasp: 1, fur: '#cfd3d6', cape: col, col: '#3f4650', big: 1, beard: .2, shaved: false, sc: [col, '#d9b45a'] }); // le roi de fer
  if (kid && chief) Object.assign(o, { cape: col, crown: 1 }); if (f) o.big = 0;
  const a = Model.build(o); a.warrior = warrior; a.foe = foe; a.staff = old && !warrior; if (!foe && !chief) a.sc = [tun, '#9a6a42']; a.root.userData.rig = a; return a;
}
function hold(a, k) { if (k === 'sword' && a.arm) k = a.arm; if (a.tk === k) return; a.tk = k; if (a.tool) a.R.hand.remove(a.tool); a.tool = null; if (k) { a.tool = M1(toolGeo(k)); a.tool.rotation.x = k === 'staff' ? .55 : 1.2; a.R.hand.add(a.tool); if (a.tdim) a.tool.material = a.R.children[0].material; } }
function shield(a, on) { if (!!a.shield === on) return; if (on) { a.shield = M1(shieldGeo(...a.sc)); a.shield.position.set(0, -.075, .0); a.shield.rotation.set(1.42, 0, .1); a.L.hand.add(a.shield); } else { a.L.hand.remove(a.shield); a.shield = null; } }

// ---------- Gestes ----------
// Chaque geste donne des angles cibles : [torseX, torseY, têteX, têteY, brasG x/z, brasD x/z, jambeG, jambeD, hauteur, outil, bouclier]
const S = Math.sin, sat = x => Math.max(0, Math.min(1, x)), pulse = (t, p, a, b) => { const k = (t % p) / p; return k < a ? sat(k / a) : k < b ? 1 - sat((k - a) / (b - a)) : 0; };
const POSE = {
  idle: (t, a) => [S(t * 1.8) * .02, S(t * .6) * .07, S(t * .9) * .05, S(t * .47 + 1) * .4 * sat(S(t * .31) * 2), .08 + S(t * 1.8) * .05, .2, .05 - S(t * 1.8) * .04, -.2, 0, 0, S(t * 1.8) * .006, a.staff ? 'staff' : ''],
  ready: t => [S(t * 3) * .03, S(t * 1.4) * .16, -.08, 0, -.3 + S(t * 3) * .1, .5, -.3 - S(t * 3) * .1, -.5, 0, 0, Math.abs(S(t * 3)) * .035],
  tired: t => [.36, 0, .42, S(t * .5) * .08, -.35, .1, -.35, -.1, -1.45, -1.35, -.2 + S(t * 1.2) * .006],
  walk: t => [.1, S(t * 9) * .1, -.08, 0, S(t * 9) * .85, .12, -S(t * 9) * .85, -.12, -S(t * 9) * .85, S(t * 9) * .85, Math.abs(S(t * 9)) * .07],
  held: t => [S(t * 5) * .06, S(t * 3) * .1, -.15, S(t * 4) * .2, -2.5 + S(t * 13) * .2, .5, -2.5 - S(t * 13) * .2, -.5, S(t * 11) * .6, -S(t * 11) * .6, 0],
  fish: t => { const k = pulse(t, 4.2, .08, .3); return [.05 - k * .35, S(t * .7) * .08, .1 - k * .3, 0, -.95 - k * .7, -.25, -1.05 - k * .9, .1, 0, 0, k * .05, 'rod']; },
  chop: t => { const k = pulse(t, 1.35, .45, .6), s = 1 - k; return [.38 * s - .22 * k, .25 * k, .1, 0, -2.7 * k - .7 * s, -.35, -2.8 * k - .75 * s, .1, -.15, .15, 0, 'axe']; },
  reap: t => { const k = S(t * 3.4); return [.72, k * .38, -.35, 0, -.9, -.1, -1 + k * .2, k * .6, -.18, .15, -.03, 'sickle']; },
  pick: t => { const k = S(t * 4); return [.5 + k * .06, S(t * 1.1) * .3, -.2, 0, -1.25 + k * .5, -.1, -1.25 - k * .5, .1, 0, 0, -.02]; },
  smith: t => { const k = pulse(t, .9, .5, .66), s = 1 - k; return [.22, 0, .25, 0, -.85, .1, -2.3 * k - .7 * s, 0, 0, 0, 0, 'hammer']; },
  pray: t => [-.1 + S(t * 1.2) * .06, 0, -.38, 0, -2.65 + S(t * 1.2) * .15, .35, -2.65 + S(t * 1.2) * .15, -.35, 0, 0, 0],
  love: t => [S(t * 2.2) * .03, S(t * 1.1) * .22, 0, S(t * 1.1) * .2, -1.2, .55, -1.2, -.55, 0, 0, Math.abs(S(t * 2.2)) * .03],
  row: t => { const k = S(t * 2.6); return [.1 + k * .34, 0, -.1, 0, -1.15 - k * .35, -.1, -1.15 - k * .35, .1, -1.35, -1.35, -.2, 'oar']; },
  sell: t => { const k = Math.max(0, S(t * 2.4)); return [0, S(t * 1.2) * .16, 0, S(t * 1.2) * .25, -.5, .2, -1.2 - k * 1.4, -.3, 0, 0, k * .03]; },
  sing: t => [S(t * 2) * .05, S(t * 1) * .18, -.18, S(t * 2) * .12, -1.05, -.4, -1.1 + S(t * 9) * .14, .3, 0, 0, Math.abs(S(t * 2)) * .02, 'lyre'],
  guard: t => [.08 + S(t * 2.6) * .03, .12, -.02, 0, -1.15, -.15, -.55 + S(t * 2.6) * .1, -.25, -.12, .14, 0, 'sword', 1],
  fight: t => { const k = pulse(t, .62, .4, .62), s = 1 - k; return [.25 * s, .5 * k - .25 * s, 0, 0, -1.25, -.1, -2.75 * k - .9 * s, -.2, -.4, .4, Math.abs(S(t * 10)) * .05, 'sword', 1]; },
  charge: t => [.32, S(t * 13) * .12, -.2, 0, -1.25, -.1, -2.35 + S(t * 13) * .2, -.35, -S(t * 13) * 1.05, S(t * 13) * 1.05, Math.abs(S(t * 13)) * .1, 'sword', 1],
  brace: t => [.24 + S(t * 4) * .03, .28, -.12, 0, -1.5, -.05, -.35 + S(t * 4) * .08, -.35, -.5, .42, -.07, 'sword', 1],
  down: t => [.42, 0, .35, 0, -.5, .3, -.9 + S(t * 2) * .04, -.1, -1.5, .2, -.16, 'sword', 1],
  sneak: t => [.5, S(t * 6) * .08, -.45, 0, -.6 + S(t * 6) * .3, .1, -.6 - S(t * 6) * .3, -.1, -S(t * 6) * .6, S(t * 6) * .6, -.03, 'torch'],
  cheer: t => [-.08, S(t * 3) * .12, -.25, 0, -2.8 + S(t * 11) * .25, .4, -2.8 - S(t * 11) * .25, -.4, 0, 0, Math.abs(S(t * 5.5)) * .16],
  glory: t => [-.12, S(t * 1.5) * .1, -.2, 0, -.4, .3, -2.9 + S(t * 3) * .1, -.15, -.1, .12, Math.abs(S(t * 2)) * .03, 'sword', 1],
  fall: () => [-.4, 0, -.5, 0, -2.2, .9, -2.2, -.9, .3, -.2, -.05],
};
export const WORK = { fjord: 'fish', baies: 'pick', foret: 'chop', foyer: 'love', champ: 'reap', drakkar: 'row', forge: 'smith', autel: 'pray', skald: 'sing', marche: 'sell' };
// Les gestes de combat, joués une seule fois : armer, frapper (à 45 % du temps), revenir en garde.
const G0 = [.08, .12, -.02, 0, -1.15, -.15, -.55, -.25, -.12, .14, 0], ACT = {
  slash: [[0, G0], [.3, [-.2, .6, -.1, -.35, -1.0, -.1, -3.0, -.4, .3, -.35, .05]], [.45, [.48, -.5, .05, .25, -.7, -.4, -.45, .1, -.65, .5, -.05]], [.68, [.44, -.45, 0, .2, -.75, -.4, -.4, .1, -.6, .48, -.05]], [1, G0]],
  sweep: [[0, G0], [.32, [.05, 1.0, 0, -.7, -1.0, -.1, -1.5, -1.25, .15, -.2, 0]], [.46, [.2, -1.0, 0, .65, -.6, -.6, -1.4, .4, -.5, .4, -.03]], [.7, [.18, -.9, 0, .55, -.6, -.6, -1.3, .4, -.5, .4, -.03]], [1, G0]],
  stab: [[0, G0], [.28, [-.12, .7, 0, -.45, -1.1, 0, -.5, -.35, .25, -.3, -.02]], [.44, [.42, -.4, -.2, .25, -.8, -.45, -1.6, 0, -.85, .55, -.09]], [.62, [.36, -.35, -.18, .2, -.8, -.4, -1.5, 0, -.8, .5, -.08]], [1, G0]],
  bash: [[0, G0], [.28, [.3, .6, -.1, -.4, -.6, .1, -.4, -.4, .25, -.4, -.06]], [.44, [.35, -.35, -.2, .2, -1.8, -.2, -.3, -.6, -.75, .5, -.02]], [.65, [.3, -.3, -.15, .2, -1.7, -.2, -.3, -.6, -.7, .45, -.02]], [1, G0]],
  block: [[0, G0], [.16, [-.16, .4, .18, -.2, -1.85, -.1, -.3, -.45, -.4, .35, -.08]], [.55, [-.1, .35, .15, -.15, -1.75, -.1, -.3, -.4, -.35, .3, -.07]], [1, G0]],
  hit: [[0, G0], [.14, [-.6, -.35, -.5, .25, -.6, .8, -.4, -1.0, .35, -.3, -.02]], [.5, [-.3, -.2, -.2, .1, -.8, .4, -.5, -.6, .2, -.15, -.05]], [1, G0]],
  roar: [[0, G0], [.25, [-.22, 0, -.5, 0, -.6, .7, -2.8, -.55, -.15, .15, .03]], [.8, [-.18, .06, -.45, 0, -.55, .75, -2.7, -.6, -.15, .15, .02]], [1, G0]],
};
export function gesture(a, name, u, dt) {
  const K = ACT[name] || ACT.slash; let i = 0; while (i < K.length - 2 && u > K[i + 1][0]) i++; const [u0, p] = K[i], [u1, q] = K[i + 1], e = sat((u - u0) / (u1 - u0)), m = i === 1 && name !== 'roar' ? e * e : e * e * (3 - 2 * e), v = j => p[j] + (q[j] - p[j]) * m, k = 1 - Math.exp(-dt * 42), L = (o, x, w) => o.rotation[x] += (w - o.rotation[x]) * k;
  L(a.torso, 'x', v(0)); L(a.torso, 'y', v(1)); L(a.head, 'x', v(2)); L(a.head, 'y', v(3)); L(a.L, 'x', v(4)); L(a.L, 'z', -v(5)); L(a.R, 'x', v(6)); L(a.R, 'z', -v(7)); L(a.l, 'x', v(8)); L(a.r, 'x', v(9)); a.body.position.y += (v(10) - a.body.position.y) * k; hold(a, 'sword'); shield(a, true);
}
export function animate(a, pose, t, dt) {
  const p = (POSE[pose] || POSE.idle)(t + a.ph, a), k = 1 - Math.exp(-dt * (pose === 'chop' || pose === 'smith' || pose === 'fight' ? 26 : 13)), L = (o, x, v) => o.rotation[x] += (v - o.rotation[x]) * k;
  L(a.torso, 'x', p[0]); L(a.torso, 'y', p[1]); L(a.head, 'x', p[2]); L(a.head, 'y', p[3]); L(a.L, 'x', p[4]); L(a.L, 'z', -p[5]); L(a.R, 'x', p[6]); L(a.R, 'z', -p[7]); L(a.l, 'x', p[8]); L(a.r, 'x', p[9]); a.body.position.y += (p[10] * (p[10] < -.1 ? 1.9 : 1) - a.body.position.y) * k;
  hold(a, p[11] || ''); shield(a, !!p[12]);
}
