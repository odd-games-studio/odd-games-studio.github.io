// Les règles du livre, sans aucun affichage. Le jeu et les robots utilisent ce même fichier.
// Une seule règle de combat : force du danger moins courage = vies perdues.
// S'il gagne, il prend du courage. S'il perd ou s'il épargne, la page reviendra.

export const VERSION = 6; // à changer quand une partie gardée ne peut plus être reprise
export const auChien = n => Math.min(5, 1 + n); // la vie qu'il rend, selon les doubles pages marchées ensemble
export const REGLAGES = {
  tours: 7, main: 5, pose: 3,
  vie: 6, courage: 1, bougie: 7, bougieMax: 10,
  mer: 34,
  brule: [2, 3, 3, 4, 5, 5, 6],   // ce que la bougie perd à la fin de chaque double page
  monte: [0, 1, 4, 7, 10, 14, 18],   // de combien les dangers ont grandi à chaque double page
  vaut: [0, 2, 4, 7, 9, 10, 11, 12, 13, 14, 15],  // ce que vaut un fil selon le nombre de doubles pages attendues
  rive: 2,             // devant la mer, un ami qu'on a gardé compte double
  melange: 1,          // la mer monte un peu quand le livre contient les pages qui se connaissent
  places: 3,                      // signets que le livre retient ; un de trop, et le plus vieux signet bleu tombe
  blanche: 1,                     // une case laissée vide : le livre écrit seul, le lecteur est surpris
  seul: [0, 1, 2, 2, 2, 2, 2],     // un danger que le livre écrit seul est plus fort : le livre veut sa fin
  pret: 2,                        // la vie que prête la vieille, même au-delà de sa vie de départ
  feu: [1, 2, 3, 4, 5, 6, 7],     // ce que la mer gagne à chaque page brûlée : la première coûte peu, la suivante davantage
  facile: 3,                      // avec autant d'avance, il n'apprend rien et le lecteur bâille
};

// Le livre change de mains à chaque partie. Chaque lecteur n'a qu'une règle à lui.
// blessure, ami, combat, calme : ce que la bougie gagne ou perd en plus quand cela arrive. plus : pages ajoutées au livre. vieillit : âge pris par les signets à chaque double page.
export const LECTEURS = {
  soir:    { qui: 'le lecteur',   un: 'Un lecteur',        dit: [], R: {} },
  enfant:  { qui: "l'enfant",     un: 'Une enfant', elle: 1,        dit: ['Elle a peur pour lui.', 'Une blessure : −2.', 'Un ami qui revient : +1.'], court: "blessure −2, ami qui revient +1", R: { blessure: -2, ami: 1, sans: ['mal'] } },
  marin:   { qui: 'le marin',     un: 'Un vieux marin',    dit: ["Son livre est plein d'eau.", 'Et il sait que la mer', 'est plus forte.'], court: "plus de pages d'eau, mer plus forte", R: { plus: { riviere: 2, noye: 2, brume: 1 }, mer: 36 } },
  soldat:  { qui: 'le soldat',    un: 'Un soldat',         dit: ['Il veut des combats.', 'Un danger : +1.', 'Une page sans danger : −1.'], court: 'danger +1, page sans danger −1', R: { combat: 1, calme: -1, sans: ['calme'] } },
  veuve:   { qui: 'la veuve',     un: 'Une veuve', elle: 1,         dit: ["Elle n'oublie rien.", 'Cinq signets, pas trois.', 'Ils grandissent deux fois plus vite.'], court: 'cinq signets, deux fois plus rapides', R: { places: 5, vieillit: 2, mer: 57 } },
  pressee: { qui: 'la voyageuse', un: 'Une voyageuse', elle: 1,     dit: ['Elle doit repartir.', 'Cinq lectures,', 'pas sept.'], court: 'cinq lectures seulement', R: { tours: 5, mer: 25, monte: [0, 1, 5, 9, 14], brule: [2, 3, 4, 5, 6] } },
};
export const reglesDe = id => ({ ...REGLAGES, ...LECTEURS[id].R, lecteur: id });

export const LIEUX = { foret: 'forêt', route: 'route', toit: 'village', eau: 'eau', mont: 'montagne' };

// genre : danger, doux, trouble
export const PAGES = {
  loup:      { nom: 'Le loup',         lieu: 'foret', genre: 'danger', force: 3, n: 2 },
  ours:      { nom: "L'ours",          lieu: 'mont', genre: 'danger', force: 5, n: 2 },
  clairiere: { nom: 'La clairière',    lieu: 'foret', genre: 'doux', n: 2 },
  vieille:   { nom: 'La vieille',      lieu: 'foret', genre: 'trouble', n: 2 },
  brigands:  { nom: 'Les brigands',    lieu: 'route', genre: 'danger', force: 4, n: 2 },
  compagnon: { nom: 'Le compagnon',    lieu: 'route', genre: 'doux', n: 2 },
  trahison:  { nom: 'La trahison',     lieu: 'route', genre: 'trouble', n: 2 },
  hiver:     { nom: "L'hiver passe",   lieu: 'mont', genre: 'doux', n: 2 },
  auberge:   { nom: "L'auberge",       lieu: 'toit', genre: 'doux', n: 3 },
  epee:      { nom: "L'épée volée",    lieu: 'toit', genre: 'trouble', n: 2 },
  incendie:  { nom: "L'incendie",      lieu: 'toit', genre: 'danger', force: 4, feu: true, n: 2 },
  riviere:   { nom: 'La rivière',      lieu: 'eau', genre: 'danger', force: 2, n: 2 },
  tempete:   { nom: 'La tempête',      lieu: 'mont', genre: 'danger', force: 5, n: 2 },
  noye:      { nom: 'Le noyé',         lieu: 'eau', genre: 'doux', n: 2 },
  brume:     { nom: 'La brume',        lieu: 'eau', genre: 'trouble', n: 1 },
  // les pages qui n'arrivent qu'après la première partie, à la place d'une autre (voir ECHANGES)
  chien:     { nom: 'Le chien',        lieu: 'route', genre: 'doux', n: 0 },
  cerf:      { nom: 'Le cerf blanc',   lieu: 'foret', genre: 'doux', n: 0 },
  masque:    { nom: 'Le masque',       lieu: 'foret', genre: 'trouble', n: 0 },
  mendiant:  { nom: 'Le mendiant',     lieu: 'route', genre: 'doux', n: 0 },
  armee:     { nom: "L'armée passe",   lieu: 'route', genre: 'trouble', n: 0 },
  noce:      { nom: 'La noce',         lieu: 'toit', genre: 'doux', n: 0 },
  fievre:    { nom: 'La fièvre',       lieu: 'toit', genre: 'danger', force: 4, n: 0 },
  passeur:   { nom: 'Le passeur',      lieu: 'eau', genre: 'trouble', n: 0 },
  bouteille: { nom: 'La bouteille',    lieu: 'eau', genre: 'doux', n: 0 },
  geant:     { nom: 'Le géant',        lieu: 'mont', genre: 'danger', force: 5, n: 0 },
  ermite:    { nom: "L'ermite",        lieu: 'mont', genre: 'doux', n: 0 },
};
// À chaque partie, chaque exemplaire peut être remplacé par sa variante : le livre n'est jamais composé deux fois pareil.
export const ECHANGES = { clairiere: 'cerf', vieille: 'masque', compagnon: 'mendiant', trahison: 'armee', auberge: 'noce', incendie: 'fievre', riviere: 'passeur', noye: 'bouteille', tempete: 'geant', hiver: 'ermite' };

