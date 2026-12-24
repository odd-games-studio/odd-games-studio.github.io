// Le squelette : des pieds qui restent plantés, des membres qui atteignent leur but, des tissus qui glissent sur le corps.
import * as T from 'three'; import { V, mix, noise } from './outils.js'; import { vent, rafale } from './tissu.js';
export const borne = (x, a, b) => Math.max(a, Math.min(b, x)), vers = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt)), angle = a => Math.atan2(Math.sin(a), Math.cos(a));
const _x = V(0, 0, 0), _y = V(0, 0, 0), _z = V(0, 0, 0), _m = new T.Matrix4(), _d = V(0, 0, 0);
// pose un os (dessiné vers le bas) de A vers B, `cote` = sa droite
export const os = (g, A, B, cote) => { _y.copy(A).sub(B).normalize(); _z.crossVectors(cote, _y).normalize(); _x.crossVectors(_y, _z); g.position.copy(A); g.quaternion.setFromRotationMatrix(_m.makeBasis(_x, _y, _z)); };
// genou ou coude : où plier pour que le bout arrive en C ; C est ramené à portée
export const plie = (A, C, l1, l2, pole, out) => { _d.copy(C).sub(A); const L = _d.length() || 1e-5, d = borne(L, Math.abs(l1 - l2) + .02, l1 + l2 - .002); _d.divideScalar(L); C.copy(A).addScaledVector(_d, d); const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)); _x.copy(pole).addScaledVector(_d, -pole.dot(_d)).normalize(); return out.copy(A).addScaledVector(_d, a).addScaledVector(_x, h); };

// Les pas : chaque pied est planté dans le monde ; il ne bouge que quand il se lève.
export class Pas {
  constructor(pieds) { this.p = pieds.map(q => ({ ...q, w: V(0, 0, 0), de: V(0, 0, 0), a: 0, a0: 0, sw: 0, t: 0, l: 0, l0: 0, neuf: true })); this.ph = 0; }
  maj(dt, c, o) { const v = Math.hypot(c.vx, c.vz), va = v > .22, Tt = o.foulee / Math.max(v, .05), sa = Math.sin(c.a), ca = Math.cos(c.a); if (va) this.ph = (this.ph + dt / Tt) % 1; let enAir = 0; for (const q of this.p) if (q.sw === 2) enAir++;
    this.p.forEach((q, i) => { const large = o.large ?? 1, qx = q.x * large, qz = q.z + (va ? o.recul || 0 : 0), nx = c.x + ca * qx + sa * qz, nz = c.z - sa * qx + ca * qz, duty = q.duty ?? o.duty, H = (q.lift ?? 1) * o.lift; const D = Math.hypot(q.w.x - nx, q.w.z - nz);
      if (q.neuf || D > 1.8) { q.w.set(nx, 0, nz); q.a = c.a; q.sw = 0; q.l = 0; q.neuf = false; }
      const p = (this.ph + o.decal[i]) % 1, lever = s => { q.sw = s; q.de.copy(q.w); q.a0 = q.a; q.l0 = q.l; q.t = 0; q.p0 = Math.max(p, duty); };
      if (va && p >= duty) { if (q.sw !== 1) lever(1); q.t = borne((p - q.p0) / Math.max(.08, 1 - q.p0), 0, 1); const k = (1 - p) * Tt + duty * Tt * .5, u = q.t * q.t * (3 - 2 * q.t); q.w.x = mix(q.de.x, nx + c.vx * k, u); q.w.z = mix(q.de.z, nz + c.vz * k, u); q.a = q.a0 + angle(c.a - q.a0) * u; q.l = q.l0 * (1 - q.t) + H * Math.sin(Math.PI * Math.pow(q.t, .85)); }
      else if (q.sw === 1 && va) { q.sw = 0; q.l = 0; }
      else { if (q.sw === 1) lever(2); if (!q.sw && !va && enAir < (this.p.length > 3 ? 2 : 1) && (D > .055 || Math.abs(angle(c.a - q.a)) > .3)) { lever(2); enAir++; }
        if (q.sw === 2) { q.t = Math.min(1, q.t + dt / .24); const u = q.t * q.t * (3 - 2 * q.t); q.w.x = mix(q.de.x, nx, u); q.w.z = mix(q.de.z, nz, u); q.a = q.a0 + angle(c.a - q.a0) * u; q.l = q.l0 * (1 - q.t) + H * .55 * Math.sin(Math.PI * q.t); if (q.t >= 1) { q.sw = 0; q.l = 0; } }
        else if (D > o.portee) { const f = o.portee / D; q.w.x = nx + (q.w.x - nx) * f; q.w.z = nz + (q.w.z - nz) * f; } }
      q.w.y = o.haut(q.w.x, q.w.z) + q.l; }); }
}

