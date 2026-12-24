import { DERNIERES, apport, meilleur, phrase, versLaMer, auChien, ECHOS, echoDe, pireSeul, PAGES, FILS, TRACES, LIEUX, ENVIES, LECTEURS, VERSION, blancPermis, feuPermis, prixFeu, bruler, jouerDouble, reglesDe, envieDe, nouvellePartie, copie, traverser, finDouble, devantLaMer, forceDe } from './regles.js';
import { raconter, TITRES, CENDRES } from './histoire.js';
import { LECONS } from './tuto.js';
import * as V from './scene3d.js';
const $ = s => document.querySelector(s), { ENCRE, DOUX, ROUGE, BLEU, pause } = V;
// Musique : rien ici. On pourra la brancher en écoutant l'événement « livre » (detail.quoi : debut, page, retour, fin).
const signale = (quoi, d) => dispatchEvent(new CustomEvent('livre', { detail: { quoi, ...d } }));
const lu = k => { try { return +localStorage.getItem(k) || 0; } catch { return 0; } }, garde = (k, v) => { try { localStorage.setItem(k, v); } catch {} }, liste = k => { try { return (localStorage.getItem(k) || '').split(',').filter(x => LECTEURS[x]); } catch { return []; } };

const TEXTE = {
  loup: "S'il le tue : courage +1. Trop faible : il l'épargne.", ours: "S'il gagne : courage +2. Sinon, griffé.",
  clairiere: 'Vie +1. Reposé : +2 au prochain combat.', vieille: 'Vie +2, même au-delà de 6. Elle viendra les reprendre.',
  brigands: "S'il gagne : courage +1. Sinon, leur chef s'en souvient.", compagnon: '+2 au prochain combat. Il pourra revenir.',
  trahison: 'Vie −1, courage +1. Trahi. Le lecteur adore.', hiver: 'Tous les signets prennent de la force.',
  auberge: 'Blessé : vie +2 et une amie. Sinon : reposé.', epee: 'Courage +2. On la lui réclamera.',
  incendie: "S'il gagne : courage +1, un enfant sauvé. Sinon, brûlé.", riviere: "S'il gagne : courage +1.",
  tempete: "S'il gagne : courage +2.", noye: "Il l'enterre. Le mort parlera à la mer.", brume: "Rappelle le plus vieux signet, d'où qu'il vienne.",
  chien: "Il n'est à personne. S'il tombe, le chien le relèvera.",
  cerf: 'Il le laisse partir. Le cerf saura le retrouver.', masque: 'Courage +2. Le masque voudra le reprendre.', mendiant: "Vie −1 : il donne son manteau. On s'en souviendra.",
  armee: 'Courage +1, le lecteur adore. Il déserte : on le cherchera.', noce: 'Vie +1. Il danse avec une inconnue.', fievre: "S'il gagne : courage +1, tout un village guéri.",
  passeur: "Courage +1. Il part sans payer. La mer l'apprendra.", bouteille: "Une lettre à la mer. Quelqu'un répondra peut-être.", geant: "S'il gagne : courage +2. Sinon, il fait rire le géant.", ermite: 'Efface sa plus vieille dette. Sinon : reposé.',
};
const AIDES = [
  "Pose trois pages. Il les traverse de gauche à droite, et l'ordre compte : ESSAI. Le chiffre rouge est la force du danger, contre son courage.",
  "Les signets devant le livre sont ce qui peut revenir. Une page du même lieu les rappelle. Plus ils attendent, plus ils sont forts. Mais le livre n'en retient que PLACES.",
  "La bougie, c'est la patience du lecteur. Elle brûle à chaque lecture. Dessous, ce qu'il voudrait lire cette fois.",
  "Tu peux laisser une case vide : le livre l'écrira seul. Le lecteur sera surpris, mais les dangers du livre sont plus forts.",
  "Une page t'encombre ? Fais-la glisser sur la bougie : elle brûle, une autre arrive. Mais la mer monte.",
  "Devant la mer, un seul signet entrera dans la dernière phrase. Un ami gardé jusque-là compte double. Les signets rouges oubliés l'attendent.",
  "Les dangers grandissent avec le livre. La montagne ne rappelle personne.",
];
let e, uid, prochain = 0, cases, phase, survol = null, affiche, coup, livres = lu('livre.n'), aide = livres < 2;
// phase : 'choix' (on pose), 'lecture', 'lu' (on attend pour tourner la page), 'fini'

// Le livre change de mains : d'abord ceux qu'on n'a jamais vus, puis ceux pour qui il n'a pas encore vécu.
const lecteurDe = () => LECTEURS[e.R.lecteur], maj = t => t[0].toUpperCase() + t.slice(1);
function prochainLecteur(id) { const tous = Object.keys(LECTEURS), vus = liste('livre.vus'), vecu = liste('livre.vecu'), neufs = tous.filter(x => !vus.includes(x)); if (neufs.length) return neufs[0];
  const l = tous.filter(x => x !== id), m = l.filter(x => !vecu.includes(x)), c = m.length ? m : l; return c[Math.floor(Math.random() * c.length)]; }
const saison = () => Math.round(1 + (e.tour - 1) * 6 / (e.R.tours - 1));

