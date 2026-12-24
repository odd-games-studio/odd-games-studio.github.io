// Tissu simulé : une grille de points reliés, tenue par un bord, poussée par le vent et son propre poids.
import * as T from 'three';
import { mix, noise } from './outils.js';

// Le vent du monde : une direction, une force moyenne, et des rafales qui vont et viennent.
export const vent = { dir: new T.Vector3(-1, .04, .22).normalize(), force: 3.4 };
export const rafale = t => vent.force * Math.max(.12, .75 + .75 * noise(t * .55, 3.3) + .25 * noise(t * 1.9, 8.1));

export class Tissu {
  // accroche(j) : position du bord tenu, j de 0 à 1 ; obstacle(p) : repousse un point hors du corps
  constructor({ n = 18, m = 5, long = .7, accroche, sens, mat, obstacle, lest = 1 }) {
    Object.assign(this, { n, m, accroche, obstacle, lest, t: 0, reste: 0, vit: new T.Vector3() }); // vit : déplacement de celui qui le porte
    this.P = []; this.O = []; this.L = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const p = accroche(j / (m - 1)).clone().addScaledVector(sens, long * i / (n - 1)); this.P.push(p); this.O.push(p.clone()); }
    const lien = (a, b, k) => this.L.push([a, b, this.P[a].distanceTo(this.P[b]), k]), id = (i, j) => i * m + j;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      if (i + 1 < n) lien(id(i, j), id(i + 1, j), 1);
      if (j + 1 < m) lien(id(i, j), id(i, j + 1), 1);
      if (i + 1 < n && j + 1 < m) { lien(id(i, j), id(i + 1, j + 1), .5); lien(id(i + 1, j), id(i, j + 1), .5); }
      if (i + 2 < n) lien(id(i, j), id(i + 2, j), .12);
      if (j + 2 < m) lien(id(i, j), id(i, j + 2), .5);
    }
    // maillage plus fin que la simulation, pour des bords bien ronds
    this.a = (n - 1) * 4 + 1; this.b = (m - 1) * 2 + 1;
    const g = this.g = new T.BufferGeometry(), uv = [], I = [];
    for (let i = 0; i < this.a; i++) for (let j = 0; j < this.b; j++) { uv.push(i / (this.a - 1), j / (this.b - 1), 0); if (i && j) { const q = i * this.b + j; I.push(q, q - 1, q - this.b, q - 1, q - this.b - 1, q - this.b); } }
    g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(this.a * this.b * 3), 3)); g.setAttribute('color', new T.Float32BufferAttribute(uv, 3)); g.setIndex(I);
    this.mesh = new T.Mesh(g, mat); this.mesh.frustumCulled = false; this.maj();
  }
  avance(dt) { this.reste = Math.min(this.reste + dt, .1); while (this.reste >= 1 / 120) { this.pas(1 / 120); this.reste -= 1 / 120; } this.maj(); }
  pas(h) {
    const { n, m, P, O } = this, q = this.mesh.parent ? this.mesh.parent.getWorldQuaternion(new T.Quaternion()).invert() : new T.Quaternion();
    this.t += h; const f = rafale(this.t), W = vent.dir.clone().multiplyScalar(f).sub(this.vit).applyQuaternion(q), a = new T.Vector3(), b = new T.Vector3(), N = new T.Vector3(), v = new T.Vector3(), w = new T.Vector3();
    for (let i = 1; i < n; i++) for (let j = 0; j < m; j++) {
      const k = i * m + j, p = P[k], o = O[k];
      a.copy(P[Math.min(i + 1, n - 1) * m + j]).sub(P[(i - 1) * m + j]); b.copy(P[i * m + Math.min(j + 1, m - 1)]).sub(P[i * m + Math.max(j - 1, 0)]); N.crossVectors(a, b).normalize();
      v.copy(p).sub(o); // tourbillons qui voyagent le long du tissu
      w.copy(W); const s = this.t * 2.2; w.x += f * .45 * noise(p.x * 3 + s, p.y * 3, 1); w.y += f * .40 * noise(p.x * 3 + s, p.y * 3, 5); w.z += f * .55 * noise(p.x * 3 + s, p.y * 3, 9); w.addScaledVector(v, -1 / h);
      const c = w.dot(N) * 3.4; o.copy(p); p.addScaledVector(v, .992); p.addScaledVector(N, c * h * h * this.lest); p.addScaledVector(w, .9 * h * h); p.y -= 9.8 * h * h;
    }
    for (let it = 0; it < 10; it++) {
      for (const [x, y, l, k] of this.L) { a.copy(P[y]).sub(P[x]); const d = a.length() || 1e-6, e = (d - l) / d * k, fx = x < m, fy = y < m; if (fx && fy) continue; if (fx) P[y].addScaledVector(a, -e); else if (fy) P[x].addScaledVector(a, e); else { P[x].addScaledVector(a, e * .5); P[y].addScaledVector(a, -e * .5); } }
      if (this.obstacle) for (let k = m; k < P.length; k++) this.obstacle(P[k]);
    }
  }
  maj() {
    const { n, m, a, b, P } = this, A = this.g.attributes.position.array; let u = 0;
    const cr = (p0, p1, p2, p3, t) => .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t), at = (i, j) => P[Math.max(0, Math.min(n - 1, i)) * m + j];
    for (let i = 0; i < a; i++) { const I = Math.min(n - 2, i >> 2), t = i / 4 - I; for (let j = 0; j < b; j++) { const J = Math.min(m - 2, j >> 1), s = j / 2 - J; for (const k of ['x', 'y', 'z']) A[u++] = mix(cr(at(I - 1, J)[k], at(I, J)[k], at(I + 1, J)[k], at(I + 2, J)[k], t), cr(at(I - 1, J + 1)[k], at(I, J + 1)[k], at(I + 1, J + 1)[k], at(I + 2, J + 1)[k], t), s); } }
    this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals();
  }
}