// Un vêtement : une nappe dont chaque point suit le corps avec retard, prend le vent, et glisse sur les membres sans jamais les traverser.
export class Drape {
  // forme(a, t) : point au repos (repère du buste) ; raide(p, t) : 0 souple, 1 cousu
  constructor({ na, nh, a0 = 0, a1 = Math.PI * 2, forme, raide = () => 0, souple = 60, air = 2.2, marge = .02, mat }) { const tour = a1 - a0 > 6.28; Object.assign(this, { na, nh, tour, air, marge }); const n = this.n = na * nh, R = this.R = new Float32Array(n * 3), K = this.K = new Float32Array(n), W = this.W = new Float32Array(n), I = []; this.poses = {}; this.a0 = a0; this.a1 = a1; this.forme = forme; this.X = new Float32Array(n * 3); this.Vv = new Float32Array(n * 3); this.neuf = true;
    for (let i = 0; i < na; i++) for (let j = 0; j < nh; j++) { const t = j / (nh - 1), a = mix(a0, a1, i / (tour ? na : na - 1)), p = forme(a, t), k = i * nh + j, r = raide(p, t); R.set([p.x, p.y, p.z], k * 3); W[k] = Math.pow(t, 1.25) * (1 - r); K[k] = mix(1500, souple, Math.pow(t, .55) * (1 - r)); if (j && (i || tour)) { const g = ((i || na) - 1) * nh + j; I.push(g - 1, g, k - 1, k - 1, g, k); } }
    const g = this.g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute('color', new T.BufferAttribute(R.slice(), 3)); g.setIndex(I); this.mesh = new T.Mesh(g, mat); this.mesh.frustumCulled = false; this.t = Math.random() * 9; }
  // une autre forme de repos (assis, à genoux) : f(a, t, p) rend le point voulu ; k dit combien elle compte
  pose(nom, f) { const { na, nh, a0, a1, tour } = this, R = new Float32Array(this.n * 3); for (let i = 0; i < na; i++) for (let j = 0; j < nh; j++) { const t = j / (nh - 1), a = mix(a0, a1, i / (tour ? na : na - 1)), p = this.forme(a, t), q = f(Math.atan2(p.x, p.z), t, p); R.set([q.x, q.y, q.z], (i * nh + j) * 3); } this.poses[nom] = { R, k: 0 }; return this; }
  repos() { this.R0 ||= this.R; let on = 0; for (const n in this.poses) if (this.poses[n].k > .001) on = 1; if (!on) { this.R = this.R0; return; } this.Rm ||= new Float32Array(this.n * 3); this.Rm.set(this.R0); for (const n in this.poses) { const { R, k } = this.poses[n]; if (k > .001) for (let q = 0; q < R.length; q++) this.Rm[q] += (R[q] - this.Rm[q]) * k; } this.R = this.Rm; }
  // M : repère du buste vers le monde ; inv : monde vers le personnage ; caps : membres [A, B, ra, rb] dans le monde
  avance(dt, M, inv, caps, sol, dehors) { this.t += dt; this.repos(); const { n, R, X, Vv, K, W, marge } = this, e = M.elements, f = rafale(this.t), wx = vent.dir.x * f, wy = vent.dir.y * f, wz = vent.dir.z * f, N = Math.min(3, Math.max(1, Math.ceil(dt / .017))), h = Math.min(dt, .05) / N; const cx = e[12], cz = e[14]; if (this.cx !== undefined && Math.hypot(cx - this.cx, cz - this.cz) > .8) this.neuf = true; this.cx = cx; this.cz = cz;
    for (let s = 0; s < N; s++) for (let k = 0, q = 0; k < n; k++, q += 3) { const rx = R[q], ry = R[q + 1], rz = R[q + 2], tx = e[0] * rx + e[4] * ry + e[8] * rz + e[12], ty = e[1] * rx + e[5] * ry + e[9] * rz + e[13], tz = e[2] * rx + e[6] * ry + e[10] * rz + e[14]; if (this.neuf) { X[q] = tx; X[q + 1] = ty; X[q + 2] = tz; Vv[q] = Vv[q + 1] = Vv[q + 2] = 0; }
        const kk = K[k], w = W[k], c = 1.25 * Math.sqrt(kk); let x = X[q], y = X[q + 1], z = X[q + 2], vx = Vv[q], vy = Vv[q + 1], vz = Vv[q + 2]; const on = w > .02 ? noise(rx * 3 + this.t * 2.6, ry * 4 - this.t * 1.7, rz * 3) : 0, vg = this.air * w * (1 + .9 * on);
        vx += h * (kk * (tx - x) + (wx - vx) * vg); vy += h * (kk * (ty - y) + (wy - vy) * vg * .4 + on * w * f * .7); vz += h * (kk * (tz - z) + (wz - vz) * vg); const am = Math.exp(-c * h); vx *= am; vy *= am; vz *= am; x += vx * h; y += vy * h; z += vz * h;
        // vers le dehors, depuis l'axe du corps
        let ox = tx - (e[4] * ry + e[12]), oz = tz - (e[6] * ry + e[14]); const ol = Math.hypot(ox, oz) || 1; ox /= ol; oz /= ol;
        for (const [A, B, ra, rb] of caps) { const bx = B.x - A.x, by = B.y - A.y, bz = B.z - A.z, u = Math.max(0, Math.min(1, ((x - A.x) * bx + (y - A.y) * by + (z - A.z) * bz) / (bx * bx + by * by + bz * bz))), r = ra + (rb - ra) * u + marge; let dx = x - A.x - bx * u, dy = y - A.y - by * u, dz = z - A.z - bz * u; const d2 = dx * dx + dy * dy + dz * dz; if (d2 >= r * r) continue; const d = Math.sqrt(d2), of = dx * ox + dz * oz; if (of < r * .35) { const m = r * .35 - of + .25 * (r - d); dx += ox * m; dz += oz * m; } const l = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-5, F = r / l; x = A.x + bx * u + dx * F; y = A.y + by * u + dy * F; z = A.z + bz * u + dz * F; const vn = (vx * dx + vy * dy + vz * dz) / l; if (vn < 0) { vx -= vn * dx / l; vy -= vn * dy / l; vz -= vn * dz / l; } }
        if (y < sol + .012) { const p = sol + .012 - y; y = sol + .012 + .004 * (k % 3); x += ox * p * .5; z += oz * p * .5; vy = 0; vx *= .6; vz *= .6; }
        X[q] = x; X[q + 1] = y; X[q + 2] = z; Vv[q] = vx; Vv[q + 1] = vy; Vv[q + 2] = vz; if (s === N - 1 && k === n - 1) this.neuf = false; }
    const A = this.g.attributes.position.array, i = inv.elements; for (let q = 0; q < n * 3; q += 3) { const x = X[q], y = X[q + 1], z = X[q + 2]; A[q] = i[0] * x + i[4] * y + i[8] * z + i[12]; A[q + 1] = i[1] * x + i[5] * y + i[9] * z + i[13]; A[q + 2] = i[2] * x + i[6] * y + i[10] * z + i[14]; } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); }
}
