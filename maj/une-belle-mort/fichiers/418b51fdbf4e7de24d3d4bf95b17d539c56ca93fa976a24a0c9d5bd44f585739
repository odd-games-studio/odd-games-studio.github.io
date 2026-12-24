// La table de jeu en 3D : cartes, figurines, tapis, caméra, lumière, image finale.
import * as T from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Parts, M, C, MAT, U, solid, dimmed, box, cyl, cone, ico, sph, rbox, tor } from './kit.js';
import * as Folk from './folk.js';
import * as Decor from './decor.js';
import { edge, rugTex } from './faces.js';
import { flames, sub } from './places.js';

export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const coarse = matchMedia('(pointer: coarse)').matches;
export const time = { slow: 1, left: 0, fast: 1 }; // ralenti d'un impact, ou avance rapide demandée d'un clic
export const slowmo = (k, ms) => { if (!calm && time.fast === 1) { time.slow = k; time.left = ms; } };
export const wait = ms => new Promise(r => setTimeout(r, ms));
const lerp = (a, b, t) => a + (b - a) * t, PI = Math.PI; export const ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
let R, cam, comp, table, snow, embers, key, decor, torch = []; export let scene;
const clock = new T.Clock(), tweens = new Set(), ticks = new Set();
export const cards = new Map(), figs = new Map();
export const view = { pos: new T.Vector3(3, 1.4, 17), look: new T.Vector3(0, 2.4, -20), tPos: new T.Vector3(3, 1.4, 17), tLook: new T.Vector3(0, 2.4, -20), locked: true, shake: 0, aurora: 0, speed: 3, home: null };
export const onTick = f => (ticks.add(f), () => ticks.delete(f));
export function tween(ms, fn, e = ease) { if (calm) ms = Math.min(ms, 160); return new Promise(res => tweens.add({ t: 0, ms, fn, e, res })); }