// Ce qui peut revenir. bon : il aide ; sinon il réclame. sur : ce qu'il change. connait : la dette qu'il efface s'il revient pendant qu'elle attend.
// retour : les mots s'il revient tôt, puis s'il a attendu. acte, suite, titre : pour raconter l'histoire à la fin.
const plus = n => `+${n} `, moins = n => `−${n} `;
export const FILS = {
  loup:      { nom: 'Le loup épargné', lieu: 'foret', bon: true, sur: 'courage', connait: 'brigand', noue: "Le loup a flairé le brigand qui le cherchait. On ne le reverra plus.",
    retour: ['Le loup épargné sort des arbres et marche près de lui.', 'Le loup a vieilli. Il le reconnaît, et se couche à ses pieds.'], acte: 'il épargne un loup', suite: 'le loup revient marcher près de lui', titre: "L'homme que suivait un loup" },
  // Le chien n'est à personne. Aucune page ne le rappelle : si le héros tombe, il le relève, une fois, d'autant mieux qu'ils ont marché longtemps ensemble. Si l'histoire finit mal, il attend le suivant : il est là dès la première page du livre d'après.
  chien:     { nom: 'Le chien', lieu: null, bon: true, sur: 'vie', retour: ['Le chien se couche contre lui jusqu\'au matin. Il se relève.', 'Le chien a le museau blanc, maintenant. Il le veille toute la nuit. Il se relève.'], acte: 'un chien se met à le suivre', suite: 'le chien le retrouve, sans un bruit', titre: "Le chien qui n'était à personne" },
  cerf:      { nom: 'Le cerf blanc', lieu: 'foret', bon: true, sur: 'vie', connait: 'masque', noue: 'Devant le cerf, le masque tombe tout seul.',
    retour: ['Le cerf blanc le mène à une source.', 'Le cerf blanc traverse la nuit. Là où il passe, rien ne fait mal.'], acte: 'il suit un cerf blanc sans le chasser', suite: 'le cerf lui montre une source', titre: 'Le cerf blanc' },
  vieille:   { nom: 'La dette', lieu: 'foret', bon: false, sur: 'vie', retour: ["La vieille vient reprendre ce qu'elle a donné.", 'La vieille a compté chaque hiver. Elle reprend tout.'], acte: 'il laisse une vieille le soigner', suite: "elle vient reprendre ce qu'elle a donné", titre: 'La dette' },
  masque:    { nom: 'Le masque', lieu: 'foret', bon: false, sur: 'courage', retour: ['Le masque lui parle. Il doute.', 'Il ne sait plus lequel des deux porte l\'autre.'], acte: 'il met un masque trouvé dans les bois', suite: 'le masque refuse de partir', titre: "L'homme au masque" },
  brigand:   { nom: 'Le brigand', lieu: 'route', bon: false, sur: 'danger', qui: 'Le brigand', acte: 'des brigands le dépouillent', suite: 'leur chef le retrouve', titre: 'Le chef des brigands' },
  deserteur: { nom: 'Les soldats', lieu: 'route', bon: false, sur: 'danger', qui: "L'officier", acte: "il s'enrôle, puis déserte", suite: 'un officier le retrouve', titre: 'Le déserteur' },
  compagnon: { nom: 'Le compagnon', lieu: 'route', bon: true, sur: 'vie', connait: 'deserteur', noue: "Le compagnon a menti pour lui. L'armée ne le cherche plus.",
    retour: ["L'ancien compagnon l'attendait. Il partage tout.", "Le compagnon a les cheveux gris. Il a gardé une place près du feu."], acte: 'il marche un temps avec un inconnu', suite: "l'inconnu l'attend, et partage tout", titre: 'Deux hommes sur une route' },
  mendiant:  { nom: 'Le mendiant', lieu: 'route', bon: true, sur: 'vie', connait: 'brigand', noue: 'Le mendiant était le père du brigand. Il le renvoie chez lui.',
    retour: ['Le mendiant lui rend son manteau, bien plié.', "Le mendiant était roi. Il n'a pas oublié le manteau."], acte: 'il donne son manteau à un mendiant', suite: 'le mendiant se révèle être un roi', titre: 'Le manteau du roi' },
  ami:       { nom: "L'amie de l'auberge", lieu: 'toit', bon: true, sur: 'vie', connait: 'vieille', noue: "L'amie de l'auberge a payé la vieille. Il ne doit plus rien.",
    retour: ["L'amie de l'auberge le reconnaît et le soigne.", "Elle a gardé sa chambre toutes ces années."], acte: 'une femme panse ses plaies', suite: 'elle le reconnaît et le soigne encore', titre: 'Celle qui se souvenait de lui' },
  promise:   { nom: 'La promise', lieu: 'toit', bon: true, sur: 'vie', connait: 'masque', noue: 'Elle lui ôte le masque. Dessous, elle le reconnaît.',
    retour: ['Celle avec qui il a dansé lui ouvre sa porte.', "Elle porte encore le ruban de la noce. Elle l'attendait."], acte: 'il danse à une noce', suite: 'celle avec qui il a dansé lui ouvre sa porte', titre: 'Le ruban de la noce' },
  epee:      { nom: "L'épée réclamée", lieu: 'toit', bon: false, sur: 'danger', qui: "Le maître de l'épée", acte: 'il vole une épée', suite: 'son maître vient la reprendre', titre: "Le voleur d'épée" },
  enfant:    { nom: "L'enfant sauvé", lieu: 'toit', bon: true, sur: 'courage', connait: 'epee', noue: "L'enfant est le fils du maître de l'épée. Le père pardonne.",
    retour: ["L'enfant sauvé court à sa rencontre.", "L'enfant sauvé a grandi. Il se tient à ses côtés."], acte: 'il sort un enfant des flammes', suite: "l'enfant a grandi et se tient à ses côtés", titre: "L'enfant du feu" },
  village:   { nom: 'Le village guéri', lieu: 'toit', bon: true, sur: 'courage', connait: 'vieille', noue: "Tout le village s'est cotisé. La vieille repart avec son dû.",
    retour: ['Ceux qu\'il a veillés sortent sur le pas des portes.', 'Au village, les enfants portent son nom.'], acte: 'il veille un village malade', suite: 'le village entier se lève pour lui', titre: 'Le village qui portait son nom' },
  noye:      { nom: 'Le noyé enterré', lieu: 'eau', bon: true, sur: 'mer', connait: 'passeur', noue: 'Le noyé était le frère du passeur. La pièce est oubliée.',
    retour: ["Le noyé qu'il a enterré parle pour lui à la mer.", "La mer se souvient de celui qu'il lui a repris. Elle baisse la voix."], acte: 'il enterre un noyé', suite: 'le noyé parle pour lui à la mer', titre: 'Ce que le noyé dit à la mer' },
  lettre:    { nom: 'La réponse', lieu: 'eau', bon: true, sur: 'courage', connait: 'deserteur', noue: 'La lettre porte un sceau : les soldats doivent le laisser.',
    retour: ["Quelqu'un a répondu à sa lettre.", 'La réponse a fait le tour du monde. Quelqu\'un croit en lui.'], acte: "il jette une lettre à l'eau", suite: "quelqu'un lui répond", titre: 'La lettre et la réponse' },
  passeur:   { nom: 'Le passeur', lieu: 'eau', bon: false, sur: 'mer', retour: ["Le passeur veut sa pièce. Il en parle à la mer.", "Le passeur n'a jamais été payé. La mer le sait."], acte: 'il traverse sans payer le passeur', suite: 'le passeur va se plaindre à la mer', titre: 'La pièce du passeur' },
  geant:     { nom: 'Le géant', lieu: 'route', bon: true, sur: 'courage', connait: 'passeur', noue: 'Le géant a bu la rivière. Le passeur n\'a plus rien à réclamer.',
    retour: ['Le géant est descendu de la montagne. Il rit encore.', 'Le géant le porte sur son épaule. On voit la mer, de là-haut.'], acte: 'il fait rire un géant', suite: 'le géant descend le porter sur son épaule', titre: "Sur l'épaule du géant" },
};
for (const f of Object.values(FILS)) f.effet = n => f.sur === 'danger' ? `danger ${n + 3}` : f.sur === 'mer' ? `la mer ${f.bon ? '−' : '+'}${n}` : (f.bon ? plus : moins)(n) + f.sur;

