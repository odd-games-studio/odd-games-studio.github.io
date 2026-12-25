// Tous les sons sont fabriqués ici : vent, eau, pas, feu, voix du chien, bêtes. La musique reste à composer.
// Ce qui a une place dans le pays s'entend de son côté : plus fort de près, plus sourd de loin, à gauche ou à droite.
let A, bruit, gVent, fVent, gFeu, gEau, maitre, busVent, busBetes, sortie; export let muet = false;
export const VOL = { tout: 7, vent: 7, betes: 8 }; const cran = v => (v / 7) ** 1.6, fort = () => muet ? 0 : .55 * cran(VOL.tout);
export const regle = () => { if (!A) return; const t = A.currentTime; maitre.gain.setTargetAtTime(fort(), t, .05); busVent.gain.setTargetAtTime(cran(VOL.vent), t, .05); busBetes.gain.setTargetAtTime(cran(VOL.betes), t, .05); };
export function demarre() { if (window.ESSAI && !window.SONS) return; if (A) { if (!endormi) A.resume(); return; } A = window.SONS || new (window.AudioContext || window.webkitAudioContext)(); maitre = A.createGain(); maitre.connect(A.destination); busVent = A.createGain(); busVent.connect(maitre); busBetes = A.createGain(); busBetes.connect(maitre); sortie = maitre; maitre.gain.value = fort(); busVent.gain.value = cran(VOL.vent); busBetes.gain.value = cran(VOL.betes); bruit = A.createBuffer(1, A.sampleRate * 4, A.sampleRate); const d = bruit.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = b * .96 + w * .04; d[i] = b * 3 + w * .12; }
  const boucle = (type, f, q) => { const s = A.createBufferSource(), F = A.createBiquadFilter(), g = A.createGain(); s.buffer = bruit; s.loop = true; F.type = type; F.frequency.value = f; F.Q.value = q; g.gain.value = 0; s.connect(F).connect(g).connect(busVent); s.start(0, Math.random() * 3); return [F, g]; }; [fVent, gVent] = boucle('bandpass', 420, .8); [, gFeu] = boucle('lowpass', 520, .4); [, gEau] = boucle('bandpass', 950, .35); }
export const ambiance = (vent, feu, eau = 0) => { if (!A) return; const t = A.currentTime; gVent.gain.setTargetAtTime(.10 + vent * .045, t, .4); fVent.frequency.setTargetAtTime(260 + vent * 55, t, .5); gFeu.gain.setTargetAtTime(feu * .22, t, .3); gEau.gain.setTargetAtTime(eau * .20, t, .5); if (feu && Math.random() < .10) coup(1800 + Math.random() * 2600, .012, .10 * Math.min(1, feu)); };
// en pause, plus rien ne tourne
let endormi = false; export const silence = b => { endormi = b; if (A?.suspend) b ? A.suspend() : A.resume(); };

// ---- où sont les oreilles, et d'où vient le bruit
const O = { x: 0, z: 0, a: 0 }; export const oreille = (x, z, a) => { O.x = x; O.z = z; O.a = a; }; let onBruit = null; export const surBruit = f => onBruit = f;
export const loinDe = (x, z) => Math.hypot(x - O.x, z - O.z);
// joue f() depuis un point du pays ; portee : la distance où on ne l'entend plus ; marque : ce qu'on en montre à l'écran
export function depuis(x, z, portee, f, marque) { const dx = x - O.x, dz = z - O.z, l = Math.hypot(dx, dz); if (l > portee) return false; if (marque) onBruit?.(x, z, marque, 1 - l / portee); if (!A) return true; const k = 1 - l / portee, g = A.createGain(), F = A.createBiquadFilter(); g.gain.value = k * k * (.35 + .65 / (1 + l / 9)) * 1.25; F.type = 'lowpass'; F.frequency.value = 1100 + 15000 * k * k; F.connect(g); if (A.createStereoPanner) { const p = A.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, (dx * Math.cos(O.a) - dz * Math.sin(O.a)) / Math.max(4, l))) * .85; g.connect(p).connect(busBetes); } else g.connect(busBetes); const s = sortie; sortie = F; f(); sortie = s; return true; }
function coup(f, duree, vol, type = 'bandpass', dans = 0, q = 1.1) { if (!A) return; const s = A.createBufferSource(), F = A.createBiquadFilter(), g = A.createGain(), t = A.currentTime + dans; s.buffer = bruit; F.type = type; F.frequency.value = f; F.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0006, t + duree); s.connect(F).connect(g).connect(sortie); s.start(t, Math.random() * 3, duree + .05); }
// une voix : une gorge (onde riche) dans une bouche (deux ou trois résonances) ; hauteur [[t, Hz]…], force [[t, 0..1]…]
function voix({ onde = 'sawtooth', hauteur, force, bouche = [], vol = .3, dans = 0, rape = 0, freqR = 60, souffle = 0 }) { if (!A) return; const t = A.currentTime + dans, o = A.createOscillator(), g = A.createGain(), fin = force.at(-1)[0]; o.type = onde; hauteur.forEach(([u, h], i) => i ? o.frequency.linearRampToValueAtTime(h, t + u) : o.frequency.setValueAtTime(h, t)); g.gain.setValueAtTime(0, t); force.forEach(([u, k]) => g.gain.linearRampToValueAtTime(Math.max(.0001, k * vol), t + u)); let d = o; if (rape) { const r = A.createGain(), l = A.createOscillator(), lg = A.createGain(); l.type = 'square'; l.frequency.value = freqR; lg.gain.value = rape * .5; r.gain.value = 1 - rape * .5; l.connect(lg).connect(r.gain); l.start(t); l.stop(t + fin + .05); o.connect(r); d = r; } if (bouche.length) for (const [f, q, k] of bouche) { const F = A.createBiquadFilter(), m = A.createGain(); F.type = 'bandpass'; F.frequency.value = f; F.Q.value = q; m.gain.value = k; d.connect(F).connect(m).connect(g); } else d.connect(g); g.connect(sortie); o.start(t); o.stop(t + fin + .05); if (souffle) coup(bouche[1]?.[0] || 1400, fin * .8, souffle * vol, 'bandpass', dans); }

