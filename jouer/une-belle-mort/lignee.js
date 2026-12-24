// Entre deux sagas : devant l'île des Légendes, un drakkar attend. L'ancêtre qu'on y dépose fonde le clan suivant.
const PI = Math.PI;
export function embark(X) { // rend la Légende choisie, ou null si on part sans ancêtre
  const { W, P, G, F, A, $, s, nbsp } = X, el = $('pier'), SEAT = -.82; /* devant le mât : la statue ne touche ni la voile ni la proue */ let sel = null, held = null, down = null, done = false, box, dock, ship, finish;
  const cardOf = l => W.cards.get(l.id), figOf = l => W.figs.get(l.id), off = X.of;
  const place = () => { // le bateau mouille devant la rive sud, à l'écart des couloirs de navigation
    const Q = X.L.sites.legends, wide = X.L.wide, sm = X.small(); dock = [Q.x + (wide ? .6 : 0), Q.z + Q.rz + 1.75]; box = wide ? { x0: Q.x - Q.rx * .8, x1: Q.x + Q.rx * .8, z0: Q.z - Q.rz * .8, z1: dock[1] + .9, top: 1.7 } : { x0: Q.x - 2.7, x1: Q.x + 2.7, z0: Q.z - 3.9, z1: dock[1] + .9, top: 1.9 };
    if (!done) ship.position.set(dock[0], .02, dock[1]); const h = el.offsetHeight, [w, H] = W.size(), low = H < 520 && w > 700; W.frameTable(box, low ? { l: 16, r: el.offsetWidth + 24, t: 16, b: 14 } : sm ? { l: 8, r: 8, t: 30, b: h + 10 } : { l: 40, r: 40, t: 46, b: h + 30 }, wide ? .9 : 1.06); W.light(Q.x, Q.z + 1.4, 9.5);
  };
  const power = a => `${G.DEEDS[a.deed][a.g]} ${F.roman(a.lvl)}`;
  const draw = () => { const l = sel, why = l && G.ferry(l), a = l && !why && G.ancestor(s, l), old = l?.how === 'lignee';
    el.innerHTML = nbsp(`<div class="who">${!l ? '<h3>Qui fondera ton prochain clan ?</h3><p>Glisse une Légende sur le drakkar. Elle apportera son pouvoir, et sa loi.</p>' : why ? `<h3>${l.name}</h3><p class="ko">${why}.</p>` : `<h3>${a.name}, ${power(a)}</h3><p>${G.DEEDS[a.deed].fx(a.lvl)}. ${old ? a.lvl > l.lvl ? 'Ta victoire lui donne un niveau.' : a.lvl === G.ANCMAX ? 'Sa Légende ne peut pas grandir plus.' : 'Il faut gagner une saga pour qu’elle grandisse.' : l.lvl > 1 ? 'Sa Légende repart du niveau I.' : ''}</p>`}</div>${a ? `<ul><li>${F.svg('saga')}<span><b>« ${G.LAWS[a.law].t} »</b> ${G.LAWS[a.law].fx}</span></li><li class="ko">${F.svg('ban')}<span>${G.LAWS[a.law].ban}</span></li><li class="ko">${F.svg('force')}<span>Ses vieux ennemis suivent : +${G.GRUDGE[a.lvl]} % de Force</span></li></ul>` : ''}<div class="row"><button class="big" data-k="go" ${a ? '' : 'disabled'}>Embarquer</button><button class="ghost" data-k="no">Partir sans ancêtre</button></div>`);
    for (const q of s.legends) { const c = cardOf(q); if (!c) continue; c.dim = !!G.ferry(q); c.th = q === sel ? 1 : 0; } };
  const pick = l => { if (l === sel) return; sel = l; A.play('tap'); draw(); place(); };
  const rest = l => { const c = cardOf(l), f = figOf(l); f.free = false; f.to(c.tx, .05, c.tz - .62 * (c.ts || 1), 0, 1.0 * (c.ts || 1), 'glory'); };
  async function sail(l) { // elle monte à bord, puis la voile s'éloigne vers l'ouest
    if (done) return; done = true; el.hidden = true; if (l) { sel = l; const f = figOf(l); f.free = false; f.to(ship.position.x + SEAT, .34, dock[1], PI * 1.5, .86, 'idle'); A.play('drop'); for (let i = 0; i < 90 && f.far > .1; i++) await W.wait(16); await W.wait(250); W.burst(dock[0], .6, dock[1], 40, '#ffd36b', 3, 2.4); f.free = true; f.r.rotation.set(0, PI * 1.5, 0); }
    A.play('sail'); const f = l && figOf(l), x0 = dock[0]; await W.tween(l ? 2600 : 1400, t => { const x = x0 - t * t * 15; ship.position.x = x; ship.position.y = .02 + Math.sin(t * 14) * .03; if (f) f.r.position.set(x + SEAT, .34 + Math.sin(t * 14) * .03, dock[1]); }, t => t); finish(l);
  }
  const over = (x, z) => Math.abs(x - dock[0]) < 2.2 && z > dock[1] - 1.5 && z < dock[1] + 1.7;
  const pier = {
    live: true, place,
    down(e) { if (done) return; const c = W.pickCard(e.clientX, e.clientY, c => c.kind === 'legend'), g = W.ground(e.clientX, e.clientY); down = { l: c?.ref, x: e.clientX, y: e.clientY }; if (!c && sel && !G.ferry(sel) && g && over(...g)) sail(sel); },
    move(e) { if (done) return; if (down?.l && !held && Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7) { pick(down.l); if (G.ferry(down.l)) { A.play('no'); down = null; return; } held = down.l; const f = figOf(held); f.free = true; f.pose = 'held'; A.play('lift'); }
      if (held) { const g = W.ground(e.clientX, e.clientY, .55); if (!g) return; const f = figOf(held); if (over(...g)) f.r.position.set(dock[0] + SEAT, .75, dock[1]); else f.r.position.set(g[0], .6, g[1] + .25); } },
    up(e) { if (done) return; const l = held, d = down; held = down = null; if (!l) { if (d?.l) pick(d.l); return; } const g = W.ground(e.clientX, e.clientY, .55); if (g && over(...g)) sail(l); else rest(l); },
    cancel() { if (held) rest(held); held = down = null; },
  };
  return new Promise(res => {
    ship = P.sub(W.scene, p => { p.ink = .016; P.ship(p, 1.62); }); el.hidden = false; el.onclick = e => { const k = e.target.closest('button')?.dataset.k; if (k === 'go' && sel) sail(sel); else if (k === 'no') sail(null); };
    finish = l => { el.hidden = true; el.onclick = null; pier.live = false; W.scene.remove(ship); ship.traverse(m => m.geometry?.dispose()); X.pier(null); res(l); };
    X.pier(pier); draw(); place(); W.goHome(1.8);
  });
}