// La partie est gardée à chaque double page : fermer la fenêtre ne perd rien. Une lecture commencée est jouée, on ne la refait pas.
const sauver = trois => garde('livre.partie', JSON.stringify({ v: VERSION, e, trois }));
function gardee() { try { const p = JSON.parse(localStorage.getItem('livre.partie')); return p?.v === VERSION && LECTEURS[p.e.R.lecteur] && !p.e.fin ? p : null; } catch { return null; } }
function commencer(reprise, tuto = livres === 0) {
  const q = new URLSearchParams(location.search), g = q.get('graine'), qui = tuto ? 'soir' : LECTEURS[q.get('lecteur')] ? q.get('lecteur') : liste('livre.lecteur')[0] || 'soir';
  e = nouvellePartie(g ? +g : (Math.random() * 2 ** 32) >>> 0, reglesDe(qui), tuto ? ['loup', 'auberge', 'epee', 'clairiere', 'brigands', 'incendie', 'vieille', 'riviere'] : null, !tuto && !g && lu('livre.chien') === 1); e.tuto = tuto;
  const p = reprise === true && !g && !q.get('lecteur') ? gardee() : null; if (p) { e = p.e; if (p.trois) jouerDouble(e, p.trois, false); }
  uid = e.main.map(() => prochain++); cases = [null, null, null]; affiche = []; survol = null; coup = null; feu = false; V.attiser(1); phase = 'choix';
  document.body.className = ''; $('#fin').className = ''; V.remettre(saison()).then(etiquette); V.asseoir(e.R.lecteur); V.montrerMain(true); V.presser(false); dessiner(); signale('debut'); if (e.fin) return finir(devantLaMer(e)); if (e.rivage) return rivage(); sauver();
}
const vides = () => cases.filter(k => k == null).length, pret = () => vides() <= (blancPermis(e) ? 1 : 0); // une case peut rester vide : le livre l'écrira
const libre = k => !cases.includes(k);
// --- le tuto : une feuille en haut du livre, un halo sur ce dont elle parle (les leçons sont dans tuto.js) ---
let lec = 0, lecTour = '';
const ids = () => cases.map(k => k == null ? null : e.main[k]), jeuDuTuto = { ids, phase: () => phase, signets: () => e.fils.length, appel: () => e.main.findIndex((id, k) => libre(k) && e.fils.some(f => f.n > 0 && FILS[f.type].lieu === PAGES[id].lieu)), carte: id => e.main.findIndex((x, k) => x === id && libre(k)), pret: () => vides() === 0 };
const laLecon = () => { if (!e.tuto || phase !== 'choix' && phase !== 'lu') return null; const cle = phase + e.tour; if (cle !== lecTour) { lecTour = cle; lec = 0; } const l = LECONS[cle] || []; while (l[lec] && (l[lec].si?.(jeuDuTuto) === false || l[lec].ok?.(jeuDuTuto))) lec++; return l[lec] || null; };
let vueLecon = null;
function lecon() { const L = laLecon(), b = $('#lecon'), h = $('#halo'); if (!L) { vueLecon = null; b.className = ''; h.style.display = 'none'; return; }
  if (L !== vueLecon) { vueLecon = L; b.className = ''; void b.offsetWidth; b.innerHTML = `${L.t.replace(/ (?=[?!:;])/g, '&nbsp;')}<div><button class="b2" id="passe">Passer le tuto</button>${L.b ? `<button id="suivre">${L.b}</button>` : ''}</div>`; b.className = 'la'; $('#passe').onclick = () => { e.tuto = false; if (phase === 'choix' && vides() === 3) sauver(); lecon(); dessiner(); }; if (L.b) $('#suivre').onclick = suivre; }
  const [quoi, n] = L.ou?.(jeuDuTuto) || [], r = !quoi ? null : quoi[0] === '#' ? (q => [q.x, q.y, q.width, q.height])($(quoi).getBoundingClientRect()) : V.boites[quoi](n), m = 5; h.style.display = r ? 'block' : 'none'; if (r) { const x = Math.max(4, r[0] - m), y = Math.max(4, r[1] - m); Object.assign(h.style, { left: x + 'px', top: y + 'px', width: Math.min(innerWidth - 4, r[0] + r[2] + m) - x + 'px', height: Math.min(innerHeight - 4, r[1] + r[3] + m) - y + 'px' }); } }
const suivre = () => { lec++; lecon(); }, relire = () => { lecon(); setTimeout(lecon, 450); }; // les cartes ont glissé entre-temps
const permis = k => { const L = laLecon(); if (!L?.seul || k != null && L.seul.includes(e.main[k])) return true; const b = $('#lecon'); b.classList.remove('non'); void b.offsetWidth; b.classList.add('non'); return false; };
function essai(ks) { // ce qui se passera, exactement, sans toucher à la vraie partie
  const c = copie(e), blanc = blancPermis(e) && ks.filter(k => k == null).length === 1 ? ks.indexOf(null) : -1, plein = ks.every(k => k != null); let mer = null; // après une case vide, personne ne sait
  const evs = ks.map((k, i) => k == null || c.fin || blanc >= 0 && i > blanc ? null : traverser(c, e.main[k])), avant = c.bougie;
  if (plein && !c.fin) { c.main = []; c.pioche = []; const r = finDouble(c), f = r.rivage ? meilleur(c) : null; mer = r.mer || (r.rivage ? devantLaMer(c, f) : null); }
  return { c, evs, plein, mer, avant, blanc: c.fin ? -1 : blanc };
}