export const pas = (chien, bois) => coup(bois ? 240 : chien ? 1500 : 720, bois ? .11 : chien ? .05 : .10, chien ? .10 : .26);
// la toux : deux souffles rauques, courts ; force de 0 à 1
export const tousse = (f = 0) => { coup(420 + 60 * Math.random(), .13, .20 + .16 * f); coup(250, .17, .14 + .14 * f, 'lowpass', .045); };
// trois coups à une porte ; de l'eau qu'on soulève ; un bout de bois qui file
// (assez haut pour s'entendre sur les petits haut-parleurs d'un portable)
export const toque = (d = 0) => { voix({ dans: d, onde: 'triangle', vol: .36, hauteur: [[0, 390], [.05, 300], [.16, 270]], force: [[.004, 1], [.04, .42], [.17, 0]] }); voix({ dans: d, onde: 'sine', vol: .18, hauteur: [[0, 760], [.09, 690]], force: [[.003, 1], [.03, .3], [.09, 0]] }); coup(520, .09, 1.5, 'bandpass', d); coup(1900, .022, .9, 'bandpass', d); }, creuse = () => { for (const d of [0, .11, .24]) { coup(1500 + 700 * Math.random(), .10, .80, 'bandpass', d); coup(620, .07, .55, 'bandpass', d); } };
export const eclabousse = (f = 1) => { coup(1500, .24, .26 * f, 'bandpass', 0, .5); coup(3200, .34, .13 * f, 'highpass', .05); }, lance = () => coup(700, .22, .14, 'bandpass', 0, .8);
// des pierres qui roulent ; puis un choc sourd, un seul
export const eboule = (f = 1) => { for (let i = 0; i < 4 + 5 * f; i++) coup(380 + 500 * Math.random(), .06, (.60 + .75 * Math.random()) * (.5 + f * .5), 'bandpass', i * .075 + .04 * Math.random()); }, tombe = () => { voix({ onde: 'sine', vol: .85, hauteur: [[0, 170], [.12, 88], [.5, 55]], force: [[.006, 1], [.12, .6], [.5, 0]] }); coup(330, .28, 1.5, 'lowpass'); coup(560, .11, 1.0, 'bandpass', .01); }, gemit = () => VOIX.gemit();
export const dechire = () => { for (let i = 0; i < 5; i++) coup(2100 + 300 * i, .09, .42, 'bandpass', i * .038); };
export const prend = () => { coup(900, .12, .3); coup(500, .15, .25, 'bandpass', .07); };
export function sifflet() { if (!A) return; const o = A.createOscillator(), g = A.createGain(), t = A.currentTime; o.frequency.setValueAtTime(1500, t); o.frequency.linearRampToValueAtTime(2150, t + .16); o.frequency.setValueAtTime(1750, t + .24); o.frequency.linearRampToValueAtTime(2500, t + .52); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.07, t + .04); g.gain.setValueAtTime(.07, t + .15); g.gain.linearRampToValueAtTime(0, t + .2); g.gain.linearRampToValueAtTime(.08, t + .28); g.gain.linearRampToValueAtTime(0, t + .58); o.connect(g).connect(maitre); o.start(t); o.stop(t + .6); }
export const bascule = () => { muet = !muet; regle(); return muet; };
// le papier qu'on déplie, et la mine dessus
export const papier = (f = 0) => { for (let i = 0; i < 7; i++) coup(2600 + 2400 * Math.random(), .05 + .06 * Math.random(), (f ? .20 : .13) * (.5 + Math.random()), 'bandpass', (i * (f ? 62 : 44) + Math.random() * 30) / 1000); };
export const crayon = () => coup(3300 + 900 * Math.random(), .07, .055 + .03 * Math.random());

