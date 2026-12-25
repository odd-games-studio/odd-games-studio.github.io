// La glace, pour de vrai : quatre pattes qui n'accrochent presque pas. On pousse peu, on freine mal, et le corps tourne quand il veut.
import { borne, vers, angle } from './corps.js';
const PRISE = 2.5, FROTTE = 1.15; // ce que des coussinets peuvent pousser sur la glace, et ce qui l'arrête s'il ne fait rien (m/s²)
export class Piste {
  constructor(c, q, haut, son) { Object.assign(this, { c, q, haut, son, vx: c.vx || 0, vz: c.vz || 0, w: 0, but: null, libre: null, ph: 0, patine: 0, ecart: .4, part: [0, 0, 0, 0], tombe: [0, 0, 0, 0], assis: 0, k: 0, pas: 0 }); }
  get surGlace() { return Math.hypot(this.c.x - this.q.x, this.c.z - this.q.z) < this.q.R - .15; }
  get vit() { return Math.hypot(this.vx, this.vz); }
  // il veut aller là ; `loin` : à quelle distance il s'estime arrivé (il freine tard, exprès)
  vers(x, z, vit, loin = .5) { return new Promise(r => { this.but = { x, z, vit, loin, r, t: 0 }; this.libre = null; }); }
  // il se laisse porter, jusqu'à l'arrêt
  laisse(max = 6) { return new Promise(r => { this.but = null; this.libre = { t: max, r }; }); }
  // une patte s'en va toute seule
  derape(i, f = 1) { this.tombe[i] = f; }
  maj(dt) { const c = this.c, gl = this.surGlace, prise = gl ? PRISE : 13; let ax = 0, az = 0, effort = 0;
    if (this.but) { const b = this.but, X = b.x - c.x, Z = b.z - c.z, d = Math.hypot(X, Z) || 1e-4; b.t += dt; const v = Math.min(b.vit, .25 + d * 1.5), nx = X / d * v - this.vx, nz = Z / d * v - this.vz, n = Math.hypot(nx, nz), a = Math.min(prise, n * 6); if (n > 1e-4) { ax = nx / n * a; az = nz / n * a; } effort = gl ? borne(n / 1.6, 0, 1) : 0;
      const da = angle(Math.atan2(X, Z) - c.a); this.w += borne(da * (gl ? 7 : 60) - this.w * (gl ? 3.2 : 14), gl ? -5.5 : -60, gl ? 5.5 : 60) * dt; if (d < b.loin || b.t > 7) { this.but = null; b.r(); } }
    else { const v = this.vit, f = Math.min(gl ? FROTTE * (this.assis ? .9 : 1) : 8, v / dt); if (v > 1e-4) { ax = -this.vx / v * f; az = -this.vz / v * f; } this.w *= Math.exp(-dt * (gl ? .9 : 9)); const L = this.libre; if (L && ((L.t -= dt) < 0 || v < .10)) { this.libre = null; L.r(); } }
    this.vx += ax * dt; this.vz += az * dt; const ox = c.x, oz = c.z; c.x += this.vx * dt; c.z += this.vz * dt; c.a += this.w * dt; if (this.etaitGlace && !gl && this.vit > 1) this.son.herbe?.(); this.etaitGlace = gl;
    c.vx = (c.x - ox) / dt; c.vz = (c.z - oz) / dt; c.ux = this.vx; c.uz = this.vz; c.vit = vers(c.vit, this.vit, 14, dt); c.y = vers(c.y, this.haut(c.x, c.z), 14, dt); c.repos = 0; c.route = null;
    this.k = vers(this.k, gl ? 1 : 0, 9, dt); this.patine = vers(this.patine, this.but && gl ? .30 + .70 * effort : 0, 7, dt); this.ph += dt * (1.1 + .55 * this.vit + 1.5 * effort) * (this.patine > .02 ? 1 : 0); this.ecart = vers(this.ecart, borne(.35 + .28 * this.vit + .25 * Math.abs(this.w) - .35 * this.patine, .2, 1.2), 6, dt);
    for (let i = 0; i < 4; i++) { this.tombe[i] = Math.max(0, this.tombe[i] - dt * 1.5); this.part[i] = vers(this.part[i], this.tombe[i] > .35 ? 1 : 0, this.tombe[i] > .35 ? 11 : 5, dt); }
    this.pas += dt * (gl ? this.patine * 3.2 : this.vit * 2.6); if (this.pas > 1) { this.pas = 0; this.son.pas(true, false); } }
}