// --- les mots sur le livre ---
const sg = (n, mot) => [`${n > 0 ? '+' : '−'}${Math.abs(n)} ${mot}`, n > 0 ? BLEU : ROUGE, 1];
const effets = ev => { const l = []; if (ev.vie) l.push(sg(ev.vie, 'vie')); if (ev.courage) l.push(sg(ev.courage, 'courage')); if (ev.mer) l.push([`la mer −${-ev.mer}`, BLEU, 1]); return l.flatMap((x, i) => i ? [[',', DOUX], x] : [x]); };
const effetFil = f => f.type === 'chien' ? `+${auChien(f.n)} vie` : FILS[f.type].effet(e.R.vaut[f.n]);
// Un combat se lit toujours pareil : le danger dans un rond rouge, le courage dans un rond bleu, et ce qui manque coûte autant de vies.
const duelMots = c => [[c.force, ROUGE, 1, 1], ['contre', DOUX], [Math.max(0, c.total), BLEU, 1, 1], ...(c.aide ? [[`dont ${c.aide > 0 ? '+' : '−'}${Math.abs(c.aide)}`, DOUX]] : [])];
const issue = (c, ev) => c.perte ? `il lui manque ${c.perte} :` : ev.facile ? 'trop facile' : 'assez fort :';
const OR = '#8a5a12', bas = t => t[0].toLowerCase() + t.slice(1);
// La page de la main (ou la dernière lue) après laquelle celle-ci répondrait : d'abord celle qui la précéderait tout de suite.
function echoAttendu(k) { if (e.premiere || phase !== 'choix' || !libre(k)) return ''; const id = e.main[k], i = cases.indexOf(null), juste = i > 0 ? e.main[cases[i - 1]] : e.actes.at(-1)?.id, l = i < 0 ? [] : [juste, ...(i < 2 ? e.main.filter((_, j) => j !== k && libre(j)) : [])]; const av = l.find(x => x && echoDe(x, id)); return av ? `après ${bas(PAGES[av].nom)}` : ''; }
function prevision(id, evs) {
  const l = [{ t: 1.12, s: [[PAGES[id].nom, ENCRE, 1]] }], d = (t, c = DOUX) => l.push([[t, c]]);
  for (const ev of evs) { const c = ev.combat, x = effets(ev);
    if (ev.echo) { l.push([['écho :', OR, 1], ...(x.length ? x : [[ev.echo === 'soigné' ? 'rien à soigner' : ev.echo, OR]])]); if (ev.part) d(`perdu : ${bas(FILS[ev.part.type].nom)}`, ROUGE); continue; }
    if (c) { l.push([...(ev.fil ? [[FILS[ev.fil.type].nom, ROUGE]] : []), ...duelMots(c)]); l.push([[issue(c, ev), DOUX], ...x]); }
    else if (x.length || ev.fil) l.push([...(ev.fil ? [[ev.releve ? 'il tombe, le chien :' : `${FILS[ev.fil.type].nom} :`, ev.bon ? BLEU : ROUGE]] : []), ...x]);
    if (ev.repose) d('reposé, +2 au combat', BLEU); if (ev.appui) d('accompagné, +2 au combat', BLEU); if (ev.refuse) d('il refuse', ROUGE); if (ev.vieillit) d('les signets se renforcent', BLEU);
    if (ev.trace) d(`${TRACES[ev.trace].nom} : ${TRACES[ev.trace].dit}`, ROUGE); if (ev.guerit) d(`il n'est plus ${TRACES[ev.guerit].nom}`, BLEU);
    if (ev.efface) d(`efface : ${FILS[ev.efface.type].nom.toLowerCase()}`, BLEU);
    if (ev.plante) d(`signet : ${FILS[ev.plante.type].nom.toLowerCase()}`, FILS[ev.plante.type].bon ? BLEU : ROUGE); }
  for (const ev of evs) { if (ev.chute) d(`trop de signets : ${FILS[ev.chute.type].nom.toLowerCase()} tombe`, ROUGE); }
  const b = evs.reduce((s, ev) => s + ev.bougie, 0); if (b) d(`lecteur ${b > 0 ? '+' : '−'}${Math.abs(b)}`);
  if (evs.at(-1)?.apres.vie <= 0) l.push([['il meurt', ROUGE, 1]]);
  return l;
}
function recit(ev) {
  const c = ev.combat, col = ev.fil ? (ev.bon ? BLEU : ROUGE) : ev.echo ? OR : ev.envie || ev.efface ? BLEU : ev.chute ? ROUGE : ENCRE, x = effets(ev), d = [];
  if (c) d.push(...duelMots(c), [issue(c, ev), DOUX]); d.push(...x);
  const n = [ev.trace && TRACES[ev.trace].nom, ev.fil && (ev.fil.page ? `écrit page ${ev.fil.page}` : "d'une autre histoire"), ev.plante && 'cela peut revenir'].filter(Boolean); if (n.length) d.push([(d.length ? '· ' : '') + n.join(' · '), DOUX]);
  if (ev.echo) d.unshift([`écho${x.length ? ' :' : ev.echo === 'soigné' ? '' : ' : ' + ev.echo}`, OR, 1]);
  if (ev.envie) d.push(sg(ev.bougie, 'lecteur'));
  return [{ s: [[ev.blanche ? `Le livre écrit seul : ${PAGES[ev.blanche].nom.replace(/^L/, 'l')}.` : ev.texte, col]], apres: d.length ? -.05 : .25 }, ...(d.length ? [{ t: .86, s: d, apres: .3 }] : [])];
}

// --- dessiner l'état ---
const vers = (a, b) => b == null || a === b ? '' : ` <span class="vers ${b > a ? 'plus' : ''}">→ ${b}</span>`;
function etat(s, a) {
  const L = lecteurDe(), t = L.court ? [`<div class="qui">${L.qui} : ${L.court}</div>`] : []; t.push(...Object.keys(s.traces).map(k => `<div>${TRACES[k].nom} : ${TRACES[k].dit}</div>`)); if (s.repose) t.push('<div class="bien">reposé : +2 au prochain combat</div>'); if (s.appui) t.push('<div class="bien">accompagné : +2 au prochain combat</div>');
  $('#etat').innerHTML = `<span class="n" id="vie"><svg viewBox="0 0 24 22"><path d="M12 21C5 15 1 11.500 1 6.700 1 3.300 3.600 1 6.700 1 9 1 11 2.200 12 4.200 13 2.200 15 1 17.300 1 20.400 1 23 3.300 23 6.700 23 11.500 19 15 12 21z"/></svg><b>${s.vie}</b>${vers(s.vie, a?.vie)}<i>vie : à 0, il meurt</i></span><span class="n" id="courage"><b class="rond">${s.courage}</b>${vers(s.courage, a?.courage)}<i>courage : sa force</i></span><div class="traces">${t.join('')}</div>`;
  V.traces({ ...s.traces, epee: (phase === 'lecture' ? affiche : e.fils).some(f => f.type === 'epee') });
}
let comble = false, feu = false; // feu : on choisit la page à brûler
const LE = id => bas(PAGES[id].nom);
function motFeu() { if (phase !== 'choix' && phase !== 'feu') return ''; return feuPermis(e) ? `<button id="feu" class="${feu ? 'oui' : ''}" aria-pressed="${feu}">${feu ? 'Quelle page ?' : 'Brûler une page'}<small>la mer +${prixFeu(e)}</small></button>` : ''; }
const allume = v => { feu = v && phase === 'choix' && feuPermis(e); V.attiser(feu ? 1.35 : 1); apercu(); };
async function auFeu(k) { feu = false; const i = cases.indexOf(k); if (phase !== 'choix' || !feuPermis(e) || !permis(k)) { V.attiser(1); if (i >= 0) V.dresser(i, e.main[k]); return dessiner(); }
  if (i >= 0) { cases[i] = null; V.plier(i); } survol = null; V.survoler(null); apercu(); phase = 'feu'; const id = e.main[k], p = V.bruler(k); signale('feu', { id });
  bruler(e, k); uid[k] = prochain++; $('#dit').textContent = `${PAGES[id].nom} : brûlé. ${CENDRES[id]}`; dessiner(); await p; phase = 'choix'; dessiner(); sauver(); }
