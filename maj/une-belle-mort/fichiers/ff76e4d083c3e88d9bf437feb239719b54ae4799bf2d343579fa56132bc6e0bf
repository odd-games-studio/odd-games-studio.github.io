// Boîte à outils 3D : un seul matériau « peint » qui sait imiter bois, laine, fourrure, pierre, métal, eau…
// Chaque pièce porte son type de matière et un trait d'encre, le tout fusionné en un seul maillage.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const M = { cloth: 0, wood: 1, stone: 2, metal: 3, skin: 4, leaf: 5, snow: 6, water: 7, glow: 8, ink: 9, fur: 10, straw: 11, earth: 12, ivory: 0, mail: 3 };
const c = (color, m) => ({ color, m });
export const C = {
  wood: c('#7a553a', 1), dark: c('#40302a', 1), pale: c('#ae8f69', 1), plank: c('#846549', 1), stone: c('#727a82', 2), slate: c('#4a525b', 2), snow: c('#e2e9ec', 6), iron: c('#9aa3ac', 3), black: c('#41474f', 3), gold: c('#dea63e', 3),
  red: c('#9c352a', 0), cream: c('#d8cbb0', 0), blue: c('#36586a', 0), leaf: c('#447050', 5), pine: c('#2f5646', 5), grass: c('#6b8348', 5), moss: c('#586e3d', 5), straw: c('#c2a25a', 11), earth: c('#604a39', 12), water: c('#2d6172', 7), fire: c('#ff8a2a', 8), ember: c('#ff5a18', 8), lamp: c('#ffc566', 8), rune: c('#58e0cc', 8), bone: c('#d6cab0', 2), wool: c('#dfd9ca', 10), fur: c('#7a5a41', 10), skin: c('#e9b48e', 4), dark2: c('#1d1a1f', 0),
};
export const rand = seed => { seed = seed * 7919 + 13 | 0; return () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

// ---------- Matériau : aplats à facettes, sans texture ----------
export const U = { t: { value: 0 }, wind: { value: 1 }, rim: { value: new T.Color('#bcd9ff') }, rimK: { value: .3 } };
const NOISE = `
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float tri(vec2 p){p.x+=p.y*.5;vec2 i=floor(p),f=fract(p);float s=step(1.,f.x+f.y);return h21(i*2.+s*vec2(17.,31.));}`;
function make(dim) {
  const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .8, metalness: 0 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uT: U.t, uW: U.wind, uRim: U.rim, uRk: U.rimK, uDim: { value: dim } });
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute float mt;attribute float sw;attribute vec3 lp;varying float vMt;varying vec3 vLp;varying vec3 vWp;uniform float uT,uW;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vMt=mt;vLp=lp;vec4 w0=vec4(position,1.);
#ifdef USE_INSTANCING
w0=instanceMatrix*w0;
#endif
w0=modelMatrix*w0;vWp=w0.xyz;
float wv=sin(uT*1.9+w0.x*.9+w0.z*.7)+.5*sin(uT*3.7+w0.x*2.3-w0.z*1.7);
transformed.x+=wv*sw*uW;transformed.z+=cos(uT*1.6+w0.x*1.1)*sw*.6*uW;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying float vMt;varying vec3 vLp;varying vec3 vWp;uniform float uT,uDim,uRk;uniform vec3 uRim;float gR;float gM;${NOISE}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ int k=int(vMt+.5);gR=.88;gM=0.;
if(k==3){gR=.42;gM=.35;}else if(k==4){gR=.7;}
else if(k==5||k==6||k==12){diffuseColor.rgb*=1.+(tri(vLp.xy*4.2)-.5)*(k==6?.09:.17);}
else if(k==1){diffuseColor.rgb*=1.+(tri(vec2(vLp.x*1.1,vLp.y*2.6))-.5)*.14;}
else if(k==7){vec2 p=vWp.xz*5.;float a=tri(p);a=.5+.5*sin(a*6.28+uT*(.5+a));diffuseColor.rgb*=.82+.42*a;diffuseColor.rgb+=step(.985,a)*step(.55,tri(p+7.))*.35;gR=.4;}}`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=gM;')
      .replace('#include <opaque_fragment>', `
{ float fr=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);outgoingLight+=uRim*fr*uRk*(diffuseColor.rgb*.8+.08);
if(vMt>7.5&&vMt<8.5)outgoingLight=vColor.rgb*(1.7+.3*sin(uT*9.+vWp.x*5.));
if(vMt>8.5&&vMt<9.5)outgoingLight=vColor.rgb;
if(uDim>0.){float l=dot(outgoingLight,vec3(.3,.55,.15));outgoingLight=mix(outgoingLight,vec3(l)*vec3(.72,.8,.95),.55)*(1.-uDim);} }
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'poly3';
  return m;
}
export const MAT = make(0), DIM = make(.42);
// Pour les ombres : le trait d'encre est escamoté, sinon il assombrit la figurine qu'il entoure.
export const DEPTH = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking });
DEPTH.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float mt;').replace('#include <project_vertex>', '#include <project_vertex>\nif(mt>8.5&&mt<9.5)gl_Position=vec4(2.,2.,2.,1.);'); };
export const solid = g => { const m = new T.Mesh(g, MAT); m.castShadow = m.receiveShadow = true; m.customDepthMaterial = DEPTH; return m; };
export const dimmed = (o, on) => o.traverse(m => { if (m.material === MAT || m.material === DIM) m.material = on ? DIM : MAT; });