// La dernière phrase. Un seul signet encore dans le livre peut y entrer : un ami se tient à côté de lui, une dette se règle. S'il vit, puis s'il meurt.
export const DERNIERES = {
  seul:      ['Il vit devant la mer.', 'Il meurt devant la mer.'],
  loup:      ['Il vit devant la mer, un loup à ses pieds.', 'Il meurt devant la mer. Le loup reste près de lui.'],
  chien:     ['Il vit devant la mer. Le chien court dans les vagues.', 'Il meurt devant la mer. Le chien ne bouge pas.'],
  cerf:      ['Il vit devant la mer, là où vient boire le cerf blanc.', 'Il meurt devant la mer. Le cerf blanc baisse la tête.'],
  vieille:   ['Il vit devant la mer. La vieille a repris son dû, pas plus.', 'Il meurt devant la mer. La vieille lui ferme les yeux.'],
  masque:    ['Un masque flotte sur la mer. Lui, il vit.', 'Il meurt devant la mer, à visage découvert.'],
  brigand:   ['Deux hommes se battent devant la mer. Il vit.', "Il meurt devant la mer. Le brigand s'en va sans rien prendre."],
  deserteur: ["L'armée l'a cherché jusqu'à la mer. Il vit.", 'Il meurt devant la mer, en soldat.'],
  compagnon: ['Ils vivent devant la mer. Ils sont deux.', 'Il meurt devant la mer, mais pas seul.'],
  mendiant:  ["Il vit devant la mer, dans la maison d'un roi.", 'Il meurt devant la mer, sous le manteau du roi.'],
  ami:       ['Ils ouvrent une auberge devant la mer.', 'Il meurt devant la mer. Elle dit son nom.'],
  promise:   ['Ils dansent devant la mer.', 'Il meurt devant la mer, un ruban dans la main.'],
  epee:      ["Il jette l'épée à la mer. Il vit.", "Il meurt devant la mer. L'épée est rendue."],
  enfant:    ["Il vit devant la mer. L'enfant lui apprend à nager.", "Il meurt devant la mer. L'enfant racontera."],
  village:   ['Tout un village vient vivre devant la mer.', 'Il meurt devant la mer. Un village porte son nom.'],
  noye:      ['La mer le laisse passer. Il vit.', 'Il meurt devant la mer. Le noyé lui tend la main.'],
  lettre:    ['Il vit devant la mer. Un bateau vient pour lui.', 'Il meurt devant la mer. Le bateau arrive le lendemain.'],
  passeur:   ["Il paie le passeur. Il vit, sur l'autre rive.", "Il meurt devant la mer. Le passeur l'emmène, sans rien demander."],
  geant:     ["Il voit la mer d'en haut. Il vit.", 'Il meurt devant la mer. Le géant la retient une nuit.'],
};

