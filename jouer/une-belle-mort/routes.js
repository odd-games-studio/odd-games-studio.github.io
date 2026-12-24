// Les couloirs de la mer autour du plateau. Chacun est à distance constante du bord : serpent, puis navires, puis îles. Rien ne se croise.
const PI = Math.PI;
export const LANE = { serpent: [1.35, .85], ship: 2.5, isle: 3.6 }; // le serpent se rapproche avec les hivers
export const SHIP = { half: .92, beam: .34, k: .95 };
// Distance d'un point au plateau (négative à l'intérieur).
export const off = (b, x, z) => { const a = Math.abs(x - b.cx) - b.hx, c = Math.abs(z - b.cz) - b.hz; return Math.hypot(Math.max(a, 0), Math.max(c, 0)) + Math.min(Math.max(a, c), 0); };
export const length = (b, o) => 4 * (b.hx + b.hz) + 2 * PI * o;
// Point à la distance o du plateau, après s unités parcourues. Rend [x, z, dx, dz].
export function ring(b, o, s) {
  const L = length(b, o), q = PI / 2 * o, X = 2 * b.hx, Z = 2 * b.hz; s = ((s % L) + L) % L;
  const side = [[X, b.cx - b.hx, b.cz - b.hz - o, 1, 0], [Z, b.cx + b.hx + o, b.cz - b.hz, 0, 1], [X, b.cx + b.hx, b.cz + b.hz + o, -1, 0], [Z, b.cx - b.hx - o, b.cz + b.hz, 0, -1]];
  for (let i = 0; i < 4; i++) { const [l, x, z, dx, dz] = side[i]; if (s < l) return [x + dx * s, z + dz * s, dx, dz]; s -= l; if (s < q) { const a = s / o, c = Math.cos(a), n = Math.sin(a), ex = x + dx * l, ez = z + dz * l, nx = dz, nz = -dx; /* normale vers le large */ const ox = ex - nx * o, oz = ez - nz * o; return [ox + (nx * c + dx * n) * o, oz + (nz * c + dz * n) * o, dx * c - nx * n, dz * c - nz * n]; } s -= q; }
  return ring(b, o, 0);
}
// Les lieux autour du plateau : le marchand à droite, les Légendes à gauche, une île à coloniser à chaque coin, et des rochers.
const ROCKS = [[.06, .8], [.13, .95], [.20, .7], [.31, .6], [.44, .8], [.56, .9], [.63, .7], [.70, .8], [.81, .6], [.94, .75]];
export function sites(e, wide) {
  const M = wide ? { rx: 6.4, rz: 3.7 } : { rx: 3.9, rz: 5.3 }, G = wide ? { rx: 6.2, rz: 3.7 } : { rx: 3.9, rz: 4.7 }, o = LANE.isle, X = 2 * e.hx, Z = 2 * e.hz;
  const market = { x: e.cx + e.hx + o + M.rx, z: e.cz, ...M }, legends = { x: e.cx - e.hx - o - G.rx, z: e.cz, ...G };
  const isles = {}, r = 2.1, c = o + r, q = PI / 2 * c; ['ambre', 'pins', 'guet', 'prairie'].forEach((k, i) => { const s = [X, X + q + Z, X + q + Z + q + X, 2 * (X + q + Z) + q][i] + q / 2, [x, z] = ring(e, c, s); isles[k] = { x, z, r, k }; });
  const N = { rx: 2.5, rz: 2.55 }, nz = e.cz - e.hz - 9.4, nbs = (wide ? [[-5.5, 0], [0, -.35], [5.5, 0]] : [[-2.7, 0], [2.7, 0], [0, -7.6]]).map(([x, z], i) => ({ x: e.cx + x, z: nz + z, ...N, r: 2.5, k: 'voisin', i })); // les trois clans voisins, au nord des îles à coloniser
  const V = wide ? { rx: 7.6, rz: 4.9 } : { rx: 4.2, rz: 6.4 }, village = { x: e.cx, z: e.cz + e.hz + o + .5 + V.rz, ...V };
  const all = [market, legends, village, ...nbs, ...Object.values(isles).map(q => ({ ...q, rx: q.r, rz: q.r }))], rocks = [];
  ROCKS.forEach(([u, r], i) => { const c = o + r + (i % 3) * .5, [x, z] = ring(e, c, u * length(e, c)); if (all.every(q => Math.abs(x - q.x) > q.rx + r + .8 || Math.abs(z - q.z) > q.rz + r + .8)) rocks.push({ x, z, r, k: 'roc' }); });
  return { market, legends, village, isles, nbs, rocks };
}
