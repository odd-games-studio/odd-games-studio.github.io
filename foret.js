// La forêt : une longue fresque peinte par le moteur du jeu, en automne et en hiver, et ceux qui la traversent.
import { borne, mix, doux, charge } from './commun.js';
const IMG = new URL('./img/hiver/', import.meta.url).href, SOL = 1.72; // hauteur du sentier au-dessus du bas de l'écran, en mètres
export const ARRET = k => 4 + 12.5 * k; const A = ARRET;
// nom, nombre de morceaux, largeur, premier bord gauche, bas, hauteur (en mètres), part du mouvement
const PLANS = [['l', 5, 10, -15, -.6, 6.8, .20], ['m', 9, 8, -14, -.6, 6.6, .48], ['p', 18, 6, -12, -1.9, 8.2, 1]];
const FEUILLES = { marche: ['v-marche', 24, 6], repos: ['v-repos', 16, 4], assis: ['v-assis', 16, 4], cmarche: ['c-marche', 24, 6], cattend: ['c-attend', 16, 4], cassis: ['c-assis', 16, 4], ccouche: ['c-couche', 12, 4], feu: ['feu', 12, 4], vol: ['corbeau-vol', 8, 4], cerf: ['cerf', 16, 4] };
const FOULEE = 1.19375, FOULEE_C = 1.12846; // mètres parcourus pendant une boucle de marche