export const hold = ms => new Promise(res => tweens.add({ t: 0, ms, fn: () => { }, e: x => x, res })); // une attente qui suit le ralenti
// La teinte du jeu : plus une couleur est vive, plus elle est calmée ; ombres froides, lumières chaudes. Placé dans le rendu lui-même, donc identique sur téléphone.
T.ShaderChunk.tonemapping_pars_fragment = T.ShaderChunk.tonemapping_pars_fragment.replace('vec3 ACESFilmicToneMapping(', 'vec3 acesBrut(') + `
vec3 ACESFilmicToneMapping(vec3 x){vec3 c=acesBrut(x);float l=dot(c,vec3(.2126,.7152,.0722)),a=max(c.r,max(c.g,c.b)),b=min(c.r,min(c.g,c.b)),s=(a-b)/(a+.001),g=smoothstep(0.,.4,(c.g-max(c.r,c.b))/(a+.001));
c=mix(vec3(l),c,1.-.20*smoothstep(.3,.95,s)-.10*g);float r=smoothstep(0.,.3,(c.r-max(c.g,c.b))/(a+.001));return clamp(c*mix(mix(vec3(.92,.97,1.05),vec3(1.,.97,.88),r),vec3(1.01,1.,.965),smoothstep(.0,.35,l)),0.,1.);}`;
const GRADE = { uniforms: { tDiffuse: { value: null }, px: { value: new T.Vector2() }, blur: { value: 1 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `varying vec2 u;uniform sampler2D tDiffuse;uniform vec2 px;uniform float blur;void main(){float k=smoothstep(.90,1.,u.y)*blur*.6;vec3 c=texture2D(tDiffuse,u).rgb;
  if(k>.01){vec3 a=c;float w=1.;for(int i=0;i<12;i++){float g=float(i)*2.4;vec2 o=vec2(cos(g),sin(g))*sqrt(float(i)+.6)*1.25*k*px;a+=texture2D(tDiffuse,u+o).rgb;w+=1.;}c=a/w;}
  vec2 q=u-.5;c*=1.-dot(q,q)*.62;c=c*c*(3.-2.*c)*.34+c*.66;gl_FragColor=vec4(c,1.);}` };
// ---------- Mode allégé : si l'image traîne, le jeu baisse ses effets tout seul, un cran à la fois ----------
const QKEY = 'une-belle-mort-rendu', LEVELS = [{ pr: coarse ? 1.6 : 1.5, fx: 1, sm: coarse ? 1024 : 2048, sh: 1, sn: 1 }, { pr: 1.25, fx: 1, sm: 1024, sh: 1, sn: 1 }, { pr: 1.1, fx: 0, sm: 1024, sh: 2, sn: .5 }, { pr: .85, fx: 0, sm: 512, sh: 4, sn: .25 }];
export const quality = { mode: 'auto', level: 0, cap: false }; let wins = [], warm = 0, before = 0, from = 0, fno = 0;
try { Object.assign(quality, JSON.parse(localStorage.getItem(QKEY)) || {}); } catch {} if (!LEVELS[quality.level]) quality.level = 0;
const saveQ = () => { try { localStorage.setItem(QKEY, JSON.stringify(quality)); } catch {} };
function applyQ() { const q = LEVELS[quality.level]; R.setPixelRatio(Math.min(devicePixelRatio, q.pr)); if (key.shadow.mapSize.x !== q.sm) { key.shadow.mapSize.setScalar(q.sm); key.shadow.map?.dispose(); key.shadow.map = null; } R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = true; snow.geometry.setDrawRange(0, Math.round(snow.geometry.attributes.position.count * q.sn)); wins = []; warm = 0; resize(); }
// ---------- Économie : l'écran n'est redessiné vite que si quelque chose bouge ----------
export const eco = { seen: 0, drawn: 0, fps: 0, asleep: false }; let busyTill = 0, force1 = true, lastDraw = 0;
export const wake = (ms = 900) => { busyTill = Math.max(busyTill, performance.now() + ms); };
const moving = () => tweens.size > 0 || time.fast > 1 || time.left > 0 || view.shake > 0 || view.pos.distanceToSquared(view.tPos) > .004 || view.look.distanceToSquared(view.tLook) > .004;
const pace = now => quality.mode === 'beau' ? 60 : eco.asleep ? 12 : now < busyTill || moving() ? quality.mode === 'leger' ? 40 : 60 : quality.mode === 'leger' ? 20 : 30;
addEventListener('blur', () => { eco.asleep = true; }); for (const e of ['focus', 'pointerdown', 'pointermove', 'keydown', 'wheel', 'resize']) addEventListener(e, () => { eco.asleep = false; wake(); }, { passive: true });
export function setQuality(mode) { quality.mode = mode; quality.level = mode === 'leger' ? 3 : 0; quality.cap = false; before = 0; saveQ(); applyQ(); }
// ms : le temps réel entre deux images. On juge sur la médiane, jamais pendant un chargement ou un retour d'onglet.
export function judge(ms) {
  if (quality.mode !== 'auto' || quality.cap || document.hidden || ms > 250) { if (ms > 250) { wins = []; warm = 0; } return; }
  if ((warm += ms) < 2500) return; wins.push(ms); if (wins.length < 80) return; const m = [...wins].sort((a, b) => a - b)[40]; wins = [];
  if (m <= 25) { before = 0; return; }
  if (quality.level < LEVELS.length - 1) { if (!before) { before = m; from = quality.level; } quality.level++; }
  else if (before && m > before * .88) { quality.level = from; quality.cap = true; before = 0; } // tout baisser n'a rien changé : l'appareil bride l'image (économie d'énergie), on rend les effets
  else return; saveQ(); applyQ();
}
export function init(canvas) {
  R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'default' }); R.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.6 : 1.75)); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.toneMapping = T.ACESFilmicToneMapping;
  scene = new T.Scene(); scene.fog = new T.Fog('#889', 45, 210); cam = new T.PerspectiveCamera(33, 1, .3, 700);
  key = new T.DirectionalLight('#ffd2a0', 3); key.castShadow = true; key.shadow.mapSize.setScalar(coarse ? 1024 : 2048); key.shadow.bias = -.0005; key.shadow.normalBias = .035; key.shadow.radius = 4; scene.add(key, key.target);
  decor = Decor.build(scene, R, coarse); decor.set(0);
  const tp = new Parts(6, .02); tp.add(cyl(.09, .12, 3.4, 8), C.dark, [0, -.8, 0]); tp.add(cyl(.34, .16, .36, 9), C.black, [0, .98, 0], [], 1, { flat: true }); for (let i = 0; i < 5; i++) tp.add(ico(.12, 1), i % 2 ? C.dark : C.ember, [Math.sin(i * 1.3) * .16, 1.16, Math.cos(i * 1.3) * .16]); const tg = tp.geo();
  for (let i = 0; i < 2; i++) { const g = new T.Group(); g.add(solid(tg)); const f = flames(g, [0, 1.15, 0], 1.7), l = new T.PointLight('#ff9a4c', 30, 13, 1.7); l.position.y = 2.1; g.add(l); scene.add(g); torch.push({ g, f, l }); }
  const N = coarse ? 200 : 520, sp = new Float32Array(N * 3); for (let i = 0; i < N; i++) { sp[i * 3] = (Math.random() - .5) * 44; sp[i * 3 + 1] = Math.random() * 18 - 3; sp[i * 3 + 2] = (Math.random() - .5) * 40; }
  snow = new T.Points(new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(sp, 3)), new T.PointsMaterial({ map: dot(), color: '#fff', size: .1, transparent: true, opacity: .7, depthWrite: false })); snow.frustumCulled = false; scene.add(snow);
  const EN = 320; embers = new T.Points(new T.BufferGeometry(), new T.PointsMaterial({ map: dot(), size: .17, vertexColors: true, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); embers.geometry.setAttribute('position', new T.BufferAttribute(new Float32Array(EN * 3).fill(-99), 3)); embers.geometry.setAttribute('color', new T.BufferAttribute(new Float32Array(EN * 3), 3)); embers.frustumCulled = false; embers.p = Array.from({ length: EN }, () => ({ l: 0 })); embers.i = 0; scene.add(embers);
  if (!coarse) { comp = new EffectComposer(R, new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, samples: 4 })); comp.addPass(new RenderPass(scene, cam)); comp.addPass(new UnrealBloomPass(new T.Vector2(256, 256), .3, .5, 1.0)); comp.addPass(new OutputPass()); comp.addPass(comp.grade = new ShaderPass(GRADE)); }
  applyQ(); let fast = 0; R.setAnimationLoop(t => { eco.seen++; const hz = pace(t); if (!force1 && t - lastDraw < 1000 / hz - 4) return; if (hz >= 60 && fast) judge(t - lastDraw); fast = hz >= 60; lastDraw = t; force1 = false; eco.drawn++; frame(0); });
}
let dotT; function dot() { if (dotT) return dotT; const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d'), g = x.createRadialGradient(16, 16, 0, 16, 16, 16); g.addColorStop(0, '#fff'); g.addColorStop(1, '#fff0'); x.fillStyle = g; x.fillRect(0, 0, 32, 32); return dotT = new T.CanvasTexture(c); }
export function size() { const c = R.domElement; return [c.clientWidth || innerWidth, c.clientHeight || innerHeight]; }
export function resize() { const [w, h] = size(); R.setSize(w, h, false); if (comp) { comp.setPixelRatio(R.getPixelRatio()); comp.setSize(w, h); comp.grade.uniforms.px.value.set(1 / w, 1 / h); } cam.aspect = w / h; cam.updateProjectionMatrix(); }
let gale = 0; export const setMood = (i, y) => { decor.set(i, y); gale = i === 4 ? 1 : 0; snow.material.size = gale ? .17 : .1; snow.material.opacity = gale ? .9 : .7; };
export const setBlur = v => comp && (comp.grade.uniforms.blur.value = v);
export function light(cx, cz, r) { Object.assign(key.shadow.camera, { left: -r, right: r, top: r, bottom: -r, near: 1, far: 70 }); key.shadow.camera.updateProjectionMatrix(); key.target.position.set(cx, 0, cz); key.position.set(cx + 9, 21, cz + 11); }

// ---------- Table et tapis ----------
const rounded = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
let tKey = '', tl = null; export let sites = null; // où sont le marchand, les Légendes et les îles
export function setTable(b, e, wide) {
  sites = decor.world({ cx: (e.x0 + e.x1) / 2, cz: (e.z0 + e.z1) / 2, hx: (e.x1 - e.x0 + .7) / 2 + .3, hz: (e.z1 - e.z0 + .7) / 2 + .3 }, wide);
  const k = [b.x0, b.x1, b.z0, b.z1].map(v => v.toFixed(1)).join(); if (k === tKey) return; tKey = k; if (table) { scene.remove(table); table.geometry.dispose(); }
  const w = b.x1 - b.x0 + .7, d = b.z1 - b.z0 + .7, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2; table = planks(b); scene.add(table); torches(home = { cx, cz, w, d }); decor.board({ cx, cz, hx: w / 2 + .3, hz: d / 2 + .3 }); tl = { cx, cz, r: Math.max(w, d) / 2 + 2 }; light(tl.cx, tl.cz, tl.r);
}
let home = null; export const setFar = f => decor.setFar(f);
export const torches = (q = home) => q && torch.forEach((t, i) => t.g.position.set(q.cx + (i ? 1 : -1) * (q.w / 2 + .06), 0, q.cz - q.d / 2 - .06));
export function planks(b) { // un plateau de bois, sur son radeau
  const p = new Parts(12, .02), w = b.x1 - b.x0 + .7, d = b.z1 - b.z0 + .7, cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2, n = Math.round(d / 1.15);
  for (let i = 0; i < n; i++) { let x = 0; const z = cz - d / 2 + (i + .5) * d / n, cut = .3 + p.r() * .4; for (const f of [cut, 1 - cut]) { p.add(box(w * f - .04, .34, d / n - .04), { color: ['#5f4534', '#694d3a', '#563e30', '#715540'][p.r() * 4 | 0], m: M.wood }, [cx - w / 2 + x + w * f / 2, -.18 - p.r() * .015, z], [], 1, { ink: false }); x += w * f; } }
  p.add(box(w, .2, d), C.dark, [cx, -.36, cz], [], 1, { ink: false });
  for (const s of [-1, 1]) { p.add(rbox(.34, .56, d + .5, .06), C.wood, [cx + s * (w / 2 + .12), -.2, cz]); p.add(rbox(w + .55, .56, .34, .06), C.wood, [cx, -.2, cz + s * (d / 2 + .12)]); for (const q of [-1, 1]) { p.add(rbox(.74, .64, .74, .06), C.black, [cx + s * (w / 2 + .06), -.2, cz + q * (d / 2 + .06)]); p.add(sph(.17, 12, 8), C.gold, [cx + s * (w / 2 + .06), .14, cz + q * (d / 2 + .06)]); } }
  for (let i = 0, m = Math.round(w / .62); i < m; i++) { const r = .27 + p.r() * .06; p.add(cyl(r, r, d + .95 + p.r() * .35, 8), i % 3 ? C.wood : C.dark, [cx - w / 2 + (i + .5) * w / m, -.70, cz + (p.r() - .5) * .16], [PI / 2, p.r() * 3, 0], 1, { j: .3 }); } // le plateau flotte sur un radeau de rondins
  return p.mesh();
}
export const tableLight = () => tl && light(tl.cx, tl.cz, tl.r);
export function ghost(root) { const m = new T.MeshStandardMaterial({ color: '#7fd6c6', emissive: '#1d6f68', emissiveIntensity: .9, roughness: .5 }); root.traverse(o => { if (o.material === MAT) o.material = m; }); }
const rugs = new Map();
export function setRugs(list) { // [{ id, x0, x1, z0, z1, color, label, hint }]
  const seen = new Set();
  for (const r of list) { seen.add(r.id); const w = r.x1 - r.x0, d = r.z1 - r.z0, k = [w.toFixed(2), d.toFixed(2), r.color, r.label, r.ls, JSON.stringify(r.hint)].join('|'); let m = rugs.get(r.id);
    if (!m || m.k !== k) { if (m) { scene.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); } const g = new T.ExtrudeGeometry(rounded(w, d, .1), { depth: .03, bevelEnabled: false, curveSegments: 4 }), P = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < P.count; i++) u.setXY(i, P.getX(i) / w + .5, P.getY(i) / d + .5); g.rotateX(-PI / 2); m = new T.Mesh(g, new T.MeshStandardMaterial({ map: rugTex({ w, d, ...r, px: coarse ? 58 : 80 }), roughness: 1, envMapIntensity: .4 })); m.receiveShadow = true; m.k = k; rugs.set(r.id, m); scene.add(m); }
    m.position.set((r.x0 + r.x1) / 2, .002, (r.z0 + r.z1) / 2); }
  for (const [id, m] of rugs) if (!seen.has(id)) { scene.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); rugs.delete(id); }
}
// Cadre une zone de la table dans la partie libre de l'écran (marges en pixels).
const tc = new T.PerspectiveCamera();
export function frameTable(b, m, pitch, far = 90) {
  const [w, h] = size(); tc.fov = cam.fov; tc.aspect = w / h; tc.updateProjectionMatrix(); const pts = []; for (const x of [b.x0, b.x1]) pts.push([x, 0, b.z1], [x, 0, b.z0], [(b.x0 + b.x1) / 2 + (x - (b.x0 + b.x1) / 2) * .7, b.top ?? 1.1, b.z0]);
  const look = new T.Vector3((b.x0 + b.x1) / 2, 0, (b.z0 + b.z1) / 2), dir = new T.Vector3(0, Math.sin(pitch), Math.cos(pitch)), v = new T.Vector3(), L = -1 + 2 * m.l / w, Ri = 1 - 2 * m.r / w, Up = 1 - 2 * m.t / h, Dn = -1 + 2 * m.b / h; let lo = 8, hi = far;
  const mid = look.clone(), ext = d => { let e; look.copy(mid); for (let i = 0; i < 9; i++) { tc.position.copy(look).addScaledVector(dir, d); tc.lookAt(look); tc.updateMatrixWorld(); e = [9, -9, 9, -9]; for (const p of pts) { v.set(...p).project(tc); e = [Math.min(e[0], v.x), Math.max(e[1], v.x), Math.min(e[2], v.y), Math.max(e[3], v.y)]; } const k = d * Math.tan(tc.fov * PI / 360); look.x += ((e[0] + e[1]) - (L + Ri)) / 2 * k * tc.aspect; look.z -= ((e[2] + e[3]) - (Up + Dn)) / 2 * k / Math.sin(pitch); } return e; };
  for (let i = 0; i < 18; i++) { const d = (lo + hi) / 2, e = ext(d); (e[1] - e[0] > Ri - L || e[3] - e[2] > Up - Dn) ? lo = d : hi = d; } ext(hi); view.home = { pos: look.clone().addScaledVector(dir, hi), look: look.clone() }; if (!view.locked) goHome(view.speed);
}
export function goHome(speed = 3) { view.locked = false; view.speed = speed; view.tPos.copy(view.home.pos); view.tLook.copy(view.home.look); }
export function lookAt(pos, look, speed = 2, now) { view.locked = true; view.speed = speed; view.tPos.set(...pos); view.tLook.set(...look); if (now) { view.pos.copy(view.tPos); view.look.copy(view.tLook); } }

