// Ce que les pages partagent : télécharger, agrandir une image.
export const $ = (q, d = document) => d.querySelector(q), $$ = (q, d = document) => [...d.querySelectorAll(q)];
export const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const borne = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, doux = (a, b, v) => { v = borne((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const charge = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
for (const b of $$('[data-ouvre]')) b.addEventListener('click', () => document.getElementById(b.dataset.ouvre).showModal());
for (const d of $$('dialog')) d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-ferme]')) d.close(); });
// la bonne version en premier ; un navigateur ne dit pas quelle puce a un Mac, alors les deux restent proposées
{ const s = /Windows/i.test(navigator.userAgent) ? 'windows' : /Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints < 2 ? 'mac' : ''; if (s) for (const a of $$('[data-sys]')) a.classList.toggle('sien', a.dataset.sys.startsWith(s)); }
const G = $('#grande'); if (G) for (const b of $$('[data-grande]')) b.addEventListener('click', () => { const i = $('img', G); i.src = b.dataset.grande; i.alt = $('img', b).alt; G.showModal(); });