function lecteur(v, apres, plein, doute) {
  const mal = (plein || doute) && apres <= 1, w = ENVIES[envieDe(e)]; V.bougie(v, apres, mal); V.envie(v);
  $('#lecteur').innerHTML = `<div class="nom">${lecteurDe().qui} <b>${v}</b>${apres == null || apres === v ? '' : ` <span class="${mal ? 'alerte' : ''}">→ ${apres}${doute ? ' ?' : ''}</span>`}</div>−${e.R.brule[e.tour - 1]} par lecture${w ? `<div class="envie ${comble ? 'comble' : ''}">${comble ? 'comblé' : (lecteurDe().elle ? 'elle' : 'il') + ' voudrait'}<br>${w.dit}&nbsp;<b>+${w.vaut}</b></div>` : ''}${motFeu()}`; etiquette();
}
function etiquette() { const [x, y] = V.ecran(-10.7, 0, .1); $('#lecteur').style.left = Math.max($('#lecteur').offsetWidth / 2 + 5, x) + 'px'; $('#lecteur').style.top = y + 'px'; }
function mer(s, vrai, ecrite) { const d = vrai || s?.mer || devantLaMer(s ? s.c : e); V.texteMer([{ t: 1.02, i: 1, apres: .5, s: [[ecrite ? ' ' : 'Il meurt devant la mer.', ENCRE]] }, { t: 1.2, s: [['la mer', DOUX], [d.force, ENCRE, 1]] }, ...(d.poids ? [{ t: .8, s: [[`dont dettes ${d.poids}`, ROUGE]] }] : []), { t: 1.2, s: [['lui', DOUX], [d.lui, ENCRE, 1]] }, { t: .8, s: [[`vie ${s ? s.c.vie : e.vie} + courage ${s ? s.c.courage : e.courage}`, DOUX]] }, ...promesse(s, d)]); }
// qui l'aiderait le plus s'il arrivait maintenant devant la mer
const promesse = (s, d) => { if (d.avec) return [{ t: .8, s: [[d.aide ? `+ ${bas(FILS[d.avec.type].nom)} ${d.aide}` : d.calme ? `${bas(FILS[d.avec.type].nom)} : la mer −${d.calme}` : `réglé : ${bas(FILS[d.avec.type].nom)}`, BLEU]] }]; const x = s ? s.c : e, f = !e.rivage && !x.fin && (!e.premiere || e.tour > 4) ? meilleur(x) : null; return f?.n ? [{ t: .8, apres: .3, s: [[`le mieux : ${bas(FILS[f.type].nom)}`, BLEU]] }, { t: .8, s: [[pourLui(f, x), BLEU]] }] : []; };
const pourLui = (f, x) => FILS[f.type].bon && FILS[f.type].sur !== 'mer' ? `+${apport(x, f)} avec lui` : `la mer −${apport(x, f)}`;
const signets = l => V.signets(l.map(f => { const F = FILS[f.type]; return { cle: f.cle, n: f.n, bon: F.bon, lieu: F.lieu || 'chien', titre: F.nom, vaut: f.n ? effetFil(f) : 'bientôt', puis: f.type === 'chien' ? "s'il tombe" : f.n && f.n < 7 ? `puis ${F.effet(e.R.vaut[f.n + 1]).replace(/ (courage|vie)|danger |la mer /, '')}` : '' }; }));
function dessiner() {
  V.poserMain(e.main.map((id, k) => { const P = PAGES[id], rap = e.fils.filter(f => f.n > 0 && FILS[f.type].lieu === P.lieu), i = cases.indexOf(k);
    return { uid: uid[k], k, case: i, face: i >= 0 ? { vierge: 1 } : { id, nom: P.nom, lieu: P.lieu, nomLieu: LIEUX[P.lieu], force: P.force ? forceDe(e, id) : null, texte: TEXTE[id], echo: echoAttendu(k), appel: i < 0 && phase === 'choix' && rap.length ? (rap.some(f => FILS[f.type].bon) ? 'bon' : 'dette') : '' } }; }));
  V.cadre(cases.map(k => k == null)); signets(phase === 'lecture' ? affiche : e.fils); apercu(); relire();
  const dore = !lire0('livre.echos').length && e.main.some((_, k) => echoAttendu(k));
  $('#aide').textContent = dore ? "Bande dorée : cette page répond à une autre. Pose-la juste après, et regarde ce que ça change." : aide && !e.tuto && phase === 'choix' ? (AIDES[e.tour - 1] || '').replace('PLACES', { 3: 'trois', 5: 'cinq' }[e.R.places]).replace('ESSAI', e.main.includes('loup') && e.main.includes('auberge') ? "essaie le loup puis l'auberge, ou l'inverse" : 'change-le, et regarde ce qui change') : ''; bouton();
}
const bouton = () => { const b = $('#lire'); b.innerHTML = phase === 'lecture' ? 'Plus vite' : phase === 'choix' && vides() === 1 && pret() ? 'Lire<small>avec une case vide</small>' : phase === 'lu' ? (e.tour === e.R.tours ? 'La dernière page' : 'Tourner la page') : phase === 'rivage' ? (choisi ? 'Vers la mer' : 'Y aller seul') : 'Lire'; b.disabled = !(phase === 'lu' || phase === 'rivage' || phase === 'lecture' && !presse || phase === 'choix' && pret()); };
function apercu() {
  if (phase !== 'choix') return phase === 'feu' ? (etat(e), lecteur(e.bougie), mer()) : undefined;
  const ks = [...cases], fant = survol != null && libre(survol) ? ks.indexOf(null) : -1; if (fant >= 0) ks[fant] = survol;
  const s = essai(ks), pose = ks.some(k => k != null);
  comble = s.c.vu.comble && pose && !s.plein || s.plein && s.evs.some(l => l?.some(ev => ev.envie));
  const seul = s.blanc >= 0 && survol == null; etat(e, pose ? s.c : null); lecteur(e.bougie, !pose ? null : seul ? Math.max(0, Math.min(e.R.bougieMax, s.avant + e.R.blanche) - e.R.brule[e.tour - 1]) : s.plein && s.c.fin !== 'mort' ? s.c.bougie : s.avant, s.plein, seul); mer(pose ? s : null);
  const fin = !s.plein ? null : s.c.fin === 'referme' ? [`${maj(lecteurDe().qui)} refermera le livre.`, ROUGE, 1] : s.mer ? [s.mer.gagne ? s.mer.avec ? `Avec ${bas(FILS[s.mer.avec.type].nom)}, elle mentira.` : 'La dernière page mentira.' : 'La dernière page dira vrai.', s.mer.gagne ? BLEU : ROUGE, 1] : null;
  ks.forEach((k, i) => { let l = s.evs[i] ? prevision(e.main[k], s.evs[i]) : []; if (i === 2 && fin && s.evs[i]) l = [...l, [fin]]; if (!pose && i === 0 && e.tour === 1) l = (lecteurDe().dit.length ? [`${lecteurDe().un} lit ce soir.`, ...lecteurDe().dit] : ['Un homme de papier traverse ce livre.', "Il ne t'entend pas.", 'Tu écris ce qui lui arrive.']).map((x, n) => ({ t: 1.12, apres: n ? .16 : .3, s: [[x, ENCRE, !n && lecteurDe().dit.length]] })); 
    const br = e.brulees.at(-1); if (br?.tour === e.tour && i === ks.indexOf(null) && !(seul && i === s.blanc)) l = [{ t: 1.12, apres: .3, s: [[CENDRES[br.id], DOUX]] }];
    if (seul && i === s.blanc) l = [{ t: 1.12, s: [['?', ENCRE, 1]] }, [['Vide, le livre', DOUX]], [["l'écrira seul.", DOUX]], [['au pire : danger ' + pireSeul(e), ROUGE]], [['lecteur +' + e.R.blanche, BLEU]]]; else if (seul && i > s.blanc && k != null) l = [{ t: 1.12, s: [[PAGES[e.main[k]].nom, ENCRE, 1]] }, [['selon ce qui', DOUX]], [["s'écrira avant", DOUX]]];
    V.texte(i, l, i === fant ? .6 : 1); });
}