// ---------- Cartes ----------
const geoC = {}, geos = (w, h) => geoC[w + 'x' + h] ??= (() => { const s = rounded(w, h, .1), e = new T.ExtrudeGeometry(s, { depth: .06, bevelEnabled: true, bevelSize: .03, bevelThickness: .02, bevelSegments: 2, curveSegments: 5 }); e.rotateX(-PI / 2); const f = new T.ShapeGeometry(s, 5), p = f.attributes.position, u = f.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); f.rotateX(-PI / 2); f.translate(0, .083, 0); const g = new T.PlaneGeometry(w + .9, h + .9); g.rotateX(-PI / 2); return { e, f, g }; })();
let haloT; const halo = () => haloT ??= (() => { const cv = document.createElement('canvas'); cv.width = cv.height = 128; const c = cv.getContext('2d'); c.shadowColor = '#fff'; c.shadowBlur = 15; c.fillStyle = '#fff'; c.beginPath(); c.roundRect(21, 21, 86, 86, 10); c.fill(); c.fill(); return new T.CanvasTexture(cv); })();
const NOHIT = new T.MeshBasicMaterial({ visible: false });
export class Card {
  constructor(id, kind, w, h, style, bare) { // bare : un bâtiment posé tel quel, sans carte dessous
    Object.assign(this, { id, kind, w, h, style, bare, tx: 0, ty: 0, tz: 0, trx: 0, ts: 1, free: false, dim: false, th: 0, hop: 0, lift: 0, state: {}, dz: h < 2.2 && w > 2.1 ? -.46 : -.45, ds: h < 2.2 && w > 2.1 ? .88 : 1 }); const g = geos(w, h), G = this.g = new T.Group();
    this.edgeM = new T.MeshStandardMaterial({ color: edge(style), roughness: .6, metalness: style === 'legend' ? .7 : 0 }); this.faceM = new T.MeshStandardMaterial({ color: '#fff', roughness: .85, envMapIntensity: .6 }); const e = new T.Mesh(g.e, this.edgeM), f = new T.Mesh(g.f, this.faceM); e.castShadow = e.receiveShadow = f.receiveShadow = true;
    this.halo = new T.Mesh(g.g, new T.MeshBasicMaterial({ map: halo(), color: '#ffd36b', transparent: true, opacity: 0, depthWrite: false, toneMapped: false })); this.halo.position.y = .045; this.halo.renderOrder = 1; this.hit = new T.Mesh(new T.BoxGeometry(w, .2, h), NOHIT); this.hit.position.y = .1; this.hit.userData.card = this; G.add(this.halo, e, f, this.hit); if (bare) e.visible = f.visible = this.halo.visible = this.hit.visible = false; G.scale.setScalar(.01); scene.add(G); cards.set(id, this);
  }
  face(k, make) { if (this.fk === k) return; this.fk = k; this.faceM.map?.dispose(); this.faceM.map = make(); this.faceM.needsUpdate = true; }
  dio(k, make) { if (this.dk === k) return; this.dk = k; if (this.d) this.g.remove(this.d.g); const d = this.d = make(); d.g.position.set(0, this.bare ? 0 : .07, this.bare ? 0 : this.dz); d.g.scale.setScalar(this.ds); this.g.add(d.g); if (!this.hit2) { this.hit2 = new T.Mesh(new T.BoxGeometry(2, 1, 1.2), NOHIT); this.hit2.position.set(0, .5, this.bare ? 0 : -.5); this.hit2.userData.card = this; this.g.add(this.hit2); } this.wasDim = null; }
  badge(n, make) { if (this.bn === n) return; this.bn = n; if (this.b) { this.g.remove(this.b); this.b.geometry.dispose(); this.b.material.map.dispose(); this.b.material.dispose(); this.b = null; } if (n < 2) return; const m = this.b = new T.Mesh(new T.PlaneGeometry(1.1, .72), new T.MeshBasicMaterial({ map: make(), transparent: true, toneMapped: false })); m.position.set(.62, .5, .78); m.rotation.x = -1; m.renderOrder = 3; this.g.add(m); } // combien de bâtiments du même genre
  spawn(x, y, z) { this.g.position.set(x, y, z); this.g.scale.setScalar(.2); }
  to(x, z, o = {}) { this.tx = x; this.tz = z; this.ty = o.y || 0; this.trx = o.rx || 0; this.ts = o.s || 1; }
  glow(v, c = '#ffd36b') { this.th = v; this.halo.material.color.set(c); }
  remove() { if (cards.get(this.id) === this) cards.delete(this.id); scene.remove(this.g); this.faceM.map?.dispose(); this.faceM.dispose(); this.edgeM.dispose(); this.halo.material.dispose(); const own = this.d?.g; own?.traverse(m => m.geometry?.dispose()); }
}
// Une figurine vit indépendamment de sa carte : elle marche jusqu'au lieu où elle travaille.
export class Fig {
  constructor(id, opt) { this.id = id; this.a = Folk.build(opt); this.r = this.a.root; this.base = this.a.base; this.t = { x: 0, y: 0, z: 0, ry: 0, s: 1 }; this.pose = 'idle'; this.free = false; this.speed = 1; this.hit = new T.Mesh(new T.CylinderGeometry(.34, .34, 1.15, 8), NOHIT); this.hit.position.y = .55; this.r.add(this.hit); this.s = 1; scene.add(this.r); }
  to(x, y, z, ry, s, pose, now) { Object.assign(this.t, { x, y, z, ry, s }); this.pose = pose; if (now) { this.r.position.set(x, y, z); this.r.rotation.y = ry; this.s = s; this.r.scale.setScalar(this.base * s); } }
  get far() { const p = this.r.position; return Math.hypot(this.t.x - p.x, this.t.z - p.z); }
  tick(t, dt) {
    const r = this.r, p = r.position, q = this.t, A = this.act, anim = pose => { if (A) { A.t += dt * 1000; Folk.gesture(this.a, A.k, Math.min(1, A.t / A.ms), dt); if (A.t >= A.ms && this.act === A) this.act = null; } else Folk.animate(this.a, pose, t, dt); }; if (this.free) return void anim(this.pose); const dx = q.x - p.x, dz = q.z - p.z, d = Math.hypot(dx, dz), go = d > .05, k = 1 - Math.exp(-dt * 10);
    if (go) { const v = Math.min(d, dt * Math.max(1.4, d * 5.5) * this.speed); p.x += dx / d * v; p.z += dz / d * v; } else { p.x = q.x; p.z = q.z; } p.y = lerp(p.y, q.y + Math.min(.55, d * .3), k); const own = cards.get(this.unit || this.id)?.g.position; if (own && own.y > q.y + .12 && Math.abs(own.x - p.x) < 1.2 && Math.abs(own.z - p.z) < 1.5) p.y = Math.max(p.y, own.y + .1); /* sa carte ne le traverse jamais */ const ry = d > .3 && !this.strafe ? Math.atan2(dx, dz) : q.ry, da = ry - r.rotation.y; r.rotation.y += Math.atan2(Math.sin(da), Math.cos(da)) * k; r.rotation.x = lerp(r.rotation.x, d > .3 ? 0 : -(this.lean || 0), k); r.rotation.z = lerp(r.rotation.z, 0, k); this.s = lerp(this.s, q.s, k); r.scale.setScalar(this.base * this.s); anim(d > .25 && !this.strafe ? this.run || 'walk' : this.pose);
  }
  play(k, ms = 460) { this.act = { k, t: 0, ms }; }
  gold() { this.r.traverse(m => { if (m.material === MAT) { m.material = goldM(); m.castShadow = true; } }); }
  remove() { figs.delete(this.id); scene.remove(this.r); this.r.traverse(m => m.geometry?.dispose()); }
}
let gm; const goldM = () => gm ??= new T.MeshStandardMaterial({ color: '#f0b53c', metalness: .85, roughness: .34, side: T.FrontSide });
export function burst(x, y, z, n = 24, c = '#ffb04a', up = 3, spread = 1.6) { const k = new T.Color(c); for (let i = 0; i < n; i++) { const q = embers.p[embers.i = (embers.i + 1) % embers.p.length]; Object.assign(q, { x: x + (Math.random() - .5) * .8, y, z: z + (Math.random() - .5) * .8, vx: (Math.random() - .5) * spread, vy: up * (.3 + Math.random()), vz: (Math.random() - .5) * spread, l: 1, d: .5 + Math.random() * .8, r: k.r * 1.6, g: k.g * 1.6, b: k.b * 1.6 }); } }
const tokG = {}, token = r => solid(tokG[r] ??= (() => { const p = new Parts(3, .014); if (r === 'gold') { p.add(cyl(.17, .17, .05, 18), C.gold); p.add(cyl(.11, .11, .06, 4), { color: '#c98d1e', m: M.metal }, [0, .004, 0], [], 1, { ink: false }); } else if (r === 'wood') { p.add(cyl(.1, .1, .62, 10), C.wood, [0, .1, 0], [PI / 2, 0, 0]); p.add(cyl(.082, .082, .63, 10), C.pale, [0, .1, 0], [PI / 2, 0, 0], 1, { ink: false }); } else { const f = { color: '#8fb8c6', m: M.metal }; p.add(sph(.12), f, [0, .07, 0], [], [1.9, .6, .95]); p.add(cone(.09, .15, 6), f, [-.25, .07, 0], [0, 0, -PI / 2], [1, 1, .5]); p.add(sph(.02, 6, 5), { color: '#111', m: M.ink }, [.14, .1, .07], [], 1, { ink: false }); } return p.geo(); })());
export function fly(res, from, to, n, done) { const N = Math.min(Math.abs(n), 9); for (let i = 0; i < N; i++) { const m = token(res); m.scale.setScalar(.01); scene.add(m); const j = [(Math.random() - .5) * .6, (Math.random() - .5) * .6], sp = Math.random() * 6; setTimeout(() => tween(620, t => { m.position.set(lerp(from[0], to[0], t) + j[0] * (1 - t), lerp(from[1] + .4, to[1], t) + Math.sin(t * PI) * 2, lerp(from[2], to[2], t) + j[1] * (1 - t)); m.rotation.set(sp * (1 - t), sp * t, 0); m.scale.setScalar(.75 + Math.sin(t * PI) * .5); }).then(() => { scene.remove(m); done?.(i, N); }), i * 70); } }
const props = new Map();
export function pile(res, n, x, z, vis) {
  let p = props.get(res); if (!p) { p = { g: new T.Group(), n: 0 }; scene.add(p.g); props.set(res, p); } p.g.visible = vis; p.g.position.set(x, .04, z); p.g.scale.setScalar(.92); const N = Math.min(n, res === 'gold' ? 40 : 21); if (p.n === N) return;
  while (p.n < N) { const i = p.n++, m = token(res); if (res === 'gold') m.position.set((i / 10 | 0) % 2 * .4 - .2, .03 + (i % 10) * .056, (i / 20 | 0) * .36 - .18 + (i * 7 % 3) * .012); else if (res === 'wood') { let r = 0, k = i, c = 6; while (k >= c) { k -= c; c--; r++; } m.position.set((k - (c - 1) / 2) * .21, r * .17, 0); } else { m.position.set((i % 4 - 1.5) * .1, (i / 4 | 0) * .1, (i % 4 - 1.5) * .22); m.rotation.y = (i * 37 % 7 - 3) * .06; } p.g.add(m); } while (p.n > N) p.g.remove(p.g.children[--p.n]);
}