// Les échos : deux pages qui se suivent se répondent. Clé « avant>après ». force : aide au combat ; vie : soin ; courage ; lache : la dette que la page ne laissera pas ;
// perd : le signet qu'il perd ; murit : le nouveau signet naît déjà grand. Le lecteur aime toujours ça (+1).
export const ECHOS = {
  'epee>brigands':      { dit: "Les brigands voient l'épée volée. Ils hésitent.", force: 3 },
  'epee>loup':          { dit: "Le loup flaire l'acier, et recule d'un pas.", force: 3 },
  'compagnon>ours':     { dit: "Le compagnon n'est pas loin. À deux, on fait plus de bruit que l'ours.", force: 3 },
  'brume>loup':         { dit: 'Dans la brume, le loup ne le voit pas venir.', force: 3 },
  'brume>brigands':     { dit: 'Dans la brume, trois brigands se cherchent.', force: 3 },
  'noce>fievre':        { dit: 'Il a dansé avec eux tous. Il connaît chaque porte.', force: 3 },
  'auberge>incendie':   { dit: "Il connaît la maison. Il sait où dort l'enfant.", force: 3 },
  'passeur>tempete':    { dit: "Le passeur avait dit : couche-toi avant l'éclair.", force: 3 },
  'noye>riviere':       { dit: 'Il a vu où le noyé avait lâché prise.', force: 3 },
  'ermite>geant':       { dit: "L'ermite lui a appris le nom du géant.", force: 4 },
  'chien>loup':         { dit: 'Le chien se met entre eux. Le loup le regarde longtemps.', force: 3 },
  'hiver>chien':        { dit: 'Des traces dans la neige, juste devant les siennes. Elles l\'attendaient.', murit: 2 },
  'cerf>ours':          { dit: "L'ours suivait le cerf, pas lui.", force: 3 },
  'incendie>riviere':   { dit: "Encore fumant, il se jette à l'eau.", vie: 2, force: 1 },
  'loup>hiver':         { dit: ['Le loup épargné revient dormir contre lui.', "La peau du loup lui tient chaud tout l'hiver."], vie: 2 },
  'mendiant>auberge':   { dit: 'Sans manteau, il fait pitié. On lui ouvre tout de suite.', vie: 2 },
  'tempete>auberge':    { dit: 'Trempé, il a droit à la meilleure chambre.', vie: 2 },
  'hiver>clairiere':    { dit: "La neige fond. C'est la première herbe.", vie: 2 },
  'vieille>noce':       { dit: 'Les onguents de la vieille ont tenu. Il danse sans boiter.', vie: 2 },
  'noce>trahison':      { dit: 'Vendu le soir de la noce, devant tout le monde.', courage: 2 },
  'compagnon>trahison': { dit: "C'était lui. Celui qui marchait à ses côtés.", courage: 4, perd: 'compagnon' },
  'fievre>noye':        { dit: "Le mort venait du village malade. Quelqu'un l'attendait.", murit: 2 },
  'clairiere>cerf':     { dit: 'Il dormait encore. Le cerf est venu le sentir.', murit: 2 },
  'trahison>bouteille': { dit: "Il écrit le nom de celui qui l'a vendu.", murit: 2 },
  'masque>armee':       { dit: "Masqué, il signe d'un faux nom. On ne saura pas qui chercher.", lache: 'deserteur' },
  'noye>passeur':       { dit: "Le noyé était son frère. Le passeur ne veut pas d'argent.", lache: 'passeur' },
  'armee>epee':         { dit: "En uniforme, on lui tend l'épée. Il n'a rien volé.", lache: 'epee' },
};
export const echoDe = (avant, id) => ECHOS[`${avant}>${id}`];
const motEcho = E => [E.force && `+${E.force} au combat`, E.courage && `+${E.courage} courage`, E.vie && 'soigné', E.murit && 'le signet naît déjà grand', E.lache && 'pas de signet rouge'].filter(Boolean)[0];

export const TRACES = {
  brule: { nom: 'brûlé',  dit: 'il a peur du feu' },
  trahi: { nom: 'trahi',  dit: 'il refuse les compagnons' },
  griffe:{ nom: 'griffé', dit: 'il craint les bêtes' },
};

// Ce que le lecteur voudrait lire, une envie par double page (aucune à la première). v : ce qui s'est passé depuis qu'elle est ouverte.
export const ENVIES = {
  retour:    { vaut: 2, dit: "revoir quelqu'un",            ok: v => v.retours >= 1 },
  mal:       { vaut: 3, dit: 'le voir souffrir',            ok: v => v.coups >= 1 },
  justesse:  { vaut: 3, dit: 'une victoire de justesse',    ok: v => v.justesse >= 1 },
  dangers:   { vaut: 2, dit: 'deux dangers',                ok: v => v.dangers >= 2 },
  calme:     { vaut: 3, dit: 'une lecture sans danger',     ok: v => v.pages === 3 && !v.dangers },
  lieu:      { vaut: 2, dit: 'deux pages du même lieu',     ok: v => v.suite >= 1 },
  rencontre: { vaut: 3, dit: 'deux nouveaux signets',       ok: v => v.plantes >= 2 },
  surprise:  { vaut: 1, dit: 'être surpris',                ok: v => v.blanches >= 1 },
};
const rienVu = () => ({ pages: 0, retours: 0, coups: 0, justesse: 0, dangers: 0, suite: 0, plantes: 0, blanches: 0, lieu: null, comble: false });

