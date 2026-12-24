// La saga racontée : le journal de la partie devient un récit, un arbre de la lignée et une image à garder.
import { LAWS, CLANS, TERRES, DEEDS, DONS, OATHS, ISLES, CARDS, DIFFS, DOOMS, destin, doom } from './game.js';
import { CLAN, DISPLAY, TEXT, roman, icon, lines, fit } from './faces.js';

const of = n => /^[AEIOUYÉaeiouyé]/.test(n) ? 'd’' + n : 'de ' + n, e = g => g === 'f' ? 'e' : '', il = g => g === 'f' ? 'elle' : 'il', Il = g => g === 'f' ? 'Elle' : 'Il';
const name = (d, l, g) => l ? `${DEEDS[d][g]} ${roman(l)}` : '';
const LINES = { // une phrase par fait marquant ; null : on n'en parle pas
  sworn: (o, c) => `Devant tout le clan, ${il(c.g)} jure ceci : ${OATHS[o.k].short}.`,
  anc: o => `À la proue, une pierre venue d’une autre saga : ${o.name}, ${name(o.deed, o.lvl, o.g)}.${o.n > 1 ? ` C’est la ${o.n}e traversée.` : ''}${o.law ? ` Sa loi reste sa loi : « ${LAWS[o.law].t} ».` : ''}`,
  law: (o, c) => `Ses derniers mots deviennent une loi : « ${LAWS[o.law].t} ».`, lawko: (o, c) => `Le clan enfreint la loi ${of(o.name)}. Personne ne s’en vante.`,
  win: (o, c) => `${o.led ? `${c.name} mène le combat et ` : ''}${o.led ? 'repousse' : 'Le clan repousse'} ${o.foe}${o.all ? ', sans céder un seul poste' : '. Le mur tient, le reste non'}.`,
  lost: o => `Le mur cède devant ${o.foe}. On compte les morts jusqu’au matin.`, tribute: () => 'L’or achète la paix. Personne n’en parle à table.', rancon: () => 'Le roi de fer compte l’or, longtemps, puis remet ses gants. Le clan ne lui doit plus rien.',
  gel: o => `${CARDS[o.kind].name} : la glace a tout pris.`, degel: () => 'On ouvre les réserves. Il y en a assez, à un sac près. Un matin, l’eau coule sous la glace.', glace: () => 'On ouvre les réserves. Il n’y en a pas assez.',
  treasure: o => `Expédition réussie : ${o.name}, jusqu’au dernier coffre.`, colony: o => `${o.name} part vivre sur l’${ISLES[o.isle].name.replace('Île', 'île')}.`,
  exile: o => `${o.name} claque la porte et jure de revenir en armes.`, return: o => `${o.name} rentre au clan. Le sang a parlé.`, faim: o => o.n > 1 ? `La faim prend ${o.n} des leurs.` : 'La faim prend l’un des leurs.',
  otage: o => `${o.name} grandit loin des siens, chez ${o.nb}.`, noces: o => `${o.name} épouse le clan ${of(o.nb)}.`, pille: o => `On pille le village ${of(o.nb)}, une nuit sans lune.`, nbdead: (o, c, s) => `De l’autre côté du détroit, ${o.old}, à la tête du ${CLANS[o.clan || s.nbs[0].clan].name}, meurt. ${o.nb} prend sa place.`,
  throne: o => `${o.name}, du même sang, prend la tête du ${CLANS[o.clan].name}.`, nbfall: o => o.age ? `${o.old}, à la tête du ${CLANS[o.clan].name}, meurt sans avoir choisi d’héritier.` : `${o.old} tombe devant le mur. Son clan se cherche un chef.`, rescue: o => `Plus personne du sang au village. ${o.name} revient du ${CLANS[o.clan].name} pour reprendre le clan.`,
  pact: o => `Deux paumes ouvertes, un seul couteau : pacte de sang avec ${o.nb}.`, guerre2: o => `${o.name} part se battre aux côtés ${of(o.nb)}, contre le ${CLANS[o.clan].name}.`, duel: o => o.win ? `Sur la plage, un duel : ${o.nb}, à la tête du ${CLANS[o.clan].name}, ne se relève pas.` : `Sur la plage, un duel contre ${o.nb}. Il n’y aura pas de revanche.`,
  nbfoe: o => `${o.nb} devient un ennemi juré.`, nbally: o => `${o.nb} promet ses guerriers.`, trahi: o => `${o.nb} vend sa parole à l’ennemi.`, nbback: o => `${o.name} rentre au village, plus fort qu’à son départ.`, nblost: o => `${o.name} ne reviendra jamais de chez ${o.nb}.`,
  neveu: o => `${o.name}, l’enfant ${of(o.of)}, traverse le détroit pour vivre ici.`, rebati: o => `On rebâtit ce que le feu avait pris : ${CARDS[o.kind].name}.`, repare: o => `Le clan tient enfin la parole ${of(o.name)}.`, barque: o => `${o.name} prend la mer un matin, sans se retourner.`,
  aveu: o => `Devant tous, le clan avoue avoir menti sur ${o.name}.`, rang: o => [null, 'Le hameau devient un vrai village.', 'Le village devient un bourg. Des marchands s’y arrêtent.', 'Le bourg devient une cité, derrière une vraie muraille.'][o.n], burn: o => `Le feu emporte ceci : ${CARDS[o.kind].name}.`, freed: o => `En mer, ${o.name} trouve enfin le repos.`, don: o => `Un don s’éveille : ${DONS[o.deed].name}.`,
};
const HIDE = { rumeur: o => `C’est ${o.name} qui a soufflé la rumeur. Le ${CLANS[o.clan].name} et le ${CLANS[o.clan2].name} se sont battus pour rien.`, crumble: o => `${o.who} parle, et la Légende ${of(o.name)} s’effondre.`, silence: o => `${o.name} savait la vérité sur ${o.of}. Une nuit, plus personne ne l’a revu.`, sealed: o => `Plus personne ne peut démentir la Légende ${of(o.name)}.` };

