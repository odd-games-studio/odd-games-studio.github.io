// La table, le livre, la bougie, les mains, les cartes : tout ce qu'on voit, rien des règles.
import * as T from './lib/three.module.min.js';
import { C, PAL, L, P0, P1, BASZ, piece, mat, scenePage, revenant, heros as faireHeros, vagues, terre, fond, fondMer, soleilMer } from './papier.js';
import { allumerReflets, plateau, objets, couvertureRayee, bougeoir, couverture, mainLecteur, habiller } from './table.js';
import { PAGES } from './regles.js';
import { LIEU } from './dessins.js';

export const ZX = [-5.25, 0, 5.25];                 // le milieu des trois cases
const POLICE = '"Iowan Old Style",Palatino,"Palatino Linotype",Georgia,serif', H = .62; // H : hauteur des pages
const ENCRE = '#2b2520', DOUX = '#6f6350', ROUGE = '#96321f', BLEU = '#2b4d61';
const R = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
let finesse = Math.min(devicePixelRatio, 1.75); R.setPixelRatio(finesse); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1; document.body.prepend(R.domElement); R.domElement.id = 'toile';
const S = new T.Scene(); S.background = new T.Color(0x0a0807); S.fog = new T.Fog(0x0a0807, 26, 46);
const cam = new T.PerspectiveCamera(35, 1.6, .5, 80); S.add(cam);
const POSES = { jeu: [[0, 17.6, 20.4], [0, 0, 2.15]], mer: [[9, 6.6, 13.2], [8.1, 1.5, 0]], haut: [[-3, 13, 15], [-1.5, 0, 0]] };
const cible = new T.Vector3(...POSES.jeu[1]); cam.position.set(...POSES.jeu[0]); cam.lookAt(cible);

// --- temps : on dessine peu quand rien ne bouge, pour ne pas chauffer ---
const anims = new Set(); const RAPIDE = /[?&]rapide/.test(location.search) ? 3 : 1; // pour les essais
let pret = false, vite = 1, reveil = 0, der = 0, t = 0;
export const presser = v => vite = v ? 4 : 1;
export function anime(ms, f, ease = x => x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2) { return new Promise(ok => { anims.add({ ms, f, ease, x: 0, ok }); }); }
export const pause = ms => anime(ms, () => {});
export const secouer = () => reveil = 40;
const bond = x => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2;
const vivants = new Set();
let arret = false; export const pas = ms => { arret = true; image(der + ms, 1); }; // pas à pas, pour le banc photo
function boucle(now) { requestAnimationFrame(boucle); if (!document.hidden && pret && !arret) image(now); }
// Au repos : 20 images par seconde ; 9 si personne ne touche à rien depuis 20 s ou si une autre fenêtre est devant. Moins de travail, moins de chaleur.
let geste0 = 0, suivi = false, moy = 16, nb = 0; for (const n of ['pointermove', 'pointerdown', 'keydown']) addEventListener(n, () => geste0 = performance.now(), { passive: true });
function image(now) {
  const actif = anims.size || reveil > 0; if (now - der < (actif ? 15 : now - geste0 > 20000 || !document.hasFocus() ? 110 : 48)) return;
  if (actif && suivi) { moy += (Math.min(200, now - der) - moy) * .05; if (++nb > 80 && moy > 36 && finesse > .9) { finesse = Math.max(.85, finesse * .8); R.setPixelRatio(finesse); taille(); nb = 0; moy = 16; } } suivi = actif; // machine lente : image un peu moins fine, mais fluide
  const dt = Math.min(60, now - der); der = now; t += dt / 1000; if (reveil > 0) reveil--;
  for (const a of [...anims]) { a.x = Math.min(1, a.x + dt * vite * RAPIDE / a.ms); a.f(a.ease(a.x)); if (a.x >= 1) { anims.delete(a); a.ok(); } }
  bougerCartes(dt); vivants.forEach(v => v(t));
  const f = (.93 + .05 * Math.sin(t * 7.3) * Math.sin(t * 3.1) + .02 * Math.sin(t * 17)) * lueur; spot.intensity = 430 * f; halo.intensity = 46 * f; flamme.scale.set(faim, (.95 + .1 * Math.sin(t * 6)) * faim, faim); flamme.rotation.z = .06 * Math.sin(t * 2.7);
  if (actif) R.shadowMap.needsUpdate = true; R.render(S, cam);
}
function taille() { const a = innerWidth / innerHeight, h = 2 * Math.atan(Math.tan(35 * Math.PI / 360) * Math.max(1, 1.6 / a)); cam.fov = h * 180 / Math.PI; cam.aspect = a; cam.updateProjectionMatrix(); R.setSize(innerWidth, innerHeight); secouer(); }

// --- images fabriquées ---
const toile = (l, h) => { const c = document.createElement('canvas'); c.width = l; c.height = h; return c; };
const texture = (c, mip = true) => { const x = new T.CanvasTexture(c); x.colorSpace = T.SRGBColorSpace; x.anisotropy = 8; if (!mip) { x.generateMipmaps = false; x.minFilter = T.LinearFilter; } return x; };
allumerReflets(R); S.add(plateau(), objets(), couvertureRayee());

