// Les images qui accompagnent un choix : la vraie maquette, les vrais habitants, dessinés seuls dans une vignette.
import * as T from 'three';
import * as W from './world.js';
import * as G from './game.js';
import * as F from './faces.js';
import * as P from './places.js';
import * as Folk from './folk.js';

const compose = (make, figs = []) => () => { // une maquette et ceux qui s'y tiennent
  const g = new T.Group(), L = []; if (make) { const d = make(); g.add(d.g); L.push(d.tick); }
  for (const f of figs) { const a = Folk.build(f.o); a.root.position.set(f.x || 0, f.y ?? .1, f.z ?? .34); a.root.rotation.y = f.ry || 0; a.root.scale.setScalar(a.base * (f.s || .9)); g.add(a.root); L.push((t, dt) => { for (let i = 0; i < 14; i++) Folk.animate(a, f.pose || 'idle', t + i * .016, dt); }); }
  return { g, tick: (...a) => L.forEach(f => f?.(...a)) };
};
const col = s => F.CLAN[s.clan][0], look = (s, p, chief = p.id === s.chief) => ({ look: p.look ?? 7, g: p.g, age: p.age, force: p.force || 1, trait: p.trait, chief, col: col(s) });
const key = p => [p.look, p.g, p.age < 15 ? p.age : p.age >= 50, (p.force || 1) >= 3, p.trait].join();

export const dio = k => W.thumb('dio' + k, () => k === 'plot' ? P.plot() : P.make(k), { pos: [.5, 1.75, 3.3], look: [0, .36, 0] });
export const face = (s, p, { chief = p.id === s.chief, color = col(s), bg = '#c9b88e', foe } = {}) => W.thumb('face' + key(p) + chief + color + bg + foe, compose(null, [{ o: { ...look(s, p, chief), col: color, foe }, z: 0, y: 0, s: 1, ry: .22 }]), { pos: [0, p.age < 15 ? .86 : 1.16, p.age < 15 ? 1.35 : 1.42], look: [0, p.age < 15 ? .62 : .98, 0], w: 220, h: 250, bg });
export const clanArt = (s, b, extra = [], bg = '#b9c6bd') => { const c = F.CLAN[b.throne ? s.clan : b.clan][0]; return W.thumb('clan' + b.clan + b.throne + key(b) + bg + extra.map(e => key(e.o)).join(), compose(() => P.village(c), [{ o: { look: b.look, g: b.g, age: Math.max(20, b.age), force: 3, chief: true, col: c }, x: extra.length ? -.32 : 0, z: .46, s: 1.0, ry: .1 }, ...extra]), { pos: [.25, 1.35, 3.1], look: [0, .5, 0], bg }); };

