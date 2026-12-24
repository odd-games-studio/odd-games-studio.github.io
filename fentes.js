'use strict'; // Ouvrir une fente, c'est agrandir son image depuis sa place exacte jusqu'à tout l'écran.
const $$ = (q, r = document) => [...r.querySelectorAll(q)], accueil = document.querySelector('.accueil'), fentes = $$('a.fente'), racine = new URL(document.baseURI), teinte = document.querySelector('meta[name=theme-color]'), papier = '#f6f5f1', calme = matchMedia('(prefers-reduced-motion:reduce)');
let ici = document.querySelector('.monde.ouvert'), anims = [], pousse = false, clavier = false; addEventListener('keydown', () => { clavier = true; }, true); addEventListener('pointerdown', () => { clavier = false; }, true);
const fenteDe = m => fentes.find(f => f.dataset.jeu === m.id), survole = f => fentes.forEach(q => q.classList.toggle('la', q === f));
for (const m of $$('.monde')) m.querySelector('img').decode().catch(() => {}); // les images sont prêtes avant qu'on ouvre
for (const f of fentes) { f.addEventListener('pointerenter', e => { document.getElementById(f.dataset.jeu).querySelector('img').decode().catch(() => {}); if (e.pointerType !== 'touch') survole(f); }); f.addEventListener('focus', () => { if (clavier) survole(f); }); f.addEventListener('blur', () => survole(null)); }
document.querySelector('.fentes').addEventListener('pointerleave', () => { if (!ici) survole(null); });

function mouvement(m, ouvre) { // la même image, de la fente à l'écran
  anims.forEach(a => a.cancel()); anims = []; const f = fenteDe(m), t = f.querySelector('.trou').getBoundingClientRect(), a = f.querySelector('img').getBoundingClientRect(), im = m.querySelector('img'), b = im.getBoundingClientRect(), s = a.width / b.width, W = innerWidth, H = innerHeight;
  const o = { duration: calme.matches ? 1 : 900, easing: 'cubic-bezier(.65,0,.15,1)', fill: 'both', direction: ouvre ? 'normal' : 'reverse' }; if (!ouvre) o.easing = 'cubic-bezier(.85,0,.35,1)';
  anims = [m.animate({ clipPath: [`inset(${t.top}px ${W - t.right}px ${H - t.bottom}px ${t.left}px)`, 'inset(0px 0px 0px 0px)'] }, o), im.animate({ transform: [`translate(${a.left - b.left}px,${a.top - b.top}px) scale(${s})`, 'none'] }, o)]; const moi = anims; return Promise.all(anims.map(q => q.finished)).then(() => { if (moi === anims) { anims.forEach(q => q.cancel()); anims = []; return true; } }, () => false); }

async function va(id, anime = true) { const m = id ? document.getElementById(id) : null; if (m === ici) return; const avant = ici; ici = m; document.title = m ? m.getAttribute('aria-label') : document.body.dataset.studio; teinte.content = m ? getComputedStyle(m).getPropertyValue('--fond').trim() : papier; accueil.inert = !!m;
  if (avant) { avant.inert = true; avant.querySelector('details').open = false; if (m) avant.classList.remove('ouvert', 'arrive'); }
  if (m) { m.inert = false; m.classList.add('ouvert', 'arrive'); if (anime) { if (!await mouvement(m, true)) return; } m.classList.remove('arrive'); if (clavier) m.querySelector('.jouer').focus({ preventScroll: true }); }
  else { avant.classList.add('arrive'); survole(null); if (clavier) fenteDe(avant).focus({ preventScroll: true }); if (anime && !await mouvement(avant, false)) return; if (ici !== avant) avant.classList.remove('ouvert', 'arrive'); } }

const simple = e => !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button), local = location.protocol !== 'file:';
const ferme = () => { if (!ici) return; if (pousse) history.back(); else { if (local) history.pushState(null, '', racine); va(null); } };
for (const f of fentes) f.addEventListener('click', e => { if (!simple(e)) return; e.preventDefault(); if (ici) return; if (local) { history.pushState({ jeu: f.dataset.jeu }, '', new URL(f.dataset.jeu + '/', racine)); pousse = true; } va(f.dataset.jeu); });
for (const r of $$('.retour')) r.addEventListener('click', e => { if (simple(e)) { e.preventDefault(); ferme(); } });
addEventListener('popstate', () => { pousse = !!history.state?.jeu; const p = location.pathname.slice(racine.pathname.length).split('/')[0], m = p && document.getElementById(p); va(m && m.classList.contains('monde') ? p : null); });
addEventListener('keydown', e => { if (e.key === 'Escape') { const d = ici?.querySelector('details[open]'); if (d) { d.open = false; d.querySelector('summary').focus(); } else ferme(); } const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d && !ici) { const i = fentes.indexOf(document.activeElement); fentes[i < 0 ? (d > 0 ? 0 : fentes.length - 1) : (i + d + fentes.length) % fentes.length].focus(); e.preventDefault(); } });
// les jeux ne sont pas encore signés : on dit comment passer l'avertissement, seulement à qui télécharge
for (const a of $$('details a')) a.addEventListener('click', () => { a.closest('details').querySelector('.aide').textContent = a.dataset.sys === 'win' ? 'Au premier lancement : Informations complémentaires, puis Exécuter quand même.' : 'Au premier lancement : Réglages Système, Confidentialité et sécurité, Ouvrir quand même.'; });