// --- le duel : le chiffre du danger au-dessus de lui, le courage au-dessus du héros, et ce que ça coûte ---
const pose = (cl, txt, [x, y]) => { const d = document.createElement('div'); d.className = cl; d.textContent = txt; d.style.left = x + 'px'; d.style.top = y + 'px'; $('#duel').append(d); return d; };
async function duel(ev, i) { const c = ev.combat, h = V.tete(), a = ev.fil ? V.ecran(V.ZX[i] + 1.2, 3.5, .7) : V.ecran(V.ZX[i] + 1.15, 3.2, -.4); $('#duel').innerHTML = ''; pose('rouge', c.force, a); pose('bleu', Math.max(0, c.total), h); await pause(900); }
function envol(ev) { const [x, y] = V.tete(), l = []; if (ev.echo && !ev.vie && !ev.courage) l.push([`écho${ev.echo[0] === '+' ? ' ' + ev.echo.split(' ')[0] : ''}`, false]); if (ev.vie) l.push([`${ev.vie > 0 ? '+' : '−'}${Math.abs(ev.vie)} vie`, ev.vie < 0]); if (ev.courage) l.push([`${ev.courage > 0 ? '+' : '−'}${Math.abs(ev.courage)} courage`, ev.courage < 0]);
  if (!ev.combat) $('#duel').innerHTML = ''; l.forEach(([t, mal], n) => pose(`envol ${mal ? 'mal' : ev.echo ? 'or' : ''}`, t, [x, y - (ev.combat ? innerHeight * .068 : 8) - n * innerHeight * .045])); }

// --- la lecture ---
let presse = false, luA = 0; const hate = () => { presse = true; V.presser(true); bouton(); }, calme = () => { presse = false; V.presser(false); };
async function lire() {
  if (phase === 'rivage') return versMer();
  if (phase === 'lecture') return hate(); if (phase === 'lu') return performance.now() - luA > 350 && suite(); if (phase !== 'choix' || !pret()) return;
  phase = 'lecture'; feu = false; V.attiser(1); calme(); lecon(); sauver(cases.map(k => k == null ? null : e.main[k])); survol = null; V.survoler(null); affiche = [...e.fils]; comble = false;
  const ids = cases.map(k => k == null ? null : e.main[k]); [0, 1, 2].forEach(i => V.texte(i, [])); dessiner(); etat(e); lecteur(e.bougie); mer();
  for (let i = 0; i < 3 && !e.fin; i++) {
    await V.marcher(V.ZX[i] - .75);
    const vue = { ...e, traces: { ...e.traces } }, evs = traverser(e, ids[i]), mots = []; signale('page', { id: ids[i] ?? evs.ecrite, seul: ids[i] == null }); let range = null;
    if (evs.ecrite) { range = await V.ecrireSeul(i); V.cadre([]); V.dresser(i, evs.ecrite); }
    for (const ev of evs) {
      if (ev.fil) { signale('retour', { type: ev.fil.type, n: ev.fil.n }); affiche = affiche.filter(f => f !== ev.fil); signets(affiche); await V.revient(ev.fil.type, i); }
      if (ev.combat) { if (range) { range(); range = null; } await duel(ev, i); }
      if (ev.plante) affiche.push(ev.plante); if (ev.chute || ev.efface || ev.part) affiche = affiche.filter(f => f !== ev.chute && f !== ev.efface && f !== ev.part); if (ev.echo) { const l = lire0('livre.echos'); if (!l.includes(ev.cle)) garde('livre.echos', JSON.stringify([...l, ev.cle])); } if (ev.envie) comble = true; if (ev.trace) vue.traces[ev.trace] = true; if (ev.guerit) delete vue.traces[ev.guerit];
      if (range) { range(); range = null; } const der = ev === evs.at(-1) || !evs.slice(evs.indexOf(ev) + 1).some(x => !x.envie && !x.chute && !x.noue); Object.assign(vue, ev.apres, { repose: der ? e.repose : 0, appui: der ? e.appui : 0 });
      $('#dit').textContent = ev.texte; coup = ev.combat; mots.push(...recit(ev)); V.texte(i, mots); etat(vue); lecteur(ev.apres.bougie); mer({ c: { ...e, ...ev.apres } }); signets(affiche);
      envol(ev);
      if (ev.vie < 0) await V.coup(); else if (ev.courage > 0 || ev.vie > 0) await V.salut();
      await pause(1050); $('#duel').innerHTML = ''; if (ev.fil) await V.repart();
    }
  }
  if (e.fin) { await V.tomber(); await pause(700); return finir(); }
  phase = 'lu'; luA = performance.now(); calme(); bouton(); relire();
}
async function suite() {
  phase = 'lecture'; calme(); bouton(); lecon(); const dernier = e.tour === e.R.tours, ks = cases.filter(k => k != null).sort((a, b) => b - a), reste = uid.filter((_, k) => !ks.includes(k)); ks.forEach(k => e.main.splice(k, 1)); cases = [null, null, null];
  const r = finDouble(e); uid = e.main.map((_, k) => reste[k] ?? prochain++);
  $('#lecteur').innerHTML = `<div class="nom">${lecteurDe().qui} <b>${e.bougie}</b></div>`; V.bougie(e.bougie); V.envie(e.bougie);
  if (e.fin === 'referme') { V.montrerMain(false); V.poserMain([]); signets([]); V.eteindre(.12); await V.fermer(); await pause(300); return finir(); }
  [0, 1, 2].forEach(i => { V.texte(i, []); V.plier(i, 300); });
  if (dernier) return r.rivage ? rivage() : versMer(r.mer);
  V.poserMain([]); await V.marcher(8.6, .35, undefined, 700); V.cacher(); V.numero(saison()); await V.tourner(saison()); V.placer(); calme(); phase = 'choix'; dessiner(); sauver();
}
// --- la dernière page : un seul signet entre dans la dernière phrase ---
let choisi = null, vise = null;
function rivage() { phase = 'rivage'; choisi = vise = null; calme(); lecon(); V.poserMain([]); V.cadre([]); $('#lecteur').innerHTML = `<div class="nom">${lecteurDe().qui} <b>${e.bougie}</b></div>`; $('#aide').textContent = ''; const v = apport; V.signets(e.fils.map(f => ({ cle: f.cle, n: f.n, bon: FILS[f.type].bon, lieu: FILS[f.type].lieu || 'chien', titre: FILS[f.type].nom, vaut: FILS[f.type].bon && FILS[f.type].sur !== 'mer' ? `+${v(e, f)}` : `la mer −${v(e, f)}`, puis: '' }))); derniere(); sauver(); }
function derniere() { const f = vise || choisi, d = devantLaMer(e, f), F = f && FILS[f.type]; V.choisir(choisi?.cle); etat(e); mer(null, d);
  V.texte(0, [{ t: 1.2, apres: .3, s: [['La dernière page.', ENCRE, 1]] }, [['Un seul signet peut entrer', ENCRE]], { apres: .3, s: [['dans la dernière phrase.', ENCRE]] }, [['Un ami compte double.', BLEU]], [['Une dette est réglée.', ROUGE]]]);
  V.texte(1, [{ t: 1.25, apres: .3, s: [[DERNIERES[f?.type || 'seul'][d.gagne ? 0 : 1], d.gagne ? BLEU : ENCRE, 1]] }], vise && vise !== choisi ? .6 : 1);
  V.texte(2, [{ t: 1.12, s: [[f ? F.nom : 'Seul', ENCRE, 1]] }, ...(f ? [[[pourLui(f, e), BLEU, 1]]] : []), [['lui ', DOUX], [String(d.lui), BLEU, 1], [' contre ', DOUX], [String(d.force), ROUGE, 1]], { apres: .2, s: [[d.gagne ? 'La page mentira.' : `il manque ${d.force - d.lui + 1}`, d.gagne ? BLEU : ROUGE]] }]); bouton(); }
