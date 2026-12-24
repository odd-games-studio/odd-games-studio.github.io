// Le monde autour du plateau : le ciel, une mer lisse, des îles, deux navires et le serpent Jörmungandr. L'heure avance avec les hivers.
import * as T from 'three';
import { Parts, M, C, MAT, U, rand, solid, box, cyl, cone, ico, sph, dome, rbox, tor, tube, lathe, loft, sheet, twoSided } from './kit.js';
import { ship, pine, rock, smoke } from './places.js';
import { LANE, SHIP, ring, length, sites } from './routes.js';

const lerp = (a, b, t) => a + (b - a) * t, PI = Math.PI, S = Math.sin, hc = (color, m) => ({ color, m });
export const SEA = -.78; // niveau de la mer, au village comme en expédition

export function peak(seed, w, h) { const r = rand(seed), N = 13, R = 7, ang = Array.from({ length: N }, () => .72 + r() * .56), jag = Array.from({ length: N }, () => .42 + r() * .26), pt = (i, t, k = 1) => { const a = i / N * Math.PI * 2 + t * .35, q = w * Math.max(0, 1 - t) ** 1.12 * (1 + (ang[i % N] - 1) * (1 - t * .4)) * k + (t > .98 ? 0 : w * .012); return [Math.cos(a) * q, h * t, Math.sin(a) * q * .8]; };
  const make = (lo, k) => { const v = []; for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const a0 = lo(i), b0 = lo(i + 1), t = (l, j) => l + (1 - l) * j / R, A = pt(i, t(a0, j), k), B = pt(i + 1, t(b0, j), k), D = pt(i, t(a0, j + 1), k), E = pt(i + 1, t(b0, j + 1), k); v.push(...A, ...D, ...B, ...B, ...D, ...E); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g; };
  return [make(() => 0, 1), make(i => jag[i % N], 1.035)]; }
