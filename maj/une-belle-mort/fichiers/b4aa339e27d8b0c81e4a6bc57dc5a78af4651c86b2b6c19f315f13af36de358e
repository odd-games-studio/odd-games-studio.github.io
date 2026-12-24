// Les coups : étincelles, éclats de bois, traînées d'arme, et la mise en scène d'une bataille, poste après poste.
import * as T from 'three';
import * as W from './world.js';
import * as A from './audio.js';
import { sub } from './places.js';
import { C, rbox, cyl, cone } from './kit.js';

const PI = Math.PI, rnd = (a, b) => a + Math.random() * (b - a), flat = t => t, out = t => 1 - (1 - t) ** 3, sleep = W.hold;
let chips, items = [], stars = [], arcs = [], rings = [], ready = false; const o3 = new T.Object3D(), col = new T.Color();

// ---------- Effets ----------
function starGeo(n = 7) { const p = []; for (let i = 0; i < n * 2; i++) { const a = i / n * PI, b = (i + 1) / n * PI, r = i % 2 ? .34 : 1, q = i % 2 ? 1 : .34; p.push(0, 0, 0, Math.cos(a) * r, Math.sin(a) * r, 0, Math.cos(b) * q, Math.sin(b) * q, 0); } return new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(p, 3)); }
function arcGeo() { const p = [], N = 12; for (let i = 0; i < N; i++) { const f = k => { const a = -1.9 + k / N * 2.5, w = Math.sin(k / N * PI) ** .7 * .2 * (k / N + .25); return [Math.sin(a) * .92, Math.cos(a) * .92, Math.sin(a) * (.92 - w), Math.cos(a) * (.92 - w)]; }, [a, b, c, d] = f(i), [e, g, h, j] = f(i + 1); p.push(0, b, a, 0, d, c, 0, g, e, 0, g, e, 0, d, c, 0, j, h); } return new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(p, 3)); }
function init() {
  if (ready) return; ready = true; const glow = c => new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, toneMapped: false }), add = (g, c, L, n) => { for (let i = 0; i < n; i++) { const m = new T.Mesh(g, glow(c)); m.visible = false; m.renderOrder = 4; W.scene.add(m); L.push({ m, t: 1, d: 1 }); } };
  chips = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), new T.MeshStandardMaterial({ roughness: .85, flatShading: true }), 90); chips.frustumCulled = false; chips.castShadow = true; o3.scale.setScalar(0); o3.updateMatrix(); for (let i = 0; i < 90; i++) { chips.setMatrixAt(i, o3.matrix); chips.setColorAt(i, col.set('#8a5a34')); items.push({ l: 0 }); } W.scene.add(chips);
  add(starGeo(), '#ffd796', stars, 8); add(arcGeo(), '#ffe9c4', arcs, 8); add(new T.RingGeometry(.93, 1, 30).rotateX(-PI / 2), '#ffcf8a', rings, 4); W.onTick(tick);
}
let ci = 0; const next = L => L.sort((a, b) => b.t / b.d - a.t / a.d)[0];
function tick(t, dt) {
  let live = false; items.forEach((q, i) => { if (q.l <= 0) return; live = true; q.l -= dt; q.vy -= 11 * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.z += q.vz * dt; if (q.y < q.f) { q.y = q.f; q.vy *= -.35; q.vx *= .6; q.vz *= .6; q.w *= .5; } q.a += q.w * dt; const k = Math.max(0, Math.min(1, q.l * 2.5)); o3.position.set(q.x, q.y, q.z); o3.rotation.set(q.a, q.a * .7 + i, q.a * .4); o3.scale.set(q.s[0] * k, q.s[1] * k, q.s[2] * k); o3.updateMatrix(); chips.setMatrixAt(i, o3.matrix); }); if (live) chips.instanceMatrix.needsUpdate = true;
  for (const L of [stars, arcs, rings]) for (const q of L) { if (!q.m.visible) continue; q.t += dt; const u = q.t / q.d; if (u >= 1) { q.m.visible = false; continue; } q.f(u); }
}
export function debris(x, y, z, n = 10, colors = ['#8a5a34', '#c79a63', '#4f3120'], pow = 1, size = 1, dz = 0, wide = .3) { init(); for (let i = 0; i < n; i++) { const j = ci = (ci + 1) % 90; Object.assign(items[j], { x: x + rnd(-wide, wide), y: y + rnd(-.1, .2), z: z + rnd(-.1, .1), vx: rnd(-1.9, 1.9) * pow, vy: rnd(1.6, 4) * pow, vz: (rnd(-1.4, 1.4) + dz) * pow, w: rnd(-14, 14), a: rnd(0, 6), f: .06, l: rnd(.9, 1.5), s: [rnd(.05, .09) * size, rnd(.1, .3) * size, rnd(.03, .06) * size] }); chips.setColorAt(j, col.set(colors[i % colors.length])); } chips.instanceColor.needsUpdate = true; }
export function star(x, y, z, s = .5, c = '#ffd796') { init(); const q = next(stars), a = rnd(0, 3); q.t = 0; q.d = .15; q.m.visible = true; q.m.material.color.set(c); q.m.position.set(x, y, z); q.f = u => { q.m.lookAt(W.view.pos); q.m.rotateZ(a); q.m.scale.setScalar(s * (.45 + out(u) * .75)); q.m.material.opacity = (1 - u) ** .6; }; q.f(0); }
export function ring(x, y, z, s = 1.4, c = '#ffcf8a') { init(); const q = next(rings); q.t = 0; q.d = .42; q.m.visible = true; q.m.material.color.set(c); q.m.position.set(x, y, z); q.f = u => { q.m.scale.setScalar(.2 + out(u) * s); q.m.material.opacity = .5 * (1 - u) ** 1.5; }; q.f(0); }
function arc(f, kind) { const q = next(arcs), r = f.r; q.t = 0; q.d = .2; q.m.visible = true; q.m.material.color.set(f.a.foe ? '#ff9a78' : '#ffe9c4'); q.f = u => { q.m.position.set(r.position.x, r.position.y + .62 * r.scale.y, r.position.z); q.m.rotation.set(0, r.rotation.y, kind === 'sweep' ? 1.35 : -.18, 'YXZ'); q.m.scale.setScalar(r.scale.y * 1.05); q.m.material.opacity = .75 * (1 - u) ** 1.5; }; q.f(0); }

