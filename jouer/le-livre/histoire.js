// L'histoire qu'une partie vient d'écrire : un titre et quelques phrases. Aucun affichage ici.
import { PAGES, FILS } from './regles.js';
const MOTS = 'zéro une deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize dix-sept dix-huit dix-neuf vingt'.split(' ');
const maj = t => t[0].toUpperCase() + t.slice(1);
// Quand quelqu'un qui revient efface une dette, c'est lui qui donne son titre au livre.
export const RENCONTRES = { loup: 'Le loup et le brigand', cerf: 'Le cerf et le masque', compagnon: 'Le mensonge du compagnon', mendiant: 'Le père du brigand', ami: 'Celle qui paya sa dette', promise: 'Sous le masque', enfant: "Le fils du maître d'épée", village: 'La dette du village', noye: 'Les deux frères de la rivière', lettre: 'Le sceau sur la lettre', geant: 'Le géant qui but la rivière' };
const SEULS = { foret: "L'homme des bois", route: "L'homme de la route", toit: "L'homme qui frappait aux portes", eau: "L'homme du bord de l'eau", mont: "L'homme qui regardait d'en haut" };
export const TITRES = Object.keys(FILS).length + Object.keys(RENCONTRES).length + Object.keys(SEULS).length;
// Ce que la flamme emporte : ce qu'il ne vivra pas.
export const CENDRES = {
  loup: "Il y avait un loup dans ces bois. Il ne le saura pas.", ours: "L'ours dort. Personne ne le réveillera.", clairiere: "Il passera tout près de l'herbe haute, sans la voir.", vieille: "La vieille attendra longtemps derrière sa porte.",
  brigands: 'Trois hommes guettent une route où il ne passe plus.', compagnon: "Quelqu'un marchait vers lui. Il a tourné trop tôt.", trahison: "Son frère l'aurait vendu. Il l'aimera toujours.", hiver: "Cette année-là, il n'a pas neigé.",
  auberge: "L'auberge a gardé une lampe allumée, pour rien.", epee: "L'épée est restée au mur.", incendie: "La maison n'a pas brûlé.", riviere: "La rivière a coulé sans lui.", tempete: "Le ciel s'est tu.", noye: "Le noyé est resté sur la rive.", brume: "Il faisait clair, ce matin-là.",
  chien: "Un chien roux regarde la route, et se recouche.", cerf: "Le cerf a levé la tête. Il n'y avait personne.", masque: 'Le masque pend encore à sa branche.', mendiant: "Le mendiant a eu froid.", armee: "L'armée est passée dans la vallée d'à côté.",
  noce: "On a dansé sans lui.", fievre: "Le village n'a jamais été malade.", passeur: "Le passeur a dormi dans sa barque.", bouteille: "La lettre n'a pas été écrite.", geant: "Le géant s'ennuie, là-haut.", ermite: "L'ermite n'a parlé à personne, cette année encore.",
};
export function raconter(e) {
  const revenus = [...e.revenus].sort((a, b) => b.n - a.n || b.a - a.a), fort = revenus[0], nouee = e.noues.at(-1);
  const lieux = {}; for (const a of e.actes) lieux[PAGES[a.id].lieu] = (lieux[PAGES[a.id].lieu] || 0) + 1;
  const titre = nouee ? RENCONTRES[nouee.par] : fort ? FILS[fort.type].titre : SEULS[Object.entries(lieux).sort((a, b) => b[1] - a[1])[0]?.[0] || 'route'];
  // deux fils au plus, racontés dans l'ordre du livre : celui de la rencontre s'il y en a une, puis le plus fort, puis si possible l'autre camp
  const garde = []; const prend = r => r && garde.length < 2 && !garde.some(x => x.type === r.type) && garde.push(r);
  if (nouee) prend(revenus.find(r => r.type === nouee.par && r.a === nouee.page)); prend(fort); if (fort) prend(revenus.find(r => FILS[r.type].bon !== FILS[fort.type].bon)); prend(revenus[1]);
  const phrases = garde.sort((a, b) => a.de - b.de).map(r => { const d = r.a - r.de; if (!r.de) return `Avant la première page, un chien l'attendait déjà. Page ${r.a}, il ne l'a pas laissé.`; return `Page ${r.de}, ${FILS[r.type].acte}. ${maj(d === 1 ? 'à la page suivante' : `${MOTS[d] || d} pages plus loin`)}, ${FILS[r.type].suite}.${nouee && r.type === nouee.par && r.a === nouee.page ? ' ' + FILS[r.type].noue : ''}`; });
  const echo = e.echos.at(-1); if (echo && phrases.length < 2) phrases.push(`Page ${echo.page}. ${echo.mot}`);
  if (!phrases.length) phrases.push('Il a marché sans se retourner, et rien ne l\'a rattrapé.');
  return { titre, phrases };
}