const prendre = f => { choisi = choisi === f ? null : f; vise = null; derniere(); };
async function versMer(m) {
  phase = 'lecture'; bouton(); const f = choisi; m ||= versLaMer(e, f); [0, 1, 2].forEach(i => V.texte(i, [])); $('#bulle').style.opacity = 0; V.choisir(null); V.montrerMain(false); V.poserMain([]); signets(e.fils.filter(f => !FILS[f.type].bon)); mer(null, m); V.camera('mer'); await V.versLaMer();
  if (f) { signale('rivage', { type: f.type }); await V.accompagne(f.type); await pause(700); if (!FILS[f.type].bon) await V.repart(); }
  signets([]); await (e.fin === 'gagne' ? V.merSOuvre() : V.merSeLeve()); mer(null, m, phrase(e)); await pause(500); return finir(m);
}
const lire0 = k => { try { const l = JSON.parse(localStorage.getItem(k)); return Array.isArray(l) ? l : []; } catch { return []; } };
function finir(m) {
  phase = 'fini'; lecon(); garde('livre.partie', ''); garde('livre.n', ++livres); const moi = e.R.lecteur, ajoute = k => { const l = new Set(liste(k)).add(moi); garde(k, [...l].join()); return l.size; }; ajoute('livre.vus'); if (e.fin === 'gagne') ajoute('livre.vecu');
  const apres = prochainLecteur(moi), N = LECTEURS[apres], vecu = liste('livre.vecu').length; garde('livre.lecteur', apres); signale('fin', { fin: e.fin }); V.montrerMain(false); document.body.className = 'fini';
  const T = { gagne: e.avec ? `<s>Il meurt devant la mer.</s><br><em>${phrase(e)}</em>` : 'Il <s>meurt</s> <em>vit</em> devant la mer.', mer: phrase(e), mort: "Il n'a jamais vu la mer.", referme: 'Le livre est refermé.' }[e.fin];
  const pq = { gagne: `La dernière page a menti. Lui ${m?.lui}, la mer ${m?.force}.`, mer: `Lui ${m?.lui}, la mer ${m?.force}. Il lui manquait ${m && m.force - m.lui + 1}.${m?.poids ? ` Ses dettes pesaient ${m.poids}.` : ''}`,
    mort: `Page ${e.page} : ${(e.cause || '').replace(/^L/, 'l')}${coup ? `, ${coup.force} contre ${coup.total}` : ''}.`, referme: `Page ${e.page}. ${maj(lecteurDe().qui)} n'attendait plus rien.` }[e.fin];
  const li = (t, d) => `<li class="${FILS[t].bon ? '' : 'd'}"><span>${FILS[t].nom}</span><span>${d}</span></li>`;
  const rev = [...e.revenus].sort((a, b) => b.n - a.n).slice(0, 3).map(r => li(r.type, `${r.de ? `page ${r.de}` : 'une autre histoire'} → page ${r.a}, ${r.rive ? (FILS[r.type].bon ? FILS[r.type].sur === 'mer' ? `la mer −${r.n}` : `+${r.n} devant la mer` : 'réglé devant la mer') : FILS[r.type].effet(r.n)}`)).join(''), reste = [...e.perdus.filter(f => f.tombe), ...e.fils].slice(0, 4).map(f => `<span class="${FILS[f.type].bon ? '' : 'd'}">${FILS[f.type].nom.toLowerCase()}</span>`).join(', ');
  const reste0 = e.chien && e.fin !== 'gagne'; if (!e.tuto) garde('livre.chien', reste0 ? 1 : 0);
  const H = raconter(e), deja = lire0('livre.titres'), neuf = !deja.includes(H.titre); if (neuf) { deja.push(H.titre); garde('livre.titres', JSON.stringify(deja)); } const mots = lire0('livre.phrases'); if ((e.fin === 'gagne' || e.fin === 'mer') && !mots.includes(phrase(e))) { mots.push(phrase(e)); garde('livre.phrases', JSON.stringify(mots)); }
  $('#fin').innerHTML = `<h1>${T}</h1><p>${pq}</p><h2 class="titre">« ${H.titre} »</h2><p class="recit">${H.phrases.join(' ')}</p><p class="neuf">${neuf ? 'Une histoire que tu n\'avais jamais écrite.' : 'Tu avais déjà écrit cette histoire, autrement.'} </p><p class="compte">Histoires <b>${deja.length}</b> sur ${TITRES}${mots.length ? ` · Dernières phrases <b>${mots.length}</b> sur ${Object.keys(DERNIERES).length * 2}` : ''}${lire0('livre.echos').length ? ` · Échos <b>${lire0('livre.echos').length}</b> sur ${Object.keys(ECHOS).length}` : ''}</p><div class="liste">${rev ? `<h2>Ce qui est revenu</h2><ul>${rev}</ul>` : "<h2>Rien n'est revenu.</h2>"}${reste ? `<p class="reste"><b>Jamais revenu :</b> ${reste}.</p>` : ''}${e.brulees.length ? `<p class="reste"><b>Brûlé :</b> ${e.brulees.slice(0, 5).map(b => LE(b.id)).join(', ')}.</p>` : ''}</div><div class="suivant">${reste0 ? `<i>Le chien est resté ${e.avec?.type === 'chien' ? 'devant la mer' : 'sur la route'}. Il attend le suivant.</i><br>` : e.chien ? '<i>Le chien s\'est couché devant la mer, à côté de lui.</i><br>' : ''}<b>${N.un} ouvre le livre à son tour.</b>${N.dit.length ? ' ' + N.dit.join(' ') : ''}${vecu ? `<br><i>Il a vécu pour ${vecu} lecteur${vecu > 1 ? 's' : ''} sur ${Object.keys(LECTEURS).length}.</i>` : ''}</div><button id="encore">Recommencer</button>`; $('#fin').className = 'la' + (e.fin === 'referme' || e.fin === 'mort' && (e.page - 1) % 3 < 2 ? ' droite' : ''); $('#encore').onclick = () => commencer(false, false);
}