// ---------- Un échange ----------
const at = f => f.r.position;
function nudge(f, dz, dx = 0) { f.strafe = true; const p = at(f); f.t.z += dz; f.t.x += dx; const z = f.t.z; sleep(260).then(() => { if (!f.free && f.t.z === z) { f.t.z -= dz; f.t.x -= dx; } }); }
// Porte un coup, et rend la main au moment exact où il touche.
export async function strike(a, d, kind = 'slash', how = 'block', ms = 470) {
  init(); a.play(kind, ms); await sleep(ms * .3); if (a.free) return; if (kind !== 'bash') arc(a, kind); await sleep(ms * .13); if (!d || d.free) return; const p = at(a), q = at(d), x = (p.x + q.x) / 2, z = (p.z + q.z) / 2, y = .62, s = Math.sign(q.z - p.z) || 1;
  d.play(how, how === 'hit' ? 480 : 340); nudge(d, s * (how === 'hit' ? .16 : .07)); star(x, y, z, how === 'hit' ? .62 : .42, how === 'hit' ? '#ff9e6a' : '#ffe2a6'); W.burst(x, y, z, how === 'hit' ? 10 : 6, '#ffc46a', 2.2, 3.4); if (how === 'block' && Math.random() < .35) debris(q.x, y, q.z, 3, d.a.sc || undefined, .7, .6); A.play(how === 'hit' ? 'blow' : Math.random() < .5 ? 'clash' : 'block'); W.view.shake = Math.max(W.view.shake, how === 'hit' ? .42 : .26);
}
const lying = [];
export function fell(f, dir, pow = 1, zmin = -99) { // projeté, il retombe et ne se relève pas
  f.dying = f.free = true; f.act = null; f.pose = 'fall'; const p = at(f).clone(), dx = rnd(-.35, .35) * pow, dz = Math.max(zmin - p.z, dir * rnd(.75, 1.05) * pow), spin = rnd(-.5, .5), r = f.r, ry = r.rotation.y; lying.push(f);
  return W.tween(430 + 130 * pow, t => { r.position.set(p.x + dx * t, .05 + Math.sin(t * PI) * .55 * pow + t * .09, p.z + dz * t); r.rotation.set(dir * 1.5 * Math.min(1, t * 1.25), ry, spin * t); }, flat).then(() => { W.burst(r.position.x, .1, r.position.z, 7, '#d9c49a', .8, 2.6); W.view.shake = Math.max(W.view.shake, .2 * pow); });
}
const sink = () => { for (const f of lying.splice(0)) { const y = at(f).y, k = f.r.scale.x; W.tween(520, t => { f.r.position.y = y - t * .3; f.r.scale.setScalar(k * (1 - t) + .001); }).then(() => f.remove()); } };