const NOISE = `
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return n(p)*.55+n(p*2.1+3.)*.28+n(p*4.3+7.)*.17;}
uniform float t,aur,star;uniform vec3 top,hor,sun,ac;uniform vec3 sd;
vec3 aurora(vec2 p){vec3 c=vec3(0);for(int i=0;i<3;i++){float k=float(i);float w=fb(vec2(p.x*(1.1+k*.35)+k*4.+t*.03,t*.05+k*2.));float y=p.y-(.20+k*.13)-w*.34;
float b=smoothstep(0.,.03,y)*exp(-y*(5.2-k));float r=.55+.45*n(vec2(p.x*24.+w*9.,t*.35+k));c+=b*r*mix(ac,vec3(.25,.42,.95),clamp(y*2.3+k*.12,0.,1.));}return c;}
vec3 skyC(vec3 d){float y=max(d.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.55,y),.7));float s=max(dot(d,sd),0.);c+=sun*(pow(s,6.)*.35+pow(s,90.)*.7);return c;}`;
const MOOD = [ // doré, crépuscule, nuit, horde
  { top: '#4c7088', hor: '#d9b48e', sun: '#e8b078', ac: '#4fc9a0', aur: 0, star: 0, key: '#f2dcc0', ki: 2.3, sky: '#a3b8c6', gr: '#584a40', hi: .82, fog: '#a99684', deep: '#173c4e', shal: '#4a8285', rim: '#e6d3ba', ex: 1.0 },
  { top: '#2d4059', hor: '#b98274', sun: '#d97f5c', ac: '#4fc9a0', aur: .3, star: .5, key: '#efcba8', ki: 2.2, sky: '#8ba0ba', gr: '#54443f', hi: .84, fog: '#7f6a70', deep: '#17334a', shal: '#46707f', rim: '#e0b7a2', ex: 1.04 },
  { top: '#101c33', hor: '#365a6d', sun: '#466a82', ac: '#4fc9a0', aur: 1, star: 1, key: '#efd2ac', ki: 2.15, sky: '#7e9abd', gr: '#443c42', hi: .9, fog: '#2b4555', deep: '#10273a', shal: '#335f70', rim: '#a5cdd9', ex: 1.1 },
  { top: '#271620', hor: '#a34c38', sun: '#d9502e', ac: '#d9493a', aur: .7, star: .4, key: '#efb796', ki: 2.25, sky: '#ad868a', gr: '#4c3436', hi: .8, fog: '#633634', deep: '#231a27', shal: '#66424a', rim: '#e59a80', ex: 1.12 },
  { top: '#51697c', hor: '#b4c6cf', sun: '#c3d3da', ac: '#7fd0d8', aur: .1, star: 0, key: '#dfeaf0', ki: 1.95, sky: '#a9c0ce', gr: '#5b6268', hi: .86, fog: '#9fb3be', deep: '#2b4a5c', shal: '#6f97a3', rim: '#d6e8ef', ex: 1.0 }, // l'hiver sans fin
  { top: '#231d3a', hor: '#b08a52', sun: '#dfa650', ac: '#c9a24a', aur: .35, star: .7, key: '#f0d3a0', ki: 2.2, sky: '#958fb0', gr: '#463c40', hi: .84, fog: '#6d5a55', deep: '#1c2438', shal: '#4f5a70', rim: '#e8c58c', ex: 1.08 }, // le roi
];
export function build(scene, R, coarse) {
  const D = { mood: 0 }, un = { t: { value: 0 }, aur: { value: 0 }, star: { value: 0 }, top: { value: new T.Color() }, hor: { value: new T.Color() }, sun: { value: new T.Color() }, ac: { value: new T.Color() }, sd: { value: new T.Vector3(-.45, .12, -.88).normalize() }, deep: { value: new T.Color() }, fogc: { value: new T.Color() } };
  const sky = new T.Mesh(new T.SphereGeometry(300, 40, 24), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, fog: false, uniforms: un, vertexShader: 'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 v;${NOISE}void main(){vec3 d=normalize(v);vec3 c=skyC(d);float y=max(d.y,0.);vec2 s=vec2(atan(d.x,-d.z)*60.,d.y*60.),g=floor(s),o=fract(s)-.5;float r=h(g);c+=step(.93,r)*smoothstep(.14,.0,length(o))*(.5+.5*sin(t*2.+r*90.))*star*smoothstep(.03,.2,y);
    float cl=fb(vec2(atan(d.x,-d.z)*3.+t*.006,y*9.));c=mix(c,mix(hor,vec3(1.),.35),smoothstep(.55,.85,cl)*smoothstep(.0,.08,y)*smoothstep(.5,.12,y)*.45*(1.-star*.6));c+=aurora(vec2(atan(d.x,-d.z)*1.25,y*1.15))*aur*.8;gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); scene.add(sky);
  // La mer : surface lisse, houle, reflets du ciel, hauts-fonds clairs et écume le long de tout ce qui touche l'eau.
  Object.assign(un, { shal: { value: new T.Color() }, bx: { value: new T.Vector4(0, 0, 6, 4) }, isl: { value: Array.from({ length: 21 }, () => new T.Vector4(0, 0, 0, 0)) }, bt: { value: [new T.Vector4(0, 0, 1, 0), new T.Vector4(0, 0, 1, 0)] }, away: { value: 0 }, ld: { value: new T.Vector3(9, 21, 11).normalize() }, lc: { value: new T.Color() } });
  const SWELL = 'float swell(vec2 p){return (sin(p.x*.42+t*.7+sin(p.y*.31)*1.3)*.5+sin(p.y*.63-t*.55+p.x*.21)*.35+sin((p.x-p.y)*.95+t*.9)*.15)*.075;}';
  const sg = new T.PlaneGeometry(2, 2, coarse ? 90 : 140, coarse ? 90 : 140).rotateX(-PI / 2); { const P = sg.attributes.position, f = v => Math.sign(v) * (Math.abs(v) * .09 + Math.abs(v) ** 5 * .91) * 330; for (let i = 0; i < P.count; i++) { P.setX(i, f(P.getX(i))); P.setZ(i, f(P.getZ(i))); } }
  const sea = new T.Mesh(sg, new T.ShaderMaterial({ uniforms: un, vertexShader: `uniform float t;varying vec3 w;${SWELL}void main(){vec4 p=modelMatrix*vec4(position,1.);p.y+=swell(p.xz)*smoothstep(90.,20.,length(position.xz));w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
    fragmentShader: `varying vec3 w;uniform vec3 deep,shal,fogc,ld,lc;uniform vec4 bx,isl[21],bt[2];uniform float away;${NOISE}
    float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);float a=hs(i),b=hs(i+vec2(1,0)),c=hs(i+vec2(0,1)),d=hs(i+vec2(1,1));return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
    const mat2 Ro=mat2(.8,-.6,.6,.8);
    void main(){vec2 p=w.xz;vec3 V=normalize(cameraPosition-w);float dist=length(cameraPosition-w),lod=1./(1.+dist*dist*.0009);
    // vaguelettes : bruit lisse à quatre échelles, chacune à sa vitesse
    float H=0.,A=.5,W=0.;vec2 G=vec2(0.),q=vec2(p.x*.62+p.y*.16,p.y*.98)+vec2(t*.09,t*.12);mat2 m=mat2(1.);float F=.80;
    for(int i=0;i<5;i++){vec3 z=nd(q);float v=1.-abs(z.x*2.-1.);H+=A*z.x;W+=A*v*v;G+=A*F*(z.yz*m)*(i>1?lod:1.);q=Ro*q*1.97+vec2(t*(.17+.09*float(i)),-t*.13);m=Ro*m;F*=1.97;A*=.50;}
    vec3 N=normalize(vec3(-G.x*.17,1.,-G.y*.17));
    // distance au rivage le plus proche
    vec2 e=abs(p-bx.xy)-bx.zw;float dB=length(max(e,0.))+min(max(e.x,e.y),0.)+away*1e3,d=dB,dI=1e3;for(int i=0;i<21;i++){vec4 k=isl[i];if(k.z<=0.)continue;vec2 r=(p-k.xy)/k.zw;dI=min(dI,(length(r)-1.)*min(k.z,k.w));}d=min(d,dI);
    float dp=clamp(H,0.,1.);vec3 c=mix(deep*.92,mix(deep,shal,.34),smoothstep(.12,.82,dp));c+=shal*smoothstep(.60,.95,W)*.30*lod;c=mix(c,shal,smoothstep(2.1,.0,dI)*.72+smoothstep(1.5,0.,dB)*.34);
    c*=.70+.62*clamp(dot(N,ld)*1.15-.18,0.,1.);
    vec2 s=abs(p-bx.xy+vec2(.62,.72))-bx.zw;c*=1.-.42*(1.-away)*smoothstep(.55,-.25,length(max(s,0.))+min(max(s.x,s.y),0.)); // ombre du plateau
    vec3 Nr=normalize(mix(N,vec3(0.,1.,0.),.45+.4*(1.-lod))),R=reflect(-V,Nr);R.y=abs(R.y);float fr=.02+.72*pow(1.-max(dot(Nr,V),0.),4.6);c=mix(c,skyC(R)+aurora(vec2(atan(R.x,-R.z)*1.25,R.y*1.15))*aur*.5,clamp(fr+.05,0.,1.));
    vec3 h=normalize(ld+V);c+=lc*(pow(max(dot(N,h),0.),300.)*.85+pow(max(dot(N,h),0.),40.)*.05)*lod;c+=sun*pow(max(dot(R,sd),0.),40.)*.6;
    // écume : un liseré vivant contre le bord, puis une ride qui s'éloigne
    float b1=nd(p*2.3+t*.22).x,b2=nd(p*5.1-t*.3).x,ed=d+(b1-.5)*.34+(b2-.5)*.14+sin(t*.9+p.x*.6+p.y*.4)*.05,fo=smoothstep(.17,.06,ed)*step(-.45,d);
    float ph=fract(t*.13+b1*.12),rg=.18+ph*.75;fo=max(fo,smoothstep(.055,.0,abs(ed-rg))*(1.-ph)*smoothstep(.38,.6,b2+.12)*.75);
    for(int i=0;i<2;i++){vec4 k=bt[i];vec2 r=p-k.xy;float al=-dot(r,k.zw),sd2=dot(r,vec2(-k.w,k.z));al+=.8;if(al>0.&&al<5.&&away<.5){float x=abs(abs(sd2)-(.06+al*.20)),wd=.03+al*.018;fo=max(fo,smoothstep(wd,wd*.25,x+(b2-.5)*.10)*exp(-al*.62)*.95);fo=max(fo,smoothstep(.22,.0,abs(sd2)+(b1-.5)*.2)*smoothstep(1.3,2.,al)*exp(-al*.75)*.6*step(.4,b2));}}
    c=mix(c,mix(vec3(.86,.94,.95),lc,.18)*(.35+.6*clamp(dot(lc,vec3(.33)),0.,1.)),clamp(fo,0.,1.)*.88);
    c=mix(c,mix(hor,fogc,.5),smoothstep(45.,190.,dist));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}` })); sea.frustumCulled = false; sea.position.y = SEA; scene.add(sea);

  // ---------- Ce qui vit sur l'eau, reconstruit quand le plateau change de forme ----------
  let live = null, B = null, spots = null, eKey = '', year = 0, near = 0; const bp = new Parts(3, 0); bp.add(sph(1), hc('#2d5a4c', M.leaf), [], [.3, .4, 0]); bp.add(cone(.30, .85, 4), hc('#a8452c', M.cloth), [0, 1.12, -.1], [-.30, 0, 0], [.36, 1, 1.2]); const ringG = bp.geo(), NS = coarse ? 130 : 190;
  const headG = (() => { const p = new Parts(8, 0), sk = hc('#356856', M.leaf), be = hc('#c3b384', M.leaf); p.add(loft([[-.12, .24, .20], [.12, .33, .27], [.42, .30, .22], [.78, .20, .14], [1.06, .13, .09], [1.12, .06, .05]], 8, { jit: .04, seed: 4 }), sk, [0, .05, 0], [PI / 2, 0, 0], 1, { j: .3 }); p.add(loft([[0, .20, .07], [.5, .20, .07], [.98, .10, .05]], 6), be, [0, -.20, .10], [PI / 2 + .16, 0, 0]);
    for (const s of [-1, 1]) { p.add(sph(.055), C.lamp, [s * .24, .19, .44]); p.add(rbox(.08, .07, .36, .02), sk, [s * .21, .27, .42], [.22, 0, s * .5]); p.add(tube([[s * .2, .22, .08], [s * .36, .46, -.2], [s * .32, .70, -.55]], .055, 6, 5), C.bone); for (let i = 0; i < 4; i++) p.add(cone(.028, .11, 4), C.bone, [s * (.2 - i * .03), -.10, .52 + i * .14], [PI, 0, 0]); } for (let i = 0; i < 4; i++) p.add(cone(.10, .32, 4), hc('#a8452c', M.cloth), [0, .33, .34 - i * .2], [-.7, 0, 0], [.4, 1, 1]); return p.geo(); })();
  const sp = new Parts(41, 0); ship(sp, SHIP.k); const shipG = sp.geo(), o3 = new T.Object3D();
  const top = q => SEA + .20 + q.r * .10; // hauteur du sol d'une île
  const isle = (p, q) => { const { x, z, r, k } = q, y = SEA, n = 7 + (r * 2 | 0), sd = Math.round(r * 40 + x * 3) & 63, big = r > 1.1, h = top(q); // un rocher taillé, coiffé d'herbe
    p.add(loft([[-1.3, r * .92, r * .92], [-.15, r * .90, r * .90], [.10, r * .80, r * .80], [.22 + r * .10, r * .66, r * .66]], n, { jit: .16, seed: sd }), C.stone, [x, y, z], [0, sd, 0], 1, { j: .34 });
    if (!big) { for (let i = 0; i < 3; i++) p.add(ico(1, 0), i ? C.slate : C.stone, [x + S(i * 2.2 + sd) * r * .34, h + r * .12, z + Math.cos(i * 2.2 + sd) * r * .34], [sd + i, i, 0], [r * .36, r * (.62 - i * .16), r * .36], { j: .3 }); p.add(ico(r * .24, 0), C.moss, [x + r * .2, h + r * .22, z + r * .2], [], [1.2, .5, 1.2]); return; }
    p.add(loft([[0, r * .70, r * .70], [.13, r * .66, r * .66], [.17, r * .60, r * .60]], n, { jit: .10, seed: sd + 1 }), C.grass, [x, h - .02, z], [0, sd, 0], 1, { j: .2 }); const g = h + .13, at = (a, d) => [x + S(a) * r * d, z + Math.cos(a) * r * d];
    if (k === 'pins') for (let i = 0; i < 8; i++) { const [a, b] = at(1.9 + i * .56, .50 + (i % 2) * .09); pine(p, a, b, .8 + (i % 3) * .24, 1, g - .12); }
    if (k === 'prairie') { for (let i = 0; i < 9; i++) { const [a, b] = at(1.5 + i * .47, .52); p.add(rbox(.05, .3, .05, .01), C.wood, [a, g + .12, b]); } for (let i = 0; i < 3; i++) p.add(ico(.2, 0), i % 2 ? C.moss : C.grass, [x + (i - 1) * .7, g + .08, z - .75], [], [1, .7, 1]); }
    if (k === 'ambre') for (let i = 0; i < 6; i++) { const [a, b] = at(1.8 + i * .55, .52), am = i % 2; p.add(loft([[-.1, .13, .09], [.42, .12, .08], [.68 + (i % 3) * .12, .05, .04]], 5, { jit: .2, seed: i }), am ? hc('#f0a02c', M.metal) : C.slate, [a, g, b], [S(i) * .12, i, S(i * 3) * .12], 1, { j: .3 }); }
    if (k === 'guet') { const [a, b] = [x - .1, z - .75]; for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) p.add(cyl(.05, .06, 1.5, 6), C.dark, [a + u * .26, g + .7, b + v * .26], [v * -.05, 0, u * .05]); p.add(rbox(.8, .08, .8, .02), C.plank, [a, g + 1.45, b]); p.add(cone(.62, .5, 4), C.red, [a, g + 2.15, b], [0, PI / 4, 0]); for (const u of [-1, 1]) p.add(cyl(.03, .03, .5, 5), C.dark, [a + u * .28, g + 1.72, b + .28]); for (let i = 0; i < 3; i++) { const [c, e] = at(1.2 + i * 1.9, .55); p.add(ico(.22, 0), C.stone, [c, g + .06, e], [i, i, 0]); } } };
  // Une grande île plate, à hauteur du plateau : on y pose les cartes du marchand, ou les statues des Légendes.
  const plate = (p, q, sand) => { const { x, z, rx, rz } = q, L = (y, k) => [y, rx * k, rz * k]; p.add(loft([L(-2.2, 1.0), L(-.95, .98), L(-.62, .96), L(-.16, .93), L(-.05, .88)], 22, { jit: .05, seed: sand ? 8 : 5 }), sand ? hc('#cbb07c', M.earth) : C.stone, [x, 0, z], [], 1, { j: .18 }); p.add(loft([L(-.07, .89), L(-.022, .84), L(-.018, .55), L(-.014, .2)], 22, { jit: .04, seed: 6 }), sand ? hc('#dcc592', M.earth) : C.grass, [x, 0, z], [], 1, { j: .08, v: 0 }); };
  const shore3 = (p, q) => { // l'île d'un clan voisin : chacun a son paysage, la place au centre reste libre pour sa carte
    plate(p, q, 0); const at = (a, d) => [q.x + S(a) * q.rx * d, q.z + Math.cos(a) * q.rz * d];
    for (let i = 0; i < 11; i++) { const a = PI * (.56 + i * .088), [x, z] = at(a, .80 + (i % 2) * .05), m = (q.i + (i % 4 === 0 ? 1 : 0)) % 3; m === 0 ? pine(p, x, z, .72 + (i % 3) * .16, 1, -.04) : m === 1 ? p.add(ico(.30, 0), i % 2 ? C.slate : C.stone, [x, .10, z], [i, i * 2, 0], [1, .8 + (i % 3) * .5, .9], { j: .3 }) : p.add(cyl(.05, .065, .62 + (i % 3) * .1, 6), C.wood, [x, .26, z], [S(i) * .08, 0, S(i * 2) * .08]); }
    for (let i = 0; i < 3; i++) { const [x, z] = at(-1.1 + i * 1.1 + (i === 1 ? .55 : 0), .83); p.add(ico(.13, 0), C.moss, [x, .03, z], [i, 0, 0], [1.3, .6, 1.2]); }
  };
  const tombs = (p, q) => { plate(p, q, 0); for (let i = 0; i < 11; i++) { const a = PI * (.60 + i * .08), x = q.x + Math.cos(a - PI / 2 + PI) * 0 + S(a) * q.rx * .80, z = q.z + Math.cos(a) * q.rz * .80; p.add(loft([[-.1, .20, .13], [.9, .19, .12], [1.35 + (i % 3) * .28, .09, .06]], 5, { jit: .18, seed: i }), C.slate, [x, 0, z], [S(i) * .06, a, S(i * 3) * .06], 1, { j: .28 }); if (i % 3 === 1) p.add(rbox(.09, .4, .03, .006), C.rune, [x - S(a) * .13, .72, z - Math.cos(a) * .13], [0, a, 0]); } };
  // Le radeau change de taille avec la partie ; les îles, elles, gardent leur place tant que le village tient dans son enceinte.
  D.board = b => { B = b; if (where !== 1) un.bx.value.set(b.cx, b.cz, b.hx, b.hz); };
  D.setFar = f => { D.far = f; where = -1; }; // le second plateau, celui des expéditions
  D.world = (e, wide) => {
    const k = [e.cx, e.cz, e.hx, e.hz, wide].map(v => typeof v === 'number' ? v.toFixed(1) : v).join(); if (k === eKey) return spots; eKey = k; if (live) { scene.remove(live.g); live.own.forEach(x => x.dispose()); }
    const g = new T.Group(), w = sites(e, wide), p = new Parts(71, 0), I = [...Object.values(w.isles), ...w.rocks]; I.forEach(q => isle(p, q)); plate(p, w.market, 1); plate(p, w.village, 0); tombs(p, w.legends); w.nbs.forEach(q => shore3(p, q)); const im = p.mesh(); g.add(im); for (const q of Object.values(w.isles)) q.y = top(q) + .15; for (const q of w.nbs) q.y = 0; spots = w;
    const ov = [w.market, w.legends, w.village, ...w.nbs]; hutK = ''; live = { g, I, shore: [...ov.map(q => [q.x, q.z, q.rx * .955, q.rz * .955]), ...I.map(q => [q.x, q.z, q.r * .86, q.r * .86])], ticks: [], own: [im.geometry], boats: [0, 1].map(() => { const m = solid(shipG); g.add(m); return m; }) };
    const mp = new Parts(9, 0); ship(mp, 2.0); const mg = mp.geo(), ms = solid(mg); live.own.push(mg); ms.position.set(w.market.x - w.market.rx * .1, SEA + .02, w.market.z - w.market.rz - .62); ms.rotation.y = .06; g.add(ms); live.ticks.push(t => { ms.position.y = SEA + .02 + S(t * .9) * .03; ms.rotation.x = S(t * .8) * .03; });
    const body = live.body = new T.InstancedMesh(ringG, MAT, NS); body.castShadow = body.receiveShadow = true; body.frustumCulled = false; const head = live.head = solid(headG); head.scale.setScalar(.82); g.add(body, head); scene.add(g); shores(0); return w;
  };
  // Le village vu de loin : une hutte de plus pour trois places, des tombes pour les morts, et ce que le rang apporte.
  let hutK = '', huts = null;
  const hutG = {}, hut = (i, col) => hutG[i % 4 + col] ??= (() => { const p = new Parts(20 + i % 4, 0), v = i % 4; p.add(rbox(1.0, .46, .72, .04), v % 3 ? C.wood : C.plank, [0, .21, 0], [], 1, { j: .2 }); for (const q of [-1, 1]) p.add(rbox(1.24, .07, .64, .02), v % 2 ? C.straw : hc('#7d6a3e', M.wood), [0, .60, q * .23], [q * .78, 0, 0], 1, { j: .3 }); p.add(rbox(.2, .3, .04, .01), C.dark, [0, .18, .37]); p.add(rbox(.11, .1, .03, .01), C.lamp, [.3, .28, .37]); p.add(rbox(1.28, .06, .08, .02), C.dark, [0, .85, 0]); if (v === 1) p.add(cone(.09, .3, 4), hc(col, M.cloth), [.62, .98, 0]); if (v === 2) p.add(rbox(.14, .34, .14, .02), C.stone, [-.3, .86, -.1]); return p.geo(); })();
  D.village = (n, dead, rk, col) => { const q = spots?.village; if (!q || !live) return; const k = [n, dead, rk, col].join(); if (k === hutK) return; hutK = k; if (huts) { huts.parent?.remove(huts); huts.children[0].geometry.dispose(); }
    const H = [], p = new Parts(77, 0), arc = (i, m, a0, a1, d) => { const a = a0 + (a1 - a0) * (m < 2 ? .5 : i / (m - 1)); return [q.x + S(a) * q.rx * d, q.z + Math.cos(a) * q.rz * d, a]; }, big = q.rx > 6, N = Math.min(big ? 14 : 6, n);
    for (let i = 0; i < N; i++) { const u = (i % 2 ? 1 : -1) * Math.ceil(i / 2) / (big ? 7 : 4), a = PI + u * PI * .46, x = q.x + S(a) * q.rx * .83, z = q.z + Math.cos(a) * q.rz * .83; const m = solid(hut(i, col)); m.position.set(x, 0, z); m.rotation.y = -u * .7; m.scale.setScalar((big ? .62 : .5) + (i * 7 % 4) * .05); H.push(m); }
    for (let i = 0; i < Math.min(dead, 16); i++) { const wd = q.rx > 6, a = PI * (.415 + (i >> 1) % (wd ? 4 : 8) * (wd ? .042 : .024)), d = wd ? .86 + (i >> 3) * .065 : .95, x = q.x + (i % 2 ? -1 : 1) * S(a) * q.rx * d, z = q.z + Math.cos(a) * q.rz * d; p.add(loft([[-.05, .10, .06], [.26, .09, .055], [.40 + (i % 3) * .05, .04, .03]], 5, { jit: .2, seed: i }), i % 3 ? C.slate : C.stone, [x, 0, z], [S(i * 5) * .12, i, S(i * 3) * .1], 1, { j: .3 }); }
    for (let i = 0; i < rk; i++) for (const s of [-1, 1]) { const a = PI + s * PI * (.09 + i * .17), x = q.x + S(a) * q.rx * .93, z = q.z + Math.cos(a) * q.rz * .93; p.add(cyl(.03, .04, 1.9, 6), C.dark, [x, .9, z]); p.add(rbox(.5, .62, .02, .01), hc(col, M.cloth), [x + .26, 1.5, z], [0, .1 * s, 0]); p.add(ico(.07, 0), C.gold, [x, 1.9, z]); }
    if (rk > 1) for (let i = 0; i < 26; i++) { const [x, z] = arc(i, 26, PI * .56, PI * 1.44, .97); p.add(cyl(.06, .07, .62 + (i % 3) * .06, 6), i % 2 ? C.wood : C.dark, [x, .22, z]); p.add(cone(.065, .16, 6), C.pale, [x, .60 + (i % 3) * .03, z]); }
    p.add(ico(.05, 0), C.stone, [q.x, -.5, q.z]); huts = new T.Group(); huts.add(p.mesh(), ...H); live.g.add(huts); };
  // Les rivages connus de l'eau : les îles autour du plateau, ou l'île de l'expédition.
  let where = -1; const shores = k => { where = k; const f = k && D.far; un.isl.value.forEach((v, i) => v.set(0, 0, 0, 0)); { const b = f ? f.box : B; if (b) un.bx.value.set(b.cx, b.cz, b.hx, b.hz); } if (f) f.isl.forEach((q, i) => un.isl.value[i].set(...q)); else live?.shore.forEach((q, i) => un.isl.value[i]?.set(...q)); sea.position.set(k ? 400 : B?.cx || 0, SEA, k ? 0 : B?.cz || 0); };
  const boats = t => live.boats.forEach((m, i) => { const L = length(B, LANE.ship), [x, z, dx, dz] = ring(B, LANE.ship, L * (.06 + i * .5) + t * .34); m.position.set(x, SEA - .02 + S(t * 1.1 + i * 2) * .035, z); m.rotation.set(S(t * .9 + i) * .06, Math.atan2(-dz, dx), S(t * .8 + i) * .045); un.bt.value[i].set(x, z, dx, dz); });
  const serpent = t => { const o = LANE.serpent[0] + (LANE.serpent[1] - LANE.serpent[0]) * near, step = .165, s0 = length(B, o) * .30 + t * .42, th0 = .27 + near * .07;
    for (let i = 0; i < NS; i++) { const s = s0 - .25 - i * step, [x, z, dx, dz] = ring(B, o, s), k = i / NS, th = th0 * Math.min(1, (1 - k) * 4) ** .7, neck = i < 10 ? (1 - i / 10) ** 1.6 * .95 : 0, u = s * 1.45, amp = Math.min(1, Math.max(0, (i - 5) / 9)); o3.position.set(x, SEA - .28 + neck + (.56 - .24 * k) * S(u) * amp + .12 * (1 - amp), z); const sl = i < 10 ? -.75 * (1 - i / 10) : -Math.cos(u) * .72 * amp; o3.rotation.set(sl, Math.atan2(dx, dz), 0, 'YXZ'); if (o3.position.y + th * 1.7 < SEA) o3.scale.setScalar(.0001); else o3.scale.set(th, th, th * 1.05); o3.updateMatrix(); live.body.setMatrixAt(i, o3.matrix); } live.body.instanceMatrix.needsUpdate = true;
    const [x, z, dx, dz] = ring(B, o, s0 - .1); live.head.position.set(x, SEA + .72 + S(t * .9) * .05, z); live.head.rotation.set(.10 + S(t * .7) * .06, Math.atan2(dx, dz) + S(t * .5) * .22, 0, 'YXZ'); };
  const hemi = new T.HemisphereLight(), back = new T.DirectionalLight('#9cc9e6', .7); back.position.set(-14, 14, -18); scene.add(hemi, back);
  const envs = [], pm = new T.PMREMGenerator(R), env = i => envs[i] ??= (() => { const s = new T.Scene(), m = MOOD[i]; s.background = new T.Color(m.sky).multiplyScalar(.55); const b = new T.Mesh(new T.SphereGeometry(1.4), new T.MeshBasicMaterial({ color: new T.Color(m.key).multiplyScalar(5) })); b.position.set(3, 4, 3); const f = new T.Mesh(new T.CircleGeometry(20, 20), new T.MeshBasicMaterial({ color: new T.Color(m.gr).multiplyScalar(.6) })); f.rotation.x = -PI / 2; f.position.y = -2; const h = new T.Mesh(new T.PlaneGeometry(24, 4), new T.MeshBasicMaterial({ color: m.hor })); h.position.set(0, 0, -9); s.add(b, f, h); return pm.fromScene(s, .03).texture; })();
  const q = new T.Color(); let init = true; U.rimK.value = .25;
  D.set = (i, y = 0) => { year = y; if (D.mood !== i || !scene.environment) { D.mood = i; scene.environment = env(i); scene.environmentIntensity = .5; } };
  D.tick = (t, dt, cam, key, boost) => {
    const m = MOOD[D.mood], k = init ? 1 : 1 - Math.exp(-dt * .9); init = false; un.t.value = t; for (const n of ['top', 'hor', 'sun', 'ac', 'deep', 'shal']) un[n].value.lerp(q.set(m[n]), k); un.fogc.value.lerp(q.set(m.fog), k); un.aur.value = lerp(un.aur.value, Math.max(m.aur, boost), k * 1.6); un.star.value = lerp(un.star.value, Math.max(m.star, boost * .8), k);
    scene.fog.color.copy(un.fogc.value); key.color.lerp(q.set(m.key), k); key.intensity = lerp(key.intensity, m.ki, k); un.lc.value.copy(key.color); hemi.color.lerp(q.set(m.sky), k); hemi.groundColor.lerp(q.set(m.gr), k); hemi.intensity = lerp(hemi.intensity, m.hi, k); U.rim.value.lerp(q.set(m.rim), k); R.toneMappingExposure = lerp(R.toneMappingExposure, m.ex, k); sky.position.set(cam.position.x, 0, cam.position.z);
    const far = cam.position.x > 200 ? 1 : 0; if (far !== where) shores(far); if (live) { live.g.visible = !far; if (!far) { near = lerp(near, Math.min(1, year / 15), 1 - Math.exp(-dt * .5)); boats(t); serpent(t); for (const f of live.ticks) f(t, dt); } }
  };
  D.probe = () => ({ B, I: live.I, boats: live.boats.map(m => [m.position.x, m.position.z]) });
  return D;
}