// --- souris et clavier ---
function change(f) { if (phase !== 'choix') return; const av = [...cases]; f(); survol = null; V.survoler(null); cases.forEach((k, i) => { if (k !== av[i]) k == null ? V.plier(i) : V.dresser(i, e.main[k]); }); dessiner(); }
const poser = (k, i = cases.indexOf(null)) => { const de = cases.indexOf(k), range = laLecon()?.range; if (de >= 0 && range || !permis(k)) { if (de >= 0) V.dresser(de, e.main[k]); return dessiner(); } if (range) i = cases.indexOf(null); return i >= 0 && change(() => { const de = cases.indexOf(k), autre = cases[i]; if (de >= 0) cases[de] = autre; cases[i] = k; }); };
const retirer = k => laLecon()?.range ? (permis(null), V.dresser(cases.indexOf(k), e.main[k]), dessiner()) : change(() => { const i = cases.indexOf(k); if (i >= 0) cases[i] = null; });
let tire = null; const toile = $('#toile');
const quoi = ev => { const s = V.sous(ev); return s.carte != null ? { k: s.carte } : s.case != null && cases[s.case] != null ? { k: cases[s.case] } : s; };
toile.addEventListener('pointerdown', ev => { if (phase === 'lecture') return hate(); if (phase === 'rivage') { const f = e.fils.find(f => f.cle === V.sous(ev).signet); return f && prendre(f); } if (phase !== 'choix' || ev.button) return; const { k } = quoi(ev); if (k == null) return void (V.surBougie(ev) && feuPermis(e) && permis(null) ? allume(!feu) : feu && allume(false)); if (k != null) { tire = { k, x: ev.clientX, y: ev.clientY, bouge: false }; toile.setPointerCapture(ev.pointerId); } });
toile.addEventListener('pointermove', ev => {
  if (tire) { if (!tire.bouge && Math.hypot(ev.clientX - tire.x, ev.clientY - tire.y) < 8) return; if (!tire.bouge) { const i = cases.indexOf(tire.k); if (i >= 0) V.plier(i); } tire.bouge = true; V.tenir(tire.k, ev); const f = feuPermis(e) && V.surBougie(ev); if (f && survol != null) { survol = null; apercu(); } V.attiser(f ? 1.9 : feuPermis(e) ? 1.3 : 1); dire(f ? `Brûler ${LE(e.main[tire.k])} : une autre page arrive, la mer +${prixFeu(e)}.` : '', ev); return V.viser(f ? -1 : V.caseSous(ev)); }
  if (phase === 'rivage') { const c = V.sous(ev).signet, f = e.fils.find(f => f.cle === c) || null; toile.style.cursor = f ? 'pointer' : ''; if (f !== vise) { vise = f; derniere(); } return; }
  if (phase !== 'choix') { toile.style.cursor = ''; return; }
  const q = quoi(ev), k = q.k ?? null; const pf = k == null && q.signet == null && feuPermis(e) && V.surBougie(ev); toile.style.cursor = k != null || pf ? 'pointer' : ''; if (pf || feu && k != null) dire(feu && k != null ? `Brûler ${LE(e.main[k])} ? La mer +${prixFeu(e)}.` : 'Une fois par lecture : donne une page à la flamme, une autre arrive.', ev); else bulle(q.signet, ev);
  const seuls = laLecon()?.seul, s = k != null && libre(k) && (!seuls || seuls.includes(e.main[k])) ? k : null; if (s !== survol) { survol = s; V.survoler(s); V.eclairer(s != null ? PAGES[e.main[s]].lieu : null); apercu(); }
});
toile.addEventListener('pointerup', ev => { if (!tire) return; const { k, bouge } = tire; tire = null; V.viser(-1);
  V.attiser(feu ? 1.35 : 1); $('#bulle').style.opacity = 0; if (!bouge) return feu ? auFeu(k) : libre(k) ? poser(k) : retirer(k);
  if (feuPermis(e) && V.surBougie(ev)) return auFeu(k); V.tenir(null); const i = V.caseSous(ev), de = cases.indexOf(k); if (i >= 0 && i !== de) poser(k, i); else if (i >= 0) { V.dresser(i, e.main[k]); dessiner(); } else if (de >= 0) retirer(k); else dessiner(); });
