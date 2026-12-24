// Tutoriel guidé : deux hivers joués pas à pas, puis des conseils la première fois qu'une situation se présente.
let tipY = 0, X, on = false, i = 0, steps = [], ctx = null; const KEY = 'une-belle-mort-tuto', TIPS = 'une-belle-mort-conseils';
const hide = (id, v) => X.$(id).toggleAttribute('hidden', v), ALL = ['coach', 'spot', 'spot2', 'veil', 'hand'];
export const setup = x => { X = x; X.$('coach').addEventListener('click', e => { const k = e.target.closest('button')?.dataset.k; if (k === 'next') { X.A.play('tap'); ctx ? closeTip() : next(); } if (k === 'skip') { stop(); X.store(KEY, 1); X.hud(); } }); };
export const active = () => on && !ctx ? (steps[i]?.free ? 'free' : 'strict') : false;
const by = t => X.s.people.find(p => p.trait === t && p.id !== X.s.chief), place = k => X.s.places.find(p => p.kind === k), el = q => () => { const r = document.querySelector(q)?.getBoundingClientRect(); return r && [r.left, r.top, r.width, r.height]; };
const scr = (p, y = .4) => X.W.toScreen(p[0], y, p[2]), card = id => () => { const i = id(), c = X.W.cards.get(i) || X.card(i); if (!c) return null; const q = c.bare ? .42 : .5 * c.ts, w = c.w * (c.bare ? c.ts / 2 : q), h = c.h * (c.bare ? c.ts / 3 : q), u = scr([c.tx - w, 0, c.tz - h], .3), v = scr([c.tx + w, 0, c.tz + h], 0); return [u[0] - 6, u[1] - 18, v[0] - u[0] + 12, v[1] - u[1] + 24]; };
const move = (who, kind, txt) => ({ txt, who, to: () => 'g' + kind, spot: card(() => 'g' + kind), spot2: card(who), allow: (t, a, b) => (t === 'pick' && a === who()) || (t === 'act' && a === who() && b.id === 'g' + kind), done: () => place(kind).who?.includes(who()) });
export function begin() {
  const s = X.G.newGame(20, { diff: 0, clan: 'loups', terre: 'fjord', destins: ['guerre', 'valhalla', 'peuple'] }); s.offers = ['palissade', 'champ', 'moutons', 'provisions']; Object.assign(s.res, { food: 6, wood: 3, gold: 3 }); on = true; i = -1; ctx = null; const c = X.G.chief(s).name;
  steps = [
    { txt: `Voici ton clan. <b>${c}</b> le dirige : c’est toi. Chaque adulte agit <b>une fois par hiver</b>.`, btn: 'Compris', spot: card(() => X.s.chief), page: 0 },
    move(() => X.s.chief, 'fjord', `Fais glisser <b>${c}</b> sur le <b>Fjord</b>. Les cartes possibles s’éclairent et annoncent leur effet.`),
    { txt: 'Tout le monde mange à la fin de l’hiver. Ce compteur doit rester <b>au-dessus du nombre de bouches</b>.', btn: 'Compris', spot: el('#res .food') },
    move(() => by('bucheron').id, 'foret', 'Il te faut du bois. Envoie ton <b>bûcheron</b> en <b>Forêt</b> : son métier lui en rapporte 1 de plus.'),
    { txt: 'Voici tes <b>quinze hivers</b>. Tous les trois hivers, un ennemi attaque ton village, plus fort à chaque fois. Prépare-toi à le recevoir.', btn: 'Suite', page: 0, spot: el('#time') },
    { txt: 'Dépense ton bois chez <b>le marchand</b>. Une <b>Palissade</b> ajoutera 3 Force sur le mur à chaque bataille. Clique dessus.', page: 1, spot: card(() => 'o' + X.s.offers.indexOf('palissade')), tap: 1, allow: (t, a) => t === 'buy' && a === 'palissade', done: () => X.G.count(X.s, 'palissade') > 0 },
    { txt: 'La voilà <b>au village</b>. Ce que tu bâtis travaille tout seul, tous les hivers. Plus tard, clique dessus pour l’<b>agrandir</b> : ton hameau deviendra une cité.', btn: 'Suite', page: 5, spot: card(() => 'vpalissade') },
    { txt: 'Ce compteur dit <b>combien d’habitants</b> tu as, et combien ton village peut en loger. Plein, il faudra agrandir la <b>Maison longue</b>.', btn: 'Suite', page: 0, spot: el('#res .people') },
    { txt: `Un jour, ${c} mourra. <b>Ce qu’${X.G.chief(s).g === 'f' ? 'elle' : 'il'} aura le plus fait</b> deviendra une Légende, un pouvoir permanent pour ses héritiers.`, btn: 'Suite', page: 0, spot: el('#saga') },
    { txt: 'Seuls les habitants marqués d’une <b>flamme rouge</b> peuvent lui succéder. Garde toujours un héritier !', btn: 'Suite', spot: card(() => X.G.heirs(X.s)[0]?.id) },
    { txt: 'Voici tes trois <b>destins</b>. <b>Un seul suffit</b> pour gagner. Choisis ta route et change d’avis quand tu veux.', btn: 'Suite', spot: el('#destins') },
    { txt: 'Le reste est <b>autour de tes terres</b> : ton village, le marchand, l’île des Légendes, quatre îles à coloniser et trois clans voisins. Va voir quand tu veux.', btn: 'Suite', spot: el('#tabs') },
    { txt: 'Fais agir tes deux derniers adultes <b>comme tu veux</b>, puis passe l’hiver. La suite s’expliquera en jouant, et le <b>?</b> en haut explique tout, sujet par sujet.', free: 1, spot: el('#go'), quiet: 1, done: () => X.s.year > 1 },
  ];
  X.begin(s);
}
function show() {
  const t = ctx || steps[i], c = X.$('coach'); if (!t) { ALL.forEach(k => hide(k, true)); return; } if (t.page !== undefined && X.page !== t.page) X.showPage(t.page);
  c.hidden = false; c.innerHTML = `<p>${t.txt}</p><div>${t.btn ? `<button class="big" data-k="next">${t.btn}</button>` : ''}${ctx ? '' : `<button class="ghost" data-k="skip">Passer le tutoriel</button><small>${i + 1} sur ${steps.length}</small>`}</div>`; c.classList.remove('in'); void c.offsetWidth; c.classList.add('in'); frame();
}
function next() { i++; if (i >= steps.length) { X.store(KEY, 1); stop(); return; } show(); }
export function stop() { on = false; ctx = null; if (X) ALL.forEach(k => hide(k, true)); document.body.classList.remove('lesson'); }
export function check() { if (on && !ctx && steps[i]?.done?.()) next(); }
export function allow(t, a, b) { if (ctx) return false; if (!on) return true; const st = steps[i]; return !st ? true : st.free ? true : !!st.allow?.(t, a, b); }
const CTX = {
  start: { txt: 'Glisse chaque adulte sur une carte des <b>Terres</b>, puis passe l’hiver. Garde assez de nourriture pour tout le monde. Un doute ? Le <b>?</b> en haut à droite rappelle les règles.' },
  faim: { txt: 'Attends ! Il n’y a <b>pas assez à manger</b> : des habitants vont mourir de faim. Envoie ceux qui sont encore libres au <b>Fjord</b> ou aux <b>Buissons</b>. Le compteur de poisson doit quitter le rouge.', spot: () => el('#res')() },
  mur: { txt: 'Attends ! <b>Le mur va céder</b>, et des habitants mourront. Glisse d’autres combattants dessus, ou paie l’ennemi pour qu’il reparte.', spot: () => el('#war')() },
  sang: { txt: 'Ton chef n’a <b>aucun héritier</b>. S’il meurt, la partie est perdue. Envoie-le au <b>Foyer</b>, lui ou quelqu’un de son sang : il faut <b>un homme et une femme</b>.', spot: () => el('#saga')() },
  couple: { txt: 'Pour avoir un enfant, il faut <b>un homme et une femme</b> au Foyer. Glisses-y l’un des deux, puis choisis l’autre. Une fois en couple, un seul suffira.', spot: () => card(() => 'gfoyer')() },
  alea: { txt: 'Certains hivers ne ressemblent pas aux autres. Celui-ci a sa <b>règle à part</b>, rappelée ici jusqu’au printemps.', spot: () => el('#alea')() },
  plein: { txt: 'Ton village est <b>plein</b> : plus personne ne peut naître. Va sur l’onglet <b>Village</b> et agrandis ta Maison longue.', spot: () => el('#tabs [data-p="5"]')() },
  legende: { txt: 'Ton ancien chef est devenu une <b>Légende</b> : son pouvoir aide le clan pour toujours. Le nouveau repart de zéro, et ce qu’il fera le plus décidera de <b>sa</b> Légende.', spot: () => el('#saga')() },
  serment: { txt: 'Un nouveau chef peut <b>prêter serment</b> pendant son premier hiver. C’est facultatif : tenu, sa Légende gagne un niveau ; rompu, elle en perd un.', spot: () => el('#saga')() },
  ancetre: { txt: 'Un <b>ancêtre</b> d’une autre saga a fondé ce clan. Son pouvoir et sa <b>loi</b> valent dès maintenant, et ses vieux ennemis t’ont suivi. Ce bouton rappelle sa loi.', spot: () => el('#saga')() },
  loi: { txt: 'Une <b>loi</b> de tes ancêtres est en vigueur. Les cartes qu’elle interdit portent un <b>sceau rouge</b>. Ce bouton la rappelle, et tu peux l’enfreindre si tu en paies le prix.', spot: () => el('#saga')() },
  raid: { txt: 'Une <b>expédition</b> est possible cet hiver. Glisse au moins deux adultes sur le navire. C’est facultatif, et très rentable.', spot: () => el('#war')() },
  enemy: { txt: 'L’ennemi est là. Il attaque <b>le mur</b>, et ce qu’il est venu prendre. Glisse des combattants sur chaque poste pour <b>égaler sa Force</b>. Le mur compte le plus. Si le chef combat, tu peux lui offrir une <b>belle mort</b> : Force triplée et Légende plus puissante.', spot: () => el('#war')() },
  mer: { txt: 'Quatre îles à coloniser : celui que tu y envoies <b>quitte le clan</b>, mais travaille pour toi tous les hivers.' },
  clans: { txt: 'Trois clans, et chacun en déteste un autre. Une fois par hiver, <b>envoie quelqu’un</b> chez l’un d’eux : glisse-le sur l’onglet <b>Voisins</b>, puis sur une île. La personne choisie décide de ce qui est possible. Rien ne t’y oblige.' },
  rancune: { txt: 'Un clan voisin te déteste : <b>il attaquera à la place de l’ennemi prévu</b>. Envoie-lui un présent pour l’apaiser, ou repousse-le et il te respectera.', spot: () => el('#tabs button:last-child')() },
  envoi: { txt: 'Tes <b>voisins</b> peuvent devenir des alliés au combat, ou le trône de tes enfants. Va les voir quand tu veux.', spot: () => el('#tabs button:last-child')() },
  lie: { txt: 'Un habitant marqué d’un <b>œil violet</b> connaît ton mensonge. Il peut parler chaque hiver. S’il meurt, s’exile sur une île ou devient chef, ton secret est sauf.' },
  again: { txt: 'Pas besoin de tout replacer : <b>Comme l’hiver dernier</b> renvoie chacun où il travaillait. Place d’abord ceux que tu veux changer.', spot: () => el('#again')() },
  group: { txt: 'Ton clan grandit : les gens sont <b>regroupés par métier</b>. Glisse une carte pour envoyer tout le groupe, ou une figurine pour une seule personne.' },
  old: { txt: 'Ton chef vieillit : il peut mourir à la fin de chaque hiver. Vérifie qu’il a un <b>héritier</b> et un haut fait solide.', spot: () => el('#saga')() },
  equipage: { txt: 'Voici la côte ennemie. <b>Chaque marin ne passe qu’un obstacle</b> : glisses-en juste assez sur la première carte, et garde du monde pour les suivantes.', spot: () => el('#need')() },
  flash: { txt: 'Pas assez de Force ? <b>C’était prévu…</b> passe l’obstacle contre quelques ressources du village, un peu plus à chaque fois. Tu peux aussi rentrer avec ton butin.', spot: () => el('#raid')() },
};
function closeTip() { const k = ctx.k, seen = X.read(TIPS) || []; X.store(TIPS, [...seen, k]); ctx = null; ALL.forEach(k => hide(k, true)); if (on) show(); else turn(); }
export function context(k) { if (ctx || (X.read(TIPS) || []).includes(k)) return false; ctx = { ...CTX[k], k, btn: 'Compris' }; tipY = X.s.year; show(); return true; }
export const dismiss = () => ctx && closeTip();
export function turn() { // appelé au début de chaque tour du joueur
  if (on) { if (i < 0) return next(); check(); if (on) return; } const s = X.s; if (s.phase !== 'play' || X.busy) return;
  if (s.year === 1 && !X.read(KEY) && context('start')) return; if (!X.G.heirs(s).length && X.G.chief(s) && context('sang')) return;
  if (s.enemy && context('enemy')) return; if (s.raid && !s.enemy && context('raid')) return; if (X.G.nextEnemy(s)?.kind === 'clan' && context('rancune')) return; if (tipY === s.year) return; /* les autres conseils : un seul par hiver */ if (s.alea && context('alea')) return; if (s.year > 1 && s.people.length < X.G.cap(s) && context('couple')) return; if (s.people.length >= X.G.cap(s) && context('plein')) return; if (s.anc && context('ancetre')) return; if (s.legends.some(l => l.how !== 'draugr' && l.how !== 'lignee') && context('legende')) return; if (s.laws?.length && context('loi')) return; if (s.oaths?.length && context('serment')) return; if (X.G.chief(s) && X.G.risk(s, X.G.chief(s)) && context('old')) return; if (X.G.secrets(s).length && context('lie')) return; if (s.people.length > 8 && context('group')) return; if (s.year > 2 && !s.sent && !s.enemy && !(X.read(TIPS) || []).includes('clans') && context('envoi')) return; if (!s.enemy && !s.raid && s.year > 3 && !X.$('again').hidden && context('again')) return;
}
// Une seule fois chacune : retenir la main du débutant avant une perte évitable
export function guard() {
  const s = X.s; if (ctx || (on && !steps[i]?.free)) return false; const w = X.G.front(s)[0], free = s.people.some(p => X.G.able(s, p) && p.acts > 0); if (!free) { hide('coach', true); return false; }
  return (w && !w.ok && context('mur')) || (X.G.mouths(s) > s.res.food && context('faim')) || (hide('coach', true), false);
}
let ph = 0; const place2 = (c, r) => { const w = innerWidth, h = innerHeight, b = { width: c.offsetWidth, height: c.offsetHeight }; let x, y; if (!r) { x = w / 2 - b.width / 2; y = 90; } else { x = r[0] + r[2] / 2 - b.width / 2; y = r[1] - b.height - 22; if (y < 78) { y = r[1] + r[3] + 22; if (y + b.height > h - 12) { y = Math.max(78, Math.min(h - b.height - 12, r[1] + r[3] / 2 - b.height / 2)); x = r[0] > w / 2 ? r[0] - b.width - 22 : r[0] + r[2] + 22; } } } c.style.left = Math.max(8, Math.min(w - b.width - 8, x)) + 'px'; c.style.top = Math.max(8, Math.min(h - b.height - 8, y)) + 'px'; };
export function frame() {
  const t = ctx || (on && steps[i]); if (!t || X.$('coach').hidden) return; document.body.classList.toggle('lesson', !!ctx || !t.free); const r = t.spot?.(), r2 = !X.drag && t.spot2?.(), hd = X.$('hand'); let hole = '';
  for (const [id, q] of [['spot', r], ['spot2', r2]]) { hide(id, !q || !!t.quiet); if (!q || t.quiet) continue; const [x, y, w, h] = [q[0] - 6, q[1] - 6, q[2] + 12, q[3] + 12].map(Math.round), k = 14; X.$(id).style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`; hole += `M${x + k} ${y}h${w - 2 * k}a${k} ${k} 0 0 1 ${k} ${k}v${h - 2 * k}a${k} ${k} 0 0 1 ${-k} ${k}h${2 * k - w}a${k} ${k} 0 0 1 ${-k} ${-k}v${2 * k - h}a${k} ${k} 0 0 1 ${k} ${-k}z`; }
  hide('veil', !hole || !!X.drag || !!X.sel); if (hole) X.$('veil').style.clipPath = `path(evenodd,"M0 0H${innerWidth}V${innerHeight}H0z${hole}")`; place2(X.$('coach'), r);
  ph = (ph + .008) % 1; if (t.who && !X.drag) { const a = scr(X.figAt(X.sel === t.who() ? t.who() : t.who())), c = X.W.cards.get(t.to()), b = scr([c.tx, 0, c.tz - .2]), k = Math.max(0, Math.min(1, (ph - .15) / .6)), e = k * k * (3 - 2 * k); hide('hand', false); hd.style.transform = `translate(${a[0] + (b[0] - a[0]) * e}px,${a[1] + (b[1] - a[1]) * e}px) scale(${ph < .15 || ph > .8 ? 1.12 : .95})`; hd.style.opacity = ph > .92 ? 0 : 1; } else if (t.tap && r) { hide('hand', false); hd.style.opacity = 1; hd.style.transform = `translate(${r[0] + r[2] / 2}px,${r[1] + r[3] * .55}px) scale(${1 + Math.sin(ph * 25) * .1})`; } else hide('hand', true);
}
