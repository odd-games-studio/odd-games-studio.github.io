// La vie d'un chef en un seul plan : la page avance, il vieillit.
import { $, $$, borne, mix, doux, calme } from '../commun.js';
const N = 144, mer = $('#mer'), km = mer.getContext('2d', { alpha: false }), air = $('#air'), ka = air.getContext('2d'), petit = matchMedia('(max-width:760px) and (orientation:portrait)').matches, dir = `../img/mort/${petit ? 'petit' : 'film'}/`, im = Array(N), S = $$('section[data-t]');
let t = 0, but = 0, vue = -1, der = 0, attend = 0;

// ---------- le film : une image sur huit d'abord, puis tout le reste ----------
{ const ordre = [0], vus = new Set(ordre); for (const pas of [8, 4, 2, 1]) for (let i = 0; i < N; i += pas) if (!vus.has(i)) { vus.add(i); ordre.push(i); } if (!vus.has(N - 1)) ordre.push(N - 1); let n = 0; const suite = () => { const i = ordre[n++]; if (i === undefined) return; const q = new Image(); q.onload = () => { im[i] = q; if (Math.abs(i - t * (N - 1)) < 9) vue = -1, reveille(); suite(); }; q.onerror = suite; q.src = dir + String(i).padStart(3, '0') + '.webp'; }; for (let i = 0; i < 6; i++) suite(); }
const proche = i => { for (let d = 0; d < N; d++) { if (im[i - d]) return i - d; if (im[i + d]) return i + d; } return -1; };
const peint = () => { const i = proche(Math.round(borne(t, 0, 1) * (N - 1))); if (i < 0 || i === vue) return; vue = i; const q = im[i], W = mer.width, H = mer.height, e = Math.max(W / q.width, H / q.height), w = q.width * e, h = q.height * e; km.imageSmoothingQuality = 'high'; km.drawImage(q, petit ? (W - w) / 2 : (W - w) * .62, (H - h) * .5, w, h); };
const taille = () => { const d = Math.min(1.5, devicePixelRatio || 1); mer.width = Math.round(mer.clientWidth * d); mer.height = Math.round(mer.clientHeight * d); air.width = Math.round(air.clientWidth / 1.5); air.height = Math.round(air.clientHeight / 1.5); vue = -1; lit(); reveille(); };

// ---------- où en est-on ? chaque section a son moment du film ----------
let P = []; const lit = () => { const h = innerHeight, max = document.documentElement.scrollHeight - h; P = S.map((s, i) => [i ? i === S.length - 1 ? max : borne(s.offsetTop + s.offsetHeight / 2 - h / 2, 0, max) : 0, +s.dataset.t]); const y = scrollY; but = 1; for (let i = 0; i < P.length - 1; i++) if (y < P[i + 1][0]) { const [a, u] = P[i], [b, v] = P[i + 1]; but = u + (v - u) * borne((y - a) / Math.max(1, b - a), 0, 1); break; } };

// ---------- l'âge ----------
const A = $('#age b'), Q = $('#age .qui'), AGES = [[0, 20], [.38, 37], [.40, 38], [.585, 63], [.735, 71]]; let ditA = '';
const age = () => { let d; if (t >= .955) d = L().niv ? 'Légende' : 'Oublié'; else if (t >= .735) d = 'mort'; else { let a = 20; for (let i = 0; i < AGES.length - 1; i++) { const [u, x] = AGES[i], [v, y] = AGES[i + 1]; if (t >= u) a = mix(x, y, borne((t - u) / (v - u), 0, 1)); } d = Math.floor(a) + ' ans'; } if (d !== ditA) A.textContent = ditA = d; };