toile.addEventListener('pointercancel', () => { if (tire) { const i = cases.indexOf(tire.k); V.tenir(null); V.viser(-1); V.attiser(1); if (i >= 0) V.dresser(i, e.main[tire.k]); tire = null; dessiner(); } });
function dire(t, ev) { const b = $('#bulle'); b.style.opacity = t ? 1 : 0; if (t) { b.textContent = t; b.style.left = Math.min(innerWidth - 270, ev.clientX + 18) + 'px'; b.style.top = Math.max(6, ev.clientY - 74) + 'px'; } }
$('#lecteur').addEventListener('click', ev => { if (ev.target.closest('#feu') && permis(null)) allume(!feu); });
function bulle(cle, ev) { const f = cle != null && e.fils.find(f => f.cle === cle), b = $('#bulle'); b.style.opacity = f ? 1 : 0; if (f) { const F = FILS[f.type]; const amis = Object.values(FILS).filter(x => x.connait === f.type).map(x => x.nom); b.textContent = f.type === 'chien' ? `${f.page ? `Écrit page ${f.page}.` : 'Il était là avant la première page.'} Si le héros tombe, il le relève. Plus ils marchent ensemble, plus il lui rend de vie.` : `Écrit page ${f.page}. Une page « ${LIEUX[F.lieu]} » le rappelle. ${F.bon ? (F.connait ? `Connaît : ${FILS[F.connait].nom.toLowerCase()}.` : '') + " Gardé jusqu'à la mer, il compte double." : `Sinon, il attend devant la mer.${amis.length ? ` Peut l'effacer : ${amis.join(', ').toLowerCase()}.` : ''}`}`; b.style.left = Math.min(innerWidth - 270, ev.clientX + 14) + 'px'; b.style.top = ev.clientY - 66 + 'px'; } }
$('#lire').onclick = lire; $('#info').onclick = () => regles();
// Les règles, sur une seule feuille. « ? » l'ouvre, Échap la ferme.
function regles(v = !$('#regles').className) { const b = $('#regles'), L = lecteurDe(); b.className = v ? 'la' : ''; if (!v) return $('#info').focus({ preventScroll: true });
  b.innerHTML = `<h1>Il meurt devant la mer. Fais mentir cette page.</h1>
<p><b>Pose trois pages</b>, il les traverse de gauche à droite. Tout ce qui va se passer est écrit d'avance sous chaque page : change l'ordre et compare.</p>
<p><b>Sa vie</b> : à zéro, il meurt. <b class="b">Son courage</b> (rond bleu) est sa force contre <b class="r">les dangers</b> (rond rouge). Chaque point qui manque coûte une vie. S'il est assez fort, il devient plus courageux.</p>
<p><b class="b">Les signets</b> sont ce qui peut revenir : une page du même lieu les rappelle. Ils grandissent en attendant, mais le livre n'en retient que ${{ 3: 'trois', 5: 'cinq' }[e.R.places]}.</p>
<p><b>Une case vide</b> : le livre l'écrit seul. Le lecteur est surpris, le danger est plus fort.</p>
<p><b>La bougie</b> est la patience du lecteur. À zéro, il referme le livre. Une fois par lecture, tu peux <b>y brûler une page</b> : une autre arrive, mais la mer monte.</p>
<p><b>Les pages se répondent</b> : la bande dorée dit après quelle page la poser.</p>
<p><b>Ils se connaissent</b> : quelqu'un qui revient peut effacer une dette. Passe la souris sur un signet pour savoir qui connaît qui.</p>
<p><b>À la fin</b>, sa vie plus son courage doivent dépasser la mer. Les <span class="r">signets rouges</span> qui restent la rendent plus forte. <b>Un seul signet</b> entre dans la dernière phrase : un ami compte double, une dette est réglée.</p>
${L.dit.length ? `<p><b>${L.un} lit ce soir.</b> ${L.dit.join(' ')}</p>` : ''}
<p class="t">Souris : clique ou fais glisser une page, clique-la encore pour la reprendre. Clavier : 1 à 5, B puis un chiffre pour brûler, Retour arrière, ← → pour déplacer la case vide, Entrée pour lire ou accélérer.</p>
<button id="ferme">Revenir au livre</button>${phase === 'choix' ? '<button id="refaire" class="b2">Recommencer cette partie</button><button id="tuto" class="b2">Refaire le tuto</button>' : ''}`;
  for (const [q, dit, f] of [['#refaire', 'Tout effacer ? Clique encore', () => commencer()], ['#tuto', 'Quitter cette partie ? Clique encore', () => commencer(false, true)]]) { const x = $(q); if (x) x.onclick = () => x.dataset.sur ? (regles(false), f()) : (x.dataset.sur = 1, x.textContent = dit); }
  $('#ferme').onclick = () => regles(false); $('#ferme').focus({ preventScroll: true }); }
$('#etat').addEventListener('pointermove', ev => { const q = ev.target.closest('.n'), b = $('#bulle'); b.style.opacity = q ? 1 : 0; if (q) { b.textContent = q.id === 'vie' ? 'Chaque point de courage qui manque face à un danger lui coûte une vie. À zéro, il meurt.' : 'Sa force contre les dangers, le chiffre rouge des pages. Il grandit quand il gagne. Devant la mer, il compte autant que la vie.'; b.style.left = ev.clientX + 14 + 'px'; b.style.top = ev.clientY + 18 + 'px'; } });
$('#etat').addEventListener('pointerleave', () => $('#bulle').style.opacity = 0);
addEventListener('resize', () => { etiquette(); if (e) relire(); });
addEventListener('keydown', ev => { if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.repeat || !e) return;
  if (ev.key === '?' || ev.key === 'Escape' && $('#regles').className) return regles(); if ($('#regles').className) return;
  if (ev.key === 'Enter' || ev.key === ' ') { if (ev.target.closest?.('button')) return; ev.preventDefault(); if (phase === 'fini') return commencer(false, false); if (vueLecon?.b && phase === 'choix' && !pret()) return suivre(); return void lire(); }
  if (phase === 'rivage' && /^[1-9]$/.test(ev.key)) { const f = e.fils[+ev.key - 1]; if (f) prendre(f); return; }
  if (phase !== 'choix' || tire) return; if (/^b$/i.test(ev.key) && permis(null)) return allume(!feu); if (feu && ev.key === 'Escape') return allume(false); if (/^[1-5]$/.test(ev.key)) { const k = +ev.key - 1; if (k < e.main.length) feu ? auFeu(k) : libre(k) ? poser(k) : retirer(k); }
  if (/^Arrow(Left|Right)$/.test(ev.key) && vides() === 1) { const i = cases.indexOf(null), j = i + (ev.key === 'ArrowLeft' ? -1 : 1); if (j >= 0 && j < 3) change(() => { cases[i] = cases[j]; cases[j] = null; }); } // déplacer la case vide
  if (ev.key === 'Backspace') { const k = cases.filter(k => k != null).at(-1); if (k != null) retirer(k); } });
window.__livre = { etat: () => e, phase: () => phase, V }; // pour les essais automatiques seulement
V.preparer().then(() => commencer(true));