// ---------- Souris ----------
const ray = new T.Raycaster(), nd = new T.Vector2(), pl = new T.Plane(new T.Vector3(0, 1, 0), 0), v3 = new T.Vector3();
const aim = (x, y) => { const r = R.domElement.getBoundingClientRect(); nd.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); ray.setFromCamera(nd, cam); };
export let hitFig = null; // la figurine visée, s'il y en a une
export function pickCard(x, y, ok = () => true) { aim(x, y); const o = []; for (const c of cards.values()) if (ok(c)) { o.push(c.hit); if (c.hit2) o.push(c.hit2); } for (const f of figs.values()) { const c = cards.get(f.unit || f.id); if (c && ok(c)) { f.hit.userData.card = c; f.hit.userData.fig = f.id; o.push(f.hit); } } const u = ray.intersectObjects(o, false)[0]?.object.userData; hitFig = u?.fig || null; return u?.card || null; }
export function ground(x, y, h = 0) { aim(x, y); pl.constant = -h; return ray.ray.intersectPlane(pl, v3) ? [v3.x, v3.z] : null; }
export function toScreen(x, y, z) { v3.set(x, y, z).project(cam); const [w, h] = size(); return [(v3.x + 1) / 2 * w, (1 - v3.y) / 2 * h]; }