// ---------- Le mur, le temps d'un siège ----------
let wall = null;
export function siege(on, x = 0, z = 0, w = 2, lvl = 0) {
  const k = on && [x.toFixed(2), z.toFixed(2), w.toFixed(2), lvl].join(); if (wall && wall.k === k) return; if (wall) { W.scene.remove(wall.g); wall.g.traverse(m => m.geometry?.dispose()); wall = null; } if (!on) return;
  init(); const g = new T.Group(), n = Math.round(w / .17), h = .34 + Math.min(3, lvl) * .07; const stakes = sub(g, p => { for (let i = 0; i < n; i++) { const a = -w / 2 + (i + .5) * w / n, t = h * (.88 + p.r() * .24); p.add(cyl(.066, .078, t, 6), i % 3 ? C.wood : C.dark, [a, t / 2, (p.r() - .5) * .03], [0, p.r() * 3, 0], 1, { j: .3 }); p.add(cone(.07, .13, 6), C.pale, [a, t + .06, 0]); } p.add(rbox(w, .05, .05, .01), C.dark, [0, h * .62, .09]); if (lvl) p.add(rbox(w, .045, .04, .01), C.iron, [0, h * .3, .09]); }, [0, 0, 0], 5), stumps = sub(g, p => { for (let i = 0; i < n; i++) { const t = .05 + p.r() * .11; p.add(cyl(.07, .078, t, 6), i % 3 ? C.wood : C.dark, [-w / 2 + (i + .5) * w / n, t / 2, 0], [(p.r() - .5) * .5, 0, (p.r() - .5) * .5]); } }, [0, 0, 0], 8);
  stumps.visible = false; g.position.set(x, .035, z); W.scene.add(g); wall = { k, g, stakes, stumps, x, z, w, h, j: 0 };
}
function knock(pow = 1) { if (!wall?.stakes.visible) return; const g = wall.stakes; debris(wall.x + rnd(-.4, .4) * wall.w, wall.h, wall.z, 3, undefined, .7 * pow, .8, .6); W.tween(240, t => { g.rotation.x = Math.sin(t * PI * 3) * (1 - t) * .13 * pow; g.position.z = Math.sin(t * PI) * .05 * pow; }, flat); }
function burstWall() { if (!wall?.stakes.visible) return; wall.stakes.visible = false; wall.stumps.visible = true; for (let i = -2; i <= 2; i++) debris(wall.x + i * wall.w / 5, .3, wall.z, 9, undefined, 1.25, 1.5, 1.6, wall.w / 10); ring(wall.x, .08, wall.z, 1.9); W.burst(wall.x, .4, wall.z, 34, '#e9c78c', 3.4, 5); A.play('crack'); }