export function chapters(s) {
  const out = []; let c = null;
  for (const o of s.log) {
    if (o.k === 'crown') { const par = o.par && s.book[o.par]; c = { id: o.id, name: o.name, g: o.g, from: o.y, to: s.year, lines: [] }; out.push(c);
      const kin = par ? `${o.g === 'f' ? 'fille' : 'fils'} ${of(par.name)}, ` : ''; c.lines.push({ y: o.y, t: o.first ? `${o.name}, ${o.age} ans, mène le ${CLANS[s.clan].name}. ${TERRES[s.terre].name}, une poignée de bouches, et l’hiver qui vient.` : `${o.name}, ${kin}prend la tête du clan à ${o.age} ans${o.over ? `, devant ${o.over}, l’aîné${e(o.overG)}, qui ne l’oubliera pas` : ''}.` }); continue; }
    if (!c) continue; if (LINES[o.k]) c.lines.push({ y: o.y, t: LINES[o.k](o, c, s) }); if (HIDE[o.k]) c.lines.push({ y: o.y, t: HIDE[o.k](o), secret: 1 });
    if (o.k === 'dead') {
      c.to = o.y; c.dead = 1; c.look = o.look; c.how = o.how; c.lie = o.lie; c.title = name(o.deed, o.lie ? o.said : o.lvl, o.g); c.real = o.lie ? name(o.deed, o.lvl, o.g) : '';
      c.lines.push({ y: o.y, t: `${Il(o.g)} meurt à ${o.age} ans, ${o.how === 'combat' ? 'les armes à la main' : 'dans son lit'}.${o.oath && o.kept ? o.kept > 0 ? ' Son serment est tenu.' : ' Son serment est rompu, et tout le monde le sait.' : ''}` });
      c.lines.push({ y: o.y, t: c.title ? `On l’appelle ${c.title}.` : `Personne ne chantera son nom.` });
      if (o.lie) c.lines.push({ y: o.y, secret: 1, t: c.real ? `Le skald a menti : ${il(o.g)} n’était que ${c.real}. ${o.lie} le savait.` : `Le skald a tout inventé : ${il(o.g)} n’avait rien accompli. ${o.lie} le savait.` });
    }
  }
  return out;
}
export const ending = s => s.phase === 'won' ? destin(s.end, doom(s)).win : s.end === 'horde' ? `${DOOMS[doom(s)].lost}. Il ne reste que cette histoire.` : 'Le feu s’éteint. Plus personne ne porte ce sang.';

// L'arbre : chaque chef, et les parents qui les relient, rangés sous celui ou celle dont ils descendent.
export function tree(s) {
  const C = chapters(s), keep = new Set(), kids = {}, rows = []; for (const c of C) for (let id = c.id; id && s.book[id] && !keep.has(id); id = s.book[id].par) keep.add(id);
  for (const id of keep) { const p = s.book[id].par; (kids[keep.has(p) ? p : ''] ??= []).push(id); }
  const walk = (id, depth, up) => { const c = C.find(c => c.id === id), i = rows.length, b = s.book[id]; rows.push({ id, depth, up, c, name: b.name, g: b.g, born: Object.values(s.book).filter(q => q.par === id).length }); (kids[id] || []).sort((a, b) => first(a) - first(b)).forEach(k => walk(k, depth + 1, i)); };
  const first = id => { const i = C.findIndex(c => c.id === id); return i < 0 ? Math.min(99, ...(kids[id] || []).map(first)) : i; };
  (kids[''] || []).sort((a, b) => first(a) - first(b)).forEach(id => walk(id, 0, -1)); return rows;
}

