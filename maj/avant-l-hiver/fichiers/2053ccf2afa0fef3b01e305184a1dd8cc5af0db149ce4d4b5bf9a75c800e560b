// Le voyage : ce qui se garde d'une étape à l'autre, la carte, le fil et les motifs, le lien, et les camps d'avant.
import { MOTIFS } from './arbre.js'; export { MOTIFS };
const CLE = 'avant-l-hiver', TR = CLE + '-traces', lis = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, LAC = /[?&]lac\b/.test(location.search), ecris = (k, v) => { if (LAC) return; try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
export const alea = g => { g = (g * 2654435761 + 12345) >>> 0; const f = () => { g = (g + 0x6D2B79F5) >>> 0; let t = Math.imul(g ^ g >>> 15, 1 | g); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; return f; };
export const RANGS = 5, TYPES = { gorge: { n: 'La gorge', d: 'Le pont est tombé. Une corde aiderait.' }, riviere: { n: 'La rivière', d: 'L\'eau est glacée. Il faudrait garder les pieds au sec.' }, eboulis: { n: 'L\'éboulis', d: 'Un mur de pierres. Une corde, ou deux branches pour grimper.' }, glace: { n: 'Le lac gelé', d: 'La glace est jeune. Lui, il saura où marcher.' }, sud: { n: 'Le sud', d: '' } }, TEMPS = { brume: 'Du brouillard, plus loin.', vent: 'Un vent qui coupe, plus loin.', calme: 'Un temps calme.' };

// la carte : cinq rangées, et deux ou trois chemins à chaque fois
function carte(graine) { const a = alea(graine), C = [[{ t: 'gorge', m: 'brume', vers: [0, 1, 2] }]]; for (let r = 1; r < RANGS; r++) { const n = r === RANGS - 1 ? 2 : 3, T = [['gorge', 'riviere', 'eboulis'], ['riviere', 'eboulis', 'gorge'], ['eboulis', 'gorge', 'riviere'], ['gorge', 'eboulis', 'riviere'], ['riviere', 'gorge', 'eboulis'], ['eboulis', 'riviere', 'gorge']][a() * 6 | 0], riche = a() * n | 0, L = []; for (let i = 0; i < n; i++) { const R = i === riche; L.push({ t: r === 1 ? ['riviere', 'eboulis', 'riviere'][(i + (T[0] === 'gorge' ? 1 : 0)) % 3] : T[i], m: R ? a() < .5 ? 'brume' : 'vent' : ['brume', 'vent', 'calme'][a() * 3 | 0], riche: R ? 1 : 0, vers: [] }); } C.push(L); }
  for (let r = 1; r < RANGS - 1; r++) { const n = C[r].length, m = C[r + 1].length; C[r].forEach((q, i) => { const c = Math.round(i / (n - 1) * (m - 1)), o = c + (a() < .5 ? -1 : 1); q.vers = [...new Set([c, o < 0 ? c + 1 : o >= m ? c - 1 : o])].sort(); }); } C.forEach((L, r) => L.forEach((q, i) => { q.g = graine * 31 + r * 7 + i * 3 + 1; }));
  // le lac gelé prend la place d'un passage, deux ou trois fois sur la carte, jamais au tout début
  { const b = alea(graine * 17 + 3); for (const r of [2, 3]) C[r][b() * 3 | 0].t = 'glace'; if (b() < .5) C[4][b() * 2 | 0].t = 'glace'; } return C; }
const neuf = () => { const g = window.ESSAI ? window.GRAINE_ESSAI || 77 : Math.random() * 1e6 | 0; return { v: 2, graine: g, rang: 0, ici: 0, chemin: [0], carte: carte(g), avance: 7, perdus: 0, ecrits: [], vu: [], las: 0, sac: ['pain'], porte: { v: [], c: [] }, fil: { r: 0, v: 0, o: 0, b: 0 }, motifs: [], lien: 0, nom: '', pierres: 0, camps: [], usure: {} }; };
// « ?lac » : un essai qui commence au bord du lac gelé, et qui ne touche pas au voyage sauvegardé
export const ESSAI_LAC = LAC; const garde = lis(CLE); export const V = LAC ? (g => ({ ...neuf(), graine: g, carte: carte(g).map((L, r) => r === 2 ? L.map(q => ({ ...q, t: 'glace', riche: 0 })) : L), rang: 2, chemin: [0, 1, 1], ici: 1, avance: 5, nom: lis(TR)?.nom || 'Oslo', lien: 9, sac: ['corde', 'branche', 'pain'], vuCarte: 1, vu: [2] }))(Math.random() * 1e6 | 0) : window.VOYAGE_ESSAI && !/suite/.test(location.search) ? Object.assign(neuf(), window.VOYAGE_ESSAI) : garde?.v === 2 ? garde : neuf();
// un voyage commencé avant la carte annotée : on lui rend le temps que coûtent maintenant les arrêts
if (!V.ecrits) { V.ecrits = []; for (let r = 1; r <= Math.min(V.rang, RANGS - 1); r++) V.ecrits.push({ k: 'route', r: r - 1, i: V.chemin[r - 1] || 0, j: V.chemin[r] || 0, vu: 1 }); V.avance += 2; } V.perdus ??= 0; V.vu ??= []; V.las ??= 0; V.plis ??= {}; V.acquis ??= [];
export const TRACES = window.TRACES_ESSAI || lis(TR) || { vus: 0, voyages: 0, camps: [], nom: '' };
// ce que le chien porte au cou : le nom et les motifs du dernier voyageur arrivé au sud
export const MARQUE = TRACES.passes ? { nom: TRACES.nom, motifs: TRACES.motifs || [] } : null;
export const ETAPE = V.rang >= RANGS ? { t: 'sud', m: 'calme', g: V.graine * 31 + 99, rang: RANGS, base: false, sud: 1, vieux: null } : { ...V.carte[V.rang][V.ici], ...(window.TYPE_ESSAI ? { t: window.TYPE_ESSAI } : {}), rang: V.rang, base: V.rang === 0, vieux: TRACES.camps.find(q => q.rang === V.rang) || null };
// qui l'on croise, et à quelle étape : trois rencontres, une étape vide, et jamais deux voyages pareils
export const MARCHEUR = V.rang < 1 || V.rang >= RANGS ? null : window.MARCHEUR_ESSAI ?? (() => { const a = alea(V.graine * 13 + 5), L = [null, null, null, null], vide = 1 + (a() * 3 | 0), l = [0, 1, 2, 3].filter(i => i !== vide), t = l.filter(i => i < 3), i = t[a() * t.length | 0], r = l.filter(q => q !== i), k = a() < .5 ? ['remonte', 'feu'] : ['feu', 'remonte']; L[i] = 'assise'; L[r[0]] = k[0]; L[r[1]] = k[1]; return L[V.rang - 1]; })();
export const sauve = () => ecris(CLE, V), enCours = () => V.rang > 0;
// si on arrive au sud, le voyageur suivant hérite de tout ; si l'hiver gagne, rien ne passe
export const clot = arrive => { if (arrive) { TRACES.passes = (TRACES.passes || 0) + 1; TRACES.camps = V.camps; TRACES.nom = V.nom; TRACES.motifs = V.motifs; TRACES.lien = V.lien; TRACES.plis = [...new Set([...[...V.acquis].sort((x, y) => (V.plis[y] || 0) / PLIS[y].s - (V.plis[x] || 0) / PLIS[x].s), ...HERITE])].slice(0, 2); TRACES.vus = 0; } TRACES.voyages++; ecris(TR, TRACES); if (!LAC) try { localStorage.removeItem(CLE); } catch { } }, garderTraces = () => ecris(TR, TRACES);

// ---- les quatre fils ; ce qu'on fait dans la journée donne du fil
export const FILS = { r: { n: 'Le lien', d: 'rester ensemble', c: '#c8553d', dl: 'rouge' }, v: { n: 'L\'éclaireur', d: 'l\'envoyer au loin', c: '#8fa468', dl: 'vert' }, o: { n: 'Les mains', d: 'faire avec ce qu\'on a', c: '#dfa443', dl: 'ocre' }, b: { n: 'Les pierres', d: 'donner, et comprendre', c: '#7fa9b8', dl: 'bleu' } };
export const M = id => V.motifs.includes(id), motif = id => MOTIFS.find(q => q.id === id), combien = f => MOTIFS.filter(q => (q.f === f || q.f2 === f) && M(q.id)).length, cout = m => m.c, ouvert = m => m.de.every(M), manque = m => Object.entries(m.c).filter(([f, n]) => V.fil[f] < n).map(([f, n]) => [f, n - V.fil[f]]), peut = m => !M(m.id) && ouvert(m) && !manque(m).length, brode = m => { for (const f in m.c) V.fil[f] -= m.c[f]; V.motifs.push(m.id); };
const vus = {}; let onGagne = null; export const surGain = f => onGagne = f, gagne = (f, k, max = 1, n = 1) => { vus[k] = (vus[k] || 0) + 1; if (vus[k] > max) return; V.fil[f] += n; onGagne?.(f, n); };
// ---- le lien avec lui : il ne se brode pas, il se vit
export const LIENS = [[0, 'il te suit', 'Il te connaît à peine.'], [4, 'il t\'écoute', 'Il a moins peur quand il est loin de toi.'], [9, 'il te montre', 'Quand tu t\'arrêtes, il pointe le nez vers ce qui se ramasse.'], [15, 'il pense à toi', 'Le soir, il pose parfois quelque chose devant toi.'], [22, 'il te devine', 'Contre toi ou de garde, vous vous réveillez reposés.']];
export const niveau = () => LIENS.reduce((n, q, i) => V.lien >= q[0] ? i : n, 0); const vusL = {}; export const attache = (k, max = 1, n = 1) => { vusL[k] = (vusL[k] || 0) + 1; if (vusL[k] <= max) V.lien = Math.max(0, V.lien + n); };
// ---- ce qu'il apprend de toi : on ne le choisit pas, il prend le pli de ce qu'on fait souvent ; et il le garde après toi
export const PLIS = {
  rapporte: { s: 4, n: 'chercher seul', t: '§ n\'attend plus que tu l\'envoies. Il a pris l\'habitude de chercher.' },
  colle: { s: 4, n: 'se serrer contre toi', t: '§ sait reconnaître quand tu trembles. Il a appris à venir.' },
  guette: { s: 2, n: 'veiller', t: '§ s\'est tourné vers le noir, sans que tu le demandes. Il a appris à veiller.' },
  partage: { s: 3, n: 'partager', t: '§ a laissé la moitié de sa part. Il a appris ça en te regardant.' },
  mene: { s: 4, n: 'ouvrir la route', t: '§ a compris que tu le suivrais. Il ira plus loin devant, maintenant.' } };
export const HERITE = (TRACES.plis || []).filter(k => PLIS[k]), pli = k => V.acquis.includes(k) || HERITE.includes(k), habitue = (k, n = 1) => { V.plis[k] = (V.plis[k] || 0) + n; }, apprend = () => { const k = Object.keys(PLIS).filter(q => !pli(q) && (V.plis[q] || 0) >= PLIS[q].s).sort((x, y) => V.plis[y] / PLIS[y].s - V.plis[x] / PLIS[x].s)[0]; if (k) V.acquis.push(k); return k; };
// ce qu'on porte s'use : une étape pour une toile ou une peau, trois pour ce qui est bien fait
export const use = () => { const parti = [], d = k => ({ toile: 1, peau: 1, clochette: 99 })[k] || 3; for (const q of ['v', 'c']) V.porte[q] = V.porte[q].filter(k => { const c = q + k; V.usure[c] = (V.usure[c] || 0) + 1; if (V.usure[c] < d(k) + (M('coutures') ? 1 : 0)) return true; delete V.usure[c]; parti.push(k); return false; }); V.perdu = parti; };
export const lui = () => V.nom || 'le chien';

// ---- le temps : l'avance sur l'hiver se compte en jours et en demi-journées
export const jours = n => { const e = Math.floor(n), d = n - e >= .5; return e <= 0 ? d ? 'une demi-journée' : 'quelques heures' : (e > 1 ? `${e} jours` : 'un jour') + (d ? ' et demi' : ''); }, demi = n => { const e = Math.floor(n); return (e || n < .5 ? String(Math.max(0, e)) : '') + (n - e >= .5 ? (e ? ' ½' : '½') : ''); };
// ce qu'on note sur la carte, avec ce que ça a coûté
export const note = (t, c = 0) => { V.ecrits.push({ k: 'note', r: V.rang, i: V.ici, t, c }); };
// les lieux de chaque étape : deux au nord du passage, parfois un au sud
export const LIEUX_N = { maison: 'une maison', lac: 'un lac', tour: 'une tour' };
export const lieuxDe = (q, r) => { if (r === 0) return { n: ['maison', 'tour'], s: null }; const a = alea(q.g + 7); if ((window.TYPE_ESSAI || q.t) === 'glace') return { n: a() < .5 ? ['maison', 'tour'] : ['tour', 'maison'], s: null }; const T = ['maison', 'lac', 'tour'], p = a() * 3 | 0, L = T.filter((_, i) => i !== p); return { n: a() < .5 ? L : L.reverse(), s: T[p] !== 'tour' && (q.riche || a() < .5) ? T[p] : null }; };