const colr = new T.Color(); let onFrame = () => {}; export const setFrame = f => onFrame = f;
const near = p => Math.abs(p.x - view.look.x) < 15 && Math.abs(p.z - view.look.z) < 13; // ce qui est hors champ ne s'anime pas
function frame(force) {
  const raw = force || Math.min(clock.getDelta(), .09); if (time.left > 0) time.left -= raw * 1000; else time.slow = Math.min(1, time.slow + raw * 5); const dt = Math.min(.1, raw * time.slow * time.fast), t = frame.t = (frame.t || 0) + dt, k = 1 - Math.exp(-dt * 11); U.t.value = t;
  for (const w of [...tweens]) { w.t += dt * 1000; const p = Math.min(1, w.t / w.ms); w.fn(w.e(p)); if (p >= 1) { tweens.delete(w); w.res(); } }
  for (const c of cards.values()) { const g = c.g; if (!c.free) { const dx = c.tx - g.position.x, dz = c.tz - g.position.z; g.position.x += dx * k; g.position.z += dz * k; c.hop = Math.max(0, c.hop - dt * 1.8); g.position.y = lerp(g.position.y, c.ty + c.lift * .2 + Math.min(1.1, Math.hypot(dx, dz) * .25) + Math.abs(Math.sin(c.hop * PI * 2)) * .16 * c.hop, k * 1.6 > 1 ? 1 : k * 1.6); g.rotation.x = lerp(g.rotation.x, c.trx, k); g.scale.setScalar(lerp(g.scale.x, c.ts, k)); }
    if (c.wasDim !== c.dim) { c.wasDim = c.dim; if (c.d) dimmed(c.d.g, c.dim); c.edgeM.color.set(edge(c.style)).multiplyScalar(c.dim ? .5 : 1); } c.faceM.color.lerp(colr.set(c.dim ? '#7d8088' : '#ffffff'), k); const o = c.halo.material; o.opacity = lerp(o.opacity, c.th * (.8 + Math.sin(t * 4.5) * .2), k); if (near(g.position)) c.d?.tick(t, dt, c.state); }
  for (const f of figs.values()) if (near(f.r.position) || f.free || f.far > .05) f.tick(t, dt); for (const f of ticks) f(t, dt);
  torch.forEach((q, i) => { q.f(t + i * 3); q.l.intensity = 26 + Math.sin(t * 11 + i * 4) * 4 + Math.sin(t * 23 + i) * 3; if (Math.random() < dt * 3) burst(q.g.position.x, 1.7, q.g.position.z, 1, '#ff8a3c', 2, .5); });
  const sp = snow.geometry.attributes.position; snow.position.set(view.pos.x > 200 ? 400 : 0, 0, 0); for (let i = 0; i < sp.count; i++) { let y = sp.getY(i) - dt * (.6 + i % 5 * .14) * (1 + gale * 1.6); if (y < -3) y = 15; sp.setXYZ(i, sp.getX(i) + Math.sin(t * .6 + i) * dt * (.3 + gale * .9), y, sp.getZ(i)); } sp.needsUpdate = true;
  const ep = embers.geometry.attributes.position, ec = embers.geometry.attributes.color; embers.p.forEach((q, i) => { if (q.l <= 0) return; q.l -= dt * q.d; q.vy -= dt * .9; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; const l = Math.max(0, q.l); ep.setXYZ(i, q.x, l ? q.y : -99, q.z); ec.setXYZ(i, q.r * l, q.g * l, q.b * l); }); ep.needsUpdate = ec.needsUpdate = true;
  const c = 1 - Math.exp(-raw * time.fast * view.speed); view.pos.lerp(view.tPos, c); view.look.lerp(view.tLook, c); cam.position.copy(view.pos); view.shake = Math.max(0, view.shake - raw * 1.6); if (!calm && view.shake) { const s = view.shake ** 2 * .4; cam.position.x += Math.sin(t * 61) * s; cam.position.y += Math.sin(t * 53) * s; } cam.lookAt(view.look);
  decor.tick(t, dt, cam, key, view.aurora); scene.fog.near = lerp(scene.fog.near, brume ? 12 : 45, 1 - Math.exp(-dt)); scene.fog.far = lerp(scene.fog.far, brume ? 95 : 210, 1 - Math.exp(-dt)); onFrame(dt); const lv = LEVELS[quality.level]; if (fno++ % (performance.now() < busyTill || moving() ? lv.sh : lv.sh + 1) === 0) R.shadowMap.needsUpdate = true; comp && lv.fx ? comp.render(dt) : R.render(scene, cam);
}
// ---------- Portraits : une maquette ou un habitant, dessiné seul, pour illustrer un choix ----------
const shots = new Map();
export function thumb(k, make, { pos = [0, 1.9, 3.5], look = [0, .34, 0], w = 360, h = 250, bg = '#e3d3ac', st = { n: 3 }, t = 1.3 } = {}) {
  if (shots.has(k)) return shots.get(k); if (!R) return ''; const X = 900, d = make(), g = new T.Group(); g.add(d.g); g.position.set(X, 0, X); d.tick?.(t, .016, st); const was = [], dom = R.domElement, bk = scene.background; let ww = Math.min(w * 1.5, dom.width) | 0, hh = ww * h / w | 0; if (hh > dom.height) { hh = dom.height; ww = hh * w / h | 0; }
  for (const c of scene.children) if (!c.isLight && c !== key.target && !torch.some(q => q.g === c)) { was.push([c, c.visible]); c.visible = false; } scene.add(g); scene.background = new T.Color(bg); const fa = scene.fog.far, fn = scene.fog.near; scene.fog.near = 900; scene.fog.far = 2000;
  const cm = new T.PerspectiveCamera(33, w / h, .1, 60), pr = R.getPixelRatio(); cm.position.set(X + pos[0], pos[1], X + pos[2]); cm.lookAt(X + look[0], look[1], X + look[2]); R.shadowMap.needsUpdate = false; R.setRenderTarget(null); R.setViewport(0, 0, ww / pr, hh / pr); R.setScissor(0, 0, ww / pr, hh / pr); R.setScissorTest(true); R.render(scene, cm);
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(dom, 0, dom.height - hh, ww, hh, 0, 0, w, h); R.setScissorTest(false); R.setViewport(0, 0, dom.width / pr, dom.height / pr); scene.remove(g); g.traverse(m => m.geometry?.dispose()); scene.background = bk; scene.fog.near = fn; scene.fog.far = fa; for (const [c, v] of was) c.visible = v; force1 = true; R.shadowMap.needsUpdate = true;
  const u = c.toDataURL('image/jpeg', .86); shots.set(k, u); if (shots.size > 140) shots.delete(shots.keys().next().value); return u;
}
export const setVillage = (...a) => decor.village(...a);
let brume = 0; export const setWeather = k => { brume = k === 'brume' ? 1 : 0; if (k === 'froid') { gale = 1; snow.material.size = .17; snow.material.opacity = .9; } };
// Une photo de la scène, prise dans l'instant où elle est dessinée.
export function photo(pos, look) { const v = [view.pos.clone(), view.look.clone(), view.shake]; view.pos.set(...pos); view.look.set(...look); view.tPos.copy(view.pos); view.tLook.copy(view.look); view.shake = 0; const pr = R.getPixelRatio(); if (pr < 1.6) { R.setPixelRatio(1.6); resize(); } R.shadowMap.needsUpdate = true; frame(.001); const s = R.domElement, c = document.createElement('canvas'); c.width = s.width; c.height = s.height; c.getContext('2d').drawImage(s, 0, 0); view.pos.copy(v[0]); view.look.copy(v[1]); view.tPos.copy(v[0]); view.tLook.copy(v[1]); if (pr < 1.6) { R.setPixelRatio(pr); resize(); } return c; }
// Pour les tests : avance l'animation sans attendre l'écran, et mesure le coût réel d'une image.
export function step(n, dt = .033) { const g = R.getContext(), px = new Uint8Array(4), t0 = performance.now(); for (let i = 0; i < n; i++) { frame(dt); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); } return (performance.now() - t0) / n; }
export const probe = () => decor.probe();
export const info = () => { R.info.autoReset = false; R.info.reset(); frame(.016); const o = { calls: R.info.render.calls, tris: R.info.render.triangles }; R.info.autoReset = true; return o; };