export class Foret {
  constructor(boite, { hiver = true, betes = true, devant = true } = {}) {
    Object.assign(this, { boite, avecHiver: hiver, betes, x: A(0), v: 0, front: -99, off: 300, M: 100, pv: 0, pc: 0, ic: 0, pose: 'repos', t: 0, chien: { x: A(1) + .95, suit: false, sens: 1, v: 0, assis: 0 }, sens: 1, vol: null, tete: 0 });
    this.saisons = (hiver ? ['a', 'h'] : ['a']).map(s => { const g = document.createElement('div'); g.className = 'saison ' + (s === 'a' ? 'automne' : 'neige'); boite.append(g); const mont = document.createElement('img'); mont.className = 'mont'; mont.alt = ''; mont.src = `${IMG}f${s}.webp`; g.append(mont);
      const plans = PLANS.map(([n, nb, w, x0, bas, h, part]) => { const d = document.createElement('div'); d.className = 'plan'; g.append(d); const im = Array.from({ length: nb }, (_, i) => { const e = document.createElement('img'); e.alt = ''; e.decoding = 'async'; Object.assign(e.style, { left: `calc(var(--m)*${x0 + i * w})`, width: `calc(var(--m)*${w} + .6px)`, height: `calc(var(--m)*${h})`, bottom: `calc(var(--m)*${SOL + bas})` }); e.dataset.s = `${IMG}${n}${s}${i}.webp`; d.append(e); return { e, a: x0 + i * w, b: x0 + i * w + w, vu: false }; }); return { d, im, part }; }); return { g, mont, plans, s }; });
    this.c = document.createElement('canvas'); this.c.className = 'eux'; boite.append(this.c); this.k = this.c.getContext('2d');
    if (devant) { this.av = document.createElement('div'); this.av.className = 'plan devant'; boite.append(this.av); [-7, -2.6, 3.4, 9, 13.2, 19, 24.6, 29, 35.8, 41, 47.5, 52, 58.7, 64, 70.2, 76, 82.4, 87, 93.5, 99, 104.8, 110].forEach((x, i) => { const e = document.createElement('img'); e.alt = ''; e.src = `${IMG}d${i * 7 % 4}.webp`; Object.assign(e.style, { left: `calc(var(--m)*${x})`, width: 'calc(var(--m)*4.1)', bottom: `calc(var(--m)*${-.62 - (i % 3) * .16})` }); this.av.append(e); }); }
    this.f = {}; for (const [k, [n, nb, col]] of Object.entries(FEUILLES)) if (betes || !['vol', 'cerf'].includes(k)) charge(`${IMG}${n}.webp`).then(i => { if (i) { this.f[k] = { i, nb, col, w: i.width / col, h: i.height / Math.ceil(nb / col) }; this.sale = true; } });
    if (betes) charge(`${IMG}corbeau.webp`).then(i => { this.corbeau = i; this.sale = true; });
  }
  taille(M, off) { const w = this.boite.clientWidth, d = Math.min(2, devicePixelRatio || 1); Object.assign(this, { M, off, W: w }); this.boite.style.setProperty('--m', M + 'px'); this.d = d; this.hc = Math.round(M * (SOL + 4.6)); this.c.width = Math.round(w * d); this.c.height = Math.round(this.hc * d); this.c.style.height = this.hc + 'px'; this.place(true); if (!this.leve) { this.leve = true; const q = this.saisons[0].plans.flatMap(P => P.im.filter(i => i.vu).map(i => i.e)).concat(this.saisons[0].mont), pret = () => { this.boite.classList.add('pret'); this.sale = true; }; Promise.race([Promise.all(q.map(e => e.decode().catch(() => 0))), new Promise(r => setTimeout(r, 6000))]).then(pret); } }
  // les images arrivent un peu avant d'être visibles ; l'hiver, seulement quand il approche
  voit(P, a, b) { for (const q of P.im) if (!q.vu && q.b > a && q.a < b) { q.vu = true; q.e.src = q.e.dataset.s; } }
  place(force) { const { M, off, W } = this, vueX = this.x; if (!force && this.x_ === vueX) return; this.x_ = vueX;
    for (const { mont, plans, s } of this.saisons) { mont.style.transform = `translate3d(${W * .5 - 15 * M - (vueX - A(0)) * .05 * M}px,0,0)`; for (const P of plans) { const x = vueX * P.part; P.d.style.transform = `translate3d(${off - x * M}px,0,0)`; if (s === 'a' || this.neigeVue || force === 'tout') { const a = x - off / M, l = W / M, m = P.part * 7 + 1; this.voit(P, a - m, a + l + m); } } }
    if (this.av) this.av.style.transform = `translate3d(${off - vueX * 1.22 * M}px,0,0)`; }
  // un pas de temps : dx est ce que la page demande d'avancer
  avance(dt, x) { const c = this.chien, d = x - this.x; this.x = x; this.t += dt; const v = dt > 0 ? d / dt : 0; this.v = mix(this.v, v, 1 - Math.exp(-dt * 12)); const va = Math.abs(d) > 1e-5;
    if (va) { this.sens = d > 0 ? 1 : -1; this.arret = 0; this.pose = 'marche'; this.pv = (this.pv + borne(Math.abs(d), 0, 2.6 * dt) / FOULEE) % 1; }
    else { this.arret = (this.arret || 0) + dt; if (this.pose === 'marche') { const p = this.pv, but = p < .5 ? .5 : 1; this.pv = Math.min(but, p + dt * 1.05); if (this.pv >= but) { this.pv %= 1; this.pose = 'repos'; this.tp = 0; } } else this.pose = this.assis && this.arret > .9 ? 'assis' : 'repos'; }
    if (!c.suit && this.x > A(1) - .55) { c.suit = true; c.t0 = this.t; }
    if (c.suit) { const but = this.assis && !va ? this.x + this.assis : this.x + (this.sens > 0 ? 1.18 : -1.0), e = but - c.x, w = Math.sign(e) * Math.min(Math.abs(e) * 3.4, Math.max(2.4, Math.abs(this.v) * 1.25)); if (Math.abs(e) > .06 || Math.abs(this.v) > .3) { const q = w * dt; c.x += q; if (Math.abs(q) > 1e-4) { if (Math.abs(w) > .12) c.sens = q > 0 ? 1 : -1; this.pc = (this.pc + borne(Math.abs(q), 0, 3.4 * dt) / FOULEE_C) % 1; } c.fixe = 0; } else { c.fixe = (c.fixe || 0) + dt; if (this.assis && !va) c.sens = -1; } }
    // le corbeau s'envole quand on approche ; le cerf lève la tête
    if (this.betes) { if (!this.vol && this.x > A(0) + 1.1) this.vol = { t: 0 }; if (this.vol && this.vol.t < 5) this.vol.t += dt; const pres = Math.abs(this.x - A(4)) < 4.2 ? 1 : 0; this.tete = borne(this.tete + (pres ? dt * .9 : -dt * .9), 0, 1); } }
  img(f, i, x, y, m, sens = 1) { const { k, M, d } = this, w = f.w / m * M, h = f.h / m * M; k.save(); k.translate(x * d, y * d); k.scale(sens * d, d); k.drawImage(f.i, (i % f.col) * f.w, Math.floor(i / f.col) * f.h, f.w, f.h, -w / 2, -h, w, h); k.restore(); }
  // x en mètres, h en mètres au-dessus du sentier : le bas de l'image
  dessine() { const { k, M, d, f, off, x, chien: c, t } = this; k.clearRect(0, 0, this.c.width, this.c.height); const X = q => off + (q - x) * M, Y = q => this.hc - (SOL + q) * M, bat = Math.floor(t * 9), vu = q => X(q) > -3 * M && X(q) < this.W + 3 * M;
    if (f.cerf && vu(A(4) + 4.7)) this.img(f.cerf, Math.round(this.tete * 15), X(A(4) + 4.7), Y(.62 - .22), 178);
    if (f.feu) for (const [q, h, m] of [[A(3) + 1, .07, 138], [A(5) + 1.3, .70, 176], [A(6) + 1, .07, 142]]) if (vu(q)) this.img(f.feu, bat % 12, X(q), Y(h), m);
    if (this.betes && this.corbeau) { const x0 = A(0) - 2.62, y0 = 2.22; if (!this.vol) { if (vu(x0)) { const i = this.corbeau; this.img({ i, w: i.width, h: i.height, col: 1 }, 0, X(x0), Y(y0), 170); } } else if (this.vol.t < 5 && f.vol) { const q = this.vol.t; this.img(f.vol, Math.floor(q * 13) % 8, X(x0 + q * 2.1 + q * q * .5), Y(y0 + q * 1.15), 170); } }
    if (f.cattend && !c.suit) { if (vu(c.x)) this.img(f.cattend, Math.floor(t * 10) % 16, X(c.x), Y(-.29), 170); }
    else if (f.cmarche && f.cassis) { const long = c.fixe > 1.1; if (long && this.pose === 'assis' && f.ccouche) this.img(f.ccouche, Math.floor(t * 5) % 12, X(c.x + .3), Y(-.29), 170); else if (long) this.img(f.cassis, Math.floor(t * 8) % 16, X(c.x), Y(-.29), 170, c.sens); else this.img(f.cmarche, Math.floor(this.pc * 24) % 24, X(c.x), Y(-.29), 170, c.sens); }
    if (f.marche && f.repos && f.assis) { if (this.pose === 'marche') this.img(f.marche, Math.floor(this.pv * 24) % 24, X(x) - .18 * M * this.sens, Y(-.25), 170, this.sens); else { const q = f[this.pose], i = Math.floor(t * (this.pose === 'assis' ? 7 : 9)) % 30, n = i < 16 ? i : 30 - i; this.img(q, n, X(x) - .18 * M * this.sens, Y(-.25), 170, this.sens); } } }
}