// ---------- Assemblage ----------
const col = new T.Color(), mx = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), v = new T.Vector3(), sc = new T.Vector3(), INK = new T.Color('#1a1420');
export class Parts {
  constructor(seed = 1, ink = .014) { this.g = []; this.r = rand(seed); this.ink = ink; }
  // o : { m, flat, sw (vent), ink:false, v (variation) }
  add(geo, mat, [x = 0, y = 0, z = 0] = [], [rx = 0, ry = 0, rz = 0] = [], s = 1, o = {}) {
    const color = mat.color || mat, m = o.m ?? mat.m ?? M.cloth; const g = geo.index ? geo.toNonIndexed() : geo.clone();
    Array.isArray(s) ? sc.set(...s) : sc.setScalar(s);
    const P = g.attributes.position, n = P.count; g.computeBoundingBox(); const b = g.boundingBox, L = [(b.max.x - b.min.x) * sc.x, (b.max.y - b.min.y) * sc.y, (b.max.z - b.min.z) * sc.z], ax = L.indexOf(Math.max(...L)), off = this.r() * 20;
    const lp = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const a = [P.getX(i) * sc.x, P.getY(i) * sc.y, P.getZ(i) * sc.z]; lp[i * 3] = a[ax] + off; lp[i * 3 + 1] = a[(ax + 1) % 3] + off; lp[i * 3 + 2] = a[(ax + 2) % 3]; }
    g.applyMatrix4(mx.compose(v.set(x, y, z), q.setFromEuler(e.set(rx, ry, rz)), sc)); g.computeVertexNormals();
    for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a);
    const C3 = new Float32Array(n * 3), mt = new Float32Array(n).fill(m), sw = new Float32Array(n), k = 1 + (this.r() - .5) * (o.v ?? .12);
    const J = m === M.glow || m === M.ink || m === M.water ? 0 : o.j ?? .20; let f2 = 0; for (let i = 0; i < n; i++) { if (i % 6 === 0) f2 = (this.r() - .5) * J; if (i % 3 === 0) { const z = 1 + f2 + (this.r() - .5) * J * .45; col.set(color).multiplyScalar(k * z); col.r *= 1 + (z - 1) * .35; } col.toArray(C3, i * 3); if (o.sw) sw[i] = typeof o.sw === 'function' ? o.sw(g.attributes.position.getX(i), g.attributes.position.getY(i), g.attributes.position.getZ(i)) : o.sw; }
    g.setAttribute('color', new T.BufferAttribute(C3, 3)); g.setAttribute('mt', new T.BufferAttribute(mt, 1)); g.setAttribute('sw', new T.BufferAttribute(sw, 1)); g.setAttribute('lp', new T.BufferAttribute(lp, 3));
    if (!g.index) g.setIndex([...Array(n).keys()]);
    this.g.push(g);
    return this;
  }
  outline(g, w) {
    const o = g.clone(), P = o.attributes.position, N = o.attributes.normal, map = new Map(), key = i => `${Math.round(P.getX(i) * 2e3)},${Math.round(P.getY(i) * 2e3)},${Math.round(P.getZ(i) * 2e3)}`;
    for (let i = 0; i < P.count; i++) { const k = key(i), a = map.get(k) || [0, 0, 0]; a[0] += N.getX(i); a[1] += N.getY(i); a[2] += N.getZ(i); map.set(k, a); }
    const ks = []; for (let i = 0; i < P.count; i++) ks.push(key(i));
    for (let i = 0; i < P.count; i++) { const a = map.get(ks[i]), l = Math.hypot(...a) || 1; P.setXYZ(i, P.getX(i) + a[0] / l * w, P.getY(i) + a[1] / l * w, P.getZ(i) + a[2] / l * w); INK.toArray(o.attributes.color.array, i * 3); }
    o.attributes.mt.array.fill(M.ink); const I = o.index.array; for (let i = 0; i < I.length; i += 3) { const t = I[i]; I[i] = I[i + 1]; I[i + 1] = t; }
    return o;
  }
  geo() { const g = mergeGeometries(this.g); this.g.forEach(x => x.dispose()); this.g = []; return g; }
  mesh() { return solid(this.geo()); }
}

