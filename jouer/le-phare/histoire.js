// L'histoire de l'oncle, en mots. Quand et comment elle arrive : regles.js.
// Une nuit, il a éteint la lampe pour cacher une barque à la marine. Dans le noir, L'Aurore s'est brisée.
// Dans les pages : _nom de bateau_ souligné, ~mot~ barré, « marge » : ce qu'il a rajouté après, dans un coin.
export const PAGES = {
  port: { d: 'Page remise par un marin de passage', date: '14 novembre. Vent d\'ouest, gros temps.', t: ["Ils disent tous que je dormais. ~Qu'ils le~ C'est faux.", "J'ai fermé la lampe moi-même, à deux heures moins dix. _L'Aurore_ est venue droit sur les rochers. Onze hommes. J'en connaissais quatre.", "J'ai emprunté 400 pièces sur le phare. Tout est pour les familles."], marge: 'Anne Kermeur : payé' },
  naufrage: { d: 'Page trouvée dans une épave, au fond d\'un coffre', date: 'La nuit du 9.', t: ["La marine cherchait une barque. À chaque tour, ma lampe la montrait.", "J'ai compté les tours. Au sixième, j'ai fermé. Dix minutes, ~pas plus~ peut-être vingt.", "Je n'avais pas vu _L'Aurore_, derrière."], marge: "je l'entends encore" },
  contrebande: { d: 'Page gardée vingt ans par un contrebandier', date: 'Jamais dit à personne.', t: ["Dans la barque, c'était ma sœur. Elle m'a mis l'enfant dans les bras, roulé dans sa couverture à rayures.", "Elle est repartie avant le jour. ~Ils~ La marine la cherche toujours. Elle a dit : quand la lampe sera bien tenue, je reviendrai.", "Si tu lis ça, c'est toi, l'enfant. Tiens la lampe."], marge: 'elle verra' },
};
export const PISTES = { port: 'Un marin bien accueilli en sait peut-être plus.', naufrage: 'Les épaves n\'ont pas tout rendu.', contrebande: 'Ceux qui viennent dans le noir ont connu ton oncle.' };
export const BRIS = {
  sauvee: 'La capitaine Le Bris, de La Tenace : « Je me souviendrai de cette lampe. »',
  coulee: 'La capitaine Le Bris, de La Tenace, a gagné la côte à la nage. Elle a regardé ton phare longtemps.',
  amie: cote => ({ titre: 'Une lettre de la capitaine Le Bris', t: [`Ce soir, deux trois-mâts. Celui qui vient de l'${cote} est à la marine. Range tes caisses.`, 'Je passerai te voir dans la nuit. Je connais la route, garde ta lampe pour les autres.'] }),
  rancune: { titre: 'La capitaine Le Bris a un nouveau bateau', t: ['On l\'a vue au port d\'en face. Elle a demandé combien il y avait dans ta caisse.', 'Elle viendra dans le noir. En pleine lumière, elle n\'osera pas.'] },
};
// les fins de la barque : [si tu as lu la page des contrebandiers, sinon]
export const FINS = {
  port: ["Ta mère est descendue sur ton quai, en pleine lumière. Elle a raconté la nuit de <i>L'Aurore</i> à qui voulait l'entendre.", 'La femme de la barque est descendue sur ton quai. Elle a regardé la lampe longtemps. Vous avez le même visage.'],
  crique: ["Ta mère est revenue comme elle était partie : dans le noir, par la crique. La marine n'en a rien su.", 'La femme de la barque est entrée par la crique, dans le noir. Elle connaissait le passage, et ton prénom.'],
  rocher: ['Tu savais qui était dans la barque. La marine a payé sans poser de question.', "La marine a payé pour la barque. Au matin, la mer a rendu une couverture rayée. La même que la tienne."],
  prise: ['La marine a pris ta mère dans la lumière du phare. Ton oncle, lui, avait éteint.', 'La marine a emmené la femme de la barque. Elle a crié un prénom. C\'était le tien.'],
  repartie: ["Ta mère est repartie au large. Ton oncle l'avait attendue vingt ans.", 'La barque est repartie au large. Personne ne saura qui elle cherchait.'],
};
export const MATIN = { port: ['bien', 'Une femme est descendue de la barque sans nom. Elle laisse une bourse pour le phare.', 60], crique: ['contrebande', 'Quelqu\'un a dormi dans la crique cette nuit. Une bourse est posée devant ta porte.', 60], rocher: ['naufrage', 'La marine paie pour la barque sans nom.', 150], prise: ['mal', 'La marine a pris la barque sans nom.', 0], repartie: ['rien', 'La barque sans nom est repartie.', 0] };
// ---- les demandes : une lettre, un bateau, et ta lumière pour seule réponse. Personne ne demande d'accepter.
export const DEMANDES = {
  veuve: { nuit: 2, de: 'Anne Kermeur', titre: 'La veuve Kermeur', nom: 'Le Petit-Jean', t: ['Mon mari était sur _L\'Aurore_. Mon fils est mousse sur _Le Petit-Jean_. Il passe ce soir.', 'Je ne vous demande qu\'une chose. Ramenez-le au port.'], bref: 'Mène Le Petit-Jean au port', oui: ['bien', 'Le mousse du Petit-Jean dort chez sa mère. Elle t\'a laissé trois toiles cousues main.'], non: ['mal', 'Le Petit-Jean s\'est brisé. La veuve Kermeur a fermé ses volets.'], rien: ['rien', 'Le Petit-Jean est passé au large. La veuve Kermeur attend toujours.'] },
  passeurs: { nuit: 3, de: '', titre: 'Un mot glissé sous ta porte', t: ['Brouillard ce soir. On passera par la crique.', 'Garde ton feu fermé le temps qu\'il faut. On paiera double.'], bref: 'Fais le noir pour un bateau sans lanterne', oui: ['contrebande', 'Les passeurs ont payé double, comme promis.', 30], rien: ['rien', 'Les passeurs ont attendu le noir. Il n\'est pas venu.'] },
  marine: { nuit: 4, de: 'Lieutenant de Kerguen', titre: 'Ordre de la marine', t: ['Un bateau sans lanterne est attendu cette nuit près de votre île.', 'Éclairez-le, nous ferons le reste. Votre dossier s\'en portera mieux.'], bref: 'Éclaire un bateau sans lanterne devant la marine', oui: ['port', 'Le lieutenant de Kerguen t\'envoie ses compliments, et une bourse.', 45], rien: ['rien', 'Le lieutenant de Kerguen a écrit ton nom dans un carnet.'] },
  assureur: { nuit: 6, de: 'M. Salaün, agent', titre: 'La Compagnie d\'assurances', nom: 'La Fortune', t: ['_La Fortune_ passe ce soir. Ce vieux bateau est assuré au-dessus de sa valeur.', 'Une tempête, un rocher : personne ne poserait de question. Nous saurions vous remercier.'], bref: 'La Fortune vaut plus cher au fond', oui: ['naufrage', 'La Compagnie te remercie pour La Fortune. Aucune question.', 90], rien: ['rien', 'La Fortune est à flot. La Compagnie ne t\'écrira plus.'] },
};
export const ECHOS = { veuve: { oui: 'Le mousse du Petit-Jean veut devenir gardien de phare.', non: 'Chez la veuve Kermeur, les volets sont restés fermés.' }, passeurs: { oui: 'Les passeurs te saluent sans te regarder.' }, marine: { oui: 'Le lieutenant de Kerguen parle de toi comme d\'un ami.' }, assureur: { oui: 'La Compagnie a gardé ta lettre. Au cas où.' } };