export function hasard(graine) {
  let a = graine >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function nouvellePartie(graine, R = REGLAGES, premiere = null, attend = false) { // attend : le chien d'une histoire d'avant est encore sur la route
  const r = hasard(graine), pioche = [];
  for (const [id, p] of Object.entries(PAGES)) for (let i = 0; i < p.n + (R.plus?.[id] || 0); i++) pioche.push(id);
  if (!premiere) pioche.forEach((id, i) => { if (ECHANGES[id] && r() < .5) pioche[i] = ECHANGES[id]; });
  if (!premiere && !attend && r() < .5) { const j = pioche.findIndex(x => PAGES[x].lieu === 'route' && PAGES[x].genre !== 'danger'); if (j >= 0) pioche[j] = 'chien'; }
  for (let i = pioche.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [pioche[i], pioche[j]] = [pioche[j], pioche[i]]; }
  if (premiere) premiere.forEach((id, k) => { const j = pioche.indexOf(id, k); [pioche[k], pioche[j]] = [pioche[j], pioche[k]]; });
  // jamais deux fois la même page en main, et la première main n'a jamais plus de trois dangers
  const neuve = (x, sauf) => !pioche.slice(0, R.main).some((y, i) => i !== sauf && y === x);
  for (let k = 1; k < R.main; k++) if (pioche.indexOf(pioche[k]) < k) { const j = pioche.findIndex((x, i) => i >= R.main && neuve(x, k)); [pioche[k], pioche[j]] = [pioche[j], pioche[k]]; }
  for (let k = 0; k < R.main && pioche.slice(0, R.main).filter(x => PAGES[x].genre === 'danger').length > 3; k++)
    if (PAGES[pioche[k]].genre === 'danger') { const j = pioche.findIndex((x, i) => i >= R.main && PAGES[x].genre !== 'danger' && neuve(x, k)); [pioche[k], pioche[j]] = [pioche[j], pioche[k]]; }
  const envies = Object.keys(ENVIES).filter(x => !R.sans?.includes(x)); for (let i = envies.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [envies[i], envies[j]] = [envies[j], envies[i]]; }
  if (premiere) envies[0] = null; // la toute première partie apprend une chose à la fois
  return { R, premiere: !!premiere, envies: [null, ...envies.slice(0, R.tours - 1)], vu: rienVu(), tour: 1, page: 0, vie: R.vie, courage: R.courage, bougie: R.bougie, mer: R.mer + (premiere ? 0 : R.melange),
    main: pioche.splice(0, R.main), pioche, fils: attend ? [{ cle: 0, type: 'chien', n: 1, page: 0 }] : [], chien: attend, perdus: [], revenus: [], noues: [], actes: [], echos: [], brulees: [], traces: {}, repose: 0, appui: 0, fin: null, cle: 1 };
}

export const copie = e => ({ ...e, main: [...e.main], pioche: [...e.pioche], fils: e.fils.map(f => ({ ...f })),
  perdus: [...e.perdus], revenus: [...e.revenus], noues: [...e.noues], actes: [...e.actes], echos: [...e.echos], brulees: [...e.brulees], traces: { ...e.traces }, vu: { ...e.vu } });

// À la toute première partie, la case vide n'arrive qu'à la quatrième lecture, quand l'aide en parle.
export const blancPermis = e => !e.premiere || e.tour >= 4;
export const envieDe = e => e.envies[e.tour - 1];

// Une page qu'il ne veut pas : il la donne à la bougie, une autre arrive. Une par lecture. Ce qui n'est pas écrit laisse la place à la fin : la mer monte.
export const feuPermis = e => (!e.premiere || e.tour >= 5) && e.pioche.length > 1 && e.brulees.at(-1)?.tour !== e.tour;
export const prixFeu = e => e.R.feu[Math.min(e.R.feu.length - 1, e.brulees.length)];
const piocher = e => { const j = e.pioche.findIndex(x => !e.main.includes(x)); return e.pioche.splice(Math.max(0, j), 1)[0]; };
export function bruler(e, k) { const id = e.main[k], prix = prixFeu(e); e.mer += prix; e.brulees.push({ id, tour: e.tour, prix }); e.main[k] = piocher(e); return prix; } // la nouvelle page n'est jamais celle qu'on brûle

// Le pire danger que le livre puisse écrire seul à ce tour.
export const pireSeul = e => Math.max(0, ...e.pioche.map(id => PAGES[id].force || 0)) + e.R.monte[e.tour - 1] + e.R.seul[e.tour - 1];
export const forceDe = (e, id) => PAGES[id].force + e.R.monte[e.tour - 1];
const vieMax = e => e.R.vie;
const borne = e => { e.bougie = Math.max(0, Math.min(e.R.bougieMax, e.bougie)); };

// Fait traverser une page. Change l'état et rend la liste de ce qui s'est passé. id vide : le livre écrit seul, avec la page du dessus de la pioche.
export function traverser(e, id) {
  const blanche = id == null; if (blanche) id = e.pioche.shift();
  const dit = page(e, id, blanche), der = dit.filter(x => !x.releve).at(-1), v = e.vu, P = PAGES[id];
  e.actes.push({ page: e.page, id, bon: der.combat ? !der.combat.perte : null, seul: blanche, trace: der.trace });
  if (blanche) { v.blanches++; dit.ecrite = id; }
  v.pages++; if (P.genre === 'danger') v.dangers++; if (v.lieu === P.lieu) v.suite++; v.lieu = P.lieu;
  for (const ev of dit) { if (ev.fil) v.retours++; if (ev.vie < 0) v.coups++; if (ev.plante) v.plantes++; if (ev.combat && ev.combat.total === ev.combat.force) v.justesse++; }
  const ajoute = d => { const ev = { vie: 0, courage: 0, bougie: 0, mer: 0, ...d }; e.bougie += ev.bougie; borne(e); ev.apres = { vie: e.vie, courage: e.courage, bougie: e.bougie, mer: e.mer }; dit.push(ev); };
  while (!e.fin && e.fils.length > e.R.places) { const vieux = e.fils.filter(f => FILS[f.type].bon && f.type !== 'chien').sort((a, b) => b.n - a.n || a.page - b.page)[0]; if (!vieux) break; // lui, on ne le perd pas
    e.fils = e.fils.filter(f => f !== vieux); vieux.tombe = true; e.perdus.push(vieux); ajoute({ texte: `Trop de signets. ${FILS[vieux.type].nom} glisse du livre.`, chute: vieux }); }
  const envie = envieDe(e); if (!e.fin && envie && !v.comble && ENVIES[envie].ok(v)) { v.comble = true; ajoute({ texte: `${LECTEURS[e.R.lecteur || 'soir'].qui.replace(/^l/, 'L')} se penche sur la page.`, envie, bougie: ENVIES[envie].vaut }); }
  return dit;
}
function page(e, id, blanche) {
  const P = PAGES[id], dit = [];
  e.page++;
  const dire = l => l[(e.page + e.pioche.length) % l.length];
  let E = null, elan = 0; // l'écho avec la page d'avant, et ce qu'il donne au combat
  let propre = 0; // ce que la page elle-même fait au lecteur du soir
  const fait = (texte, d = {}) => {
    const ev = { texte, vie: 0, courage: 0, bougie: 0, mer: 0, ...d };
    if (ev.vie < 0) ev.bougie += e.R.blessure || 0; if (ev.fil && ev.bon) ev.bougie += e.R.ami || 0; ev.bougie += propre; propre = 0;
    e.vie += ev.vie; e.courage = Math.max(0, e.courage + ev.courage); e.bougie += ev.bougie; e.mer += ev.mer; borne(e);
    const ami = e.vie <= 0 && !e.fin && e.fils.find(f => f.type === 'chien'); if (e.vie <= 0) e.vie = 0;
    if (e.vie <= 0 && !e.fin && !ami) { e.fin = 'mort'; e.cause = ev.cause || P.nom; }
    ev.apres = { vie: e.vie, courage: e.courage, bougie: e.bougie, mer: e.mer }; dit.push(ev);
    if (ami) { e.fils = e.fils.filter(f => f !== ami); const n = auChien(ami.n); e.revenus.push({ type: 'chien', de: ami.page, a: e.page, n, age: ami.n }); fait(FILS.chien.retour[ami.n > 2 ? 1 : 0], { fil: ami, bon: true, vie: n, bougie: 1, releve: true }); }
    return ev;
  };
  const plante = type => { if (E?.lache === type) return null; const f = { cle: e.cle++, type, n: E?.murit || 0, page: e.page }; e.fils.push(f); return f; };
  const combat = (force, malus = 0) => {
    const aide = e.repose + e.appui + elan - malus, total = e.courage + aide;
    e.repose = 0; e.appui = 0;
    return { force, total, aide, perte: Math.max(0, force - total), facile: total - force >= e.R.facile };
  };

  if (blanche) fait('La plume se lève, et le livre écrit seul.', { blanche: id, bougie: e.R.blanche });

  // 1. Ce qui revient. Les bons d'abord : ils aident contre le reste.
  let rappel = e.fils.filter(f => f.n >= 1 && FILS[f.type].lieu === P.lieu);
  if (id === 'brume') { const vieux = [...e.fils].filter(f => f.n >= 1 && f.type !== 'chien').sort((a, b) => b.n - a.n)[0]; if (vieux && !rappel.includes(vieux)) rappel.push(vieux); }
  rappel.sort((a, b) => FILS[b.type].bon - FILS[a.type].bon || b.n - a.n);
  for (const f of rappel) {
    if (e.fin) break; if (!e.fils.includes(f)) continue; // déjà effacé par quelqu'un qui le connaissait
    e.fils = e.fils.filter(x => x !== f);
    const F = FILS[f.type], n = e.R.vaut[f.n], base = { fil: f, bon: F.bon, bougie: Math.min(4, 1 + f.n), cause: F.nom };
    e.revenus.push({ type: f.type, de: f.page, a: e.page, n, age: f.n });
    if (F.bon && e.traces.trahi && ['compagnon', 'ami', 'enfant', 'mendiant', 'promise'].includes(f.type)) { delete e.traces.trahi; base.guerit = 'trahi'; }
    if (F.sur === 'danger') {
      const c = combat(n + 3);
      if (c.perte) fait(`${F.qui} le retrouve, et frappe.`, { ...base, vie: -c.perte, combat: c });
      else fait(`${F.qui} le retrouve, et s'incline.`, { ...base, courage: 1, combat: c });
    } else fait(F.retour[f.n > 2 ? 1 : 0], { ...base, [F.sur]: F.bon === (F.sur !== 'mer') ? n : -n });
    const d = F.connait && e.fils.filter(x => x.type === F.connait).sort((x, y) => y.n - x.n)[0];
    if (d && !e.fin) { e.fils = e.fils.filter(x => x !== d); e.noues.push({ par: f.type, page: e.page }); fait(F.noue, { efface: d, bougie: 1, noue: f.type }); }
  }
  if (e.fin) return dit;

  // Deux pages qui se suivent se répondent. Pas dans la toute première partie : une chose à la fois.
  const av = e.actes.at(-1); E = av && !e.premiere ? echoDe(av.id, id) : null;
  if (E) { elan = E.force || 0; const cle = `${av.id}>${id}`; const mot = Array.isArray(E.dit) ? E.dit[av.bon ? 1 : 0] : E.dit; e.echos.push({ cle, page: e.page, mot }); const perdu = E.perd && e.fils.find(f => f.type === E.perd); if (perdu) e.fils = e.fils.filter(f => f !== perdu);
    fait(mot, { echo: motEcho(E), cle, vie: E.vie ? Math.max(0, Math.min(E.vie, vieMax(e) - e.vie)) : 0, courage: E.courage || 0, bougie: 1, ...(perdu ? { part: perdu } : {}) }); }

  // 2. La page elle-même.
  propre = (P.genre === 'danger' ? e.R.combat : e.R.calme) || 0;
  if (P.genre === 'danger') {
    const malus = (P.feu && e.traces.brule ? 2 : 0) + ((id === 'loup' || id === 'ours') && e.traces.griffe ? 2 : 0);
    const c = combat(forceDe(e, id) + (blanche ? e.R.seul[e.tour - 1] : 0), malus), gros = P.force >= 5;
    const peur = P.feu && e.traces.brule ? ' Il a peur du feu.' : malus ? ' Il craint les bêtes.' : '';
    if (!c.perte) {
      const g = c.facile ? { bougie: 0, courage: 0, facile: true } : { bougie: 1, courage: gros ? 2 : 1 };
      const t = dire({ loup: ['Il tue le loup.', 'Le loup bondit. Il est plus rapide.'], ours: ["Il fait reculer l'ours.", "L'ours se dresse. Lui aussi."], brigands: ['Il met les brigands en fuite.', 'Trois contre un. Ils repartent à deux.'],
        incendie: ['Il sort un enfant des flammes.', "Il entre dans le feu. Il en ressort avec un enfant."], riviere: ['Il traverse à la nage.', 'Le courant tire. Il tire plus fort.'], tempete: ['Il tient debout dans la tempête.', "L'orage passe. Pas lui."],
        fievre: ['Il veille les malades. Au matin, ils se lèvent.', "Il porte l'eau de porte en porte. Le village guérit."], geant: ['Il monte sur la main du géant, et lui parle. Le géant baisse les yeux.', 'Le géant frappe. Il est déjà derrière lui.'] }[id]);
      const ev = fait(t + (c.facile ? ' Trop facile.' : ''), { ...g, combat: c, gagne: true });
      if (id === 'fievre') ev.plante = plante('village');
      if (id === 'incendie') { ev.plante = plante('enfant'); if (e.traces.brule) { delete e.traces.brule; ev.guerit = 'brule'; } }
    } else {
      const t = dire({ loup: ["Trop faible pour tuer le loup. Ils se regardent. Le loup s'en va.", 'Il baisse son arme. Le loup baisse les yeux.'], ours: ["L'ours le laisse pour mort.", "L'ours ne le voit même pas. Il en garde les griffes."],
        brigands: ['Les brigands le dépouillent. Leur chef retient son visage.', 'Il donne tout. Le chef veut aussi son nom.'], incendie: ['Le feu le prend. Il en garde la marque.', "Une poutre tombe. Il n'approchera plus une flamme."],
        riviere: ["Le courant l'emporte et le rejette.", 'Il lâche la rive. La rivière décide.'], tempete: ['La foudre tombe tout près.', 'Il rampe sous la pluie, une nuit entière.'], fievre: ["La fièvre le prend à son tour.", 'Il tombe malade avec les autres.'], geant: ['Le géant le soulève, le regarde, et rit. Il le repose.', 'Il tombe. Le géant rit si fort que la neige glisse.'] }[id]);
      const ev = fait(c.perte >= e.vie && !e.fils.some(f => f.type === 'chien') ? `${P.nom.replace(/^Les (.*)$/, 'Les $1 sont').replace(/^(L[ea] .*|L'.*)$/, '$1 est')} plus fort${{ brigands: 's', riviere: 'e', tempete: 'e', fievre: 'e' }[id] || ''} que lui. Il ne se relève pas.` : t + peur, { vie: -c.perte, bougie: 2, combat: c });
      if (!e.fin) {
        if (id === 'loup') ev.plante = plante('loup');
        if (id === 'brigands') ev.plante = plante('brigand');
        if (id === 'geant') ev.plante = plante('geant');
        if (id === 'incendie' && !e.traces.brule) { e.traces.brule = true; ev.trace = 'brule'; }
        if (id === 'ours' && !e.traces.griffe) { e.traces.griffe = true; ev.trace = 'griffe'; }
      }
    }
    return dit;
  }
  const soigne = n => Math.max(0, Math.min(n, vieMax(e) - e.vie));
  if (id === 'clairiere') { e.repose = 2; fait('Il dort dans l\'herbe. Rien ne bouge.', { vie: soigne(1), bougie: -1, repose: true }); }
  if (id === 'vieille') { fait('La vieille le soigne. « Tu me rendras ça. »', { vie: e.R.pret }).plante = plante('vieille'); }
  if (id === 'compagnon') {
    if (e.traces.trahi) fait('Un homme lui tend la main. Il passe sans répondre.', { bougie: -1, refuse: true });
    else { e.appui = 2; fait('Un homme fait un bout de chemin avec lui.', { bougie: -1, appui: true }).plante = plante('compagnon'); }
  }
  if (id === 'trahison') {
    const ev = fait('Celui qu\'il croyait son frère le vend.', { vie: -1, courage: 1, bougie: 3 });
    if (!e.fin && !e.traces.trahi) { e.traces.trahi = true; ev.trace = 'trahi'; }
  }
  if (id === 'hiver') { e.fils.forEach(f => f.n = Math.min(e.R.vaut.length - 1, f.n + 1)); fait(e.fils.length ? "L'hiver passe. Rien n'est oublié." : "L'hiver passe. Il ne laisse rien.", { bougie: -1, vieillit: e.fils.length }); }
  if (id === 'auberge') {
    const v = soigne(e.traces.brule ? 1 : 2), loin = e.traces.brule ? ' Il reste loin du feu.' : '';
    if (e.vie < vieMax(e)) {
      if (e.traces.trahi) fait('On le soigne. Il ne dit pas merci.' + loin, { vie: v, bougie: -1 });
      else fait('Une femme panse ses plaies. Elle demande son nom.' + loin, { vie: v, bougie: -1 }).plante = plante('ami');
    } else { e.repose = 2; fait('Il mange, il dort. Il repart reposé.', { bougie: -1, repose: true }); }
  }
  if (id === 'epee') fait('Il vole une épée au mur d\'une maison.', { courage: 2, bougie: 1 }).plante = plante('epee');
  if (id === 'noye') fait('Un noyé sur la rive. Il l\'enterre.', { bougie: 0 }).plante = plante('noye');
  if (id === 'chien') { e.chien = true; fait("Un chien roux l'attend sur la route, un tissu rayé au cou. Il n'est à personne.", { bougie: 1 }).plante = plante('chien'); }
  if (id === 'cerf') fait('Un cerf blanc. Il pose son arc et le suit des yeux.', { bougie: -1 }).plante = plante('cerf');
  if (id === 'masque') fait('Un masque pend à une branche. Il le met. Il n\'a plus peur.', { courage: 2, bougie: 1 }).plante = plante('masque');
  if (id === 'mendiant') fait('Un mendiant grelotte. Il lui donne son manteau.', { vie: e.vie > 1 ? -1 : 0 }).plante = plante('mendiant');
  if (id === 'armee') fait("L'armée recrute. Il signe, il apprend, il déserte.", { courage: 1, bougie: 2 }).plante = plante('deserteur');
  if (id === 'noce') { if (e.traces.trahi) fait("On danse. Il regarde de loin, et s'en va.", { bougie: -1, refuse: true }); else fait('Une noce. On lui tend la main, il danse.', { vie: soigne(1), bougie: -1 }).plante = plante('promise'); }
  if (id === 'passeur') fait("Le passeur l'emmène. Sur l'autre rive, il part sans payer.", { courage: 1, bougie: 1 }).plante = plante('passeur');
  if (id === 'bouteille') fait("Il écrit une lettre, et la jette à l'eau.", { bougie: -1 }).plante = plante('lettre');
  if (id === 'ermite') { const d = e.fils.filter(f => !FILS[f.type].bon).sort((x, y) => y.n - x.n)[0]; if (d) { e.fils = e.fils.filter(x => x !== d); fait("L'ermite l'écoute toute la nuit. Au matin, il ne doit plus rien.", { bougie: -1, efface: d }); } else { e.repose = 2; fait("L'ermite n'a rien à lui pardonner. Il lui fait un lit.", { bougie: -1, repose: true }); } }
  if (id === 'brume') fait(rappel.length ? 'La brume se referme derrière eux.' : 'Il marche dans la brume. Personne.', { bougie: rappel.length ? 0 : -1 });
  return dit;
}

// Fin d'une double page : la bougie brûle, les fils vieillissent, on repioche. Après la dernière : la mer.
export function finDouble(e) {
  const brule = e.R.brule[e.tour - 1];
  e.bougie = Math.max(0, e.bougie - brule);
  if (e.bougie <= 0) { e.fin = 'referme'; return { brule }; }
  e.fils.forEach(f => f.n = Math.min(e.R.vaut.length - 1, f.n + (e.R.vieillit || 1)));
  if (e.tour === e.R.tours) { if (!e.fils.length) return { brule, mer: versLaMer(e) }; e.rivage = true; return { brule, rivage: true }; }
  e.tour++; e.vu = rienVu();
  while (e.main.length < e.R.main && e.pioche.length) e.main.push(piocher(e));
  return { brule };
}

// Ce que la mer ferait s'il y arrivait maintenant, avec ce signet dans la dernière phrase. Les autres dettes l'y attendent ; les autres amis sont perdus.
export const apport = (e, f) => f.type === 'chien' ? auChien(f.n) : FILS[f.type].bon ? Math.round(e.R.vaut[f.n] * e.R.rive) : e.R.vaut[f.n];
export function devantLaMer(e, avec = null) {
  const dettes = e.fils.filter(f => !FILS[f.type].bon && f !== avec), poids = dettes.reduce((s, f) => s + e.R.vaut[f.n], 0);
  const B = avec && FILS[avec.type], n = avec ? apport(e, avec) : 0, calme = B?.bon && B.sur === 'mer' ? n : 0, aide = B?.bon && !calme ? n : 0;
  const force = Math.max(0, e.mer + poids - calme), lui = e.courage + e.vie + aide;
  return { force, poids, dettes, lui, aide, calme, avec, gagne: lui > force };
}
export const meilleur = e => e.fils.reduce((a, f) => { const x = devantLaMer(e, f), y = devantLaMer(e, a); return x.lui - x.force > y.lui - y.force ? f : a; }, null);
export const phrase = e => DERNIERES[e.avec?.type || 'seul'][e.fin === 'gagne' ? 0 : 1];
export function versLaMer(e, avec = null) {
  const m = devantLaMer(e, avec); e.page++; e.rivage = false;
  if (avec) { e.avec = { type: avec.type, n: apport(e, avec) }; e.fils = e.fils.filter(f => f !== avec); e.revenus.push({ type: avec.type, de: avec.page, a: e.page, n: e.avec.n, age: avec.n, rive: true }); }
  e.perdus.push(...e.fils.filter(f => FILS[f.type].bon));
  e.fin = m.gagne ? 'gagne' : 'mer';
  return m;
}

export function jouerDouble(e, trois, seul = true) { // seul : personne ne choisit la dernière phrase, on prend le meilleur signet
  for (const id of trois) { if (id != null) e.main.splice(e.main.indexOf(id), 1); if (!e.fin) traverser(e, id); }
  if (!e.fin) finDouble(e); if (e.rivage && seul) versLaMer(e, meilleur(e));
  return e;
}