// --- le livre ---
const livre = new T.Group(); S.add(livre);
const haut = x => H - .34 * Math.exp(-Math.abs(x) * 3.2) + .05 * Math.sin(Math.min(1, Math.abs(x) / L) * Math.PI); // la page se creuse vers la couture
const pageG = new T.MeshStandardMaterial({ roughness: 1, side: T.DoubleSide }), pageD = pageG.clone(), tranche = new T.MeshStandardMaterial({ color: 0xc9b78f, roughness: 1 });
function moitie(cote) {
  const G = new T.Group(), n = 40, v = [], uv = [], id = [];
  for (let i = 0; i <= n; i++) { const x = cote * L * (i / n) ** 1.6; for (const z of [P0, P1]) { v.push(x, haut(x), z); uv.push((x + L) / 2 / L, z === P0 ? 1 : 0); } if (i < n) { const a = i * 2; id.push(...(cote > 0 ? [a, a + 1, a + 2, a + 2, a + 1, a + 3] : [a, a + 2, a + 1, a + 2, a + 3, a + 1])); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals();
  const page = new T.Mesh(g, cote < 0 ? pageG : pageD); page.receiveShadow = true;
  const bloc = new T.Mesh(new T.BoxGeometry(L - .5, H - .16, P1 - P0 - .02), tranche); bloc.position.set(cote * (L + .48) / 2, (H - .16) / 2 + .09, (P0 + P1) / 2); bloc.castShadow = bloc.receiveShadow = true;
  const traits = new T.Group(); for (let k = 0; k < 5; k++) { const l = new T.Mesh(new T.BoxGeometry(L - .5, .012, .01), new T.MeshBasicMaterial({ color: 0x8d7b57 })); l.position.set(cote * (L + .48) / 2, .17 + k * .075, P1 + .004); traits.add(l); }
  const couv = couverture(L + .28, .13, P1 - P0 + .56); couv.position.set(cote * (L + .28) / 2, .065, (P0 + P1) / 2);
  G.add(page, bloc, traits, couv); return G;
}
const gauche = moitie(-1), droite = moitie(1), charniere = new T.Group(); charniere.position.y = H * .5; droite.position.y = -H * .5; charniere.add(droite); livre.add(gauche, charniere);
// La feuille qu'on tourne.
const F = 26, fg = new T.PlaneGeometry(1, 1, F, 1), fg2 = new T.BufferGeometry(), feuille = new T.Group(), recto = new T.Mesh(fg, new T.MeshStandardMaterial({ roughness: 1 })), verso = new T.Mesh(fg2, new T.MeshStandardMaterial({ roughness: 1, side: T.BackSide }));
{ const u = fg.attributes.uv, a = new Float32Array(u.count * 2); for (let i = 0; i < u.count; i++) { a[i * 2] = .5 - u.getX(i) / 2; a[i * 2 + 1] = u.getY(i); u.setX(i, .5 + u.getX(i) / 2); } fg2.setIndex(fg.index); fg2.setAttribute('position', fg.attributes.position); fg2.setAttribute('normal', fg.attributes.normal); fg2.setAttribute('uv', new T.BufferAttribute(a, 2)); }
feuille.add(recto, verso); recto.castShadow = true; recto.receiveShadow = verso.receiveShadow = true; feuille.visible = false; livre.add(feuille);
function plierFeuille(k) { const p = fg.attributes.position, a = k * Math.PI; let x = 0, y = H - .2; for (let i = 0; i <= F; i++) { const s = i / F, q = a + Math.sin(a) * .95 * (.35 - s); if (i) { x += Math.cos(q) * L / F; y += Math.sin(q) * L / F; } for (const r of [0, 1]) p.setXYZ(i + r * (F + 1), x, Math.max(y, haut(x) + .015), r ? P1 : P0); } p.needsUpdate = true; fg.computeVertexNormals(); }
const doux = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
function surFeuille(s) { const p = fg.attributes.position, i = Math.min(F - 1, Math.floor(s * F)), f = s * F - i, x0 = p.getX(i), y0 = p.getY(i), dx = p.getX(i + 1) - x0, dy = p.getY(i + 1) - y0, l = Math.hypot(dx, dy) || 1; return { x: x0 + dx * f, y: y0 + dy * f, nx: dy / l, ny: -dx / l }; } // un point de la page et le dessous de la feuille
// Le décor plié au fond : il se couche, la page tourne, le suivant se lève.
let decor = null;
async function lever(t) { const g = decor = fond(t); g.position.y = H - .03; livre.add(g); await anime(750, k => g.children.forEach((c, i) => { c.scale.y = (c.userData.sy ??= c.scale.y) * Math.max(.001, bond(Math.min(1, Math.max(0, k * 1.5 - .5 * i / g.children.length)))); }), x => x); }
async function coucher(ms = 350) { const g = decor; if (!g) return; decor = null; await anime(ms, k => g.children.forEach(c => c.scale.y = (c.userData.sy ?? 1) * Math.max(.001, 1 - k))); livre.remove(g); g.userData.jeter(); }
export async function tourner(t) { // t : la saison, de 1 à 7
  const av = pageG.map, neuf = terre(t); await Promise.all([coucher(), pause(150).then(() => approcher(L))]); recto.material.map = av; verso.material.map = neuf; pageD.map = neuf; feuille.visible = true; plierFeuille(0);
  await anime(1250, k => { plierFeuille(k); suivre(k, surFeuille(1 - .15 * doux(.02, .22, k) - .25 * doux(.45, 1, k))); ecarter(doux(.5, .8, k)); }); pageG.map = neuf; feuille.visible = false; av.dispose(); lever(t); aller(REPOS, 750, .7); await anime(350, k => ecarter(1 - k)); }
export function ouvrir(t = 1) { const av = pageG.map; pageG.map = pageD.map = terre(t); pageG.needsUpdate = pageD.needsUpdate = true; av?.dispose(); coucher(10); lever(t); }

// --- la dernière page : la mer ---
const mer = new T.Group(); mer.position.set(10.75, 0, 0); S.add(mer);
const feuilleMer = new T.Mesh(new T.BoxGeometry(4.5, .07, 9.5), new T.MeshStandardMaterial({ color: 0xefe4c8, roughness: 1 })); feuilleMer.position.set(0, .05, -.1); feuilleMer.receiveShadow = true; mer.add(feuilleMer);
const flots = vagues(4.2, 8, -4, .5, .62, ['#3f7488', '#5f93a4', '#2f5f78'], 'm'); flots.position.y = .1; mer.add(flots); vivants.add(flots.userData.vit);
const ciel = fondMer(); ciel.position.set(0, .08, -4.55); const soleil = soleilMer(); soleil.position.z = -4.4; mer.add(ciel, soleil);

// --- la bougie ---
const { G: chandelle, cire, meche, flamme } = bougeoir(); chandelle.position.set(-10.7, 0, -1.6); S.add(chandelle);
const anneau = new T.Mesh(new T.TorusGeometry(.62, .035, 6, 28).rotateX(Math.PI / 2), new T.MeshBasicMaterial({ color: 0xffa24a, toneMapped: false })); anneau.visible = false; chandelle.add(anneau);
const spot = new T.SpotLight(0xffdcb4, 950, 60, 1.05, .6, 1.75); spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.camera.near = 1; spot.shadow.bias = -.0006; spot.shadow.normalBias = .03; spot.shadow.radius = 5; spot.target.position.set(2.5, 0, .8); S.add(spot, spot.target);
const halo = new T.PointLight(0xffa850, 60, 16, 1.7); S.add(halo);
const lune = new T.DirectionalLight(0xfff6ea, 1.4); lune.position.set(4, 12, 16); S.add(lune, new T.HemisphereLight(0xfafaff, 0x7a6a54, 1.2));
let cireH = 3, lueur = 1, faim = 1; const hautBougie = n => .3 + n * .35;
function poserCire(h) { cireH = h; cire.position.y = meche.position.y = .4 + h; spot.position.set(-10.7, 1.8 + h + 2, 2.4); halo.position.set(-10.7, 1.6 + h, -1.2); }
poserCire(hautBougie(7));
export function bougie(n, apres = null, alerte = false) { const a = cireH, b = hautBougie(n); if (Math.abs(a - b) > .01) anime(800, k => poserCire(a + (b - a) * k)); anneau.visible = apres != null && apres !== n; anneau.position.y = .4 + hautBougie(apres ?? 0); anneau.material.color.set(alerte ? 0xff4a2a : 0xffa24a); secouer(); }
export const eteindre = (k = .06) => { const a = lueur; flamme.visible = k > .5; return anime(1100, x => lueur = a + (k - a) * x); };

// La flamme appelle la page qu'on lui tend, puis la mange. Le papier brûle d'un bord à l'autre, avec un liseré de braise.
export const attiser = v => { faim = v; secouer(); };
export const pointFlamme = () => { const p = flamme.getWorldPosition(new T.Vector3()); return ecran(p.x, p.y + .5, p.z); };
export function surBougie(ev) { const [x, y] = pointFlamme(), [, b] = ecran(-10.7, 0, -.4), l = Math.abs(ecran(-9.1, 1, -1.6)[0] - ecran(-10.7, 1, -1.6)[0]); return Math.abs(ev.clientX - x) < l && ev.clientY > y - l * 1.1 && ev.clientY < b; }
const braise = (() => { const n = 26, g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(n * 3), 3)); const m = new T.Points(g, new T.PointsMaterial({ color: 0xffa040, size: .11, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false })); m.visible = false; m.frustumCulled = false; S.add(m); return m; })();
export async function bruler(k) { const c = cartes.find(c => c.k === k); if (!c) return; cartes = cartes.filter(x => x !== c); if (tenue === c) tenue = null; const m = c.m, face = m.material[4], u = { value: 0 }; S.attach(m); m.castShadow = false;
  face.onBeforeCompile = p => { p.uniforms.feu = u; p.fragmentShader = p.fragmentShader.replace('#include <common>', `#include <common>
uniform float feu; float gr(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float br(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(gr(i), gr(i + vec2(1, 0)), f.x), mix(gr(i + vec2(0, 1)), gr(i + 1.), f.x), f.y); }`)
    .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float bord = vMapUv.y * .45 + vMapUv.x * .5 + .3 * br(vMapUv * 5.) + .12 * br(vMapUv * 17.) - feu * 1.45; if (feu > 0. && bord < 0.) discard;
if (feu > 0.) { float noir = smoothstep(.02, .2, bord), chaud = 1. - smoothstep(0., .05, bord); diffuseColor.rgb *= noir; totalEmissiveRadiance = totalEmissiveRadiance * noir + vec3(2.6, .85, .14) * chaud; }`); }; face.customProgramCacheKey = () => 'feu'; face.needsUpdate = true;
  m.material = [0, 0, 0, 0, face, 0].map(x => x || rien); face.color.set(0x8f8573); face.emissiveIntensity = .34; // si près de la flamme, le papier blanchirait
  const a = m.position.clone(), q = m.quaternion.clone(), t0 = m.scale.x, f = flamme.getWorldPosition(new T.Vector3()), t = 1.15, b = new T.Vector3(f.x + 1.12, f.y + .62, f.z + .3), qb = cam.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 0, 1), -.16));
  await anime(420, x => { m.position.lerpVectors(a, b, x); m.position.y += Math.sin(x * Math.PI) * .5; m.quaternion.slerpQuaternions(q, qb, x); m.scale.setScalar(t0 + (t - t0) * x); faim = 1.2 + .5 * x; });
  const P = braise.geometry.attributes.position, d = Array.from({ length: P.count }, () => [Math.random() - .5, Math.random(), .7 + Math.random(), Math.random() * 6]); braise.visible = true;
  await anime(1150, x => { u.value = x; lueur = 1 + .5 * Math.sin(x * Math.PI); faim = 1.7 + .8 * Math.sin(x * Math.PI) - .7 * x; d.forEach(([X, r, v, o], i) => { const y = Math.max(0, x * 1.5 - r * .5); P.setXYZ(i, b.x - .7 + x * .9 + X * 1.2 + .25 * Math.sin(o + y * 5), y > 0 ? b.y - 1 + y * 2.6 * v : -9, b.z + .1); }); P.needsUpdate = true; braise.material.opacity = 1 - x * x; }, x => x);
  braise.visible = false; lueur = 1; faim = 1; m.removeFromParent(); face.map.dispose(); face.dispose(); secouer(); }
const rien = new T.MeshBasicMaterial({ visible: false });

// --- les mains du lecteur ---
const mg = mainLecteur(-1), md = mainLecteur(1); mg.position.set(-8.35, H + .12, 4.7); md.position.set(8.35, H + .12, 4.7); S.add(mg, md);
// La main droite prend la page par le coin, la porte, puis la lisse à plat de l'autre côté.
const REPOS = md.userData.repos, melange = (a, b, k) => Object.fromEntries(Object.keys(a).map(q => [q, a[q] + (b[q] - a[q]) * k])); let geste = REPOS; const poser = g => md.userData.poser(geste = g);
const aller = (b, ms, arc = 0) => { const a = geste; return anime(ms, k => { const g = melange(a, b, k); g.y += Math.sin(k * Math.PI) * arc; poser(g); }); };
const saisie = (k, q) => { const y = q.y + q.ny * .17; return { x: q.x + q.nx * .17 - md.position.x, y: y - md.position.y, z: 3.75 - md.position.z, yaw: .5 + .35 * k, pitch: .12 - .17 * k + Math.max(0, y - H) * .07, roll: -.3 * (1 - k) - .8 * Math.sin(Math.PI * k), anc: 1, pince: doux(.02, .2, k) * (1 - doux(.5, .74, k)) }; };
const suivre = (k, q) => poser(saisie(k, q)), approcher = (bord, y = H - .12) => aller(saisie(0, { x: bord + .12, y: y + .17, nx: 0, ny: -1 }), 420, .25);
const ecarter = k => mg.position.set(-8.35 - 1.05 * k, H + .12 + .3 * Math.sin(k * Math.PI), 4.7); // la gauche laisse passer la page
// Un nouveau lecteur s'assoit : ses mains, à sa taille, arrivent du bas de l'écran.
export function asseoir(id) { habiller(id); poser(REPOS); mg.userData.poser(mg.userData.repos); return anime(1100, k => { mg.position.z = md.position.z = 13 - 8.3 * k; }, x => 1 - (1 - x) ** 3); }
let humeur = 1, retire = false; export const envie = n => humeur = n;
vivants.add(t => { // il tapote quand il s'ennuie, il se penche quand ça lui plaît
  const tape = humeur <= 3 ? Math.max(0, Math.sin(t * 5)) * (Math.sin(t * .9) > .1 ? 1 : 0) : 0; md.userData.tape(tape); md.position.z += ((retire ? 17 : 4.7) - md.position.z) * .06; md.position.x += ((humeur <= 3 ? 8.6 : humeur >= 8 ? 8.15 : 8.35) - md.position.x) * .06; });

// --- écrire sur le livre ---
function ecrire(g, lignes, l, taille, x0 = l / 2, y0 = 0, centre = true) { // lignes : [[mot, couleur, gras?]…] ou { t: taille, s: suite }
  let y = y0; for (const li of lignes) { const seg = li.s || li, T0 = taille * (li.t || 1), it = li.i ? 'italic ' : ''; const mots = seg.flatMap(([x, c, b, rond]) => String(x).split(/ (?![:;?!»])/).filter(Boolean).map(m => ({ m, c, b, rond })));
    const police = b => { g.font = `${it}${b ? 600 : 400} ${T0}px ${POLICE}`; }; const rangs = [[]]; let w = 0; police(false); const esp = g.measureText(' ').width;
    for (const m of mots) { police(m.b); m.w = m.rond ? T0 * 1.3 : g.measureText(m.m).width; if (w && w + m.w > l) { rangs.push([]); w = 0; } rangs.at(-1).push(m); w += m.w + esp; }
    for (const r of rangs) { const lt = r.reduce((s, m) => s + m.w + esp, -esp); let x = centre ? x0 - lt / 2 : x0; y += T0 * 1.2; for (const m of r) { police(m.b); g.fillStyle = m.c || ENCRE; if (m.rond) { g.beginPath(); g.arc(x + m.w / 2, y - T0 * .33, T0 * .62, 0, 7); g.fill(); g.fillStyle = '#fff6e2'; g.fillText(m.m, x + (m.w - g.measureText(m.m).width) / 2, y); } else g.fillText(m.m, x, y); x += m.w + esp; } } y += taille * (li.apres ?? .16); }
  return y; }
function panneau(l, h, k = 190, etire = 1.3) { const c = toile(l * k, h * k), g = c.getContext('2d'), x = texture(c), m = new T.Mesh(new T.PlaneGeometry(l, h), new T.MeshBasicMaterial({ map: x, transparent: true, toneMapped: false, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.renderOrder = 2;
  return { m, ecrit(lignes, tail, op = 1) { g.clearRect(0, 0, c.width, c.height); g.save(); g.scale(1, etire); let q = tail * k; for (let n = 0; n < 20 && ecrire(g, lignes, c.width * .97, q, c.width / 2) * etire > c.height; n++) { g.clearRect(0, 0, c.width, c.height); q *= .92; } g.restore(); x.needsUpdate = true; m.material.opacity = op; secouer(); } }; }
const textes = ZX.map(x => { const p = panneau(5.15, 3.42); p.m.position.set(x, H + .09, BASZ + .08 + 1.71); livre.add(p.m); return p; });
export const texte = (i, lignes, op = 1) => textes[i].ecrit(lignes, .33, op);
const texteM = panneau(4.2, 3.6); texteM.m.position.set(-.15, .1, 1.95); mer.add(texteM.m); export const texteMer = l => texteM.ecrit(l, .3);
export { ENCRE, DOUX, ROUGE, BLEU };

// --- les scènes qui se dressent ---
const ZS = -.85; let double = 1; export const numero = t => double = t;
const zones = [null, null, null], feux = [0, 1, 2].map(() => { const l = new T.PointLight(0xffa040, 0, 8, 1.6); S.add(l); return l; });
const jeter = g => g.traverse(o => { if (o.geometry && !o.userData.garde) o.geometry.dispose(); vivants.delete(o.userData.vit); });
export async function dresser(i, id) {
  plier(i); const g = scenePage(id, double); zones[i] = g; g.position.set(ZX[i], H - (i === 1 ? .08 : 0), ZS); livre.add(g); g.traverse(o => o.userData.vit && vivants.add(o.userData.vit));
  const f = g.userData.feu; if (f) { feux[i].color.set(f[3]); feux[i].position.set(ZX[i] + f[0], H + f[1], ZS + f[2]); }
  const e = g.children.map(c => ({ c, r: c.rotation.x, s: c.scale.y })); g.children.forEach(c => c.scale.y = .001);
  await anime(620, k => e.forEach(({ c, r, s }, n) => { const d = Math.min(1, Math.max(0, k * 1.5 - .5 * n / e.length)), b = bond(d); c.scale.y = s * Math.max(.001, b); c.rotation.x = r - (1 - d) * 1.1; if (f && zones[i] === g) feux[i].intensity = f[4] * k; }), x => x);
}
export function plier(i, ms = 220) { const g = zones[i]; if (!g) return; zones[i] = null; feux[i].intensity = 0; const e = g.children.map(c => c.scale.y); return anime(ms, k => g.children.forEach((c, n) => c.scale.y = e[n] * Math.max(.001, 1 - k))).then(() => { livre.remove(g); jeter(g); }); }

// --- le héros et ceux qui reviennent ---
const lui = faireHeros(); livre.add(lui); const HZ = .62; let tombe = false;
export function placer(x = -7.55) { tombe = false; lui.visible = true; lui.parent !== livre && livre.add(lui); lui.position.set(x, H, HZ); lui.rotation.set(0, 0, 0); lui.scale.setScalar(1.2); secouer(); }
placer();
export async function marcher(x, z = HZ, y = H, ms = 800) { const a = lui.position.clone(), b = lui.userData.b, [j, k2] = lui.userData.jambes; lui.rotation.y = -.45 * Math.sign(a.x - x) || 0; await anime(ms, k => { lui.position.set(a.x + (x - a.x) * k, a.y + (y - a.y) * k + Math.abs(Math.sin(k * 12)) * .07, a.z + (z - a.z) * k); b.rotation.z = Math.sin(k * 12) * .06; j.rotation.x = Math.sin(k * 12) * .5; k2.rotation.x = -j.rotation.x; }); b.rotation.z = 0; lui.rotation.y = 0; j.rotation.x = k2.rotation.x = 0; }
export const coup = () => anime(420, k => { lui.userData.b.rotation.z = Math.sin(k * Math.PI) * .4; lui.userData.b.position.x = -Math.sin(k * Math.PI) * .3; });
export const salut = () => anime(420, k => { lui.userData.b.position.y = Math.sin(k * Math.PI) * .35; });
export const tomber = () => { tombe = true; return anime(900, k => { lui.rotation.z = -k * 1.5; lui.position.y += (H + .25 - lui.position.y) * k * .2; }, x => x * x); };
export const traces = tr => { for (const k in lui.userData.tr) lui.userData.tr[k].visible = !!tr[k]; secouer(); };
export const cacher = () => lui.visible = false;
let autre = null;
// La plume sort seule de l'encrier et écrit dans la case laissée vide.
const plume = S.getObjectByName('plume'), encrier = plume.parent, rangee = { p: plume.position.clone(), q: plume.quaternion.clone() };
const ranger = () => { encrier.add(plume); plume.position.copy(rangee.p); plume.quaternion.copy(rangee.q); };
export async function ecrireSeul(i) {
  S.attach(plume); const a = plume.position.clone(), qa = plume.quaternion.clone(), qb = new T.Quaternion().setFromEuler(new T.Euler(-.35, .1, -.62)), b = new T.Vector3(ZX[i] - 1.5, H + .1, BASZ + .75);
  const vole = (de, vers, q0, q1, ms, arc) => anime(ms, k => { plume.position.lerpVectors(de, vers, k); plume.position.y += Math.sin(k * Math.PI) * arc; plume.quaternion.slerpQuaternions(q0, q1, k); });
  await vole(a, b, qa, qb, 750, 2.6);
  await anime(1050, k => { const l = Math.min(1, Math.floor(k * 2)), u = k * 2 - l; plume.position.set(b.x + 3 * Math.min(1, u * 1.08), b.y + .05 * Math.abs(Math.sin(k * 60)), b.z + l * .55 + .09 * Math.sin(k * 75)); }, x => x);
  return () => vole(plume.position.clone(), a, qb, qa, 700, 2.6).then(ranger);
}
export async function revient(type, i) { const g = revenant(type); autre = g; g.position.set(ZX[i] + 1.75, H, .7); livre.add(g); await anime(560, k => { g.scale.setScalar(Math.max(.001, k) * .95); g.position.x = ZX[i] + 1.95 - k * .75; }, bond); }
export async function repart() { const g = autre; if (!g) return; autre = null; await anime(320, k => g.scale.y = Math.max(.001, .95 * (1 - k))); g.removeFromParent(); jeter(g); }
// sur la plage, celui qui est entré dans la dernière phrase
export async function accompagne(type) { const g = revenant(type); autre = g; g.position.set(7.35, .12, 1.25); S.add(g); await anime(650, k => { g.scale.setScalar(Math.max(.001, k) * 1.02); g.position.x = 6.7 + k * .65; }, bond); }
// le signet choisi avance vers le lecteur
export function choisir(cle) { for (const [k, r] of rubans) { const but = P1 + .1 + (k === cle ? .55 : 0), a = r.g.position.z; r.m.material.emissiveIntensity = k === cle ? .7 : .22; if (Math.abs(a - but) > .01) anime(220, x => r.g.position.z = a + (but - a) * x); } secouer(); }


// --- les signets ---
const rubans = new Map(), long = n => 1.64 + Math.min(6, n) * .09;
export function signets(liste) { // { cle, n, bon, lieu, titre, vaut, puis }
  const pas = Math.min(2.16, 12.9 / Math.max(1, liste.length)), garde = new Set(liste.map(f => f.cle));
  for (const [k, r] of rubans) if (!garde.has(k)) { rubans.delete(k); anime(420, x => { r.m.scale.z = Math.max(.001, 1 - x); r.m.material.opacity = 1 - x; }).then(() => { S.remove(r.g); r.m.geometry.dispose(); r.m.material.map.dispose(); }); }
  liste.forEach((f, i) => { let r = rubans.get(f.cle); const x = -5.3 + i * pas + (pas - 2.16) / 2;
    if (!r) { const c = toile(400, 480), g = new T.Group(), geo = new T.PlaneGeometry(2.04, 2.45, 1, 12).rotateX(-Math.PI / 2).translate(0, 0, 1.225), p = geo.attributes.position; for (let k = 0; k < p.count; k++) { const z = p.getZ(k); p.setY(k, .13 + .5 * Math.exp(-z * z * 5) + .03 * Math.sin(z * 4)); } geo.computeVertexNormals();
      const m = new T.Mesh(geo, new T.MeshStandardMaterial({ map: texture(c), transparent: true, roughness: .9, side: T.DoubleSide, emissive: 0xffffff, emissiveIntensity: .22 })); m.material.emissiveMap = m.material.map; m.castShadow = true; m.receiveShadow = true; g.add(m); g.position.set(x, 0, P1 + .1); S.add(g); r = { g, m, c, cle: f.cle }; m.userData.signet = f.cle; rubans.set(f.cle, r); anime(500, k => m.scale.z = Math.max(.001, k)); }
    if (Math.abs(r.g.position.x - x) > .01) { const a = r.g.position.x; anime(350, k => r.g.position.x = a + (x - a) * k); }
    const h = long(f.n) / 2.45 * 480, g = r.c.getContext('2d'); r.f = f; g.clearRect(0, 0, 400, 480); const tissu = f.lieu === 'chien'; g.fillStyle = tissu ? '#7d4a3c' : f.bon ? '#36586a' : '#96392a'; g.beginPath(); g.moveTo(8, 0); g.lineTo(392, 0); g.lineTo(392, h); g.lineTo(200, h - 34); g.lineTo(8, h); g.fill(); if (tissu) { g.fillStyle = '#c9b083'; for (const [x, l] of [[8, 9], [24, 9], [38, 4], [383, 9], [367, 9], [358, 4]]) g.fillRect(x, 0, l, h - 6 - Math.min(x, 392 - x) * .17); } else { g.strokeStyle = 'rgba(255,240,205,.35)'; g.lineWidth = 3; g.strokeRect(18, -5, 364, h - 44); }
    g.save(); g.translate(tissu ? 50 : 26, 30); g.scale(3, 3); dessinerLieu(g, f.lieu, '#f6ecd3'); g.restore();
    const y = ecrire(g, [[[f.titre, '#f6ecd3']]], 290, 45, 222, 18); ecrire(g, [{ t: 1.12, s: [[f.vaut, '#fffaf0', 1]] }, ...(f.puis ? [{ i: 1, s: [[f.puis, '#e4d6b8']] }] : [])], 370, 44, 200, y - 6); r.m.material.map.needsUpdate = true; });
  secouer();
}
export function eclairer(lieu) { for (const r of rubans.values()) r.m.material.emissiveIntensity = r.f.lieu === lieu ? .62 : .22; secouer(); }
function dessinerLieu(g, lieu, c) { for (const [, a, d] of LIEU[lieu].matchAll(/<path([^>]*?) d="([^"]+)"/g)) { const p = new Path2D(d); if (a.includes('fill="none"')) { g.strokeStyle = c; g.lineWidth = 1.9; g.lineCap = 'round'; g.stroke(p); } else { g.fillStyle = c; g.fill(p); } } }

// --- les cartes ---
// Les images des cartes sont de vraies photos des scènes en papier.
const images = {}; export async function preparer() { await document.fonts?.ready; const M = new T.Scene(), k = new T.PerspectiveCamera(33, 7 / 4, .1, 40); k.position.set(-.8, 2.3, 6.2); k.lookAt(0, 1.42, -.9); M.background = new T.Color('#c3dcda'); const so = new T.DirectionalLight(0xfff0da, 3); so.position.set(-5, 6, 7); M.add(so, new T.HemisphereLight(0xffffff, 0xb8a688, 2.1));
  const sol = new T.Mesh(new T.CircleGeometry(9, 40).rotateX(-Math.PI / 2).scale(1, 1, .75), new T.MeshStandardMaterial({ color: PAL[1].terre[1], roughness: 1 })); sol.position.z = -.6; M.add(sol); R.setPixelRatio(1); R.setSize(700, 400, false);
  for (const id of Object.keys(PAGES)) { const g = scenePage(id, 2); g.traverse(o => o.userData.vit?.(1)); M.add(g); R.render(M, k); const c = toile(700, 400); c.getContext('2d').drawImage(R.domElement, 0, 0); images[id] = c; M.remove(g); jeter(g); await new Promise(ok => setTimeout(ok)); }
  R.setPixelRatio(finesse); taille(); pret = true; }
const CL = 1.66, CH = 2.12, geoCarte = new T.BoxGeometry(CL, CH, .025), dosCarte = new T.MeshStandardMaterial({ color: 0xcdbb92, roughness: 1 });
const main = new T.Group(); main.position.set(0, 0, -14); cam.add(main); let cartes = [];
const brouillon = toile(8, 8).getContext('2d'); // pour mesurer un texte avant de l'écrire
function peindre(c, d) { const cle = JSON.stringify(d); if (c.cle === cle) return; c.cle = cle; const g = c.c.getContext('2d'), W = 498, Hh = 636; if (d.vierge) { g.fillStyle = '#e6d8b6'; g.fillRect(0, 0, W, Hh); g.strokeStyle = '#a08c62'; g.lineWidth = 5; g.strokeRect(16, 16, W - 32, Hh - 32); c.m.material[4].map.needsUpdate = true; return; } g.fillStyle = '#f1e7cf'; g.fillRect(0, 0, W, Hh); g.strokeStyle = d.appel === 'bon' ? '#36586a' : d.appel ? '#96392a' : '#b3a07a'; g.lineWidth = d.appel ? 18 : 5; g.strokeRect(g.lineWidth / 2, g.lineWidth / 2, W - g.lineWidth, Hh - g.lineWidth);
  g.save(); g.translate(26, 24); g.scale(3, 3); dessinerLieu(g, d.lieu, DOUX); g.restore(); g.fillStyle = DOUX; g.font = `38px ${POLICE}`; g.fillText(d.nomLieu, 84, 62);
  if (d.force != null) { g.fillStyle = ROUGE; g.beginPath(); g.arc(W - 60, 58, 40, 0, 7); g.fill(); g.fillStyle = '#fff6e2'; g.font = `600 50px ${POLICE}`; g.textAlign = 'center'; g.fillText(d.force, W - 60, 76); g.textAlign = 'left'; }
  g.drawImage(images[d.id], 30, 96, W - 60, (W - 60) * 4 / 7); if (d.echo) { const y0 = 96 + (W - 60) * 4 / 7 - 58; g.fillStyle = '#a8701a'; g.fillRect(30, y0, W - 60, 58); g.fillStyle = '#fff6e2'; let q = 47; do g.font = `italic 600 ${q}px ${POLICE}`; while (g.measureText(d.echo).width > W - 84 && --q > 20); g.textAlign = 'center'; g.fillText(d.echo, W / 2, y0 + 43); g.textAlign = 'left'; } const y = ecrire(g, [{ t: 1.3, s: [[d.nom, ENCRE, 1]] }], 450, 42, W / 2, 346); let q = 53; while (q > 36 && ecrire(brouillon, [[[d.texte, '#40372c']]], 452, q, W / 2, y - 2) > Hh - 22) q -= 2; ecrire(g, [[[d.texte, '#40372c']]], 452, q, W / 2, y - 2); c.m.material[4].map.needsUpdate = true; }
export function poserMain(liste) { // une carte par place : { k, id, …, case: -1 ou 0..2 }
  const vues = new Set(liste.map(d => d.uid)); cartes = cartes.filter(c => vues.has(c.uid) || (c.m.parent.remove(c.m), c.m.material[4].map.dispose(), false));
  liste.forEach((d, n) => { let c = cartes.find(c => c.uid === d.uid);
    if (!c) { const cv = toile(498, 636), face = new T.MeshStandardMaterial({ map: texture(cv), roughness: 1, color: 0xfffaf0, emissive: 0xffffff, emissiveIntensity: .42 }); face.emissiveMap = face.map; const m = new T.Mesh(geoCarte, [dosCarte, dosCarte, dosCarte, dosCarte, face, dosCarte]); m.castShadow = true; m.receiveShadow = true; main.add(m); m.position.set(7, -5.5, 0); c = { uid: d.uid, m, c: cv, survol: 0, case: -1 }; m.userData.carte = c; cartes.push(c); }
    c.k = d.k; peindre(c, d.face); const x = (n - (liste.length - 1) / 2) * 1.8;
    if (d.case !== c.case) { (d.case >= 0 ? livre : main).attach(c.m); c.case = d.case; }
    if (d.case >= 0) { c.p = new T.Vector3(ZX[d.case], H + .03, -1.6); c.q = new T.Quaternion().setFromEuler(new T.Euler(-Math.PI / 2, 0, 0)); c.s = .02; }
    else { c.p = new T.Vector3(x - .2, -3.16 - Math.abs(x) * .025, .02 * n); c.q = new T.Quaternion().setFromEuler(new T.Euler(-.12, 0, -x * .012)); c.s = 1; } });
  secouer();
}
let tenue = null;
function bougerCartes(dt) { const f = 1 - Math.exp(-dt * .013), v = new T.Vector3(); for (const c of cartes) { if (c === tenue) continue; v.copy(c.p); const gros = c.case < 0 && c.survol, s = gros ? 1.16 : c.s; if (gros) { v.y += .46; v.z += .5; } if (c.m.position.distanceTo(v) > .004 || Math.abs(c.m.scale.x - s) > .004) reveil = Math.max(reveil, 3); c.m.position.lerp(v, f); c.m.quaternion.slerp(c.q, f); c.m.scale.setScalar(c.m.scale.x + (s - c.m.scale.x) * f); } }
export const montrerMain = v => { main.visible = v; };

// --- la souris ---
const ray = new T.Raycaster(), sou = new T.Vector2(); const vise = ev => { sou.set(ev.clientX / innerWidth * 2 - 1, 1 - ev.clientY / innerHeight * 2); ray.setFromCamera(sou, cam); };
export function sous(ev) { vise(ev); const r = main.visible && ray.intersectObjects(cartes.map(c => c.m), false)[0]; if (r) return { carte: r.object.userData.carte.k }; const s = ray.intersectObjects([...rubans.values()].map(r => r.m), false)[0]; if (s) return { signet: s.object.userData.signet }; const i = caseSous(ev); if (i >= 0 && zones[i]) return { case: i }; return {}; }
const sol = new T.Plane(new T.Vector3(0, 1, 0), -H);
export function caseSous(ev) { vise(ev); const p = ray.ray.intersectPlane(sol, new T.Vector3()); if (!p || p.z > 5.3 || p.z < -8 || Math.abs(p.x) > 8.6) return -1; return p.x < -2.6 ? 0 : p.x > 2.6 ? 2 : 1; }
export function survoler(k) { for (const c of cartes) c.survol = c.k === k ? 1 : 0; reveil = Math.max(reveil, 3); }
export function tenir(k, ev) { if (k == null) { tenue = null; secouer(); return; } if (!tenue) { tenue = cartes.find(c => c.k === k); if (tenue.case >= 0) { main.attach(tenue.m); tenue.case = -2; tenue.m.quaternion.identity(); } } vise(ev); const p = ray.ray.intersectPlane(new T.Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(new T.Vector3()), main.localToWorld(new T.Vector3(0, 0, 1))), new T.Vector3()); if (p) tenue.m.position.copy(main.worldToLocal(p)); tenue.m.scale.setScalar(1); secouer(); }
const repere = piece(new T.BoxGeometry(5, .02, 4.2), C.ocre, 0, H + .07, -2, { lisse: 1 }); repere.material = new T.MeshBasicMaterial({ color: 0xfff3cf, transparent: true, opacity: .35 }); repere.castShadow = false; repere.visible = false; livre.add(repere);
export const viser = i => { repere.visible = i >= 0; if (i >= 0) repere.position.x = ZX[i]; secouer(); };
const cadres = ZX.map((x, i) => { const g = new T.BufferGeometry().setFromPoints([[-1.9, -1.2], [1.9, -1.2], [1.9, 1.5], [-1.9, 1.5]].map(([a, b]) => new T.Vector3(x + a, H + .08, -1.75 + b))), l = new T.LineLoop(g, new T.LineDashedMaterial({ color: 0xfff6dc, dashSize: .16, gapSize: .12 })); l.computeLineDistances(); livre.add(l); return l; });
export const cadre = vides => cadres.forEach((c, i) => c.visible = !!vides[i]);

// Où se trouve un point du monde sur l'écran (pour les étiquettes).
export function ecran(x, y, z) { const p = new T.Vector3(x, y, z).project(cam); return [(p.x + 1) / 2 * innerWidth, (1 - p.y) / 2 * innerHeight]; }
// le rectangle que des objets occupent à l'écran : [gauche, haut, largeur, hauteur]
const boite = (...l) => { if (!l.length) return null; const X = [], Y = [], v = new T.Vector3(); for (const m of l) { m.updateWorldMatrix(true, false); m.geometry.boundingBox || m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { v.set(x, y, z).applyMatrix4(m.matrixWorld); const p = ecran(v.x, v.y, v.z); X.push(p[0]); Y.push(p[1]); } } const g = Math.min(...X), h = Math.min(...Y); return [g, h, Math.max(...X) - g, Math.max(...Y) - h]; };
export const boiteSignet = cle => boite(rubans.get(cle).m);
export const boites = { carte: k => boite(cartes.find(c => c.k === k).m), main: () => boite(...cartes.filter(c => c.case < 0).map(c => c.m)), zone: i => boite(textes[i].m), deux: () => boite(textes[0].m, textes[1].m), mer: () => boite(texteM.m), signets: () => boite(...[...rubans.values()].map(r => r.m)), bougie: () => { const [x, y] = pointFlamme(), [, b] = ecran(-10.7, 0, -.4), l = Math.abs(ecran(-9.3, 1, -1.6)[0] - ecran(-10.7, 1, -1.6)[0]); return [x - l, y - l * .8, 2 * l, b - y + l * .8]; } };
export const tete = () => { const p = lui.getWorldPosition(new T.Vector3()); return ecran(p.x, p.y + 2.75, p.z); };
export const pointCarte = k => { const c = cartes.find(c => c.k === k), p = c.m.getWorldPosition(new T.Vector3()); return ecran(p.x, p.y, p.z); };
export function camera(nom, ms = 1600) { const a = cam.position.clone(), b = cible.clone(), [p, q] = POSES[nom].map(v => new T.Vector3(...v)); return anime(ms, k => { cam.position.lerpVectors(a, p, k); cible.lerpVectors(b, q, k); cam.lookAt(cible); }); }

// --- les fins ---
export async function versLaMer() { S.attach(lui); retire = true; await marcher(8.9, 1.1, .12, 1300); await pause(500); }
export async function merSOuvre() { const l = [...flots.children]; await anime(1500, k => { flots.scale.y = 1 - .82 * k; soleil.position.y = 2.35 + .55 * k; soleil.scale.setScalar(1 + .25 * k); }); const g = autre, a = g?.position.x, z = g?.position.z; if (g) anime(1100, k => g.position.set(a + 1.5 * k, .12 + Math.abs(Math.sin(k * 12)) * .06, z - .75 * k)); await marcher(10.2, .2, .12, 1100); }
export async function merSeLeve() { await anime(1500, k => { flots.scale.y = 1 + 1.1 * k; flots.position.z = 2.2 * k; }); lui.visible = false; }
export async function fermer() { cacher(); textes.forEach(p => p.ecrit([], .2)); cadre([]); await Promise.all([0, 1, 2].map(i => plier(i, 400)).concat(coucher(400))); await approcher(L + .3, .5); await anime(1800, k => { const a = Math.PI * k, h = H * .5, r = L + .3 - 2.6 * doux(.45, 1, k); charniere.rotation.z = a; charniere.position.y = h + .74 * k; suivre(k, { x: r * Math.cos(a) + h * Math.sin(a), y: Math.max(.67, h + .74 * k + r * Math.sin(a) - h * Math.cos(a)), nx: Math.sin(a), ny: -Math.cos(a) }); ecarter(doux(.5, .8, k)); }, x => x * x * (3 - 2 * x)); await pause(300); }
export function remettre(s = 1) { retire = false; lueur = 1; flamme.visible = true; charniere.rotation.z = 0; charniere.position.y = H * .5; poser(REPOS); ecarter(0); md.position.set(8.35, H + .12, 4.7); flots.scale.y = 1; flots.position.z = 0; soleil.position.y = 2.35; soleil.scale.setScalar(1); double = s; ranger(); ouvrir(s); placer(); [0, 1, 2].forEach(i => plier(i, 10)); if (autre) repart(); signets([]); return camera('jeu', 700); }

export const compte = () => R.info.render.frame;
export const mesures = () => ({ appels: R.info.render.calls, triangles: R.info.render.triangles, geometries: R.info.memory.geometries, textures: R.info.memory.textures });
addEventListener('resize', taille); taille(); requestAnimationFrame(boucle);
export const regarder = (p, c, f) => { cam.position.set(...p); cam.lookAt(...c); cam.fov = f; cam.updateProjectionMatrix(); secouer(); }; // pour le banc photo
export const chrono = (n = 60) => { const g = R.getContext(), p = new Uint8Array(4), d = []; for (let i = 0; i < n; i++) { const a = performance.now(); R.shadowMap.needsUpdate = i % 2 === 0; R.render(S, cam); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); d.push(performance.now() - a); } const m = k => d.filter((_, i) => i > 9 && i % 2 === k).sort((a, b) => a - b)[Math.floor((n - 10) / 4)].toFixed(1); return `avec ombres ${m(0)} ms, sans ${m(1)} ms, ${R.info.render.triangles} triangles`; };