// ---------- La bataille ----------
// c = { posts, zones, z, zmin, squads: [[figs]], foes: [[figs]], lead, glory, army, say(i, ok), wide, over(i, ok) }
export async function battle(c) {
  init(); const { z, zones } = c, us = c.squads.flat(), all = c.foes.flat(), n = c.tall ? 1.38 : 1, cx = i => zones[i].x + zones[i].w / 2;
  // Toujours vu d'en haut, comme le reste du jeu : la caméra s'approche et tourne un peu, elle ne descend jamais au ras du sol.
  const cam = (x, side, near, sp) => W.lookAt([x + side * 1.5 * near, (4.5 * near + .3) * n, z + 4.7 * near * n], [x, .35, z - .22], sp);
  us.forEach(f => { f.strafe = true; f.t.ry = PI - .35 + rnd(-.12, .12); f.pose = 'brace'; }); all.forEach(f => { f.strafe = true; f.t.ry = rnd(-.15, .15); f.t.z = z - .95; f.pose = 'guard'; });
  const mid = zones[0].x + (zones.at(-1).x + zones.at(-1).w - zones[0].x) / 2; W.lookAt([mid - .8, 5.2 * n, z + 5.4 * n], [mid, .3, z - .2], 3.2); A.play('roar'); all.forEach((f, i) => sleep(i * 60).then(() => f.play('roar', 900))); await sleep(760);
  if (c.lead) { const p = at(c.lead); W.lookAt([p.x + .9, 2.9 * n, p.z + 2.9 * n], [p.x, .62, p.z - .1], 5.5); await sleep(230); A.play('roar'); c.lead.play('roar', 950); W.burst(p.x, .5, p.z, c.glory ? 46 : 14, c.glory ? '#ff9a3c' : '#ffd796', 4, 2.4); if (c.glory) ring(p.x, .1, p.z, 1.5, '#ff9a3c'); us.forEach(f => f !== c.lead && f.play('roar', 800)); await sleep(820); }
  for (let i = 0; i < c.posts.length; i++) await post(c, i, cx(i), cam);
  sink(); if (c.win) us.forEach(f => { if (!f.free && f.pose !== 'down') f.pose = 'cheer'; });
}
async function post(c, i, x, cam) {
  const { z } = c, p = c.posts[i], us = c.squads[i].filter(f => !f.free), them = c.foes[i].filter(f => !f.free), side = i % 2 ? 1 : -1, isWall = p.k === 'mur', duel = p.k === 'chef', stop = isWall ? z - .5 : z - .3, line = z + (isWall ? .34 : .3);
  cam(x, side, duel ? .74 : .9, 5); await sleep(190);
  them.forEach(f => { f.run = 'charge'; f.strafe = false; f.speed = 1.15; f.t.z = stop + rnd(-.05, .05); }); A.play('step');
  if (!us.length) { // personne pour les arrêter
    await sleep(300); if (isWall) { them.forEach(f => f.play('bash', 420)); await sleep(190); burstWall(); W.view.shake = .7; } them.forEach(f => { f.t.z = z + 1.05; }); c.say(i, false); await sleep(520); them.forEach(f => { f.run = null; f.pose = 'cheer'; }); await sleep(420); return;
  }
  // Les premiers rangs se font face ; le chef prend le centre.
  const front = [...us].sort((a, b) => a.t.z - b.t.z), lead = us.includes(c.lead) ? c.lead : null, first = []; if (lead) first.push(lead); for (const f of front) if (first.length < Math.max(them.length, 1) && !first.includes(f)) first.push(f); first.sort((a, b) => a.t.x - b.t.x); them.sort((a, b) => a.t.x - b.t.x);
  if (lead) { const g = them[them.length >> 1] || them[0], o = first.indexOf(lead), w = Math.min(first.length - 1, them.length >> 1); if (o !== w) { const q = first[w], X = q.t.x; q.t.x = lead.t.x; lead.t.x = X; first[o] = q; first[w] = lead; } if (g) lead.t.x = g.t.x; }
  first.forEach((f, j) => { f.t.z = line; if (them[j] && f !== lead) f.t.x += (them[j].t.x - f.t.x) * .7; f.pose = 'brace'; }); await sleep(300);
  // Le choc
  W.view.shake = .6; A.play('blow'); isWall ? knock(1.6) : 0; them.forEach((f, j) => { f.strafe = true; f.run = null; f.speed = 1; f.pose = 'guard'; const d = first[j % first.length]; f.play('bash', 380); d.play('block', 380); nudge(d, .1); star((at(f).x + at(d).x) / 2, .6, (at(f).z + at(d).z) / 2, .5); }); W.slowmo(.22, 90); await sleep(360);
  // Trois passes d'armes ; chaque couple a son rythme
  const hero = lead || first[Math.min(first.length - 1, them.length >> 1)], prey = them[Math.min(them.length - 1, them.length >> 1)], KIND = ['slash', 'sweep', 'stab'], rounds = duel || isWall ? 3 : 2;
  await Promise.all(them.map(async (f, j) => { const d = first[j % first.length], own = j < first.length; await sleep(j * 90); for (let r = 0; r < rounds; r++) { const ours = (r + j) % 2 === (p.ok ? 0 : 1), K = KIND[(Math.random() * 3) | 0]; if (ours && own) await strike(d, f, K, r && p.ok ? 'hit' : 'block', 430); else await strike(f, d, K, r && !p.ok ? 'hit' : 'block', 430); if (isWall && r % 2 === 0) knock(); await sleep(rnd(70, 130)); } }));
  // Le coup décisif
  cam(x, side * .7, duel || hero === lead ? .62 : .72, 4.5); await sleep(160);
  if (p.ok) {
    const rest = them.filter(f => f !== prey); await strike(hero, prey, lead ? 'sweep' : 'slash', 'hit', 620); W.slowmo(.16, lead ? 340 : 230); W.view.shake = .85; const q = at(prey); star(q.x, .6, q.z, 1.15, '#ffb36b'); ring(q.x, .1, q.z, 1.5); W.burst(q.x, .6, q.z, 26, '#ff8a4a', 3.4, 4.4); debris(q.x, .6, q.z, 8, ['#8a5a34', '#aab4bf', '#5a2f26'], 1.1, .9, -1); A.play('blow'); const falls = [fell(prey, -1, 1.25, c.zmin)];
    rest.forEach((f, j) => falls.push(sleep(70 + j * 120).then(() => { const d = first.find(k => k !== hero) || hero; d.play('slash', 380); A.play('block'); star(at(f).x, .6, at(f).z, .6); return fell(f, -1, 1, c.zmin); }))); c.say(i, true); await Promise.all(falls); us.forEach(f => { f.pose = 'cheer'; }); if (hero === c.lead && c.glory) { hero.pose = 'down'; hero.play('hit', 700); W.burst(at(hero).x, .5, at(hero).z, 20, '#ff9a3c', 2.6, 2); }
  } else {
    them.forEach((f, j) => { if (f !== prey) sleep(60 + j * 60).then(() => f.play('bash', 520)); }); await strike(prey, hero, 'slash', 'hit', 620); W.slowmo(.18, 260); W.view.shake = .9; A.play('blow'); if (isWall) burstWall(); const q = at(hero); star(q.x, .6, q.z, 1.05, '#ff7a55'); debris(q.x, .6, q.z, 9, hero.a.sc || undefined, 1.1, 1.1, 1.2);
    us.forEach((f, j) => { f.play('hit', 620); f.t.z += .55 + rnd(0, .15); f.speed = 1.5; f.pose = f === hero ? 'down' : 'tired'; if (j < 4 && f !== hero) debris(at(f).x, .55, at(f).z, 3, f.a.sc || undefined, .9, .8, 1); }); c.say(i, false); await sleep(330); them.forEach(f => { f.t.z = z + .32; }); await sleep(260); us.forEach(f => f.speed = 1); them.forEach(f => { f.pose = 'cheer'; });
  }
  await sleep(300);
}
// À la fin, ceux qui restent repartent avec l'armée.
export function rout(figs, zTo) { figs.forEach((f, i) => { if (f.free) return; f.dying = true; f.strafe = false; f.run = 'charge'; f.speed = 1; sleep(i * 50).then(() => { f.t.z = zTo; return sleep(900); }).then(() => f.remove()); }); }
export function rest(figs) { figs.forEach(f => { f.strafe = false; f.run = null; f.speed = 1; }); }