// ---- le chien : chaque humeur a sa voix
const ouaf = (dans, h = 1, v = 1) => voix({ dans, vol: .55 * v, hauteur: [[0, 330 * h], [.035, 560 * h], [.09, 470 * h], [.17, 260 * h]], force: [[.012, 1], [.07, .85], [.13, .28], [.19, 0]], bouche: [[620 * h, 2.2, 1.1], [1250 * h, 3, .75], [2500, 4, .28]], rape: .35, freqR: 88, souffle: .55 });
export const VOIX = {
  appel: () => { ouaf(0); ouaf(.34 + .05 * Math.random(), 1.05, .95); }, // viens voir
  une: () => ouaf(0, 1.02, .85),
  joie: () => { for (let i = 0; i < 3; i++) ouaf(i * .21, 1.22 + .05 * i, .7); },
  alerte: () => { for (const d of [0, .27, .54, 1.0]) ouaf(d, .9, 1); }, // attention
  gronde: () => voix({ vol: .75, hauteur: [[0, 82], [.5, 96], [1.3, 78]], force: [[.15, .7], [.7, 1], [1.3, 0]], bouche: [[260, 1.6, 1], [700, 3, .5]], rape: .85, freqR: 27 }),
  gemit: () => { for (const d of [0, .62]) voix({ dans: d, onde: 'triangle', vol: .20, hauteur: [[0, 720], [.16, 1080], [.42, 640]], force: [[.06, .8], [.2, 1], [.44, 0]], bouche: [[1000, 1.2, 1.4], [2100, 3, .4]] }); } };
export const jappe = () => VOIX.une();

// ---- les bêtes
export const ailes = () => { for (let i = 0; i < 12; i++) coup(900 + 500 * Math.random(), .055, .75 * (1 - i / 15), 'bandpass', (i * 74 + Math.random() * 20) / 1000); };
export const croasse = (n = 2) => { const h = .92 + .16 * Math.random(); for (let i = 0; i < n; i++) voix({ dans: i * (.36 + .06 * Math.random()), vol: .60, hauteur: [[0, 430 * h], [.06, 520 * h], [.26, 400 * h]], force: [[.025, 1], [.17, .8], [.27, 0]], bouche: [[1150 * h, 3, 1.1], [1750 * h, 4, .8], [2900, 5, .3]], rape: .9, freqR: 71, souffle: .35 }); };
export const mesange = (k = 0) => { const n = 2 + (Math.random() * 3 | 0), b = [[4300, 3300], [5200, 4100], [3600, 4700]][k % 3]; for (let i = 0; i < n; i++) b.forEach((f, j) => voix({ onde: 'sine', dans: i * .30 + j * .13, vol: .085, hauteur: [[0, f * 1.04], [.10, f * .97]], force: [[.012, 1], [.07, .8], [.11, 0]] })); };
export const hulotte = () => { const h = d => (dans, a = 1) => voix({ onde: 'sine', dans, vol: .20 * a, hauteur: [[0, 395], [.1, 420], [d, 385]], force: [[.08, 1], [d * .7, .8], [d, 0]] }); h(.55)(0); h(.18)(1.1, .6); h(.9)(1.42); };
export const brame = () => { voix({ vol: .75, hauteur: [[0, 105], [.35, 190], [1.1, 170], [1.7, 95]], force: [[.18, .7], [.6, 1], [1.2, .8], [1.75, 0]], bouche: [[330, 2, 1], [820, 3, .55], [1500, 4, .2]], rape: .4, freqR: 33, souffle: .25 }); };
export const herbe = () => { for (let i = 0; i < 6; i++) coup(2600 + 1500 * Math.random(), .06, .34, 'bandpass', i * .07 + .03 * Math.random()); };
// la glace qui se fend sous les pieds, puis qui cède
export const fend = (n = 1) => { for (let i = 0; i < 2 + n; i++) coup(1500 + 1700 * Math.random(), .05 + .03 * n, .24 + .10 * n, 'bandpass', i * .045 + Math.random() * .04); };
export const brise = () => { fend(3); coup(170, .55, 1.7, 'lowpass', .05); coup(420, .30, 1.0, 'lowpass', .07); for (let i = 0; i < 9; i++) coup(500 + 900 * Math.random(), .18, .85 * (1 - i / 12), 'bandpass', .10 + i * .06); };
export const craque = () => { voix({ onde: 'sine', vol: .32, hauteur: [[0, 1500], [.05, 620], [.35, 210], [.9, 150]], force: [[.004, 1], [.10, .5], [.9, 0]] }); coup(1900, .05, .22); }; // la glace qui travaille