// L'image à partager : la vraie scène en haut, l'arbre en bas.
export function poster(s, shot) {
  const W = 1080, H = 1350, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'), R = tree(s), col = CLAN[s.clan][0], top = 560; c.fillStyle = '#0f1d28'; c.fillRect(0, 0, W, H);
  if (shot) { const k = Math.max(W / shot.width, (top + 60) / shot.height), w = shot.width * k, h = shot.height * k; c.drawImage(shot, (W - w) / 2, (top + 60 - h) / 2, w, h); }
  const g = c.createLinearGradient(0, top - 330, 0, top + 60); g.addColorStop(0, '#0f1d2800'); g.addColorStop(.72, '#0f1d28f0'); g.addColorStop(1, '#0f1d28'); c.fillStyle = g; c.fillRect(0, top - 330, W, 392); c.fillStyle = '#0f1d28'; c.fillRect(0, top + 58, W, H);
  c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.fillStyle = '#f6ecd4'; fit(c, `La saga du ${CLANS[s.clan].name}`, W - 120, 104, 700, DISPLAY); c.fillText(`La saga du ${CLANS[s.clan].name}`, 60, top - 62);
  c.font = `700 36px ${TEXT}`; c.fillStyle = s.phase === 'won' ? '#f3bd45' : '#ff9d8a'; const end = lines(c, ending(s), W - 120); end.slice(0, 2).forEach((t, i) => c.fillText(t, 60, top - 6 + i * 42)); let y = top + 34 + end.length * 42;
  const foot = H - 96, n = R.length, dy = Math.min(92, (foot - y - 20) / n), z = Math.min(1, dy / 78), X = r => 86 + r.depth * Math.min(56, 420 / Math.max(1, ...R.map(r => r.depth))), Y = i => y + dy * (i + .5); c.lineWidth = 5; c.strokeStyle = '#54707f'; c.lineJoin = 'round';
  R.forEach((r, i) => { if (r.up < 0) return; c.beginPath(); c.moveTo(X(R[r.up]), Y(r.up)); c.lineTo(X(R[r.up]), Y(i)); c.lineTo(X(r), Y(i)); c.stroke(); });
  R.forEach((r, i) => {
    const x = X(r), q = r.c, rad = (q ? 27 : 12) * z; c.fillStyle = q ? q.lie ? '#6a56a8' : col : '#54707f'; c.strokeStyle = q ? '#f3bd45' : '#0f1d28'; c.lineWidth = 4; c.beginPath(); c.arc(x, Y(i), rad, 0, 7); c.fill(); c.stroke(); if (q) icon(c, q.lie ? 'eye' : q.how === 'combat' ? 'war' : q.dead ? 'saga' : 'people', x, Y(i), 30 * z, '#fff1d2');
    const tx = x + 46 * z, max = W - 60 - tx; c.fillStyle = q ? '#f6ecd4' : '#8ba4ae'; c.font = `700 ${(q ? 44 : 32) * z}px ${DISPLAY}`; const ti = q?.title ? `${r.name}, ${q.title}` : r.name; fit(c, ti, max, (q ? 44 : 32) * z, 700, DISPLAY); c.fillText(ti, tx, Y(i) + (q ? 4 : 10) * z); if (!q) return;
    c.font = `500 ${27 * z}px ${TEXT}`; c.fillStyle = q.lie ? '#c9b8ff' : '#b4c4cb'; const sub = q.lie ? `Mensonge du skald : ${q.real || 'aucun haut fait'}` : !q.dead ? `Règne encore à l’hiver ${s.year}` : `Hiver ${q.from} à ${q.to}, ${q.how === 'combat' ? `mort${e(r.g)} au combat` : `mort${e(r.g)} de vieillesse`}`; c.fillText(sub, tx, Y(i) + 34 * z);
  });
  c.fillStyle = col; c.fillRect(0, H - 76, W, 76); c.fillStyle = '#fff6df'; c.font = `700 42px ${DISPLAY}`; c.fillText('Une belle mort', 60, H - 25); c.textAlign = 'right'; c.font = `700 30px ${TEXT}`; c.fillText(`${s.year} hivers, ${s.reigns} chef${s.reigns > 1 ? 's' : ''}, saga ${DIFFS[s.diff].name.toLowerCase()}`, W - 60, H - 28); return cv;
}