// ---------- Formes ----------
const memo = {}, mm = (k, f) => memo[k] ??= f();
export const box = (w, h, d) => mm(`b${w},${h},${d}`, () => new T.BoxGeometry(w, h, d));
const lo = n => n <= 8 ? n : n <= 16 ? 8 : 10;
export const cyl = (a, b, h, n = 8) => mm(`c${a},${b},${h},${lo(n)}`, () => new T.CylinderGeometry(a, b, h, lo(n)));
export const cone = (r, h, n = 7) => mm(`k${r},${h},${n}`, () => new T.ConeGeometry(r, h, Math.min(n, 7)));
export const ico = (r, d = 1) => mm(`i${r},${d}`, () => new T.IcosahedronGeometry(r, Math.min(d, 1)));
export const sph = r => mm(`s${r}`, () => new T.IcosahedronGeometry(r, r < .035 ? 0 : 1));
export const dome = (r, th = Math.PI / 2) => mm(`d${r},${th}`, () => new T.SphereGeometry(r, 8, 3, 0, Math.PI * 2, 0, th));
export const cap = (r, l) => mm(`p${r},${l}`, () => new T.CapsuleGeometry(r, l, 1, 6));
export const tor = (r, t, n = 10, arc = Math.PI * 2) => mm(`t${r},${t},${n},${arc}`, () => new T.TorusGeometry(r, t, 4, Math.min(n, 10), arc));
export const lathe = (pts, n = 8) => mm('l' + pts.join() + lo(n), () => new T.LatheGeometry(pts.map(p => new T.Vector2(...p)), lo(n)));
export const rbox = (w, h, d, r = .03) => mm(`r${w},${h},${d},${r}`, () => { r = Math.min(r, w * .3, h * .3); const s = new T.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.lineTo(x, -y + r); s.lineTo(x, y - r); s.lineTo(x - r, y); s.lineTo(-x + r, y); s.lineTo(-x, y - r); s.lineTo(-x, -y + r); s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g; });
export const tube = (pts, r, n = 14, k = 7) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), Math.min(n, 9), r, Math.min(k, 5));
// Volume à pans coupés : anneaux [y, demi-largeur, demi-profondeur, décalage x, décalage z], n côtés, l'avant est un pan plat.
export const loft = (rings, n = 8, o = {}) => {
  const v = [], a0 = Math.PI / n, r = rand(o.seed || 1), jt = o.jit || 0, R = rings.map(([y, x, z, cx = 0, cz = 0]) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * Math.PI * 2, k = 1 / Math.cos(a0), s = Math.sin(a) * k, c = Math.cos(a) * k, q = 1 + (r() - .5) * jt; return [cx + s * x * q, y + (r() - .5) * jt * .12, cz + c * z * q]; }));
  const push = (...p) => p.forEach(q => v.push(...q)); for (let j = 0; j + 1 < R.length; j++) for (let i = 0; i < n; i++) { const A = R[j][i], B = R[j][(i + 1) % n], D = R[j + 1][i], E = R[j + 1][(i + 1) % n], up = rings[j + 1][0] > rings[j][0]; up ? push(A, B, D, B, E, D) : push(A, D, B, B, D, E); }
  const cp = (ring, y, top) => { const q = [rings[ring][3] || 0, y, rings[ring][4] || 0]; for (let i = 0; i < n; i++) { const A = R[ring][i], B = R[ring][(i + 1) % n]; top ? push(q, A, B) : push(q, B, A); } }, L = rings.length - 1, up = rings[L][0] > rings[0][0]; cp(0, rings[0][0], !up); cp(L, rings[L][0], up);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
};
// Planche ou sangle tendue entre deux points.
export const beam = (a, b, w, d, up = [0, 0, 1]) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), y = B.clone().sub(A), l = y.length(), z = new T.Vector3(...up); y.normalize(); const x = y.clone().cross(z).normalize(); z.copy(x).cross(y); const g = new T.BoxGeometry(w, l, d); g.applyMatrix4(new T.Matrix4().makeBasis(x, y, z).setPosition(A.add(B).multiplyScalar(.5))); return g; };
export const sheet = (f, a = 8, b = 8) => { const g = new T.PlaneGeometry(1, 1, Math.min(a, 6), Math.min(b, 4)), P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setXYZ(i, ...f(P.getX(i) + .5, P.getY(i) + .5)); g.computeVertexNormals(); return g; };
export const twoSided = (g, th = .007) => { // une toile a deux faces et un peu d'épaisseur, sinon son trait d'encre la recouvre
  const a = g.index ? g.toNonIndexed() : g; if (!g.attributes.normal) a.computeVertexNormals();
  const P = a.attributes.position, N = a.attributes.normal, n = P.count, p = new Float32Array(n * 6), m = new Float32Array(n * 6);
  for (let i = 0; i < n; i += 3) for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) { const s = i + [0, 2, 1][k], f = (i + k) * 3 + j, b = (n + i + k) * 3 + j; p[f] = P.getComponent(i + k, j) + N.getComponent(i + k, j) * th; m[f] = N.getComponent(i + k, j); p[b] = P.getComponent(s, j) - N.getComponent(s, j) * th; m[b] = -N.getComponent(s, j); }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(p, 3)); o.setAttribute('normal', new T.BufferAttribute(m, 3)); return o;
};