// ---------- sa vie, avec les vraies règles du jeu ----------
const F = { food: ['Récolte', 'le Nourricier'], wood: ['Bois', 'le Bâtisseur'], kin: ['Famille', 'le Patriarche'], raid: ['Raid', 'le Pilleur'], war: ['Guerre', 'l’Invincible'] };
const VIE = 6, ROM = ['', 'I', 'II', 'III', 'IV', 'V'], marks = Object.fromEntries(Object.keys(F).map(k => [k, 0])); let mort = '', dernier = '';
const total = () => Object.values(marks).reduce((a, b) => a + b, 0), chef = () => { let m = null; for (const k in marks) if (marks[k] && (!m || marks[k] > marks[m] || marks[k] === marks[m] && k === dernier)) m = k; return m; };
const L = () => { const k = chef(), n = k ? marks[k] : 0, vrai = k ? n >= 6 ? 3 : n >= 3 ? 2 : 1 : 0; return { k, n, vrai, niv: k ? vrai + (mort === 'combat' ? 1 : mort === 'mensonge' ? LIE : 0) : 0 }; }, LIE = 2;
const boite = $('#faits'); for (const k in F) { const b = document.createElement('button'); b.type = 'button'; b.className = 'fait'; b.dataset.k = k; b.innerHTML = `<span class="titre">${F[k][0]}</span><span class="points" aria-hidden="true">${'<i></i>'.repeat(VIE)}</span>`; b.onclick = () => { if (total() >= VIE) return; marks[k]++; dernier = k; vie(); }; boite.append(b); }
const vie = () => { const r = VIE - total(), { k } = L(); for (const b of boite.children) { const n = marks[b.dataset.k]; $$('i', b).forEach((q, i) => q.classList.toggle('oui', i < n)); b.setAttribute('aria-disabled', r <= 0); b.classList.toggle('fort', b.dataset.k === k); b.setAttribute('aria-label', `${F[b.dataset.k][0]}, ${n} hiver${n > 1 ? 's' : ''}`); }
  $('#bilan').textContent = k ? `Arne ${F[k][1]}` : ''; $('#refaire').hidden = !k; Q.textContent = k ? `Arne ${F[k][1]}` : 'Arne'; stele(); };
const stele = () => { const { k, niv } = L(), e = $('#stele'); for (const b of $$('[data-mort]')) b.setAttribute('aria-pressed', b.dataset.mort === mort); ditA = ''; age();
  e.innerHTML = !k ? '<span class="titre">Arne</span><p>Personne ne grave de pierre pour rien.</p><p class="note"><a href="#vie">Lui donner une vie</a></p>' : `<span class="titre">Arne ${F[k][1]}</span>` + (mort ? `<span class="niv">${ROM[niv]}</span><p>${mort === 'combat' ? 'Une belle mort.' : mort === 'lit' ? 'Personne n’a rien vu.' : 'Quelqu’un connaît la vérité.'}</p>` : '');
  $('#fin').textContent = !k ? 'Personne ne se souvient d’Arne.' : `On chante encore Arne ${F[k][1]}.`; };
$('#refaire').onclick = () => { for (const k in marks) marks[k] = 0; mort = dernier = ''; vie(); boite.children[0].focus({ preventScroll: true }); }; for (const b of $$('[data-mort]')) b.onclick = () => { mort = b.dataset.mort; stele(); };

// ---------- la neige la nuit, les braises du bûcher ----------
const G = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: .8 + Math.random() * 2, v: .5 + Math.random(), p: Math.random() * 6 }));
const souffle = (dt, h) => { const W = air.width, H = air.height, neige = doux(.5, .6, t) * doux(.76, .7, t), feu = doux(.735, .77, t) * doux(.93, .87, t); ka.clearRect(0, 0, W, H); if (neige + feu < .02) return false; for (const q of G) { const m = feu > neige; q.y += dt * q.v * (m ? -.11 : .06); q.x += dt * .02 * Math.sin(h * .8 + q.p); if (q.y > 1.02) q.y = -.02; if (q.y < -.02) { q.y = 1.02; q.x = Math.random(); } ka.globalAlpha = (m ? feu * (.4 + .6 * Math.abs(Math.sin(h * 3 + q.p))) : neige * .85); ka.fillStyle = m ? '#ffb45a' : '#f4f1e8'; ka.beginPath(); ka.arc(q.x * W, q.y * H, q.r * (m ? .8 : 1), 0, 7); ka.fill(); } ka.globalAlpha = 1; return true; };

const image = q => { attend = 0; if (document.hidden) return; const dt = Math.min(.05, (q - der) / 1000 || .016); der = q; const e = but - t; t = calme || Math.abs(e) < .0004 ? but : t + e * (1 - Math.exp(-dt * 7)); peint(); age(); document.documentElement.style.setProperty('--ombre', (doux(.40, .50, t) * (1 - .6 * doux(.94, 1, t))).toFixed(2)); document.documentElement.classList.toggle('nuit', t > .45); const vit = !calme && souffle(dt, q / 1000); if (t !== but || vit) reveille(); };
const reveille = () => { if (!attend) { attend = 1; requestAnimationFrame(image); } };
addEventListener('scroll', () => { lit(); reveille(); }, { passive: true }); addEventListener('resize', taille); addEventListener('load', taille); document.addEventListener('visibilitychange', () => { der = performance.now(); attend = 0; reveille(); }); vie(); taille(); t = but; window.SAGA = { get t() { return t; }, L, S, get pret() { return im.filter(Boolean).length; } };