const stranger = (k, o, x = 0, more = {}) => ({ o: { look: 900 + k * 17, g: 'm', age: 30, force: 1, ...o }, x, ...more });
// Une image par rencontre : le lieu, et qui s'y trouve
const ART = {
  etranger: s => ['baies', [stranger(1, { trait: 'robuste' })]], duel: s => ['autel', [{ o: look(s, G.chief(s)), x: -.4, ry: 1.3, pose: 'guard' }, stranger(2, { foe: true, force: 3 }, .4, { ry: -1.3, pose: 'guard' })]],
  naufrage: () => ['drakkar'], moine: () => ['stele', [stranger(3, { age: 60 }, .35)]], froid: () => ['ice'], adoption: s => ['foyer', [{ o: look(s, G.chief(s)), x: -.32 }, { o: look(s, G.bestOutsider?.(s) || s.people.find(p => !p.blood) || s.people[0]), x: .34 }]],
  espion: () => ['marche', [stranger(4, { trait: 'pillard' }, .2)]], berger: () => ['moutons', [stranger(5, { age: 55, trait: 'fecond' }, -.5)]], jumeaux: () => ['nourrice'], tempete: () => ['maison'],
  forgeron: () => ['forge', [stranger(6, { age: 60, trait: 'robuste' }, .55)]], carte: s => ['drakkar', [{ o: look(s, G.chief(s)), x: 0, y: .24, z: .1, s: .7 }]], colon: () => ['maison', [stranger(7, { trait: 'bucheron' }, -.35), stranger(8, { g: 'f' }, .1), stranger(9, { age: 5 }, .45)]],
  loups: s => ['foret', [{ o: look(s, G.chief(s)), x: .1, pose: 'guard' }]], temoin: s => ['skald', [{ o: look(s, G.secrets(s)[0]?.who || s.people[0]), x: .1, z: .4 }]], frere: s => ['foyer', [{ o: look(s, G.jilted?.(s) || G.chief(s), false), x: 0 }]],
  p_chant: () => ['skald', [stranger(10, { trait: 'parleur' }, .55)]], p_aveu: () => ['skald', [stranger(11, { age: 60, trait: 'pecheur' }, .5)]], p_rompu: () => ['foyer', [stranger(12, { trait: 'guerrier', force: 3 }, .1)]], p_tenu: () => ['palissade', [stranger(13, { trait: 'guerrier', force: 3 }, -.3), stranger(14, { g: 'f' }, .3)]],
  p_noces: () => ['drakkar', [stranger(15, { age: 10 }, 0, { y: .24, z: .1, s: .8 })]], p_cendres: s => [s.log.findLast(o => o.k === 'burn')?.kind || 'maison'], p_vaincu: () => ['palissade', [stranger(16, { foe: true, force: 3 }, 0)]], p_morts: () => ['palissade', [stranger(17, { age: 10, g: 'f' }, 0)]],
  p_faim: () => ['fumoir'], p_tribut: () => ['coffre', [stranger(18, { foe: true, force: 3 }, -.4), stranger(19, { foe: true, force: 3 }, .4)]], p_exil: () => ['drakkar'], p_tresor: () => ['coffre'], p_ile: () => ['moutons', [stranger(20, { g: 'f' }, -.5)]], baleine: () => ['fjord'], aurore: () => ['stele'],
  derniere: s => ['foyer', [{ o: look(s, [...s.people].sort((a, b) => b.age - a.age)[0]), x: 0 }]], songe: () => ['autel', [stranger(21, { g: 'f', age: 65 }, .2)]], maitre: () => ['forge', [stranger(22, { trait: 'guerrier', force: 3, age: 45 }, .5)]], havre: () => ['drakkar'], tisse: () => ['metier', [stranger(40, { g: 'f', age: 74 }, .56, { ry: -.75, z: .30 })]], p_chien: () => ['seuil'], thing: () => ['moutons', [stranger(23, {}, -.6), stranger(24, { g: 'f' }, .6)]],
};
const NIGHT = { aurore: '#28454d', songe: '#3a3f58', froid: '#b4cad4', tempete: '#8b99a3', loups: '#6f7f86', p_cendres: '#8d7a70', derniere: '#7f7f8d', tisse: '#c3b79b', p_chien: '#8f9fa8' };
const PLAN = { tisse: { pos: [.30, 1.15, 2.55], look: [.02, .66, 0] }, p_chien: { pos: [1.02, .95, 2.05], look: [.40, .47, .36] } };
export function eventArt(s) {
  const k = s.event; if (k.startsWith('nb')) { const b = s.nbs[s.nbi || 0], kid = k === 'nbotage' && G.pledge?.(s); return clanArt(s, b, k === 'nbtrahi' ? [stranger(30, { foe: true, force: 3 }, .4, { z: .42 })] : kid ? [{ o: look(s, kid), x: .4, z: .46 }] : k === 'nbnoces' ? [stranger(31, { g: 'f', trait: 'fecond', age: 20 }, .4, { z: .46 })] : [], k === 'nbtrahi' ? '#8d7a78' : k === 'nbmort' ? '#7d8890' : k === 'nbdisette' ? '#a9b7bd' : '#b9c6bd'); }
  const [d, figs = []] = ART[k]?.(s) || ['foyer']; return W.thumb('ev' + k + d + figs.map(f => key(f.o)).join(), compose(() => d === 'ice' ? P.freeze(P.make('fjord')) : P[d]?.call ? P[d]() : P.make(d), figs), { ...PLAN[k] || { pos: [.35, 1.5, 3.2], look: [0, .42, 0] }, bg: NIGHT[k] || '#e3d3ac' });
}
