// L'accueil : deux mondes sur une feuille déchirée. Celui qu'on regarde prend de la place et se réveille.
import { $, borne, calme } from './commun.js'; import { Foret, ARRET } from './foret.js';
const P = $('main'), F = new Foret($('.foret'), { hiver: false, devant: true }), mer = $('#mort canvas'), k = mer.getContext('2d', { alpha: false }), NB = 26; let etroit, der = 0, attend = 0, dessin = 0, m = 8, vue = -1, regard = '', vx = .55; const im = [];
F.x = ARRET(1) - 4.6;

// ---------- la déchirure, tirée une fois pour toutes ----------
{ const h = i => { const v = Math.sin(i * 127.1 + 31.7) * 43758.5453; return v - Math.floor(v); }, lisse = t => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return h(i) * (1 - u) + h(i + 1) * u; }, n = 90, trait = (dec, fin) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [t, (lisse(t * 7) - .5) * 3.2 + (lisse(t * 26 + 9) - .5) * 1.1 + (h(i + fin) - .5) * .42 + dec]; });
  const forme = (dec, fin) => { const T = trait(dec, fin); return { large: `polygon(${T.map(([t, d]) => `calc((var(--c) + ${(5 - 10 * t + d).toFixed(2)})*1%) ${(t * 100).toFixed(2)}%`).join(',')},100% 100%,100% 0)`, haut: `polygon(${T.map(([t, d]) => `${(t * 100).toFixed(2)}% ${(51 - 3 * t + d * .7).toFixed(2)}%`).join(',')},100% 100%,0 100%)` }; };
  const mort = forme(0, 1), papier = forme(-.75, 400), pose = () => { etroit = matchMedia('(max-width:820px)').matches; $('#mort').style.clipPath = etroit ? mort.haut : mort.large; $('.papier').style.clipPath = etroit ? papier.haut : papier.large; }; pose(); addEventListener('resize', pose); }

// ---------- la mer : quelques images du film, d'avant en arrière ----------
for (let i = 0; i < NB; i++) setTimeout(() => { const q = new Image(); q.onload = () => { im[i] = q; if (i === 8) { vue = -1; reveille(); } }; q.src = `img/mort/film/${String(i).padStart(3, '0')}.webp`; }, i === 8 ? 0 : 500 + i * 25);
const peint = () => { let i = Math.round(m); if (!im[i]) i = im[vue] ? vue : 8; if (i === vue || !im[i]) return; vue = i; const q = im[i], W = mer.width, H = mer.height, e = Math.max(W / q.width, H / q.height) * (etroit ? 1 : 1.12), w = q.width * e, h = q.height * e; k.imageSmoothingQuality = 'high'; k.drawImage(q, (W - w) * (etroit ? .72 : 1), (H - h) / 2, w, h); };
const taille = () => { const d = Math.min(1.5, devicePixelRatio || 1), b = $('.foret'), H = b.clientHeight, W = b.clientWidth; mer.width = Math.round(mer.clientWidth * d); mer.height = Math.round(mer.clientHeight * d); vue = -1; F.taille(etroit ? H / 6.6 : H / 7.7, etroit ? W * .36 : W * .17); reveille(); };

// ---------- on regarde un côté ----------
const vers = q => { if (etroit) q = ''; if (q === regard) return; regard = q; P.classList.toggle('a', q === 'a'); P.classList.toggle('b', q === 'b'); reveille(); };
if (matchMedia('(hover:hover)').matches) { $('#hiver').addEventListener('pointerenter', () => vers('a')); $('#mort').addEventListener('pointerenter', () => vers('b')); document.documentElement.addEventListener('pointerleave', () => vers('')); }
P.addEventListener('focusin', e => vers(e.target.closest('#hiver') ? 'a' : 'b')); P.addEventListener('focusout', e => { if (!P.contains(e.relatedTarget)) vers(''); });

const image = t => { attend = 0; if (document.hidden) return; const dt = Math.min(.05, (t - der) / 1000 || .016); der = t; vx += ((regard === 'a' ? 1.15 : regard === 'b' ? .3 : .7) - vx) * (1 - Math.exp(-dt * 3)); const fin = ARRET(6), x = calme ? F.x : Math.min(fin, F.x + vx * dt); F.assis = x >= fin ? 2.1 : 0; F.avance(dt, x); F.place(); F.dessine(); if (!calme) { const but = regard === 'b' ? NB - 1 : 8; m += (but - m) * (1 - Math.exp(-dt * .9)); } peint(); if (!calme || F.sale) { F.sale = false; reveille(); } };
const reveille = () => { if (!attend) { attend = 1; requestAnimationFrame(image); } };
addEventListener('resize', taille); document.addEventListener('visibilitychange', () => { der = performance.now(); attend = 0; reveille(); }); taille(); if (calme) for (const d of [400, 1200, 3000]) setTimeout(() => { F.sale = true; reveille(); }, d); window.ACCUEIL = { F, vers, get m() { return m; } };
