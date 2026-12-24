// Règles du jeu — aucun affichage ici. L'état est du JSON pur (sauvegardable, simulable).

export const LAST_YEAR = 15;
export const ADULT = 15;

export const RES = { food: 'nourriture', wood: 'bois', gold: 'or' };

// Une bataille tous les trois hivers. La force dépend de l'hiver, la règle de l'ennemi tiré au sort.
export const BATTLES = { 3: 6, 6: 15, 9: 30, 12: 48, 15: 70 };
export const FOES = {
  pictes:  { name: 'Pillards pictes',   le: 'les pillards pictes', rule: 'Voleurs de grain', txt: 'Presque la moitié d’entre eux foncent sur les greniers' },
  saxons:  { name: 'Guerriers saxons',  le: 'les guerriers saxons', rule: 'Mur de boucliers', txt: '+2 Force pour chaque combattant qui te manque en dessous de 4' },
  francs:  { name: 'Armée franque',     le: 'l’armée franque', rule: 'Béliers',          txt: 'Tes Palissades ne protègent plus le mur' },
  jarl:    { name: 'Jarl Sigvald',      le: 'le jarl Sigvald', rule: 'Défi du jarl',     txt: '+4 Force si ton chef ne se bat pas' },
  berserk: { name: 'Berserkers',        le: 'les berserkers', rule: 'Sans peur',        txt: 'Tes Légendes de guerre comptent pour moitié' },
  danois:  { name: 'Flotte danoise',    le: 'la flotte danoise', rule: 'Avides',           txt: 'Le tribut coûte moitié prix' },
  clan:    { name: 'Un clan offensé',   rule: 'Vieille rancune', txt: 'Repousse-le et il te respectera. Si ton chef se bat et que quelqu’un de ton sang vit là-bas, ton sang prend le trône' },
  frere:   { name: 'Le frère renié',    rule: 'Le sang du clan', txt: 'Tiens le mur avec ton chef au combat : il rentrera au clan avec les siens' },
  horde:   { name: 'La Grande Horde',   le: 'la Grande Horde', rule: 'La fin d’un monde', txt: 'Pas de tribut. Ce qui manque aux autres postes pèse double sur le mur' },
  roi:     { name: 'Le roi de fer',     le: 'le roi de fer', rule: 'À genoux', txt: 'Chaque clan allié lui retire 14 Force. Il accepte aussi une rançon, et ta liberté est achetée' },
  hiver:   { name: 'L’hiver sans fin',  le: 'l’hiver sans fin', rule: 'Ni lame ni mur', txt: 'La Force ne sert à rien. Il faut assez de vivres et de bois en réserve : chaque bouche compte' },
};
// La menace finale change à chaque saga. On la connaît avant de choisir, et elle se prépare de loin.
export const DOOMS = {
  horde: { ic: 'guerre', goal: 'Repousse la Grande Horde au quinzième hiver', win: 'La Grande Horde s’est brisée sur tes boucliers.', lost: 'La Grande Horde a tout emporté', keys: ['forge', 'palissade'], hint: 'Il te faudra de la Force, sur tous les postes.', omen: 'Au sud, les côtes brûlent déjà. Il te faudra de la Force, sur tous les postes.' },
  hiver: { ic: 'gel', goal: 'Survis à l’hiver sans fin, le quinzième', win: 'Au matin, la glace craque. Le clan est encore là.', lost: 'L’hiver a tout recouvert', keys: ['champ', 'scierie'], hint: 'Tes terres gèlent dès l’hiver 11. Remplis tes réserves et compte tes bouches.', omen: 'Dès l’hiver prochain, tes terres vont geler une à une. Remplis tes réserves et compte tes bouches.' },
  roi:   { ic: 'heir', goal: 'Reste libre face au roi de fer, au quinzième hiver', win: 'Le roi de fer repart. Ici, personne ne s’est agenouillé.', lost: 'Le clan s’est agenouillé', keys: ['forge', 'marche'], hint: 'Rallie tes voisins contre lui, paie sa rançon ou bats-toi.', omen: 'Il va dresser tes voisins contre toi. Rallie-les, amasse sa rançon ou prépare-toi à te battre.' },
};
export const GEL = { 11: 0, 13: 1, 14: 2 }, COUR = { 11: 1, 13: 1 }; // les hivers où une terre gèle, ceux où le roi courtise un voisin
const SIEGE = { vivres: 18, feu: 10, mouth: 2, body: 1, hand: 3, ally: 6 }, KING = { force: 1.35, ally: 14, gold: 40 };
// Ce que l'ennemi prépare, annoncé des hivers à l'avance. Chaque intention ouvre un second poste à défendre.
export const PLANS = {
  mur:      { name: 'Le mur',       ic: 'force', lost: s => s.year === LAST_YEAR ? 'ta saga s’arrête ici' : 'des morts, la moitié de ton or et de ton surplus' },
  greniers: { name: 'Les greniers', ic: 'food',  say: 'Ils visent tes greniers',          lost: s => s.enemy?.kind === 'pictes' ? 'toute ta nourriture' : 'la moitié de ta nourriture' },
  coffre:   { name: 'Le trésor',    ic: 'gold',  say: 'Ils veulent ton or',               lost: () => 'la moitié de ton or' },
  chef:     { name: 'Le champion',  ic: 'war',   say: 'Leur champion cherche ton chef',   lost: () => 'ton chef est blessé, il vieillit de 10 ans' },
  berceaux: { name: 'Les enfants',  ic: 'kin',   say: 'Ils viennent prendre tes enfants', lost: () => 'le plus jeune du clan est enlevé' },
  toits:    { name: 'Les toits',    ic: 'home',  say: 'Ils viennent brûler tes toits',    lost: () => 'ton dernier bâtiment brûle' },
  vivres:   { name: 'Les vivres',   ic: 'food',  say: 'La faim videra tes réserves',      lost: () => 'le clan meurt de faim' },
  feu:      { name: 'Le feu',       ic: 'wood',  say: 'Le froid mangera ton bois',        lost: () => 'le clan meurt de froid' },
};
const PREF = { pictes: ['greniers'], saxons: ['berceaux', 'coffre'], francs: ['toits', 'coffre'], jarl: ['chef'], berserk: ['chef', 'greniers'], danois: ['coffre', 'toits'], frere: ['berceaux'], horde: ['greniers', 'berceaux', 'toits', 'chef'], roi: ['coffre', 'berceaux', 'chef', 'toits'], hiver: ['vivres', 'feu'] };

// La rudesse du monde, choisie avant la saga.
export const DIFFS = [
  { name: 'Paisible',    txt: 'Ennemis plus faibles, réserves plus pleines', foe: 1.05, plus: 1.25, food: 3, gold: 2, rel: [2, 2, 1] },
  { name: 'Rude',        txt: 'La saga telle qu’elle se raconte', foe: 1.45, plus: 1.08, food: 0, gold: 0, rel: [2, 2, 1] },
  { name: 'Impitoyable', txt: 'Ennemis bien plus forts, voisins méfiants, rien d’avance', foe: 1.75, plus: 1.04, food: -1, gold: -1, rel: [2, 1, 1] },
];

// Trois destins par saga : la guerre, plus deux tirés au sort. Un seul suffit pour gagner.
export const DESTINS = {
  guerre:   { name: 'Tenir bon',        goal: 1,  txt: 'Repousse la Grande Horde au quinzième hiver', win: 'La Grande Horde s’est brisée sur tes boucliers.', keys: ['forge', 'palissade'] },
  valhalla: { name: 'Le banquet d’Odin', goal: 17, txt: 'Cumule 17 niveaux de Légendes. Odin ne compte pas les mensonges', win: 'Tes ancêtres remplissent à eux seuls une table du Valhalla.', keys: ['stele', 'skald'] },
  or:       { name: 'Le trône d’or',    goal: 88, txt: 'Possède 88 or', win: 'Tu as acheté un royaume. Personne n’a osé refuser.', keys: ['coffre', 'marche'] },
  peuple:   { name: 'La grande lignée', goal: 20, txt: 'Réunis 20 adultes dans le clan', win: 'Le village est devenu une cité que nul n’attaquera plus.', keys: ['nourrice', 'champ'] },
  trones:   { name: 'Le sang des trônes', goal: 2, txt: 'Place quelqu’un de ton sang à la tête de deux clans voisins', win: 'Sur trois rives, c’est ton sang qui commande. On ne t’appelle plus voisin.', keys: ['forge', 'nourrice'] },
  mer:      { name: 'Rois des mers',    goal: 4,  txt: 'Rapporte 4 trésors d’expédition', win: 'Toutes les côtes parlent de tes voiles rouges.', keys: ['drakkar', 'phare'] },
};
export const destin = (d, doom = 'horde') => d === 'guerre' ? { ...DESTINS.guerre, txt: DOOMS[doom].goal, win: DOOMS[doom].win } : DESTINS[d];
export const CLANS = {
  loups:    { name: 'Clan du Loup',     start: 'forge',   trait: 'robuste', res: [10, 7, 5], win: 1, perk: 'Chaque victoire rapporte 1 or de plus' },
  corbeaux: { name: 'Clan du Corbeau',  start: 'autel',   trait: 'bucheron',  res: [9, 7, 3], perk: 'Mourir de vieillesse vaut une belle mort' },
  ours:     { name: 'Clan de l’Ours',   start: 'maison',  trait: 'fecond',   res: [7, 4, 1], perk: 'Un habitant de plus au départ, et le Foyer accueille deux familles' },
  saumons:  { name: 'Clan du Saumon',   start: 'drakkar', trait: 'pillard',  res: [9, 6, 4], perk: 'Expéditions : +1 place à bord et +1 or par obstacle' },
  cerfs:    { name: 'Clan du Cerf',     start: 'moutons', trait: 'pecheur',  res: [2, 1, 0], less: 1, perk: 'Tes troupeaux peuvent compter une bête de plus, mais il te manque un adulte au départ' },
  renards:  { name: 'Clan du Renard',   start: 'marche',  trait: 'pecheur', res: [6, 4, 6], perk: 'Changer l’étal du marchand est gratuit une fois par hiver' },
  sangliers: { name: 'Clan du Sanglier',   start: 'fumoir',      trait: 'robuste',  res: [7, 4, 2], perk: 'Dès 50 ans, tes habitants ont 1 Force de plus' },
  serpents:  { name: 'Clan du Serpent',    start: 'skald',       trait: 'parleur',  res: [10, 7, 6], perk: 'Personne ne peut démentir les mensonges de ton skald' },
  chouettes: { name: 'Clan de la Chouette', start: 'guerisseuse', trait: 'bucheron', res: [10, 7, 5], perk: 'Enfreindre une loi n’affaiblit aucune Légende' },
};
// La lignée : ce qui passe d'une saga à la suivante. Trois clans sont là dès le début, les autres s'ouvrent selon ce qui arrive dans une saga, même perdue.
export const FIRST = ['loups', 'ours', 'saumons'];
const ran = (s, f) => s.log.some(f);
export const KEYS = { // du plus rare au plus courant : une saga n'ouvre qu'un clan
  chouettes: { t: 'Enfreins la loi d’un ancêtre', ok: s => ran(s, o => o.k === 'lawko') },
  serpents:  { t: 'Fais mentir ton skald, et que ça se sache', ok: s => ran(s, o => o.k === 'crumble' || o.k === 'aveu') },
  cerfs:     { t: 'Perds quelqu’un à cause de la faim', ok: s => ran(s, o => o.k === 'faim') },
  renards:   { t: 'Paie un ennemi pour qu’il reparte', ok: s => ran(s, o => o.k === 'tribute') },
  sangliers: { t: 'Qu’un chef meure au combat', ok: s => ran(s, o => o.k === 'dead' && o.how === 'combat') },
  corbeaux:  { t: 'Qu’un chef meure dans son lit', ok: s => ran(s, o => o.k === 'dead' && o.how !== 'combat') },
};
export const opens = (s, have) => Object.keys(KEYS).find(k => !have.includes(k) && KEYS[k].ok(s)) || null;
export const ANCMAX = 3;
// L'ancêtre qui embarque : son pouvoir, et sa loi. Sans loi dictée, il emporte celle qui ressemble à sa vie.
export function ancestor(s, l) {
  const own = (s.laws || []).find(q => q.pid && q.pid === l.pid)?.k, two = Object.keys(LAWS).filter(k => LAWS[k].deed === l.deed), old = l.how === 'lignee';
  return { name: l.name, g: l.g, look: l.look, age: l.age, deed: l.deed, lvl: old ? Math.min(ANCMAX, l.lvl + (s.phase === 'won' ? 1 : 0)) : 1, law: own || two[l.look % two.length], n: old ? (l.n || 1) + 1 : 1 };
}
export const ferry = l => l.lie ? 'Un mensonge ne traverse pas la mer' : ''; // qui ne peut pas embarquer
export const clash = (k, destins) => ({ coffre: 'or', large: 'mer' })[k] && destins.includes({ coffre: 'or', large: 'mer' }[k]) ? { coffre: 'or', large: 'mer' }[k] : null;
export const TERRES = {
  fjord:   { name: 'Fjord abrité',     txt: 'Un peu de tout, pour bien commencer', places: ['fjord', 'baies', 'foret', 'foyer'] },
  ile:     { name: 'Île aux phoques',  txt: 'Trois pêcheurs par hiver, un seul bûcheron', places: ['fjord', 'baies', 'foret', 'foyer'], slots: { fjord: 3, foret: 1 } },
  foret:   { name: 'Forêt profonde',   txt: 'Trois bûcherons par hiver, un seul pêcheur, 3 nourriture d’avance', places: ['fjord', 'baies', 'baies', 'foret', 'foyer'], slots: { fjord: 1, foret: 3 }, food: 3 },
  toundra: { name: 'Haute toundra',    txt: 'Pas de buissons, mais 1 bois flotté chaque hiver', places: ['fjord', 'foret', 'foyer'], drift: 1 },
};

// Les expéditions : une cible l'hiver qui précède chaque bataille. Trois obstacles, un butin qui grossit.
export const TARGETS = {
  2:  { name: 'Lindisfarne',       what: 'un monastère sans soldats', f: [2, 2, 3] },
  5:  { name: 'Port de Hamwic',    what: 'les entrepôts saxons',      f: [2, 3, 5] },
  8:  { name: 'Trésor d’York',     what: 'l’or d’un roi absent',      f: [3, 5, 7] },
  11: { name: 'Abbaye de Rouen',   what: 'les reliques des Francs',   f: [5, 7, 9] },
  14: { name: 'Palais de Paris',   what: 'le coup du siècle',         f: [7, 9, 11] },
};
export const OBSTACLES = {
  garde:    { name: 'La garde', title: 'La garde veille',            txt: 'Des lances barrent le seul passage.',                         res: 'gold', n: 2, fb: 'Leur capitaine avait déjà ta bourse en poche.' },
  muraille: { name: 'La muraille', title: 'Le mur est trop haut',       txt: 'Personne n’avait parlé d’un mur pareil.',                     res: 'wood', n: 3, fb: 'Tu avais fait cacher des échelles dans les roseaux.' },
  chiens:   { name: 'Les chiens', title: 'Les chiens ont senti l’odeur', txt: 'Ils grondent. Encore un pas et ils aboient.',               res: 'food', n: 3, fb: 'Un colporteur leur avait jeté de la viande endormie.' },
  cloche:   { name: 'La cloche', title: 'Un homme court vers la cloche', txt: 'S’il la sonne, toute la côte se réveille.',                res: 'gold', n: 2, fb: 'Le sonneur était des vôtres. Il avait décroché le battant.' },
  porte:    { name: 'La porte', title: 'La porte est barrée',        txt: 'Du chêne, du fer, et aucune poignée de ce côté.',             res: 'wood', n: 3, fb: 'Le charpentier qui l’avait posée travaillait pour toi.' },
  banquet:  { name: 'Le banquet', title: 'La salle est pleine de soldats', txt: 'Ils devaient être partis. Ils fêtent une victoire.',      res: 'food', n: 3, fb: 'Les tonneaux du banquet venaient de ton village. Ils dorment tous.' },
};

// Les îles à coloniser : on y installe quelqu'un, il quitte le clan et travaille pour toi tant qu'il reste loyal.
export const ISLES = {
  prairie: { name: 'Île aux Moutons', res: 'food', n: 2, txt: n => `+${n} nourriture par hiver` },
  pins:    { name: 'Île aux Pins',    res: 'wood', n: 2, txt: n => `+${n} bois par hiver` },
  ambre:   { name: 'Île d’Ambre',     res: 'gold', n: 1, txt: n => `+${n} or par hiver` },
  guet:    { name: 'Île du Guet',     war: 1, n: 3, txt: n => `+${n} Force à chaque bataille` },
};
export const nbLoot = s => 3 + Math.ceil(s.year / 2);
export const LOYAL = 2, COLONY = 3; // loyauté au départ, prix en bois

export const TRAITS = {
  pecheur:   { m: 'Nourricier', f: 'Nourricière', txt: '+1 nourriture à chaque récolte' },
  bucheron:  { m: 'Bûcheron',   f: 'Bûcheronne',  txt: '+1 bois à chaque coupe' },
  guerrier:  { m: 'Guerrier',   f: 'Guerrière',   txt: '+2 Force' },
  pillard:   { m: 'Pillard',    f: 'Pillarde',    txt: '+2 or à chaque raid' },
  fecond:    { m: 'Fécond',     f: 'Féconde',     txt: 'Au Foyer : des jumeaux' },
  robuste:   { m: 'Robuste',    f: 'Robuste',     txt: 'Vieillit bien : 10 ans de sursis' },
  parleur:   { m: 'Beau parleur', f: 'Belle parleuse', txt: 'Émissaire : +1 entente, et peut répandre une rumeur' },
};

// Ce que le chef accomplit → la Légende qu'il devient.
export const DEEDS = {
  food: { label: 'Récolte', m: 'le Nourricier', f: 'la Nourricière', fx: l => `Chaque hiver, ${2 * l} bouches mangent sans rien coûter` },
  wood: { label: 'Bois',    m: 'le Bâtisseur',  f: 'la Bâtisseuse',  fx: l => `+${l + 1} bois au début de chaque hiver` },
  kin:  { label: 'Famille', m: 'le Patriarche', f: 'la Matriarche',  fx: l => l >= 3 ? `Les enfants naissent adultes, avec +${l - 2} Force` : `Les enfants naissent âgés de ${5 * l} ans` },
  raid: { label: 'Raid',    m: 'le Pilleur',    f: 'la Pilleuse',    fx: l => `+${l} or au début de chaque hiver, +${2 * l} Force en expédition` },
  war:  { label: 'Guerre',  m: 'l’Invincible',  f: 'l’Invincible',   fx: l => `+${2 * l} Force à chaque bataille` },
};

// Un don change une règle du jeu. Il s'éveille avec deux Légendes d'affilée du même haut fait, ou une seule de niveau IV.
export const DONS = {
  food: { name: 'La table ouverte',    txt: 'Dès 5 ans, les enfants peuvent pêcher, cueillir et moissonner' },
  wood: { name: 'Le bois vaut de l’or', txt: 'Chez le marchand, ton bois remplace l’or qui te manque' },
  kin:  { name: 'Les grandes noces',   txt: 'Fonder une famille ne prend plus l’action de personne' },
  raid: { name: 'La part du corbeau',  txt: 'Chaque poste tenu au combat rapporte 2 or' },
  war:  { name: 'Les morts au combat', txt: 'Tes Légendes de guerre défendent tous les postes, pas seulement le mur' },
};
// Serments facultatifs. Tenu : un niveau de Légende en plus. Rompu : un niveau en moins, et tout le monde s'en souvient.
export const OATHS = {
  tribut: { t: () => 'Ne jamais payer tribut', d: 'Vivre une bataille au moins, sans jamais payer l’ennemi', short: 'ne jamais payer tribut', need: s => s.year < 14 },
  arme:   { t: () => 'Mourir les armes à la main', d: 'Tomber au combat, pas dans son lit', short: 'mourir les armes à la main', need: s => s.year < 14 },
  venger: { t: s => `Venger ${s.last.name}`, d: 'Tenir le mur en combattant soi-même', short: 'venger son prédécesseur', need: s => s.slain && s.year < 14 },
  faim:   { t: () => 'Que personne n’ait faim', d: 'Passer trois hivers sans un mort de faim', short: 'que personne n’ait faim', need: () => true },
  lit:    { t: () => 'Peupler le village', d: 'Voir naître trois enfants du clan', short: 'voir naître trois enfants', need: s => s.year < 14 },
  large:  { t: () => 'Rapporter un trésor', d: 'Réussir une expédition jusqu’au bout', short: 'rapporter un trésor', need: s => s.year < 13 },
};
// Le testament : chaque chef mourant peut laisser une loi. Un pouvoir pour toujours, et un interdit pour tous ses héritiers.
export const LAWS = {
  tribut:   { deed: 'war',  t: 'Ne payez jamais',             fx: '+4 Force sur le mur',                        ban: 'Interdit de payer l’ennemi' },
  devant:   { deed: 'war',  t: 'Le chef se bat devant',       fx: 'Le chef a 3 Force de plus',                  ban: 'Un chef adulte doit se battre à chaque bataille' },
  foret:    { deed: 'wood', t: 'La forêt a assez saigné',     fx: '+3 bois au début de chaque hiver',           ban: 'Interdit de couper en Forêt', need: s => count(s, 'foret') },
  coffre:   { deed: 'wood', t: 'L’or qui dort attire la mort', fx: 'Chaque carte du marchand coûte 1 de moins',  ban: 'Interdit de finir un hiver avec plus de 10 or', need: s => !s.destins.includes('or') },
  fjord:    { deed: 'food', t: 'Le fjord est à la mer',       fx: '4 bouches mangent sans rien coûter',         ban: 'Interdit de pêcher dans le Fjord', need: s => count(s, 'fjord') },
  vieux:    { deed: 'food', t: 'Laissez les vieux au chaud',  fx: 'Tout le clan vit 10 ans de plus',            ban: 'Interdit de faire travailler quelqu’un dès 50 ans' },
  sang:     { deed: 'kin',  t: 'Rien que des nôtres',         fx: 'Les enfants naissent plus âgés de 5 ans',    ban: 'Interdit d’engager un mercenaire' },
  aine:     { deed: 'kin',  t: 'L’aîné, toujours l’aîné',     fx: 'Chaque nouveau chef gagne 2 Force',          ban: 'Interdit de couronner quelqu’un d’autre que l’aîné' },
  colonie:  { deed: 'kin',  t: 'Personne ne s’en va',         fx: 'Place pour 4 habitants de plus',             ban: 'Interdit d’envoyer quelqu’un vivre ailleurs' },
  marchand: { deed: 'raid', t: 'On ne supplie pas un marchand', fx: '+3 or au début de chaque hiver',           ban: 'Interdit de changer l’étal' },
  large:    { deed: 'raid', t: 'La mer m’a assez pris',       fx: '+3 nourriture au début de chaque hiver',     ban: 'Interdit de partir en expédition', need: s => s.year < 13 && !s.destins.includes('mer') },
  verite:   { deed: '',     t: 'Dites la vérité, même laide', fx: 'Chaque Légende vraie naît avec 1 niveau de plus', ban: 'Interdit de faire mentir le skald' },
};
export const HOARD = 10;
export const law = (s, k) => (s.laws || []).find(l => l.k === k) || null;
// La loi que ce geste enfreindrait, s'il y en a une.
export function banned(s, what, a, b) {
  if (!s.laws?.length) return null; const p = s.people.find(p => p.id === a);
  switch (what) {
    case 'act': { if (b === 'raid') return law(s, 'large'); const k = s.places.find(c => c.id === b)?.kind; return !k ? null : (k === 'foret' || k === 'fjord') && law(s, k) || (p?.age >= 50 ? law(s, 'vieux') : null); }
    case 'buy': return CARDS[a]?.hire ? law(s, 'sang') : null;
    case 'heir': return p && heirs(s).some(h => h.age > p.age) ? law(s, 'aine') : null;
    case 'end': return s.enemy && adult(chief(s)) && !s.enemy.fighters.includes(s.chief) && law(s, 'devant') || (s.res.gold > HOARD ? law(s, 'coffre') : null);
    default: return law(s, what);
  }
}
function breakLaw(s, ev, l) { // la loi tombe, et la Légende de son auteur avec elle, d'un niveau
  if (!l) return; s.laws = s.laws.filter(q => q !== l); const g = s.legends.find(q => q.pid === l.pid), d = dominant(s); note(s, 'lawko', { law: l.k, name: l.name }); let loss = '';
  if (s.clan === 'chouettes') loss = 'none'; else if (g) { g.lvl--; if (g.lie) g.real = Math.max(0, g.real - 1); loss = g.lvl ? 'level' : 'gone'; if (!g.lvl) s.legends = s.legends.filter(q => q !== g); } else if (d) { s.marks[d] = Math.max(0, s.marks[d] - 2); loss = 'marks'; }
  ev.push({ t: 'lawko', k: l.k, name: l.name, g: l.g, loss, lid: g?.id }); if (loss === 'gone') ev.push({ t: 'crumble', id: g.id, name: g.name, law: 1 });
}
export function chooseLaw(s, k) {
  const ev = []; if (s.phase !== 'testament') return ev; const q = s.last;
  if (s.wills?.includes(k)) { (s.laws ??= []).push({ k, name: q.name, g: q.g, pid: q.pid, y: s.year }); note(s, 'law', { law: k, name: q.name }); ev.push({ t: 'law', k, name: q.name }); }
  s.wills = null; s.phase = 'play'; return resume(s, ev);
}
function wills(s) { const ok = shuffle(s, Object.keys(LAWS).filter(k => !law(s, k) && (!LAWS[k].need || LAWS[k].need(s)))), i = ok.findIndex(k => LAWS[k].deed === s.last.deed); if (i > 0) ok.unshift(...ok.splice(i, 1)); return ok.slice(0, 3); } // la première ressemble à sa vie
// Le clan voisin : son chef vieillit et meurt aussi. De ses humeurs dépend la relation.
export const MOODS = { loyal: { m: 'loyal', f: 'loyale', txt: 'Ses rivaux ne le montent pas contre toi' }, avide: { m: 'avide', f: 'avide', txt: 'Un présent compte double, mais un allié avide peut trahir' }, fier: { m: 'fier', f: 'fière', txt: 'Une offense compte double' } };
// Ce que le chef voisin attend en ce moment : l'obtenir rapporte 1 entente de plus.
export const WANTS = { gift: { ic: 'gold', t: 'Attend un présent' }, war: { ic: 'war', t: 'Cherche un guerrier pour sa guerre' }, foster: { ic: 'kin', t: 'Veut élever un enfant de chez toi' }, wed: { ic: 'heir', t: 'Veut un mariage avec ton sang' }, pact: { ic: 'saga', t: 'Veut voir ton chef en personne' } };
export const RELS = ['Ennemi juré', 'Méfiant', 'Bon voisin', 'Allié', 'Frère de sang'];

export const CARDS = {
  fjord:   { name: 'Fjord',         slots: 2, deed: 'food', txt: 'Pêcher : +3 nourriture' },
  baies:   { name: 'Buissons',      slots: 1, deed: 'food', txt: 'Cueillir : +2 nourriture' },
  foret:   { name: 'Forêt',         slots: 2, deed: 'wood', txt: 'Couper : +2 bois' },
  foyer:   { name: 'Foyer',         slots: 1, deed: 'kin',  txt: 'Un homme et une femme y fondent une famille : +1 enfant' },
  champ:   { name: 'Champ d’orge',  slots: 2, deed: 'food', txt: 'Moissonner : +3 nourriture', cost: { wood: 4 }, w: 3 },
  drakkar: { name: 'Drakkar',       slots: 2, deed: 'raid', txt: 'Raid : +1 or, plus la Force du marin', cost: { wood: 4 }, w: 3 },
  forge:   { name: 'Forge',         slots: 1, deed: 'war',  txt: 'S’armer : +1 Force à vie', cost: { wood: 3, gold: 1 }, w: 3 },
  autel:   { name: 'Autel d’Odin',  slots: 1, deed: 'war',  txt: 'Prier : le prochain ennemi perd 2 Force', cost: { gold: 3 }, w: 2 },
  skald:   { name: 'Skald',         slots: 1, deed: null,   txt: 'Chef seulement : +2 dans son haut fait principal', cost: { gold: 3 }, w: 2, uniq: 1 },
  maison:  { name: 'Maison longue', slots: 0, txt: 'Place pour 3 habitants de plus', cost: { wood: 3 }, w: 0 },
  palissade:{ name: 'Palissade',    slots: 0, txt: '+3 Force en défense', cost: { wood: 4 }, w: 3 },
  fumoir:  { name: 'Fumoir',        slots: 0, txt: '+1 nourriture à chaque récolte', cost: { wood: 5 }, w: 2, uniq: 1 },
  scierie: { name: 'Scierie',       slots: 0, txt: '+1 bois à chaque coupe', cost: { wood: 4 }, w: 2, uniq: 1 },
  guerisseuse:{ name: 'Guérisseuse',slots: 0, txt: 'Tout le clan vit 10 ans de plus', cost: { gold: 4 }, w: 1, uniq: 1 },
  cor:     { name: 'Cor de guerre', slots: 0, txt: 'Le chef agit deux fois par hiver', cost: { gold: 5 }, w: 1, uniq: 1 },
  stele:   { name: 'Pierre runique',slots: 0, txt: 'Les futures Légendes gagnent +1 niveau', cost: { gold: 5 }, w: 1, uniq: 1 },
  moutons: { name: 'Moutons',       slots: 0, txt: 'Chaque hiver : +1 nourriture par bête, et un agneau naît (3 bêtes au plus)', cost: { gold: 4 }, w: 3 },
  ruche:   { name: 'Ruches',        slots: 0, txt: '+1 or au début de chaque hiver', cost: { wood: 4 }, w: 2 },
  marche:  { name: 'Marché',        slots: 1, deed: 'raid', txt: 'Vendre : −2 bois, +4 or', cost: { wood: 3 }, w: 2 },
  moulin:  { name: 'Moulin',        slots: 0, txt: '+2 nourriture à chaque moisson dans un champ', cost: { wood: 4 }, w: 2, uniq: 1 },
  chenil:  { name: 'Chenil',        slots: 0, txt: '+2 Force en bataille et en expédition', cost: { gold: 4 }, w: 2 },
  tumulus: { name: 'Tumulus',       slots: 0, txt: 'Chaque mort du clan rapporte 2 or', cost: { wood: 3 }, w: 1, uniq: 1 },
  nourrice:{ name: 'Nourrice',      slots: 0, txt: 'Les enfants grandissent deux fois plus vite', cost: { gold: 4 }, w: 1, uniq: 1 },
  phare:   { name: 'Phare',         slots: 0, txt: 'Le premier flash-back de chaque expédition est gratuit', cost: { wood: 4 }, w: 1, uniq: 1 },
  coffre:  { name: 'Salle du trésor', slots: 0, txt: 'Chaque hiver : +1 or par tranche de 5 or (4 au plus)', cost: { wood: 5 }, w: 1, uniq: 1 },
  mercenaire:{ name: 'Mercenaire',  hire: 1,  txt: 'Rejoint le clan avec 3 Force', cost: { gold: 3 }, w: 3 },
  provisions:{ name: 'Provisions',  goods: { food: 5 }, txt: '+5 nourriture', cost: { gold: 2 }, w: 2 },
};

// ---------- Le village : ce qu'on y bâtit gagne des niveaux, et le village entier gagne un rang ----------
export const WILD = ['fjord', 'baies', 'foret', 'foyer']; // les terres d'origine, qu'on ne bâtit pas
export const RANKS = [
  { n: 0,  name: 'Hameau',  fx: '' },
  { n: 5,  name: 'Village', ic: 'people', fx: 'Place pour 2 habitants de plus' },
  { n: 10, name: 'Bourg',   ic: 'gold',   fx: '+2 or au début de chaque hiver' },
  { n: 16, name: 'Cité',    ic: 'force',  fx: '+8 Force sur le mur' },
];
export const maxLvl = k => CARDS[k].uniq || CARDS[k].hire || CARDS[k].goods ? 1 : k === 'maison' ? 6 : 3;
export const built = s => s.places.filter(p => !WILD.includes(p.kind)).length;
export const rank = s => RANKS.findLastIndex(r => built(s) >= r.n);

// ---------- Les aléas : certains hivers ne ressemblent pas aux autres ----------
export const ALEAS = {
  harengs: { ic: 'food', at: 'fjord', good: 1, name: 'Un banc de harengs', txt: 'Fjord : +1 nourriture par pêcheur', need: s => count(s, 'fjord') },
  redoux:  { ic: 'food', at: 'baies', good: 1, name: 'Un redoux', txt: 'Buissons : +2 nourriture', need: s => count(s, 'baies') },
  chablis: { ic: 'wood', at: 'foret', good: 1, name: 'Le vent a couché des arbres', txt: 'Forêt : +1 bois par coupe', need: () => true },
  foire:   { ic: 'gold', good: 1, name: 'La grande foire', txt: 'Le marchand et tes chantiers coûtent 1 de moins', need: () => true },
  noces:   { ic: 'kin',  at: 'foyer', good: 1, name: 'La nuit des noces', txt: 'Foyer : une famille de plus peut s’y fonder', need: () => true },
  brume:   { ic: 'war',  good: 1, name: 'Une brume épaisse', txt: 'L’ennemi s’y perd : −3 Force à la prochaine bataille', need: s => s.year < LAST_YEAR && !BATTLES[s.year] },
  comete:  { ic: 'saga', good: 1, name: 'Une comète', txt: 'Tout ce que fait ton chef cet hiver compte double pour sa Légende', need: s => adult(chief(s)) },
  houle:   { ic: 'raid', at: 'fjord', name: 'Une houle énorme', txt: 'Fjord : une place de moins', need: s => count(s, 'fjord') && (TERRES[s.terre].slots?.fjord ?? 2) > 1 },
  loups:   { ic: 'skull', at: 'foret', name: 'Les loups sont dans la forêt', txt: 'Forêt : il faut au moins 2 Force pour y couper du bois', need: s => !count(s, 'chenil') },
  rats:    { ic: 'food', name: 'Les rats sont dans le grenier', txt: 'À la fin de l’hiver, tout ce qui dépasse 6 nourriture sera perdu', need: s => s.res.food > 5 && s.year < 13 },
  froid:   { ic: 'gel',  name: 'Un froid mortel', txt: 'Garde 2 bois à brûler pour la fin de l’hiver. Sinon, le plus vieux mourra', need: s => s.people.length > 4 },
  fievre:  { ic: 'age',  name: 'La fièvre', txt: s => `${s.people.find(p => p.id === s.alea.id)?.name || 'Le plus vieux'} reste au lit tout l’hiver`, need: s => adults(s) > 4 && !BATTLES[s.year] },
};
export const alea = (s, k) => s.alea?.k === k;
export const aleaTxt = s => { const a = ALEAS[s.alea.k]; return typeof a.txt === 'function' ? a.txt(s) : a.txt; };
export const FROID = 2, RATS = 6;

export const EVENTS = {
  etranger: { title: 'Un étranger sur la grève', txt: 'Il a tout perdu, sauf sa bourse. Il demande une place près du feu.',
    a: { t: 'L’accueillir', d: '+1 habitant à nourrir', ok: s => s.people.length < cap(s), why: 'Il n’y a plus de place', run: (s, ev) => { ev.push({ t: 'join', id: addPerson(s, { age: 25 }).id }); } },
    b: { t: 'Le dépouiller', d: '+2 or', run: (s, ev) => gain(s, ev, 'gold', 2) } },
  duel: { title: 'Le holmgang', txt: 'Un champion traite ton chef de lâche devant tout le clan. Il lui faut au moins 3 de Force pour gagner ce duel.',
    a: { t: 'Se battre', d: s => force(s, chief(s)) >= 3 ? 'Victoire sûre : +4 or, +2 Guerre' : 'Défaite sûre : le chef meurt d’une belle mort', ok: s => adult(chief(s)), why: 'Le chef est trop jeune',
      run: (s, ev) => { if (force(s, chief(s)) >= 3) { gain(s, ev, 'gold', 4); mark(s, ev, 'war', 2); } else { mark(s, ev, 'war', 2); chiefDies(s, ev, 'combat'); } } },
    b: { t: 'Payer l’affront', d: '−2 or', ok: s => s.res.gold >= 2, why: 'Pas assez d’or', run: (s, ev) => gain(s, ev, 'gold', -2) },
    c: { t: 'Baisser les yeux', d: 'Le chef perd ses hauts faits', run: s => { for (const k in s.marks) s.marks[k] = 0; } } },
  naufrage: { title: 'Une épave s’échoue', txt: 'La marée monte. Vous n’aurez le temps de sauver qu’une chose.',
    a: { t: 'La coque', d: '+4 bois', run: (s, ev) => gain(s, ev, 'wood', 4) },
    b: { t: 'Les barriques', d: '+4 nourriture', run: (s, ev) => gain(s, ev, 'food', 4) } },
  moine: { title: 'Le moine captif', txt: 'Il sait écrire. Il pourrait raconter la vie de ton chef, ou rapporter une rançon.',
    a: { t: 'Le faire écrire', d: '+2 dans le haut fait principal', run: (s, ev) => mark(s, ev, dominant(s) || 'food', 2) },
    b: { t: 'Le rançonner', d: '+3 or', run: (s, ev) => gain(s, ev, 'gold', 3) } },
  froid: { title: 'Le fjord gèle', txt: 'Jamais on n’a vu un froid pareil. Les bêtes tombent les unes après les autres.',
    a: { t: 'Brûler les réserves', d: '−3 bois', ok: s => s.res.wood >= 3, why: 'Pas assez de bois', run: (s, ev) => gain(s, ev, 'wood', -3) },
    b: { t: 'Manger davantage', d: '−3 nourriture', run: (s, ev) => gain(s, ev, 'food', -3) } },
  adoption: { title: 'Le serment du sang', txt: 'Un habitant loyal veut entrer dans la famille du chef et pouvoir, un jour, lui succéder.',
    need: s => s.people.some(p => !p.blood),
    a: { t: 'L’adopter', d: s => { const p = bestOutsider(s); return `${p.name} devient héritier possible (−1 or)`; }, ok: s => s.res.gold >= 1, why: 'Pas assez d’or', run: (s, ev) => { const p = bestOutsider(s); p.blood = true; book(s, p); gain(s, ev, 'gold', -1); ev.push({ t: 'blood', id: p.id }); } },
    b: { t: 'Garder le sang pur', d: '+1 Famille au chef', run: (s, ev) => mark(s, ev, 'kin', 1) } },
  espion: { title: 'L’espion', txt: 'Un marchand propose d’empoisonner les vivres de vos ennemis. Discrètement.',
    a: { t: 'Le payer', d: 'Prochain ennemi : −4 Force (−2 or)', ok: s => s.res.gold >= 2, why: 'Pas assez d’or', run: (s, ev) => { gain(s, ev, 'gold', -2); s.weaken += 4; } },
    b: { t: 'Le vendre aux autres', d: '+3 or, prochain ennemi : +2 Force', run: (s, ev) => { gain(s, ev, 'gold', 3); s.weaken -= 2; } } },
  berger: { title: 'Un berger sans troupeau', txt: 'Ses bêtes sont saines, mais il n’a plus de quoi passer l’hiver.',
    a: { t: 'Acheter ses bêtes', d: 'Gagner une carte Moutons (−3 or)', ok: s => s.res.gold >= 3, why: 'Pas assez d’or', run: (s, ev) => { gain(s, ev, 'gold', -3); obtain(s, ev, 'moutons'); } },
    b: { t: 'En faire un festin', d: '+4 nourriture', run: (s, ev) => gain(s, ev, 'food', 4) } },
  jumeaux: { title: 'Deux berceaux', txt: 'Une femme du clan vient d’accoucher. La sage-femme en annonce un second.',
    need: s => s.people.length < cap(s),
    a: { t: 'Les garder tous les deux', d: s => `+${Math.min(2, cap(s) - s.people.length)} enfant${cap(s) - s.people.length > 1 ? 's' : ''} du clan`, run: (s, ev) => { for (let i = Math.min(2, cap(s) - s.people.length); i--;) ev.push({ t: 'join', id: addPerson(s, { age: 0, acts: 0 }).id }); } },
    b: { t: 'En confier un au jarl voisin', d: '+1 enfant, prochain ennemi : −3 Force', run: (s, ev) => { ev.push({ t: 'join', id: addPerson(s, { age: 0, acts: 0 }).id }); s.weaken += 3; } } },
  tempete: { title: 'La tempête du siècle', txt: 'Le toit de la réserve s’envole. Il faut choisir ce qu’on met à l’abri.',
    a: { t: 'Sauver les vivres', d: s => `−${Math.ceil(s.res.wood / 2)} bois`, run: (s, ev) => gain(s, ev, 'wood', -Math.ceil(s.res.wood / 2)) },
    b: { t: 'Sauver le bois', d: s => `−${Math.ceil(s.res.food / 3)} nourriture`, run: (s, ev) => gain(s, ev, 'food', -Math.ceil(s.res.food / 3)) } },
  forgeron: { title: 'L’épée sans nom', txt: 'Un forgeron aveugle tend une lame au chef. Il ne demande qu’une promesse.',
    a: { t: 'Prendre l’épée', d: 'Le chef gagne +2 Force, mais vieillit de 5 ans', run: (s, ev) => { const c = chief(s); c.force += 2; c.age += 5; ev.push({ t: 'force', id: c.id }); } },
    b: { t: 'La faire fondre', d: '+3 or', run: (s, ev) => gain(s, ev, 'gold', 3) } },
  carte: { title: 'La carte du moine', txt: 'Un parchemin mouillé montre des côtes que personne ne connaît ici.',
    a: { t: 'L’étudier avec le chef', d: '+2 Raid au chef', run: (s, ev) => mark(s, ev, 'raid', 2) },
    b: { t: 'La vendre', d: '+3 or', run: (s, ev) => gain(s, ev, 'gold', 3) } },
  colon: { title: 'Une famille de colons', txt: 'Ils ont une hache, deux bras et trop de bagages.',
    need: s => s.people.length < cap(s),
    a: { t: 'Leur donner une place', d: '+1 habitant, +2 bois', run: (s, ev) => { ev.push({ t: 'join', id: addPerson(s, { age: 30, trait: 'bucheron' }).id }); gain(s, ev, 'wood', 2); } },
    b: { t: 'Échanger et repartir', d: '+2 nourriture, +1 or', run: (s, ev) => { gain(s, ev, 'food', 2); gain(s, ev, 'gold', 1); } } },
  loups: { title: 'Les loups rôdent', txt: 'Ils tournent autour des réserves. Le chef peut les chasser lui-même.',
    a: { t: 'Le chef part en chasse', d: '+3 nourriture, +1 Guerre, mais il n’agira plus cet hiver', ok: s => adult(chief(s)), why: 'Le chef est trop jeune', run: (s, ev) => { gain(s, ev, 'food', 3); mark(s, ev, 'war', 1); chief(s).acts = 0; } },
    b: { t: 'Fermer les portes', d: '−2 nourriture', run: (s, ev) => gain(s, ev, 'food', -2) } },
};

// Rencontres déclenchées par tes propres choix, jamais tirées au sort.
Object.assign(EVENTS, {
  temoin: { x: 1, title: s => `${leak(s).who.name} a trop bu`, txt: s => { const { l, who } = leak(s); return `${who.g === 'f' ? 'Elle' : 'Il'} connaît la vérité sur ${l.name}. Demain, tout le village saura que ta Légende est un mensonge.`; },
    a: { t: 'Acheter son silence', d: s => `−${hush(s)} or. ${leak(s).who.g === 'f' ? 'Elle' : 'Il'} pourrait recommencer, et plus cher`, ok: s => s.res.gold >= hush(s), why: 'Pas assez d’or', run: (s, ev) => { const { l } = leak(s); gain(s, ev, 'gold', -hush(s)); l.paid = (l.paid || 0) + 1; } },
    b: { t: 'Le silence éternel', d: s => `${leak(s).who.name} disparaît, le mensonge devient vérité. Le chef perd 2 hauts faits`, run: (s, ev) => { const { who } = leak(s), d = dominant(s); note(s, 'silence', { name: who.name, of: leak(s).l.name }); die(s, ev, who, 'secret'); if (d) s.marks[d] = Math.max(0, s.marks[d] - 2); } },
    c: { t: 'Laisser dire', d: s => `La Légende de ${leak(s).l.name} s’effondre`, run: (s, ev) => { const { l, who } = leak(s); s.legends = s.legends.filter(k => k !== l); note(s, 'crumble', { name: l.name, who: who.name }); ev.push({ t: 'crumble', id: l.id, name: l.name }); } } },
  frere: { x: 1, title: s => `${jilted(s).name} jette sa coupe`, txt: s => { const p = jilted(s); return `${p.g === 'f' ? 'Elle était l’aînée' : 'Il était l’aîné'}. Tu as choisi ${chief(s).name}. Tout le monde attend de voir ce que tu vas faire.`; },
    a: { t: 'Partager l’héritage', d: s => `−3 or, ${jilted(s).name} reste au clan`, ok: s => s.res.gold >= 3, why: 'Pas assez d’or', run: (s, ev) => gain(s, ev, 'gold', -3) },
    b: { law: 'colonie', t: 'Lui confier une île', d: s => `−${COLONY} bois, ${jilted(s).name} fonde une colonie`, ok: s => s.res.wood >= COLONY && freeIsles(s).length > 0, why: s => freeIsles(s).length ? `Il faut ${COLONY} bois` : 'Plus d’île libre', run: (s, ev) => colony(s, ev, freeIsles(s)[0], jilted(s)) },
    c: { t: 'Le laisser partir', d: s => `${jilted(s).name} s’en va${follower(s) ? ' avec ' + follower(s).name : ''}, et reviendra en ennemi`, run: (s, ev) => exile(s, ev, jilted(s)) } },
});

export const nb = s => s.nbs[s.nbi || 0], clanOf = b => 'le ' + CLANS[b.clan].name;
const dear = (s, up) => [...s.nbs].filter(b => up ? b.rel < 4 : b.rel > 0).sort((a, b) => b.rel - a.rel)[0] || s.nbs[0]; // le clan le plus proche de nous
export const pledge = s => pledgeOf(s);
// Le voisin se manifeste : jamais plus d'une rencontre par hiver, à la place d'une autre.
const nbHe = s => nb(s).g === 'f' ? 'Elle' : 'Il', pledgeOf = s => heirs(s).filter(p => !adult(p) && heirs(s).length > 1).sort((a, b) => b.age - a.age)[0] || null;
Object.assign(EVENTS, {
  nbmort: { x: 1, title: s => `${nb(s).old} est mort${nb(s).oldG === 'f' ? 'e' : ''}`, txt: s => `Le ${CLANS[nb(s).clan].name} suit maintenant ${nb(s).name}, ${nb(s).age} ans, d’humeur ${MOODS[nb(s).mood].f}. Les vieilles alliances ne tiennent qu’à un geste.`,
    a: { t: 'Offrir une épée', d: '−2 or, l’entente monte de 1', ok: s => s.res.gold >= 2, why: 'Pas assez d’or', run: (s, ev) => { gain(s, ev, 'gold', -2); relate(s, ev, 1); } },
    b: { t: 'Profiter du deuil', d: s => `+${nbLoot(s)} or, et ${nb(s).name} devient ton ennemi${nb(s).g === 'f' ? 'e' : ''}`, run: (s, ev) => { gain(s, ev, 'gold', nbLoot(s)); relate(s, ev, -9); } },
    c: { t: 'Ne rien faire', d: 'L’entente ne change pas', run: () => {} } },
  nbnoces: { x: 1, need: s => nb(s).rel >= 2 && s.people.length < cap(s), title: 'Une demande en mariage', txt: s => `${nb(s).name} propose de marier quelqu’un de son sang chez toi. Une bouche de plus, mais un clan de moins à craindre.`,
    a: { t: 'Célébrer les noces', d: '−2 nourriture, +1 adulte de 2 Force, l’entente monte de 1', ok: s => s.res.food >= 2, why: 'Pas assez de nourriture', run: (s, ev) => { gain(s, ev, 'food', -2); ev.push({ t: 'join', id: addPerson(s, { age: 20, force: 2, trait: CLANS[nb(s).clan].trait }).id }); relate(s, ev, 1); } },
    b: { t: 'Refuser', d: 'L’entente baisse de 1', run: (s, ev) => relate(s, ev, -1) } },
  nbotage: { x: 1, need: s => nb(s).rel < 4 && !nb(s).host && pledgeOf(s), title: s => `${nb(s).name} veut une garantie`, txt: s => `« Confie-moi ${pledgeOf(s).name}. Je l’élèverai comme mon enfant, et personne n’osera se trahir. »`,
    a: { law: 'colonie', t: s => `Confier ${pledgeOf(s).name}`, d: 'L’entente monte de 2. Rentre dans 2 hivers avec 2 Force de plus, si la paix tient', run: (s, ev) => { const p = pledgeOf(s); breakLaw(s, ev, banned(s, 'colonie')); lend(s, ev, p, nb(s)); relate(s, ev, 2); } },
    b: { t: 'Refuser', d: 'L’entente baisse de 1', run: (s, ev) => relate(s, ev, -1) } },
  nbdisette: { x: 1, need: s => nb(s).rel < 4, title: s => `La faim chez le ${CLANS[nb(s).clan].name}`, txt: s => `Le ${CLANS[nb(s).clan].name} a perdu sa récolte. ${nb(s).name} est venu${nb(s).g === 'f' ? 'e' : ''} en personne, sans armes. ${nbHe(s)} n’oubliera pas ta réponse.`,
    a: { t: 'Partager', d: '−3 nourriture, l’entente monte de 1', ok: s => s.res.food >= 3, why: 'Pas assez de nourriture', run: (s, ev) => { gain(s, ev, 'food', -3); relate(s, ev, 1); } },
    b: { t: 'Leur vendre cher', d: '−3 nourriture, +3 or', ok: s => s.res.food >= 3, why: 'Pas assez de nourriture', run: (s, ev) => { gain(s, ev, 'food', -3); gain(s, ev, 'gold', 3); } },
    c: { t: 'Fermer la porte', d: 'L’entente baisse de 1', run: (s, ev) => relate(s, ev, -1) } },
  nbtrahi: { x: 1, title: s => `${nb(s).name} reçoit des étrangers`, txt: s => `Tes ennemis ont offert de l’or à ton allié${nb(s).g === 'f' ? 'e' : ''}. ${nbHe(s)} n’a pas encore répondu.`,
    a: { t: 'Payer davantage', d: '−3 or, l’alliance tient', ok: s => s.res.gold >= 3, why: 'Pas assez d’or', run: (s, ev) => gain(s, ev, 'gold', -3) },
    b: { t: 'Le confondre devant tous', d: s => force(s, chief(s)) >= 4 ? 'Ton chef est craint : l’entente baisse de 1' : 'Il faut un chef de 4 Force', ok: s => force(s, chief(s)) >= 4, why: 'Ton chef n’impressionne personne', run: (s, ev) => relate(s, ev, -1) },
    c: { t: 'Lui faire confiance', d: s => `${nbHe(s)} te trahit : ses guerriers rejoignent l’ennemi`, run: (s, ev) => { note(s, 'trahi', { nb: nb(s).name }); relate(s, ev, -9); } } },
});

// ---------- Le passé revient : chaque rencontre naît d'un fait de cette saga, une seule fois ----------
const hit = (s, k, f = () => true) => s.log.findLast(o => o.k === k && o.y < s.year && f(o)) || null, room = s => s.people.length < cap(s), agr = g => g === 'f' ? 'e' : '', Pro = g => g === 'f' ? 'Elle' : 'Il';
const deOf = n => (/^[AEIOUYÉaeiouyé]/.test(n) ? 'd’' : 'de ') + n, byPid = (s, id) => s.legends.find(l => l.pid === id);
const kinOf = s => s.nbs[EVENTS.p_noces.past(s)?.c || 0];
const join = (s, ev, o) => { const p = addPerson(s, o); ev.push({ t: 'join', id: p.id }); return p; };
Object.assign(EVENTS, {
  p_chant: { past: s => hit(s, 'dead', o => o.lvl > 0 && !o.lie && byPid(s, o.id)), title: s => `On chante ${EVENTS.p_chant.past(s).name} au loin`, txt: s => { const o = EVENTS.p_chant.past(s); return `Un skald de passage connaît déjà ses exploits. Il ne sait pas qu’il est assis à la table ${deOf(o.name)}.`; },
    a: { t: 'Lui offrir de quoi l’écrire', d: s => `−3 or, la Légende ${deOf(EVENTS.p_chant.past(s).name)} gagne 1 niveau`, ok: s => s.res.gold >= 3, why: 'Pas assez d’or', run: (s, ev) => { gain(s, ev, 'gold', -3); lift(s, ev, byPid(s, EVENTS.p_chant.past(s).id), 1); } },
    b: { t: 'Écouter, et faire pareil', d: s => `+2 ${DEEDS[EVENTS.p_chant.past(s).deed].label} au chef`, run: (s, ev) => mark(s, ev, EVENTS.p_chant.past(s).deed, 2) } },
  p_aveu: { past: s => s.clan !== 'serpents' && hit(s, 'dead', o => o.lie && byPid(s, o.id)?.lie), title: 'Celui qui y était', txt: s => { const o = EVENTS.p_aveu.past(s); return `Un vieux marin a connu ${o.name}. Il écoute la Légende jusqu’au bout, puis te regarde longtemps. Il n’a encore rien dit.`; },
    a: { t: 'Avouer devant tous', d: s => { const l = byPid(s, EVENTS.p_aveu.past(s).id); return `${l.real ? `La Légende tombe au niveau ${l.real}, mais plus personne ne peut la briser` : 'La Légende disparaît'}. L’entente avec ${clanOf(dear(s, 1))} monte de 1`; }, run: (s, ev) => { const o = EVENTS.p_aveu.past(s), l = byPid(s, o.id), who = o.lie; note(s, 'aveu', { name: l.name }); delete l.lie; delete o.lie; if (l.real) l.lvl = l.real; else { s.legends = s.legends.filter(q => q !== l); ev.push({ t: 'crumble', id: l.id, name: l.name }); } relate(s, ev, 1, dear(s, 1)); } },
    b: { t: 'Remplir sa bourse', d: '−3 or, il reprend la mer', ok: s => s.res.gold >= 3, why: 'Pas assez d’or', run: (s, ev) => gain(s, ev, 'gold', -3) },
    c: { t: 'Le mettre dehors', d: s => `Il parlera ailleurs : l’entente avec ${clanOf(dear(s))} baisse de 1`, run: (s, ev) => relate(s, ev, -1, dear(s)) } },
  p_rompu: { past: s => hit(s, 'dead', o => o.kept < 0 && byPid(s, o.id)), title: s => `La parole ${deOf(EVENTS.p_rompu.past(s).name)}`, txt: s => { const o = EVENTS.p_rompu.past(s); return `${Pro(o.g)} avait juré, et ${Pro(o.g).toLowerCase()} n’a pas tenu. Un homme refuse de boire à ta table à cause de ça.`; },
    a: { t: 'Tenir parole à sa place', d: '−3 or, sa Légende regagne 1 niveau', ok: s => s.res.gold >= 3, why: 'Pas assez d’or', run: (s, ev) => { const o = EVENTS.p_rompu.past(s); gain(s, ev, 'gold', -3); lift(s, ev, byPid(s, o.id), 1); note(s, 'repare', { name: o.name }); } },
    b: { t: 'Lui casser la mâchoire', d: s => `+2 Guerre au chef, l’entente avec ${clanOf(dear(s))} baisse de 1`, run: (s, ev) => { mark(s, ev, 'war', 2); relate(s, ev, -1, dear(s)); } } },
  p_tenu: { past: s => hit(s, 'dead', o => o.kept > 0), title: 'Ils sont venus à pied', txt: s => `On leur a dit qu’ici, on tenait ses serments. Ils parlent ${deOf(EVENTS.p_tenu.past(s).name)} comme s’ils l’avaient connu${agr(EVENTS.p_tenu.past(s).g)}.`,
    a: { t: 'Leur ouvrir la porte', d: '+1 guerrier à nourrir', ok: room, why: 'Il n’y a plus de place', run: (s, ev) => { join(s, ev, { age: 25, trait: 'guerrier' }); } },
    b: { t: 'Accepter leurs présents', d: '+3 or', run: (s, ev) => gain(s, ev, 'gold', 3) } },
  p_noces: { past: s => hit(s, 'noces', o => s.nbs[o.c || 0].rel > 0), title: s => `L’enfant ${deOf(EVENTS.p_noces.past(s).name)}`, txt: s => `Un enfant débarque seul, avec les yeux ${deOf(EVENTS.p_noces.past(s).name)}. Il dit qu’il a deux clans et qu’il veut connaître le second.`,
    a: { t: 'Lui faire une place', d: '+1 enfant fort de 2', ok: room, why: 'Il n’y a plus de place', run: (s, ev) => { const p = join(s, ev, { age: 10, force: 2, acts: 0 }); note(s, 'neveu', { name: p.name, of: EVENTS.p_noces.past(s).name }); } },
    b: { t: 'Le ramener avec des cadeaux', d: s => `−2 nourriture, l’entente avec ${clanOf(kinOf(s))} monte de 1`, ok: s => s.res.food >= 2, why: 'Pas assez de nourriture', run: (s, ev) => { gain(s, ev, 'food', -2); relate(s, ev, 1, kinOf(s)); } },
    c: { t: 'Lui montrer le bateau du retour', d: s => `L’entente avec ${clanOf(kinOf(s))} baisse de 1`, run: (s, ev) => relate(s, ev, -1, kinOf(s)) } },
  p_cendres: { past: s => hit(s, 'burn'), title: 'Sous la cendre', txt: s => `Les poutres sont noires, mais les fondations tiennent. C’était ici : ${CARDS[EVENTS.p_cendres.past(s).kind].name}.`,
    a: { t: 'Rebâtir', d: s => `−2 bois, tu récupères la carte ${CARDS[EVENTS.p_cendres.past(s).kind].name}`, ok: s => s.res.wood >= 2, why: 'Pas assez de bois', run: (s, ev) => { const k = EVENTS.p_cendres.past(s).kind; gain(s, ev, 'wood', -2); obtain(s, ev, k); note(s, 'rebati', { kind: k }); } },
    b: { t: 'Récupérer les clous', d: '+2 bois, +2 or', run: (s, ev) => { gain(s, ev, 'wood', 2); gain(s, ev, 'gold', 2); } } },
  p_vaincu: { past: s => hit(s, 'win'), title: 'Le prisonnier parle', txt: s => `On l’a trouvé vivant sous le mur, après ${EVENTS.p_vaincu.past(s).foe}. Il a eu le temps d’apprendre ta langue.`,
    a: { t: 'Lui rendre ses armes', d: '+1 habitant de 2 Force', ok: room, why: 'Il n’y a plus de place', run: (s, ev) => { join(s, ev, { age: 25, force: 2 }); } },
    b: { t: 'Le faire parler', d: 'Prochain ennemi : −3 Force', run: s => { s.weaken += 3; } },
    c: { t: 'Le rendre aux siens', d: '+3 or', run: (s, ev) => gain(s, ev, 'gold', 3) } },
  p_morts: { past: s => hit(s, 'lost'), title: 'Le mur a gardé les traces', txt: s => `Depuis ${EVENTS.p_morts.past(s).foe}, personne n’a voulu laver le bois. Un enfant demande à qui sont ces noms gravés.`,
    a: { t: 'Tout lui raconter', d: '+2 Famille au chef', run: (s, ev) => mark(s, ev, 'kin', 2) },
    b: { t: 'Lui apprendre à frapper', d: '+2 Guerre au chef', run: (s, ev) => mark(s, ev, 'war', 2) },
    c: { t: 'Changer les planches', d: '−2 bois, prochain ennemi : −3 Force', ok: s => s.res.wood >= 2, why: 'Pas assez de bois', run: (s, ev) => { gain(s, ev, 'wood', -2); s.weaken += 3; } } },
  p_faim: { past: s => hit(s, 'faim'), title: 'Le grenier de trop', txt: 'Depuis la famine, chacun cache un peu de grain sous son lit. Ça pourrit, et ça attire les rats.',
    a: { t: 'Tout remettre en commun', d: '+4 nourriture', run: (s, ev) => gain(s, ev, 'food', 4) },
    b: { t: 'Promettre que ça n’arrivera plus', d: '+2 Récolte au chef', run: (s, ev) => mark(s, ev, 'food', 2) } },
  p_tribut: { past: s => hit(s, 'tribute'), title: 'On te sait généreux', txt: 'Le bruit a couru que tu payais. Trois barques de crève-la-faim attendent sur la grève, la main sur la hache.',
    a: { law: 'tribut', t: 'Payer encore', d: '−2 or', ok: s => s.res.gold >= 2, why: 'Pas assez d’or', run: (s, ev) => { gain(s, ev, 'gold', -2); breakLaw(s, ev, banned(s, 'tribut')); } },
    b: { t: 'Envoyer le chef seul', d: s => force(s, chief(s)) >= 4 ? 'Ils détalent : +3 Guerre' : 'Il faut un chef de 4 Force', ok: s => force(s, chief(s)) >= 4, why: 'Ton chef ne leur fait pas peur', run: (s, ev) => mark(s, ev, 'war', 3) },
    c: { t: 'Les renvoyer', d: 'Prochain ennemi : +2 Force', run: s => { s.weaken -= 2; } } },
  p_exil: { past: s => s.bro && hit(s, 'exile'), title: s => `La voile ${deOf(s.bro.name)}`, txt: s => `Le bateau reste au large. ${Pro(s.bro.g)} a envoyé quelqu’un, sans arme, avec une seule question : « Est-ce qu’on me regrette ? »`,
    a: { t: 'Répondre oui', d: s => `−2 or, ${s.bro.name} attaquera avec ${Math.min(3, s.bro.f)} Force de moins`, ok: s => s.res.gold >= 2, why: 'Pas assez d’or', run: (s, ev) => { gain(s, ev, 'gold', -2); s.bro.f = Math.max(0, s.bro.f - 3); } },
    b: { t: 'Répondre non', d: '+2 Guerre au chef', run: (s, ev) => mark(s, ev, 'war', 2) } },
  p_tresor: { past: s => hit(s, 'treasure'), title: 'La pièce qui ne va nulle part', txt: s => `Au fond du coffre rapporté de là-bas (${EVENTS.p_tresor.past(s).name}), il y a un objet que personne ne sait nommer.`,
    a: { t: 'Le fondre', d: '+3 or', run: (s, ev) => gain(s, ev, 'gold', 3) },
    b: { t: s => `L’offrir au ${CLANS[dear(s, 1).clan].name}`, d: 'L’entente monte de 1', ok: s => dear(s, 1).rel < 4, why: 'Vous êtes déjà comme des frères', run: (s, ev) => relate(s, ev, 1, dear(s, 1)) },
    c: { t: 'Chercher d’où il vient', d: '+2 Raid au chef', run: (s, ev) => mark(s, ev, 'raid', 2) } },
  p_ile: { past: s => Object.values(s.isles).some(c => c.loy > 0) && hit(s, 'colony', o => s.isles[o.isle]?.loy > 0 && s.isles[o.isle].name === o.name), title: s => `Des nouvelles ${deOf(EVENTS.p_ile.past(s).name)}`, txt: 'Là-bas, on a un toit, un quai, et trop de poisson. On demande si tu te souviens encore d’eux.',
    a: { t: 'Y aller en personne', d: '+4 nourriture, +1 Famille au chef, mais il n’agira plus cet hiver', ok: s => adult(chief(s)), why: 'Le chef est trop jeune', run: (s, ev) => { const c = s.isles[EVENTS.p_ile.past(s).isle]; gain(s, ev, 'food', 4); mark(s, ev, 'kin', 1); c.loy = LOYAL; chief(s).acts = 0; } },
    b: { t: 'Réclamer leur part', d: '+4 or, leur loyauté baisse de 1', run: (s, ev) => { const k = EVENTS.p_ile.past(s).isle; gain(s, ev, 'gold', 4); if (--s.isles[k].loy === 0) ev.push({ t: 'rebel', k, name: s.isles[k].name }); } } },
});
function lift(s, ev, l, n) { const d = l.deed, had = don(s, d); l.lvl += n; if (!had && don(s, d)) { ev.push({ t: 'don', deed: d }); note(s, 'don', { deed: d }); } }

// ---------- Et quelques rencontres de plus ----------
const kid = s => s.people.filter(p => !adult(p) && p.age > 0).sort((a, b) => b.blood - a.blood || b.age - a.age)[0], elder = s => s.people.filter(p => p.age >= 45 && p.id !== s.chief && (!p.blood || heirs(s).length > 1)).sort((a, b) => b.age - a.age)[0], pupil = s => s.people.filter(p => adult(p) && p.age < 40 && p.trait !== 'guerrier' && p.id !== s.chief).sort((a, b) => a.age - b.age)[0];
Object.assign(EVENTS, {
  baleine: { title: 'La baleine', txt: 'Elle s’est échouée dans la nuit. Il y en a pour tout le monde, à condition de faire vite.',
    a: { t: 'La viande', d: '+5 nourriture', run: (s, ev) => gain(s, ev, 'food', 5) },
    b: { t: 'L’huile et les os', d: '+3 or, +1 bois', run: (s, ev) => { gain(s, ev, 'gold', 3); gain(s, ev, 'wood', 1); } } },
  aurore: { need: kid, title: 'Le ciel brûle en vert', txt: s => `${kid(s).name}, ${kid(s).age} ans, est dehors, pieds nus dans la neige, et refuse de rentrer.`,
    a: { t: 'Rester dehors ensemble', d: s => `${kid(s).name} grandit de 5 ans en une nuit`, run: (s, ev) => { const p = kid(s); p.age += 5; if (adult(p)) p.acts = 1; ev.push({ t: 'force', id: p.id, txt: '+5 ans' }); } },
    b: { t: 'Y lire un présage', d: 'Prochain ennemi : −2 Force', run: s => { s.weaken += 2; } } },
  derniere: { need: elder, title: s => `${elder(s).name} a mis son plus beau manteau`, txt: s => `À ${elder(s).age} ans, ${Pro(elder(s).g).toLowerCase()} demande une barque, une hache, et qu’on ne vienne pas ${elder(s).g === 'f' ? 'la' : 'le'} chercher.`,
    a: { t: 'Pousser la barque', d: s => `${elder(s).name} part. +2 Famille au chef, +2 nourriture`, run: (s, ev) => { const p = elder(s); note(s, 'barque', { name: p.name }); ev.push({ t: 'nbgo', id: p.id, name: p.name, sea: 1 }); leave(s, ev, p); mark(s, ev, 'kin', 2); gain(s, ev, 'food', 2); } },
    b: { t: 'Lui demander une dernière leçon', d: s => { const p = pupil(s); return p ? `${p.name} gagne 1 Force` : 'Personne à qui l’enseigner'; }, ok: pupil, why: 'Personne à qui l’enseigner', run: (s, ev) => { const p = pupil(s); p.force++; ev.push({ t: 'force', id: p.id }); } } },
  songe: { need: s => chief(s).age >= 40, title: 'La voyante', txt: s => `Elle prend la main ${deOf(chief(s).name)}, et la lâche aussitôt. « Je peux te cacher de la mort. Pas longtemps. »`,
    a: { t: 'Se cacher', d: 'Le chef rajeunit de 5 ans, mais perd 2 hauts faits', ok: s => dominant(s), why: 'Le chef n’a rien accompli à lui donner', run: (s, ev) => { const c = chief(s), d = dominant(s); c.age -= 5; s.marks[d] = Math.max(0, s.marks[d] - 2); ev.push({ t: 'force', id: c.id, txt: '−5 ans' }); } },
    b: { t: 'Lui rire au nez', d: '+2 Guerre au chef', run: (s, ev) => mark(s, ev, 'war', 2) } },
  maitre: { need: pupil, title: 'Le maître d’armes', txt: s => `Il a trois doigts et aucune patience. ${pupil(s).name} n’arrête pas de lui poser des questions.`,
    a: { t: 'Payer les leçons', d: s => `−3 or, ${pupil(s).name} devient ${TRAITS.guerrier[pupil(s).g].toLowerCase()} (+2 Force)`, ok: s => s.res.gold >= 3, why: 'Pas assez d’or', run: (s, ev) => { const p = pupil(s); gain(s, ev, 'gold', -3); p.trait = 'guerrier'; ev.push({ t: 'force', id: p.id, txt: '+2 Force' }); } },
    b: { t: 'L’envoyer sur le mur', d: 'Prochain ennemi : −2 Force', run: s => { s.weaken += 2; } } },
  havre: { title: 'Un navire sans pavillon', txt: 'La coque est ouverte sur trois mètres. L’équipage est poli, bien habillé, et ne veut pas dire d’où il vient.',
    a: { t: 'Vendre du bois', d: '−3 bois, +5 or', ok: s => s.res.wood >= 3, why: 'Pas assez de bois', run: (s, ev) => { gain(s, ev, 'wood', -3); gain(s, ev, 'gold', 5); } },
    b: { t: 'Taxer le mouillage', d: '+2 or', run: (s, ev) => gain(s, ev, 'gold', 2) } },
  thing: { title: 'Le procès de la vache', txt: 'Deux familles se disputent une bête depuis trois hivers. La vache, elle, s’en moque. Tout le monde attend ton jugement.',
    a: { t: 'Partager la vache', d: '+3 nourriture', run: (s, ev) => gain(s, ev, 'food', 3) },
    b: { t: 'Marier les deux familles', d: '+2 Famille au chef', run: (s, ev) => mark(s, ev, 'kin', 2) },
    c: { t: 'Confisquer la vache', d: '+2 or', run: (s, ev) => gain(s, ev, 'gold', 2) } },
});

// ---------- Le lien avec l'autre jeu : une couverture à rayures, puis un chien qui part vers le sud. On ne l'explique jamais. ----------
Object.assign(EVENTS, {
  tisse: { x: 1, title: 'La vieille tisse encore', txt: 'Une longue couverture à rayures. Quand on lui demande pour qui, elle répond : « Pour la route. » Personne ne part, cet hiver.',
    a: { t: 'La laisser finir', d: '+3 Famille au chef', run: (s, ev) => { mark(s, ev, 'kin', 3); note(s, 'tisse', { don: 1 }); } },
    b: { t: 'Vendre la couverture', d: '+3 or', run: (s, ev) => { gain(s, ev, 'gold', 3); note(s, 'tisse', { don: 0 }); } } },
  p_chien: { past: s => hit(s, 'tisse'), title: 'Un chien devant la porte', txt: s => EVENTS.p_chien.past(s).don ? 'Il n’est à personne. Il ne demande rien. La vieille coupe un bout de sa couverture, et le lui noue autour du cou.' : 'Il n’est à personne. Il ne demande rien. Il porte au cou un bout de couverture à rayures : celle que tu as vendue.',
    a: { t: 'Partager le repas', d: 'Il veille toute la nuit. −1 nourriture, +2 Famille au chef, prochain ennemi : −3 Force', ok: s => s.res.food >= 1, why: 'Pas assez de nourriture', run: (s, ev) => { gain(s, ev, 'food', -1); mark(s, ev, 'kin', 2); s.weaken += 3; note(s, 'chien'); ev.push({ t: 'chien' }); } },
    b: { t: 'Fermer la porte', d: 'Il attend le matin dans la neige. Prochain ennemi : −1 Force', run: (s, ev) => { s.weaken += 1; note(s, 'chien'); ev.push({ t: 'chien' }); } } },
});

const NAMES = {
  m: ['Ragnar', 'Bjorn', 'Leif', 'Ivar', 'Sven', 'Harald', 'Erik', 'Ulf', 'Halfdan', 'Knut', 'Orm', 'Torsten', 'Gunnar', 'Rollo', 'Floki', 'Hakon', 'Sigurd', 'Egil', 'Arne', 'Kari'],
  f: ['Lagertha', 'Astrid', 'Freydis', 'Sigrid', 'Helga', 'Ingrid', 'Gudrun', 'Thyra', 'Ylva', 'Runa', 'Solveig', 'Brynja', 'Hilda', 'Aslaug', 'Torvi', 'Signe', 'Dagny', 'Eir', 'Liv', 'Alva'],
};

// ---------- Hasard reproductible ----------
export function rnd(s) {
  s.rng = (s.rng + 0x6D2B79F5) | 0;
  let t = Math.imul(s.rng ^ (s.rng >>> 15), 1 | s.rng);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const pick = (s, a) => a[Math.floor(rnd(s) * a.length)];

// ---------- Lectures ----------
export const chief = s => s.people.find(p => p.id === s.chief);
export const adult = p => !!p && p.age >= ADULT;
export const count = (s, k) => s.places.filter(p => p.kind === k).length;
export const doom = s => s.foes[LAST_YEAR];
export const frozen = (s, k) => !!s.gel && Object.keys(GEL).some(y => y <= s.year && s.gel[GEL[y]] === k);
export const cap = s => 6 + 3 * count(s, 'maison') + (law(s, 'colonie') ? 4 : 0) + (rank(s) > 0 ? 2 : 0);
export const slots = (s, k) => (TERRES[s.terre]?.slots?.[k] ?? (k === 'foyer' && s.clan === 'ours' ? 2 : CARDS[k].slots || 0)) + (k === 'foyer' && alea(s, 'noces') ? 1 : 0) - (k === 'fjord' && alea(s, 'houle') ? 1 : 0);
export const herdMax = s => s.clan === 'cerfs' ? 4 : 3;
export const adults = s => s.people.filter(adult).length;
export const able = (s, p) => adult(p) || (!!p && p.age >= 5 && don(s, 'food')); // un enfant peut récolter si le clan a ce don
export const heirs = s => s.people.filter(p => p.blood && p.id !== s.chief);
export const legendSum = (s, d, f = l => l) => s.legends.filter(l => l.deed === d).reduce((n, l) => n + f(l.lvl), 0);
export const force = (s, p) => !adult(p) ? 0 : p.force + (p.trait === 'guerrier' ? 2 : 0) + (s.clan === 'sangliers' && p.age >= 50 ? 1 : 0) + (p.id === s.chief ? law(s, 'devant') ? 4 : 1 : 0);
// Deux Légendes d'affilée du même haut fait, ou une seule de niveau IV, éveillent un don.
export const don = (s, d) => { const L = s.legends.filter(l => l.how !== 'draugr'); return s.legends.some(l => l.deed === d && l.lvl > 3) || L.some((l, i) => i > 0 && l.deed === d && L[i - 1].deed === d); };
// L'enfant d'une Légende commence son règne avec deux hauts faits de son parent.
export const legacy = (s, p) => p.par && s.legends.find(l => l.pid === p.par) || null;
export const bestOutsider = s => s.people.filter(p => !p.blood).sort((a, b) => a.age - b.age)[0];

export function risk(s, p) {
  const a = p.age - (p.trait === 'robuste' ? 10 : 0) - (count(s, 'guerisseuse') ? 10 : 0) - (law(s, 'vieux') ? 10 : 0);
  return a < 50 ? 0 : a < 55 ? .25 : a < 60 ? .5 : a < 65 ? .75 : 1;
}
export function dominant(s) {
  let best = null;
  for (const k of ['kin', 'raid', 'wood', 'food', 'war']) if (s.marks[k] > 0 && (!best || s.marks[k] > s.marks[best])) best = k;
  return best;
}
export function legendIf(s, glorious, extraWar = 0) {
  const m = { ...s, marks: { ...s.marks, war: s.marks.war + extraWar } };
  const deed = dominant(m);
  if (!deed) return null;
  const n = m.marks[deed];
  return { deed, lvl: (n >= 6 ? 3 : n >= 3 ? 2 : 1) + (glorious ? 1 : 0) + count(s, 'stele'), n };
}
// ---------- Les couples : il faut être deux pour fonder une famille. Ensuite, un seul des deux suffit ----------
export const DOT = 3; // faire venir quelqu'un d'ailleurs, quand personne ici ne convient
export const mate = (s, p) => p?.mate && s.people.find(q => q.id === p.mate) || null;
const kinship = (a, b) => { const A = [a.par, a.par2].filter(Boolean), B = [b.par, b.par2].filter(Boolean); return A.includes(b.id) || B.includes(a.id) || A.some(x => B.includes(x)); };
export const matches = (s, p) => s.people.filter(q => q.id !== p.id && adult(q) && q.age < 55 && q.g !== p.g && !mate(s, q) && !kinship(p, q)); // tous ceux qui conviendraient
export const suitors = (s, p) => matches(s, p).filter(q => (q.acts > 0 || don(s, 'kin')) && !engaged(s, q.id)).sort((a, b) => b.blood - a.blood || (b.trait === 'fecond') - (a.trait === 'fecond') || a.age - b.age);
// Qui mourra si l'hiver passe maintenant : les plus vieux d'abord, jamais le chef.
export const hungry = s => { const miss = Math.max(0, mouths(s) - s.res.food); return miss ? [...s.people].filter(p => p.id !== s.chief).sort((a, b) => b.age - a.age).slice(0, miss) : []; };
export const freezing = (s, gone = []) => alea(s, 'froid') && s.res.wood < FROID ? [...s.people].filter(p => p.id !== s.chief && !gone.includes(p)).sort((a, b) => b.age - a.age)[0] || null : null;
export const nextStep = n => n < 1 ? 1 : n < 3 ? 3 : n < 6 ? 6 : null;
export const mouths = s => Math.max(0, s.people.length - legendSum(s, 'food', l => 2 * l) - (law(s, 'fjord') ? 4 : 0));
// Une saga commencée avant le durcissement garde ses ennemis d'origine : personne ne se fait surprendre en cours de route.
const OLD = { 3: 6, 6: 14, 9: 25, 12: 38, 15: 54 }, OLDF = [.78, 1.08, 1.34];
export const GRUDGE = [0, 25, 35, 45]; // les vieux ennemis de l'ancêtre le suivent : % de Force en plus, selon son niveau au départ
export const foeBase = (s, y) => Math.round(s.hard ? BATTLES[y] * DIFFS[s.diff].foe * (s.hard > 1 ? DIFFS[s.diff].plus : 1) * (1 + GRUDGE[s.anc?.lvl || 0] / 100) * (y === LAST_YEAR && s.foes[y] === 'roi' ? KING.force : 1) : OLD[y] * OLDF[s.diff ?? 1]) + (s.bro?.y === y ? s.bro.f : 0);
export const planOf = (s, y) => { if (s.foes[y] === 'hiver') return ['vivres', 'feu']; const c = chief(s), out = []; for (let k of s.plans[y]) { if (k === 'chef' && c && !adult(c)) k = 'coffre'; if (out.includes(k)) k = ['greniers', 'toits', 'berceaux'].find(q => !out.includes(q)); out.push(k); } return out; }; // un enfant chef n'intéresse pas leur champion
// Un clan offensé passe devant l'ennemi prévu à la prochaine bataille. La Grande Horde et le frère renié, eux, ne cèdent pas leur place.
export const atWar = (s, b) => (b.war || 0) > s.year; // une rumeur les occupe ailleurs
export const allies = s => s.nbs.filter(b => b.rel > 2 && !atWar(s, b)), foes = s => s.nbs.filter(b => b.rel < 1 && !atWar(s, b));
const nextFight = s => Object.keys(BATTLES).map(Number).find(y => s.enemy ? y >= s.year : y > s.year);
export const avenger = (s, y) => y === LAST_YEAR || s.foes[y] === 'frere' ? null : s.enemy && y === s.year ? s.nbs[s.enemy.nb] || null : y === nextFight(s) || y === s.year ? s.nbs.find(b => b.rel < 1 && (b.war || 0) <= y) || null : null;
export const foeKind = (s, y) => avenger(s, y) ? 'clan' : s.foes[y];
export const foeName = (s, y) => avenger(s, y) ? CLANS[avenger(s, y).clan].name : s.foes[y] === 'frere' && s.bro ? `${s.bro.name}, ${s.bro.g === 'f' ? 'la Reniée' : 'le Renié'}` : FOES[s.foes[y]].name;
export function nextEnemy(s) {
  const y = Object.keys(BATTLES).map(Number).find(y => s.enemy ? y >= s.year : y > s.year); // une bataille livrée n'est plus à venir
  if (!y) return null;
  const f = FOES[foeKind(s, y)];
  return { ...f, name: foeName(s, y), kind: foeKind(s, y), nb: avenger(s, y)?.id, plan: s.enemy && s.enemy.kind !== 'hiver' ? s.enemy.posts.slice(1) : planOf(s, y), year: y, inYears: y - s.year, force: Math.max(0, foeBase(s, y) - s.weaken), needs: s.foes[y] === 'hiver' ? [stock(s, 0), stock(s, 1)] : null };
}
// ---------- Mensonges, frères et colonies : lectures ----------
export const secrets = s => s.legends.filter(l => l.lie).map(l => ({ l, who: s.people.find(p => p.id === l.lie) })).filter(o => o.who);
export const knows = (s, id) => secrets(s).some(o => o.who.id === id);
export const leak = s => secrets(s).find(o => o.l.id === s.leak) || secrets(s)[0];
const hush = s => 2 + 2 * (leak(s).l.paid || 0);
export const jilted = s => s.people.find(p => p.id === s.jilted);
const follower = s => s.people.length < 6 ? null : s.people.filter(p => adult(p) && !p.blood && p.id !== s.chief).sort((a, b) => force(s, a) - force(s, b))[0];
export const slighted = (s, id) => { const c = s.people.find(p => p.id === id); return heirs(s).filter(p => p.id !== id && adult(p) && p.age > c.age).sort((a, b) => b.age - a.age || force(s, b) - force(s, a))[0] || null; }; // l'aîné qu'on écarte
export const freeIsles = s => Object.keys(ISLES).filter(k => !s.isles[k]);
export const yieldOf = (s, k) => ISLES[k].n + (s.isles[k]?.blood ? 1 : 0);
export const rebels = s => Object.values(s.isles).filter(c => c.loy < 1).length;
export const giftCost = (s, k) => s.isles[k].loy < 1 ? 4 : 2;
export const settlers = s => s.people.filter(p => p.id !== s.chief && adult(p) && p.acts > 0 && !engaged(s, p.id)).map(p => ({ p, why: p.blood && heirs(s).length < 2 ? 'Ton seul héritier' : '' }));
// ---------- La bataille : le mur, et ce que l'ennemi est venu chercher ----------
export const nbForce = (s, b) => 1 + Math.floor(s.year / 5) + (b.rel === 4 ? 1 : 0) + (b.rel < 1 ? 1 : 0);
export const helpers = s => allies(s).reduce((n, b) => n + nbForce(s, b), 0), haters = s => foes(s).reduce((n, b) => n + nbForce(s, b), 0);
const sideForce = e => Math.round(e.force * (e.posts.length > 2 ? .2 : e.kind === 'pictes' ? .45 : .3));
// L'hiver sans fin se compte en réserves : une part fixe, et une part par bouche. Plus le clan est grand, plus il en faut.
export const stock = (s, i) => { const k = foeBase(s, LAST_YEAR) / BATTLES[LAST_YEAR]; return i ? Math.round(SIEGE.feu * k) + SIEGE.body * s.people.length : Math.max(0, Math.round(SIEGE.vivres * k) + SIEGE.mouth * mouths(s) - (s.enemy?.kind === 'hiver' ? s.enemy.ease : s.year > 12 ? s.weaken : 0)); };
export const stand = (s, i) => s.enemy.fighters.filter(id => s.enemy.at[id] === i);
export function need(s, i) { // la Force à égaler sur un poste, règle de l'ennemi comprise
  const e = s.enemy; if (e.kind === 'hiver') return stock(s, i); const n = sideForce(e); if (i) return n; let f = e.force - n * (e.posts.length - 1) + 2 * rebels(s) + haters(s);
  if (e.kind === 'saxons') f += 2 * Math.max(0, 4 - e.fighters.length); if (e.kind === 'jarl' && !e.fighters.includes(s.chief)) f += 4;
  if (e.kind === 'roi') f = Math.max(0, f - KING.ally * allies(s).length); if (e.kind === 'horde') for (let j = 1; j < e.posts.length; j++) f += 2 * Math.max(0, n - have(s, j)); return f;
}
export function have(s, i) { // la Force que tu y opposes
  const e = s.enemy, k = e.kind; if (k === 'hiver') return s.res[i ? 'wood' : 'food'] + SIEGE.hand * stand(s, i).length + (i ? SIEGE.ally * allies(s).length : 0); const w = legendSum(s, 'war', l => 2 * l), W = k === 'berserk' ? Math.floor(w / 2) : w;
  let f = i ? (don(s, 'war') ? W : 0) + (i === e.posts.length - 1 ? helpers(s) : 0) : (law(s, 'tribut') ? 4 : 0) + (k === 'francs' ? 0 : 3 * count(s, 'palissade')) + (rank(s) > 2 ? 8 : 0) + W + 2 * count(s, 'chenil') + (s.isles.guet?.loy > 0 ? yieldOf(s, 'guet') : 0);
  for (const id of stand(s, i)) f += force(s, s.people.find(p => p.id === id)) * (id === s.chief && e.glorious ? 3 : 1);
  return f;
}
export const front = s => !s.enemy ? [] : s.enemy.posts.map((k, i) => { const n = need(s, i), h = have(s, i); return { i, k, ...PLANS[k], need: n, have: h, ok: h >= n, risk: PLANS[k].lost(s) }; });
export const ransom = s => Math.round(KING.gold * DIFFS[s.diff ?? 1].foe);
export const tribute = s => !s.enemy || ['horde', 'hiver'].includes(s.enemy.kind) ? null : s.enemy.kind === 'roi' ? ransom(s) : Math.ceil(s.enemy.force * (s.enemy.kind === 'danois' ? .35 : .7));
export const progress = (s, d) => ({ guerre: s.won15 ? 1 : 0, valhalla: s.legends.reduce((n, l) => n + (l.lie ? l.real : l.lvl), 0), or: s.res.gold, peuple: adults(s) + Object.values(s.isles).filter(c => c.loy > 0).length, mer: s.treasures, trones: s.nbs.filter(b => b.throne).length })[d];
function checkWin(s, ev) {
  if (s.phase === 'won') return true;
  const d = s.destins.find(d => progress(s, d) >= DESTINS[d].goal);
  if (!d) return false;
  s.phase = 'won'; s.end = d; s.queue = []; ev.push({ t: 'destiny', d }); return true;
}

// ---------- Expéditions : lectures ----------
export const crewMax = s => 3 + count(s, 'drakkar') + (s.clan === 'saumons' ? 1 : 0);
export const crew = s => (s.raid?.crew || []).map(id => s.people.find(p => p.id === id)).filter(Boolean);
export const crewForce = s => crew(s).reduce((n, p) => n + force(s, p), 0) + (s.raid?.crew.length ? bonus(s) : 0);
const bonus = s => legendSum(s, 'raid', l => 2 * l) + 2 * count(s, 'chenil');
// Sur l'île, chaque marin ne passe qu'un obstacle. Le renfort (Légendes, chiens) comble les manques, une seule fois lui aussi.
export function raid(s) { const q = s.raid; if (q && !q.v) { q.v = 2; q.on = []; q.used = []; q.pool = bonus(s); const f = TARGETS[s.year]?.f; if (f) q.stages.forEach((st, i) => st.f = f[i]); } return q; }
const onForce = s => raid(s).on.reduce((n, id) => n + force(s, s.people.find(p => p.id === id)), 0);
export function raidState(s) { const q = raid(s), need = q.stages[q.step].f, have = onForce(s), lack = Math.max(0, need - have), help = q.on.length ? Math.min(q.pool, lack) : 0; return { q, need, have, help, lack: lack - help, ok: q.on.length > 0 && lack <= q.pool, free: q.crew.filter(id => !q.used.includes(id) && !q.on.includes(id)) }; }
export function raidCan(s, pid) { const q = raid(s); if (s.phase !== 'raid' || !q.crew.includes(pid) || q.on.includes(pid)) return { ok: false, why: '' }; const doom = q.used.includes(pid); return doom && pid === s.chief ? { ok: false, why: 'Ton chef est épuisé. Il peut encore couvrir la fuite' } : { ok: true, doom }; }
export function raidSend(s, pid) { const v = raidCan(s, pid); if (v.ok) s.raid.on.push(pid); return v; }
export const raidBack = (s, pid) => { const q = raid(s); q.on = q.on.filter(i => i !== pid); };
// Jusqu'où cet équipage peut aller sans perdre personne : on essaie toutes les répartitions.
export function raidReach(s, ids = raid(s).crew) {
  const q = raid(s), F = ids.map(id => force(s, s.people.find(p => p.id === id))).sort((a, b) => b - a), N = q.stages.slice(q.step).map(x => x.f), pool = s.phase === 'raid' ? q.pool : bonus(s);
  const fit = (i, L, n) => { if (i === F.length) return n.every(x => x) && L.reduce((a, x) => a + Math.max(0, x), 0) <= pool; for (let k = 0; k < L.length; k++) { L[k] -= F[i]; n[k]++; const r = fit(i + 1, L, n); L[k] += F[i]; n[k]--; if (r) return true; } return false; };
  let k = 0; while (k < N.length && k < F.length && fit(0, N.slice(0, k + 1), Array(k + 1).fill(0))) k++; return q.step + k;
}
export const engaged = (s, id) => !!(s.enemy?.fighters.includes(id) || s.raid?.crew.includes(id));
export const obstacle = (s, st) => st.ob === 'draugr' ? { title: `${s.draugr.name} se relève`, txt: `Tu l’as ${s.draugr.g === 'f' ? 'connue' : 'connu'}. ${s.draugr.g === 'f' ? 'Morte' : 'Mort'} à l’hiver ${s.draugr.year}, dans une autre saga. ${s.draugr.g === 'f' ? 'Elle' : 'Il'} garde encore son trésor.` } : OBSTACLES[st.ob];
export const lootAt = (s, i) => 3 + i + Math.ceil(s.raid.tier / 2) + (s.clan === 'saumons' ? 1 : 0);
const flashCost = s => { const q = s.raid; return q.stages[q.step].ob === 'draugr' ? 0 : count(s, 'phare') && !q.fb ? 0 : OBSTACLES[q.stages[q.step].ob].n + q.fb + Math.floor(q.tier / 2); };
// Ce que l'ancien chef a raté dans l'autre saga : le lui montrer accompli l'apaise.
export function appease(s) {
  const d = s.draugr, h = heirs(s).length;
  return d.end === 'horde' ? { ok: s.vic >= 2, txt: 'Tu lui racontes tes victoires', why: `Il est tombé au dernier hiver : gagne 2 batailles (${s.vic} pour l’instant)` } : { ok: h >= 3, txt: 'Tu lui montres tes enfants', why: `Il est mort sans héritier : il t’en faut 3 (${h} pour l’instant)` };
}
export function raidOptions(s) {
  const q = raid(s), st = q.stages[q.step], o = OBSTACLES[st.ob], n = flashCost(s), R = raidState(s), out = [{ k: 'force', t: 'Franchir', d: '', why: R.ok ? '' : R.q.on.length ? `Il manque ${R.lack} Force` : 'Glisse un marin sur la carte' }];
  if (st.ob === 'draugr') { const g = appease(s); out.push({ k: 'calm', t: 'L’apaiser', d: `${g.txt} : sa Légende gagne un niveau`, why: g.ok ? '' : g.why }); }
  else out.push({ k: 'flash', t: 'C’était prévu…', cost: n, res: o.res, d: n ? `−${n} ${RES[o.res]}<i>, sans fatiguer personne</i>` : 'Offert par le Phare', why: s.res[o.res] < n ? `Il faut ${n} ${RES[o.res]} au village` : '' });
  if (q.crew.includes(s.chief)) out.push({ k: 'hold', t: 'Le chef couvre la fuite', d: 'Belle mort<i> : l’équipage rapporte tout</i>, trésor compris', why: heirs(s).length ? '' : 'Aucun héritier' });
  out.push({ k: 'home', t: q.loot ? 'Rentrer' : 'Faire demi-tour', d: q.loot ? `Garder ${q.loot} or` : 'Les mains vides' });
  return out;
}

// ---------- Création ----------
function addPerson(s, o = {}) {
  const g = o.g || (rnd(s) < .5 ? 'm' : 'f');
  const taken = new Set([...s.people.map(p => p.name), ...s.legends.map(l => l.name)]);
  const free = NAMES[g].filter(n => !taken.has(n));
  const p = { id: 'p' + (s.nid++), name: pick(s, free.length ? free : NAMES[g]), g, age: 20, force: 1,
    trait: pick(s, Object.keys(TRAITS)), blood: false, acts: 1, look: Math.floor(rnd(s) * 1000), ...o, g };
  s.people.push(p); if (p.blood) book(s, p);
  return p;
}
// Le livre du sang garde les noms de la lignée, même après la mort. Le journal garde les faits : le skald les racontera à la fin.
function book(s, p) { s.book[p.id] = { name: p.name, g: p.g, look: p.look, par: p.par || null, y: s.year }; }
function note(s, k, o = {}) { s.log.push({ y: s.year, k, ...o }); }
const addPlace = (s, kind) => { const p = { id: 'c' + (s.nid++), kind, used: 0 }; if (kind === 'moutons') p.n = 1; s.places.push(p); return p; };

const shuffle = (s, a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd(s) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Trois départs différents, parmi lesquels le joueur choisit.
export function sagas(seed = (Math.random() * 2 ** 31) | 0, have = Object.keys(CLANS), fresh) { // `fresh` : le clan qui vient de s'ouvrir passe devant
  const s = { rng: seed }, c = shuffle(s, Object.keys(CLANS).filter(k => have.includes(k))).sort((a, b) => (b === fresh) - (a === fresh)), d = shuffle(s, ['valhalla', 'or', 'peuple', 'mer', 'trones']), t = shuffle(s, Object.keys(TERRES)), m = shuffle(s, Object.keys(DOOMS));
  return [0, 1, 2].map(i => ({ seed: (seed + i * 7717) | 0, clan: c[i], terre: t[i], destins: ['guerre', d[2 * i], d[(2 * i + 1) % 5]], doom: m[i] })); // les cinq autres destins sont toujours proposés
}
export function newGame(seed = (Math.random() * 2 ** 31) | 0, o = {}) {
  o = { ...sagas(seed)[0], doom: 'horde', ...o };
  const s = { v: 4, hard: 2, diff: o.diff ?? 1, book: {}, log: [], oath: null, slain: false, seed, rng: seed, nid: 1, year: 1, clan: o.clan, terre: o.terre, destins: o.destins, res: (([food, wood, gold]) => ({ food, wood, gold }))(CLANS[o.clan].res), people: [], places: [], legends: [],
    marks: { food: 0, wood: 0, kin: 0, raid: 0, war: 0 }, weaken: 0, enemy: null, raid: null, treasures: 0, rolls: 0, offers: [], phase: 'play', queue: [], seen: [], reigns: 1, fallen: 0, vic: 0, isles: {}, bro: null, tale: null, draugr: o.draugr || null };
  const foes = shuffle(s, Object.keys(FOES).filter(k => !DOOMS[k] && k !== 'frere' && k !== 'clan')) /* le frère ne vient que si on l'a renié */;
  s.foes = { 3: foes[0], 6: foes[1], 9: foes[2], 12: foes[3], 15: o.doom }; dress(s); if (o.doom === 'hiver') s.gel = shuffle(s, ['baies', 'champ', 'foret']);
  // Le marchand ne vend qu'une partie des cartes : celles qui servent les destins, et des surprises.
  const base = new Set(['mercenaire', 'provisions', 'palissade', ...s.destins.flatMap(d => d === 'guerre' ? DOOMS[o.doom].keys : DESTINS[d].keys)]);
  for (const k of shuffle(s, Object.keys(CARDS).filter(k => CARDS[k].w))) if (base.size < 15) base.add(k);
  s.pool = [...base];
  const an = s.anc = o.anc || null; if (an) { s.legends.push({ id: 'l' + (s.nid++), name: an.name, g: an.g, look: an.look, age: an.age, how: 'lignee', deed: an.deed, lvl: an.lvl, n: an.n, pid: 'anc' }); if (an.law) s.laws = [{ k: an.law, name: an.name, g: an.g, pid: 'anc', y: 0 }]; }
  const c = addPerson(s, { age: 30, blood: true, trait: CLANS[s.clan].trait });
  s.chief = c.id;
  addPerson(s, { age: 25, trait: 'pecheur', g: c.g === 'm' ? 'f' : 'm' }); // il y a toujours quelqu'un à épouser
  addPerson(s, { age: 20, trait: 'bucheron' });
  if (!CLANS[s.clan].less) addPerson(s, { age: 30 });
  if (s.clan === 'ours') addPerson(s, { age: 20, trait: 'robuste' });
  addPerson(s, { age: 5, blood: true, par: c.id });
  note(s, 'crown', { id: c.id, name: c.name, g: c.g, age: c.age, first: 1 }); if (an) note(s, 'anc', { name: an.name, g: an.g, deed: an.deed, lvl: an.lvl, law: an.law, n: an.n });
  for (const k of [...TERRES[s.terre].places, CLANS[s.clan].start]) addPlace(s, k);
  s.res.food += (TERRES[s.terre].food || 0) + DIFFS[s.diff].food; s.res.gold = Math.max(0, s.res.gold + DIFFS[s.diff].gold);
  s.offers = rollOffers(s);
  return s;
}

// Ce que l'ennemi prépare à chaque bataille, et le clan qui vit de l'autre côté du détroit.
function dress(s) {
  s.plans = {}; for (const y in s.foes) { const a = shuffle(s, PREF[s.foes[y]]), rest = shuffle(s, ['greniers', 'coffre', 'berceaux', 'toits'].filter(k => k !== a[0])); s.plans[y] = y < 12 ? [a[0]] : [a[0], rest[0]]; }
  clans(s);
}
// Trois clans de l'autre côté du détroit. Chacun en déteste un autre, et l'un des trois se méfie déjà de toi.
function clans(s, first) {
  const c = shuffle(s, Object.keys(CLANS).filter(k => k !== s.clan && k !== first?.clan)), r = shuffle(s, [...DIFFS[s.diff ?? 1].rel]), way = rnd(s) < .5 ? 1 : 2; s.nbs = []; s.sent = first?.did || 0; s.nbi = 0;
  for (let i = 0; i < 3; i++) { const b = { clan: c[i], rel: r[i], host: null, news: null, reigns: 1, blood: null, throne: false, pact: false, war: 0 }; if (!i && first) { delete first.did; Object.assign(b, first); } b.id = i; b.foe = (i + way) % 3; s.nbs.push(b); if (!b.name) nbChief(s, b, 25 + 5 * Math.floor(rnd(s) * 4)); newWant(s, b); }
}
function newWant(s, b) { b.want = b.throne ? null : pick(s, Object.keys(WANTS).filter(k => k !== b.want && !(k === 'wed' && b.blood) && !(k === 'foster' && b.host) && !(k === 'pact' && b.pact))); b.wantY = s.year + 3; }
function nbChief(s, b, age) { const g = rnd(s) < .5 ? 'm' : 'f', taken = new Set([...s.people.map(p => p.name), ...s.legends.map(l => l.name), ...s.nbs.map(b => b.name), s.draugr?.name]); Object.assign(b, { g, name: pick(s, NAMES[g].filter(n => !taken.has(n))), look: Math.floor(rnd(s) * 1000), age, mood: pick(s, Object.keys(MOODS)) }); }
// Une saga commencée avant ces règles reprend là où elle en était.
export function upgrade(s) {
  if (s?.v === 4) { s.offers = s.offers?.filter(k => k !== 'maison') || []; if (!s.nbs) { clans(s, s.nb); delete s.nb; } return s; } if (s?.v !== 3) return null; Object.assign(s, { v: 4, diff: 1, book: {}, log: [], oath: null, slain: false }); dress(s); for (const p of s.people) if (p.blood) book(s, p);
  if (s.enemy) Object.assign(s.enemy, { posts: ['mur', ...planOf(s, s.year)], at: Object.fromEntries(s.enemy.fighters.map(id => [id, 0])) }); const c = chief(s); if (c) note(s, 'crown', { id: c.id, name: c.name, g: c.g, age: c.age }); return s;
}

function rollOffers(s, n = 3, free = false) { if (!free) n = 4;
  const pool = s.pool.filter(k => !WILD.includes(k) && (free ? count(s, k) < maxLvl(k) : !count(s, k)) && /* ce qu'on a déjà s'améliore au village */ !(free && CARDS[k].goods) && !(CARDS[k].hire && s.people.length >= cap(s)));
  const out = [];
  for (let i = 0; i < n && pool.length; i++) {
    const w = k => free ? 4 - CARDS[k].w : CARDS[k].w; // les récompenses favorisent les cartes rares
    let r = rnd(s) * pool.reduce((a, k) => a + w(k) + .5, 0), j = 0;
    while (j < pool.length - 1 && (r -= w(pool[j]) + .5) > 0) j++;
    out.push(pool.splice(j, 1)[0]);
  }
  return out;
}

// ---------- Effets ----------
function gain(s, ev, res, n, from) {
  const d = Math.max(-s.res[res], n);
  s.res[res] += d;
  if (d) ev.push({ t: 'res', res, n: d, from });
}
function mark(s, ev, deed, n) { if (alea(s, 'comete') && n > 0 && s.phase === 'play') n *= 2; s.marks[deed] += n; ev.push({ t: 'mark', deed, n }); }

function chiefDies(s, ev, how) {
  const c = chief(s), l = legendIf(s, how === 'combat' || (how === 'age' && s.clan === 'corbeaux')), o = oathEnd(s, ev, how), top = l?.lvl || 0, lvl = Math.max(0, top + (l ? o : 0));
  s.people = s.people.filter(p => p.id !== c.id);
  if (count(s, 'tumulus')) gain(s, ev, 'gold', 2);
  if (s.enemy) s.enemy.fighters = s.enemy.fighters.filter(i => i !== c.id);
  if (s.raid) s.raid.crew = s.raid.crew.filter(i => i !== c.id);
  s.fallen++;
  ev.push({ t: 'chiefDeath', id: c.id, name: c.name, g: c.g, how, age: c.age, look: c.look, force: c.force, trait: c.trait, deeds: !!lvl });
  note(s, 'dead', { id: c.id, name: c.name, g: c.g, look: c.look, how, age: c.age, deed: l?.deed, lvl, oath: s.oath?.k, kept: o }); s.slain = how === 'combat';
  for (const k in s.marks) s.marks[k] = 0;
  s.chief = null; for (const b of s.nbs) b.pact = false; // un pacte lie deux chefs, pas deux clans
  s.last = { pid: c.id, name: c.name, g: c.g, look: c.look, age: c.age, deed: l?.deed, lvl };
  s.tale = { name: c.name, g: c.g, look: c.look, how, age: c.age, deed: l?.deed || 'war', lvl, top, pid: c.id, oath: s.oath?.k, kept: o }; s.oath = null;
  if (!s.people.some(p => p.blood)) rescue(s, ev);
  if (!s.people.some(p => p.blood)) { tell(s, ev, 0); if (checkWin(s, ev)) return; s.phase = 'over'; s.end = 'lignee'; s.queue = []; }
  else s.queue.unshift('tale', 'testament', 'heir');
}
// Le skald raconte la vie du chef : la vérité, ou une plus belle version que quelqu'un peut démentir.
export const LIE = 2;
export const witness = s => s.people.filter(adult).sort((a, b) => a.blood - b.blood || a.age - b.age)[0] || null;
function tell(s, ev, lie) {
  const { deed, lvl, top, oath, kept, ...q } = s.tale, w = lie && witness(s), was = new Set(Object.keys(DONS).filter(d => don(s, d))); s.tale = null; const L = s.log.findLast(l => l.k === 'dead');
  if (!lvl && !w) { ev.push({ t: 'forgotten', name: q.name, g: q.g }); return; }
  const l = { id: 'l' + (s.nid++), ...q, deed, lvl: w ? Math.max(top, lvl) + LIE : lvl + (law(s, 'verite') ? 1 : 0) }; if (w) { l.lie = s.clan === 'serpents' ? '-' : w.id; l.real = lvl; l.born = s.year; if (L) Object.assign(L, { lie: w.name, said: l.lvl, deed }); }
  s.legends.push(l); ev.push({ t: 'legend', id: l.id, l: { ...l }, who: w && l.lie !== '-' ? w.name : '' }); if (!was.has(deed) && don(s, deed)) { ev.push({ t: 'don', deed }); note(s, 'don', { deed }); }
}
export function chooseTale(s, k) {
  const ev = []; if (s.phase !== 'tale' || (k === 'lie' && !witness(s))) return ev;
  if (k === 'lie') breakLaw(s, ev, banned(s, 'verite')); tell(s, ev, k === 'lie'); s.phase = 'play'; if (checkWin(s, ev)) return ev; return resume(s, ev);
}
// Le serment : on peut le rompre en chemin, le tenir en chemin, ou être jugé à sa mort.
export const oathDone = s => { const o = s.oath; return !o ? 0 : o.st === 'ko' ? -1 : o.st === 'ok' ? 1 : 0; };
function oathOk(s, ev, k) { if (s.oath?.k !== k || s.oath.st) return; s.oath.st = 'ok'; ev.push({ t: 'kept', k }); }
function oathKo(s, ev, k) { if (s.oath?.k !== k || s.oath.st === 'ko') return; s.oath.st = 'ko'; ev.push({ t: 'broken', k, name: chief(s)?.name }); for (const i in s.isles) if (s.isles[i].loy > 0 && --s.isles[i].loy === 0) ev.push({ t: 'rebel', k: i, name: s.isles[i].name }); relate(s, ev, -1, dear(s)); }
function oathEnd(s, ev, how) { const o = s.oath; if (!o) return 0; if (o.st) return oathDone(s); if (o.k === 'arme') return how === 'combat' ? 1 : -1; if (o.k === 'tribut' || o.k === 'faim') return 0; return -1; }
const oathTick = (s, ev, k, goal) => { if (s.oath?.k === k && !s.oath.st && ++s.oath.n >= goal) oathOk(s, ev, k); };
export function chooseOath(s, k) {
  const late = s.phase === 'oath'; if (!s.oaths || (!late && s.phase !== 'play')) return []; const ev = [], c = chief(s); if (s.oaths.includes(k)) { s.oath = { k, st: '', n: 0, name: k === 'venger' ? s.last.name : '' }; ev.push({ t: 'sworn', k, id: c.id, name: c.name, of: s.oath.name }); note(s, 'sworn', { k }); }
  s.oaths = null; return late ? resume(s, ev) : ev;
}
// ---------- Les trois clans voisins ----------
export const NBGIFT = 3, THRONE = 2;
const solid = b => b.throne || b.pact, floor = b => solid(b) ? 3 : 0;
export const rivalOf = (s, b) => s.nbs.find(o => o !== b && o.foe === b.id) || null; // celui qui déteste ce clan
export const jealous = (s, b, n) => { const r = rivalOf(s, b); return r && n > 0 && b.rel < 3 && b.rel + n > 2 && r.rel > 0 && r.mood !== 'loyal' && !solid(r) ? r : null; };
function relate(s, ev, n, b = nb(s), quiet) {
  const a = b.rel, r = quiet ? null : jealous(s, b, n); if (n < 0 && b.mood === 'fier') n *= 2; b.rel = Math.max(floor(b), Math.min(4, a + n)); if (b.rel === a) return;
  ev.push({ t: 'nbrel', n: b.rel, up: b.rel > a, name: b.name, c: b.id }); if (b.rel === 0) note(s, 'nbfoe', { nb: b.name }); else if (b.rel > 2 && a < 3) note(s, 'nbally', { nb: b.name });
  if (r) { relate(s, ev, -1, r); const e = ev.at(-1); if (e.c === r.id) e.why = 'jealous'; }
}
function lend(s, ev, p, b) { b.host = { ...p, y: s.year + 2 }; ev.push({ t: 'nbgo', id: p.id, name: p.name, c: b.id }); note(s, 'otage', { name: p.name, nb: b.name, c: b.id }); s.people = s.people.filter(q => q !== p); }
// Quelqu'un de ton sang prend la tête d'un clan voisin.
function crownKin(s, ev, b) { const p = b.blood; Object.assign(b, { old: b.name, oldG: b.g, name: p.name, g: p.g, look: p.look, age: p.age, mood: 'loyal', throne: true, blood: null, pact: false, news: null, rel: 4, want: null, war: 0, saved: false }); b.reigns++; ev.push({ t: 'throne', name: b.name, g: b.g, c: b.id }); note(s, 'throne', { name: b.name, clan: b.clan }); }
// Plus personne de ton sang au village : celui qui grandit ou vit chez un voisin rentre reprendre le clan.
function rescue(s, ev) {
  const h = s.nbs.find(b => b.host?.blood), k = s.nbs.find(b => b.blood), t = s.nbs.find(b => b.throne && !b.saved), b = h || k || t; if (!b) return; let p;
  if (h) { const { y, ...q } = b.host; p = q; b.host = null; } else if (k) { p = b.blood; b.blood = null; } else b.saved = true;
  if (p) { p.acts = 0; s.people.push(p); } else p = addPerson(s, { age: 15, blood: true, force: 2, acts: 0 }); ev.push({ t: 'rescue', id: p.id, name: p.name, g: p.g, c: b.id }); note(s, 'rescue', { name: p.name, clan: b.clan });
}
export const warLoot = s => 2 + Math.floor(s.year / 4);
export const nbDuel = (s, b) => 5 + Math.floor(s.year / 3) + (b.mood === 'fier' ? 1 : 0) - (b.age >= 50 ? 1 : 0); // la Force de son chef
const brave = (s, p) => p.trait === 'guerrier' || p.trait === 'pillard' || force(s, p) >= 3;
export const envoyWhy = (s, p) => s.phase !== 'play' ? ' ' : p.id === s.chief && !adult(p) ? 'Ton chef est trop jeune pour voyager' : s.sent === s.year ? 'Un seul émissaire par hiver' : engaged(s, p.id) ? 'Déjà engagé cet hiver' : p.acts < 1 ? 'A déjà agi cet hiver' : '';
export const envoys = s => s.people.map(p => ({ p, why: envoyWhy(s, p) }));
// Celui que tu envoies décide de ce qui est possible.
export function missions(s, pid, c) {
  const b = s.nbs[c], p = s.people.find(p => p.id === pid), out = []; if (!b || !p) return out;
  const E = CLANS, at = s.enemy?.nb === c ? 'Ses guerriers sont à tes portes' : '', kid = !adult(p), only = p.blood && p.id !== s.chief && heirs(s).length < 2 ? 'C’est ton seul héritier' : '', foe = s.nbs[b.foe], plus = k => (b.want === k ? 1 : 0) + (p.trait === 'parleur' && !kid ? 1 : 0), full = b.rel > 3 ? 'Vous êtes déjà comme des frères' : '', cold = b.rel < 1 ? 'Il refuse de te recevoir' : '';
  // Les effets sur chaque clan : [clan, changement]. La jalousie du rival y figure.
  const up = n => { const t = Math.min(4 - b.rel, n), r = jealous(s, b, t); return t < 1 ? [] : [[c, t], ...(r ? [[r.id, -down(r, 1)]] : [])]; }, down = (q, n) => Math.min(q.rel - floor(q), n * (q.mood === 'fier' ? 2 : 1));
  const add = (k, ic, t, d, why, o) => out.push({ k, ic, t, d, fx: [], gold: 0, want: b.want === k, why: envoyWhy(s, p) || at || why || '', ...o });
  if (kid) { add('foster', 'kin', 'Le confier à ce clan', 'Rentre dans 2 hivers avec 2 Force de plus, si la paix tient', only || cold || (b.host ? `${b.host.name} y grandit déjà` : ''), { n: 2 + plus('foster'), fx: up(2 + plus('foster')), law: 'colonie' }); return out; }
  const g = 1 + (b.mood === 'avide' ? 1 : 0) + plus('gift'); add('gift', 'gold', 'Porter un présent', b.mood === 'avide' ? 'Avide, il en vaut le double' : '', full || (s.res.gold < NBGIFT ? `Il faut ${NBGIFT} or` : ''), { n: g, fx: up(g), gold: -NBGIFT });
  if (p.blood && p.id !== s.chief) add('wed', 'heir', 'Se marier là-bas', 'Quitte ton village. Si leur chef meurt pendant que vous êtes alliés, ton sang prendra sa place', only || (mate(s, p) ? `Déjà en couple avec ${mate(s, p).name}` : '') || (b.throne ? 'Ton sang règne déjà ici' : b.blood ? `${b.blood.name} y vit déjà` : '') || cold, { n: 2 + plus('wed'), fx: up(2 + plus('wed')), law: 'colonie' });
  if (p.id === s.chief) {
    const d = nbDuel(s, b), f = force(s, p), other = s.nbs.find(o => o.pact); add('pact', 'saga', 'Jurer un pacte de sang', 'Rien ne pourra vous fâcher tant que vos deux chefs vivent', b.throne || b.pact ? 'Vous êtes déjà liés' : other ? `Ton chef est déjà lié à ${other.name}` : b.rel < 2 && b.want !== 'pact' ? 'Il se méfie encore de toi' : cold, { n: 4, fx: up(4) });
    add('duel', 'war', `Défier ${b.name} en duel`, f >= d ? `${f} Force contre ${d} : ${b.g === 'f' ? 'elle' : 'il'} mourra. ${b.blood ? `${b.blood.name} prendra le trône` : 'Son clan te respectera'}` : `${f} Force contre ${d} : ton chef mourra au combat`, b.throne ? 'Ton propre sang règne ici' : b.pact ? 'Vous avez juré un pacte' : b.rel > 2 ? 'On ne défie pas un allié' : f < d && !heirs(s).length ? 'Ton chef mourrait sans héritier' : '', { bad: f < d, fx: [[c, f < d ? -b.rel : (b.blood ? 4 : 3) - b.rel]] });
  } else if (brave(s, p)) {
    add('war', 'war', `Combattre à ses côtés`, `Une guerre commune contre le ${E[foe.clan].name}`, cold || (b.rel < 2 && b.want !== 'war' ? 'Il ne te fait pas encore confiance' : solid(foe) ? 'Tu es lié à ce rival' : foe.rel < 1 ? 'Le rival vous attend de pied ferme' : foe.host ? `${foe.host.name} vit chez ce rival` : ''), { n: 1 + plus('war'), gold: warLoot(s), fx: merge([...up(1 + plus('war')), [foe.id, -down(foe, 2)]]) });
    const r = rivalOf(s, b); add('loot', 'raid', 'Piller son village', 'Ce clan devient ton ennemi juré', b.throne ? 'Ton propre sang règne ici' : b.pact ? 'Vous avez juré un pacte' : b.rel < 1 ? 'Il t’attend de pied ferme' : b.host ? `${b.host.name} est entre ses mains` : '', { bad: 1, gold: nbLoot(s), fx: [[c, -b.rel], ...(r && r.rel < 4 ? [[r.id, 1]] : [])] });
  }
  if (p.trait === 'parleur' && p.id !== s.chief) for (const o of s.nbs) if (o !== b) add('rumeur' + o.id, 'eye', `Répandre une rumeur sur le ${E[o.clan].name}`, 'Les deux clans se font la guerre pendant 3 hivers. Aucun ne t’aide, aucun ne t’attaque', cold || (solid(b) || solid(o) ? 'Il ne croira rien contre les tiens' : atWar(s, b) || atWar(s, o) ? 'Déjà en guerre' : ''));
  return out;
}
const merge = l => l.filter(([c, n], i) => n || l.findIndex(q => q[0] === c) === i).reduce((a, [c, n]) => { const q = a.find(q => q[0] === c); q ? q[1] += n : a.push([c, n]); return a; }, []).filter(q => q[1]);
export function envoy(s, k, pid, c) {
  const ev = [], b = s.nbs[c], p = s.people.find(p => p.id === pid), o = s.phase === 'play' && missions(s, pid, c).find(o => o.k === k); if (!o || o.why) return ev;
  if (o.law) breakLaw(s, ev, banned(s, o.law)); s.sent = s.year; s.nbi = c; p.acts--; if (b.want === k) newWant(s, b); if (!['wed', 'foster'].includes(k) && !(k === 'duel' && o.bad)) s.away = { id: pid, c }; ev.push({ t: 'envoy', id: pid, c, k });
  if (k === 'gift') { gain(s, ev, 'gold', -NBGIFT); relate(s, ev, o.n, b); }
  if (k === 'wed') { b.blood = { ...p }; ev.push({ t: 'nbgo', id: p.id, name: p.name, wed: 1, c }); note(s, 'noces', { name: p.name, nb: b.name, c }); leave(s, ev, p); relate(s, ev, o.n, b); }
  if (k === 'foster') { lend(s, ev, p, b); relate(s, ev, o.n, b); }
  if (k === 'pact') { relate(s, ev, o.n, b); b.pact = true; note(s, 'pact', { nb: b.name }); }
  if (k === 'war') { const f = s.nbs[b.foe]; note(s, 'guerre2', { nb: b.name, clan: f.clan, name: p.name }); gain(s, ev, 'gold', warLoot(s)); relate(s, ev, o.n, b); relate(s, ev, -2, f); }
  if (k === 'loot') { const r = rivalOf(s, b); note(s, 'pille', { nb: b.name }); gain(s, ev, 'gold', nbLoot(s)); relate(s, ev, -9, b); if (r) relate(s, ev, 1, r, true); }
  if (k.startsWith('rumeur')) { const q = s.nbs[+k.slice(6)]; b.foe = q.id; q.foe = b.id; b.war = q.war = s.year + 4; ev.push({ t: 'rumour', c, c2: q.id }); note(s, 'rumeur', { name: p.name, clan: b.clan, clan2: q.clan }); }
  if (k === 'duel') { ev.push({ t: 'duel', id: pid, name: p.name, foe: b.name, win: !o.bad, c }); note(s, 'duel', { nb: b.name, clan: b.clan, win: !o.bad });
    if (o.bad) { b.rel = 0; note(s, 'nbfoe', { nb: b.name }); chiefDies(s, ev, 'combat'); if (s.phase === 'over' || s.phase === 'won') return ev; return resume(s, ev); }
    mark(s, ev, 'war', 2); if (b.blood) crownKin(s, ev, b); else { nbChief(s, b, 20 + 5 * Math.floor(rnd(s) * 3)); b.reigns++; b.rel = 3; ev.push({ t: 'nbrel', n: 3, up: true, name: b.name, c }); } }
  checkWin(s, ev); return ev;
}
function nbYear(s, ev) { // leurs chefs vieillissent, meurent, et les enfants confiés finissent par rentrer
  for (const b of s.nbs) {
    b.age += 5; if (b.blood) b.blood.age += 5; if (b.foe === b.id) b.foe = (b.id + 1) % 3;
    if (b.age > 50 && rnd(s) < (b.age - 50) / 45) {
      if (b.throne) { const old = b.name; nbChief(s, b, 20 + 5 * Math.floor(rnd(s) * 3)); b.mood = 'loyal'; b.reigns++; note(s, 'nbdead', { old, nb: b.name, clan: b.clan }); }
      else if (b.blood && b.rel > 2) { note(s, 'nbfall', { old: b.name, clan: b.clan, age: 1 }); crownKin(s, ev, b); }
      else { Object.assign(b, { old: b.name, oldG: b.g, news: s.year - (s.nbMourn || 0) < 4 ? null : 'nbmort', pact: false }); if (b.news) s.nbMourn = s.year; b.reigns++; nbChief(s, b, 20 + 5 * Math.floor(rnd(s) * 3)); if (b.rel > 2) b.rel--; else if (b.rel < 2) b.rel++; note(s, 'nbdead', { old: b.old, nb: b.name, clan: b.clan }); newWant(s, b); }
    } else if (b.wantY <= s.year && !b.throne) newWant(s, b);
    if (b.host) { b.host.age += 5; if (s.year >= b.host.y) { const { y, ...h } = b.host; b.host = null; if (b.rel < 1) { ev.push({ t: 'nblost', name: h.name, nb: b.name, c: b.id }); note(s, 'nblost', { name: h.name, nb: b.name }); } else { h.force += 2; h.acts = 1; s.people.push(h); ev.push({ t: 'nbback', id: h.id, name: h.name, c: b.id }); note(s, 'nbback', { name: h.name }); } } }
  }
}
function nbEvent(s) { // la rencontre qu'un voisin provoque cet hiver, s'il y en a une
  const n = s.nbs.find(b => b.news); if (n) { const k = n.news; n.news = null; s.nbi = n.id; return k; }
  const t = s.year % 3 === 2 && s.nbs.find(b => b.rel === 3 && b.mood === 'avide' && b.foxed !== b.reigns && !solid(b)); if (t && rnd(s) < .5) { t.foxed = t.reigns; s.nbi = t.id; return 'nbtrahi'; }
  if (s.year < 4 || s.year % 3 === 0 || s.year - (s.nbSeen || 0) < 3 || rnd(s) > .5) return null;
  for (const b of shuffle(s, s.nbs)) { if (b.throne) continue; s.nbi = b.id; const a = ['nbnoces', 'nbotage', 'nbdisette'].filter(k => k !== s.nbLast && EVENTS[k].need(s)); if (a.length) { s.nbSeen = s.year; return s.nbLast = pick(s, a); } } return null;
}
// Le témoin n'est plus là pour parler : le mensonge devient la vérité.
function seal(s, ev, id) { for (const l of s.legends) if (l.lie === id) { delete l.lie; note(s, 'sealed', { name: l.name }); ev.push({ t: 'sealed', id: l.id, name: l.name }); } }
function leave(s, ev, p) { s.people = s.people.filter(q => q !== p); seal(s, ev, p.id); }
function colony(s, ev, k, p) { breakLaw(s, ev, banned(s, 'colonie')); gain(s, ev, 'wood', -COLONY); s.isles[k] = { name: p.name, g: p.g, look: p.look, trait: p.trait, age: p.age, blood: p.blood, loy: LOYAL }; note(s, 'colony', { name: p.name, isle: k }); ev.push({ t: 'colony', id: p.id, k, name: p.name }); leave(s, ev, p); }
export function settle(s, k, pid) {
  const o = settlers(s).find(o => o.p.id === pid), ev = [];
  if (s.phase !== 'play' || !o || o.why || s.isles[k] || s.res.wood < COLONY) return ev;
  colony(s, ev, k, o.p); checkWin(s, ev); return ev;
}
export function gift(s, k) {
  const ev = []; if (s.phase !== 'play' || !s.isles[k] || s.isles[k].loy >= LOYAL || s.res.gold < giftCost(s, k)) return ev;
  gain(s, ev, 'gold', -giftCost(s, k)); s.isles[k].loy = LOYAL; ev.push({ t: 'gift', k }); return ev;
}
function exile(s, ev, p) { // l'aîné écarté revient à la bataille suivante, plus fort que l'ennemi prévu
  const f = follower(s), y = Object.keys(BATTLES).map(Number).find(y => y > s.year || (y === s.year && !s.enemy && false)), more = force(s, p) + 1 + (f ? 1 : 0);
  if (!y) { leave(s, ev, p); return; }
  if (y !== LAST_YEAR) { s.foes[y] = 'frere'; s.plans[y][0] = 'berceaux'; if (s.plans[y][1] === 'berceaux') s.plans[y][1] = 'coffre'; } note(s, 'exile', { name: p.name, g: p.g });
  s.bro = { ...p, f: (s.bro?.f || 0) + more, y, n: (s.bro?.n || 0) + (f ? 1 : 0) }; ev.push({ t: 'exile', id: p.id, id2: f?.id, name: p.name, g: p.g, year: y }); leave(s, ev, p); if (f) leave(s, ev, f);
}
function freeDraugr(s, ev, more) { const d = s.draugr; if (!d) return; s.draugr = null; const l = { id: 'l' + (s.nid++), name: d.name, g: d.g, look: d.look, age: d.age, how: 'draugr', deed: d.deed, lvl: d.lvl + more }; s.legends.push(l); note(s, 'freed', { name: d.name }); ev.push({ t: 'freed' }, { t: 'legend', id: l.id, l: { ...l }, who: '' }); }

// ---------- Actions du joueur ----------
export function preview(s, pid, targetId) {
  const p = s.people.find(p => p.id === pid);
  if (!p || s.phase !== 'play') return { ok: false, why: '' };
  const n = /^nb(\d)$/.exec(targetId); if (n) { const w = envoyWhy(s, p), o = w ? [] : missions(s, pid, +n[1]), g = o.find(q => !q.why); return w || !g ? { ok: false, why: w || o[0]?.why || '' } : { ok: true, txt: 'Émissaire', nb: 1 }; }
  const kid = !adult(p), at = /^enemy(?::(\d))?$/.exec(targetId); if (kid && (!able(s, p) || at || targetId === 'raid')) return { ok: false, why: 'Trop jeune : adulte à 15 ans' };
  if (p.acts < 1) return { ok: false, why: 'A déjà agi cet hiver' };
  if (at) return s.enemy?.posts[+at[1] || 0] ? { ok: true, txt: s.enemy.kind === 'hiver' ? `+${SIEGE.hand} ${+at[1] ? 'bois' : 'vivres'}` : `+${force(s, p)} Force` } : { ok: false, why: '' };
  if (targetId === 'raid') return !s.raid ? { ok: false, why: '' } : s.raid.crew.length >= crewMax(s) ? { ok: false, why: `Équipage complet : ${crewMax(s)} places` } : { ok: true, txt: `Embarque : +${force(s, p)} Force` };
  const c = s.places.find(c => c.id === targetId);
  if (!c) return { ok: false, why: '' };
  const d = slots(s, c.kind);
  if (!d) return { ok: false, why: 'Cette carte agit toute seule' };
  if (frozen(s, c.kind)) return { ok: false, why: 'Pris dans la glace' };
  if (c.used >= d) return { ok: false, why: 'Plus de place cet hiver' };
  const isChief = pid === s.chief; if (kid && !['fjord', 'champ', 'baies'].includes(c.kind)) return { ok: false, why: 'Un enfant peut seulement récolter' };
  switch (c.kind) {
    case 'fjord': case 'champ': case 'baies': {
      const n = (c.kind === 'baies' ? 2 : 3) + (c.kind === 'baies' && alea(s, 'redoux') ? 2 : 0) + (c.kind === 'fjord' && alea(s, 'harengs') ? 1 : 0) - (kid ? 1 : 0) + (p.trait === 'pecheur' ? 1 : 0) + count(s, 'fumoir') + (c.kind === 'champ' ? 2 * count(s, 'moulin') : 0);
      return { ok: true, txt: `+${n} nourriture`, res: 'food', n, deed: 'food' };
    }
    case 'foret': { if (alea(s, 'loups') && force(s, p) < 2) return { ok: false, why: 'Les loups : il faut 2 Force' }; const n = 2 + (alea(s, 'chablis') ? 1 : 0) + (p.trait === 'bucheron' ? 1 : 0) + count(s, 'scierie'); return { ok: true, txt: `+${n} bois`, res: 'wood', n, deed: 'wood' }; }
    case 'drakkar': { const n = 1 + force(s, p) + (p.trait === 'pillard' ? 2 : 0); return { ok: true, txt: `+${n} or`, res: 'gold', n, deed: 'raid' }; }
    case 'marche': return s.res.wood < 2 ? { ok: false, why: 'Il faut 2 bois à vendre' } : { ok: true, txt: '−2 bois, +4 or', res: 'gold', n: 4, pay: { wood: 2 }, deed: 'raid' };
    case 'foyer': {
      if (p.age >= 55) return { ok: false, why: 'Trop âgé pour fonder une famille' }; if (p.kidY === s.year) return { ok: false, why: 'Un seul enfant par hiver' };
      const m = mate(s, p), L = m ? [] : suitors(s, p), all = m ? [] : matches(s, p), room = cap(s) - s.people.length;
      if (room < 1) return { ok: false, why: 'Plus de place : agrandis ta Maison longue, au village' }; if (m?.age >= 55) return { ok: false, why: `${m.name} est trop âgé${m.g === 'f' ? 'e' : ''}` };
      if (!m && !L.length) { if (all.length) return { ok: false, why: `${all[0].name} a déjà agi cet hiver : il faut être deux` }; return room < 2 ? { ok: false, why: 'Il faut de la place pour deux' } : s.res.gold < DOT ? { ok: false, why: `Personne à épouser ici. Faire venir quelqu’un coûte ${DOT} or` } : { ok: true, txt: 'Un mariage, +1 enfant', kids: 1, pay: { gold: DOT }, dowry: 1, deed: 'kin' }; }
      const n = Math.min(room, p.trait === 'fecond' || (m || L[0]).trait === 'fecond' ? 2 : 1);
      return { ok: true, txt: m ? `+${n} enfant${n > 1 ? 's' : ''} avec ${m.name}` : 'Fonder une famille', kids: n, pair: m ? null : L, deed: 'kin' };
    }
    case 'forge': return { ok: true, txt: '+1 Force à vie', deed: 'war' };
    case 'autel': return { ok: true, txt: 'Ennemi : −2 Force', deed: 'war' };
    case 'skald': return !isChief ? { ok: false, why: 'Le skald ne chante que le chef' } : !dominant(s) ? { ok: false, why: 'Le chef n’a encore rien accompli' } : { ok: true, txt: `+2 ${DEEDS[dominant(s)].label}`, saga: 1 };
  }
  return { ok: false, why: '' };
}

export function act(s, pid, targetId, withId) { // withId : avec qui fonder une famille
  const v = preview(s, pid, targetId), ev = [];
  if (!v.ok || v.nb) return ev;
  const p = s.people.find(p => p.id === pid); breakLaw(s, ev, banned(s, 'act', pid, targetId));
  if (targetId.startsWith('enemy')) { s.enemy.fighters.push(pid); s.enemy.at[pid] = +targetId.slice(6) || 0; s.enemy.held = { ...s.enemy.held, [pid]: p.acts }; p.acts = 0; ev.push({ t: 'fight', id: pid }); return ev; }
  if (targetId === 'raid') { s.raid.crew.push(pid); s.raid.held[pid] = p.acts; p.acts = 0; ev.push({ t: 'fight', id: pid }); return ev; }
  const c = s.places.find(c => c.id === targetId);
  c.used++; if (c.kind !== 'foyer' || !don(s, 'kin')) p.acts--; (c.who ??= []).push(pid);
  ev.push({ t: 'work', id: pid, place: c.id, kind: c.kind });
  if (v.pay) for (const r in v.pay) gain(s, ev, r, -v.pay[r]);
  if (v.res) gain(s, ev, v.res, v.n, c.id);
  if (v.kids) {
    let m = mate(s, p); if (!m) { m = v.dowry ? addPerson(s, { age: 20 + 5 * Math.floor(rnd(s) * 2), g: p.g === 'm' ? 'f' : 'm', acts: 0 }) : v.pair.find(q => q.id === withId) || v.pair[0]; if (v.dowry) ev.push({ t: 'join', id: m.id }); else { if (!don(s, 'kin')) m.acts--; c.who.push(m.id); m.stay = s.year; } p.mate = m.id; m.mate = p.id; ev.push({ t: 'wed', id: p.id, id2: m.id, a: p.name, b: m.name }); }
    const n = Math.min(cap(s) - s.people.length, p.trait === 'fecond' || m.trait === 'fecond' ? 2 : 1), par = !p.blood && m.blood ? m : p, l = legendSum(s, 'kin'); p.kidY = m.kidY = s.year;
    for (let i = 0; i < n; i++) {
      const kid = addPerson(s, { age: Math.min(ADULT, 5 * l + (law(s, 'sang') ? 5 : 0)), blood: p.blood || m.blood, acts: 0, force: 1 + Math.max(0, l - 2), par: par.id, par2: par === p ? m.id : p.id });
      if (rnd(s) < .5) kid.trait = (rnd(s) < .5 ? p : m).trait;
      ev.push({ t: 'birth', id: kid.id, from: c.id }); oathTick(s, ev, 'lit', 3);
    }
    if (m.id === s.chief) mark(s, ev, 'kin', 1);
  }
  if (c.kind === 'forge') { p.force++; ev.push({ t: 'force', id: pid }); }
  if (c.kind === 'autel') { if (s.enemy?.kind === 'hiver') s.enemy.ease += 2; else if (s.enemy) s.enemy.force = Math.max(0, s.enemy.force - 2); else s.weaken += 2; ev.push({ t: 'curse', from: c.id }); }
  if (pid === s.chief) { if (v.deed) mark(s, ev, v.deed, 1); if (v.saga) mark(s, ev, dominant(s), 2); }
  checkWin(s, ev);
  return ev;
}
// Reconduire les ordres : chacun retourne où il travaillait. Le Foyer passe en dernier, et seulement s'il reste à manger.
export function again(s, dry) {
  const ev = [], left = {}, todo = s.people.filter(p => p.last && p.acts > 0 && able(s, p) && !engaged(s, p.id)).sort((a, b) => (a.last === 'foyer') - (b.last === 'foyer') || (b.last === 'foret') - (a.last === 'foret')); let n = 0;
  for (const p of todo) { const q = s.places.filter(c => c.kind === p.last); if (dry) { left[p.last] ??= q.reduce((a, c) => a + slots(s, c.kind) - c.used, 0); if (left[p.last]-- > 0) n++; continue; }
    if (p.last === 'foyer' && s.res.food < mouths(s) + 1) continue; const c = q.find(c => preview(s, p.id, c.id).ok && !banned(s, 'act', p.id, c.id)); if (c) ev.push(...act(s, p.id, c.id)); if (s.phase !== 'play') break; }
  return dry ? n : ev;
}

// Un combattant peut quitter la ligne tant que l'hiver n'est pas passé.
export function recall(s, pid) {
  if (s.raid?.crew.includes(pid)) { s.raid.crew = s.raid.crew.filter(i => i !== pid); s.people.find(p => p.id === pid).acts = s.raid.held[pid]; return [{ t: 'recall', id: pid }]; }
  if (!s.enemy || !s.enemy.fighters.includes(pid)) return [];
  s.enemy.fighters = s.enemy.fighters.filter(i => i !== pid);
  s.people.find(p => p.id === pid).acts = s.enemy.held[pid];
  delete s.enemy.at[pid]; if (pid === s.chief) s.enemy.glorious = false;
  return [{ t: 'recall', id: pid }];
}
export function setGlorious(s, on) { if (s.enemy?.kind !== 'hiver' && s.enemy?.fighters.includes(s.chief)) s.enemy.glorious = on; }

export function price(s, k) { // ce que la carte coûte vraiment : avec le don du bâtisseur, le bois complète l'or
  let { wood: w = 0, gold: g = 0 } = CARDS[k].cost || {}; const up = maxLvl(k) > 1 ? k === 'maison' ? count(s, k) >> 1 : count(s, k) : 0; w > g ? w += up : g += up; for (const cut of [law(s, 'coffre'), alea(s, 'foire')]) if (cut) w > g ? w-- : g--; g = Math.max(0, g); const x = don(s, 'wood') ? Math.max(0, g - s.res.gold) : 0; return { ...(w + x ? { wood: w + x } : {}), ...(g - x ? { gold: g - x } : {}) };
}
export const canPay = (s, k) => Object.entries(price(s, k)).every(([r, n]) => s.res[r] >= n);
export function buyable(s, k) {
  if (!canPay(s, k)) return 'Pas assez de ressources';
  if (CARDS[k].hire && s.people.length >= cap(s)) return 'Plus de place pour loger quelqu’un';
  return '';
}
function obtain(s, ev, k) {
  const d = CARDS[k];
  if (d.hire) ev.push({ t: 'join', id: addPerson(s, { age: 25, force: 3, trait: pick(s, ['robuste', 'pillard', 'bucheron', 'pecheur']) }).id });
  else if (d.goods) for (const r in d.goods) gain(s, ev, r, d.goods[r]);
  else { const r = rank(s); ev.push({ t: 'place', id: addPlace(s, k).id, kind: k, lvl: count(s, k) }); if (rank(s) > r) { ev.push({ t: 'rank', n: rank(s) }); note(s, 'rang', { n: rank(s) }); } }
}
// Un chantier : agrandir ce qui existe déjà. La Maison longue, elle, peut se bâtir à tout moment.
export const works = s => [...new Set(['maison', ...s.places.map(p => p.kind).filter(k => !WILD.includes(k))])].map(k => { const n = count(s, k), max = maxLvl(k); return { k, n, max, price: n < max ? price(s, k) : null, why: n >= max ? 'Au plus haut' : canPay(s, k) ? '' : 'Pas assez de ressources' }; });
export function build(s, k) {
  const ev = [], o = works(s).find(o => o.k === k); if (s.phase !== 'play' || !o || o.why) return ev;
  for (const [r, n] of Object.entries(o.price)) gain(s, ev, r, -n); obtain(s, ev, k); checkWin(s, ev); return ev;
}
export function buy(s, i) {
  const k = s.offers[i], ev = [];
  if (s.phase !== 'play' || !k || buyable(s, k)) return ev;
  for (const [r, n] of Object.entries(price(s, k))) gain(s, ev, r, -n); breakLaw(s, ev, banned(s, 'buy', k));
  s.offers[i] = null;
  obtain(s, ev, k);
  checkWin(s, ev);
  return ev;
}

// Le tribut : payer pour que l'ennemi reparte. Ni butin, ni gloire.
export function payTribute(s) {
  const n = tribute(s), ev = [], king = s.enemy?.kind === 'roi';
  if (s.phase !== 'play' || n === null || s.res.gold < n) return ev;
  for (const id of [...s.enemy.fighters]) recall(s, id);
  gain(s, ev, 'gold', -n); breakLaw(s, ev, banned(s, 'tribut')); if (s.nbs[s.enemy.nb]) s.nbs[s.enemy.nb].rel = 1; s.enemy = null; s.weaken = 0; s.bro = null; note(s, king ? 'rancon' : 'tribute'); ev.push({ t: 'tribute' }); oathKo(s, ev, 'tribut'); if (king) { s.won15 = 1; checkWin(s, ev); }
  return ev;
}

// Payer le marchand pour voir d'autres cartes : 1 or, puis 2, puis 3… dans le même hiver.
export const rollCost = s => Math.max(0, 1 + s.rolls - (s.clan === 'renards' ? 1 : 0));
export function reroll(s) {
  const ev = [], n = rollCost(s);
  if (s.phase !== 'play' || s.res.gold < n) return ev;
  gain(s, ev, 'gold', -n); breakLaw(s, ev, banned(s, 'marchand')); s.rolls++; s.offers = rollOffers(s); ev.push({ t: 'roll' });
  return ev;
}

// ---------- Passage de l'hiver ----------
export function endYear(s) {
  const ev = [];
  if (s.phase !== 'play') return ev;
  s.oaths = null; breakLaw(s, ev, banned(s, 'end')); breakLaw(s, ev, banned(s, 'end')); s.queue = ['feed']; for (const c of s.places) for (const id of c.who || []) { const p = s.people.find(p => p.id === id); if (p && p.stay !== s.year) p.last = c.kind; }
  if (s.enemy) battle(s, ev);
  if (s.phase === 'won') return ev;
  if (s.raid?.crew.length) { raid(s).pool = bonus(s); s.phase = 'raid'; ev.push({ t: 'sail' }); return ev; }
  s.raid = null;
  if (s.phase === 'over') return ev;
  return resume(s, ev);
}

// Le dernier hiver ne se bat pas : on ouvre les réserves et on compte.
function longWinter(s, ev) {
  const F = front(s), win = F.every(f => f.ok); ev.push({ t: 'frost', win, posts: F.map(({ i, k, need, have, ok }) => ({ i, k, need, have, ok })) }); note(s, win ? 'degel' : 'glace'); s.enemy = null;
  if (win) { s.won15 = 1; checkWin(s, ev); } else { s.phase = 'over'; s.end = 'horde'; s.queue = []; }
}
function battle(s, ev) {
  if (s.enemy.kind === 'hiver') return longWinter(s, ev);
  const e = s.enemy, F = front(s), wall = F[0], win = wall.ok, cAt = e.fighters.includes(s.chief) ? e.at[s.chief] : -1, cIn = cAt >= 0, last = s.year === LAST_YEAR, held = F.filter(f => f.ok).length, all = held === F.length;
  ev.push({ t: 'battle', win, all, d: wall.have, f: wall.need, name: e.name, posts: F.map(({ i, k, need, have, ok }) => ({ i, k, need, have, ok })) }); note(s, win ? 'win' : 'lost', { foe: FOES[e.kind].le || (e.kind === 'clan' ? 'le ' : '') + e.name, all, led: cIn }); const av = s.nbs[e.nb];
  if (cIn) mark(s, ev, 'war', 2);
  if (win) s.vic++; if (win && cIn) oathOk(s, ev, 'venger'); oathTick(s, ev, 'tribut', 1);
  if (av) { av.rel = win ? 2 : 1; ev.push({ t: 'nbrel', n: av.rel, up: true, name: av.name, c: av.id, why: win ? 'beaten' : 'sated' }); if (win && cIn && av.blood) { note(s, 'nbfall', { old: av.name, clan: av.clan }); crownKin(s, ev, av); if (checkWin(s, ev)) return; } }
  if (win) {
    if (e.kind === 'frere' && cIn && s.bro) { const b = s.bro, back = addPerson(s, { age: b.age, g: b.g, trait: b.trait, force: b.force, blood: true, look: b.look, acts: 0, par: b.par }); back.name = b.name; book(s, back); for (let i = 0; i < b.n + 1; i++) addPerson(s, { age: 25, acts: 0 }); ev.push({ t: 'return', id: back.id, name: b.name, n: b.n + 1 }); note(s, 'return', { name: b.name }); }
    gain(s, ev, 'gold', 1 + s.year / 3 + (CLANS[s.clan].win || 0) + (all ? 2 : 0)); if (last) { s.won15 = 1; checkWin(s, ev); return; } s.queue.push('reward');
  } else {
    if (last) { s.phase = 'over'; s.end = 'horde'; s.queue = []; return; }
    const lost = Math.max(1, Math.min(5, Math.ceil((wall.need - wall.have) / 4)));
    const order = [...s.people].filter(p => p.id !== s.chief)
      .sort((a, b) => (e.at[b.id] === 0) - (e.at[a.id] === 0) || (e.fighters.includes(b.id) - e.fighters.includes(a.id)) || (adult(b) - adult(a)) || (force(s, a) - force(s, b)));
    for (const p of order.slice(0, lost)) { die(s, ev, p, 'combat'); }
    gain(s, ev, 'food', -Math.ceil(Math.max(0, s.res.food - mouths(s)) / 2)); gain(s, ev, 'gold', -Math.ceil(s.res.gold / 2)); /* le pillage n'affame pas : il prend sur le surplus */
  }
  if (don(s, 'raid') && held) gain(s, ev, 'gold', 2 * held);
  // Les autres postes : chacun a son propre enjeu, et son moins fort défenseur y tombe
  for (const f of F.slice(1)) if (!f.ok) {
    ev.push({ t: 'breach', k: f.k, i: f.i }); const w = s.people.filter(p => e.at[p.id] === f.i && p.id !== s.chief).sort((a, b) => force(s, a) - force(s, b))[0]; if (w) die(s, ev, w, 'combat');
    if (f.k === 'greniers') gain(s, ev, 'food', -Math.ceil(s.res.food / (e.kind === 'pictes' ? 1 : 2))); if (f.k === 'coffre') gain(s, ev, 'gold', -Math.ceil(s.res.gold / 2));
    if (f.k === 'chef' && !(cIn && (e.glorious || !F[cAt].ok))) { chief(s).age += 10; ev.push({ t: 'wound', id: s.chief, name: chief(s).name }); }
    if (f.k === 'berceaux') { const h = heirs(s), v = [...s.people].filter(p => p.id !== s.chief && !(h.length < 2 && p.blood)).sort((a, b) => a.age - b.age)[0]; if (v) die(s, ev, v, 'enleve'); }
    if (f.k === 'toits') { const c = s.places.filter(c => c.kind !== 'maison' && !['fjord', 'baies', 'foret', 'foyer'].includes(c.kind)).at(-1); if (c) { s.places = s.places.filter(q => q !== c); ev.push({ t: 'burn', id: c.id, kind: c.kind }); note(s, 'burn', { kind: c.kind }); } }
  }
  if (cIn && (e.glorious || !F[cAt].ok)) chiefDies(s, ev, 'combat');
  s.enemy = null; s.weaken = 0; s.bro = null;
}
function die(s, ev, p, how) { s.people = s.people.filter(q => q !== p); s.fallen++; ev.push({ t: 'death', id: p.id, name: p.name, g: p.g, how, age: p.age, trait: p.trait, blood: p.blood, look: p.look, force: p.force, mate: mate(s, p)?.name, kids: s.people.filter(q => q.par === p.id || q.par2 === p.id).length, last: p.blood && p.id !== s.chief && !heirs(s).length }); note(s, 'mort', { name: p.name, g: p.g, how, age: p.age, blood: p.blood, look: p.look, trait: p.trait }); seal(s, ev, p.id); if (count(s, 'tumulus')) gain(s, ev, 'gold', 2); }

function feed(s, ev) {
  // La faim
  const need = mouths(s), miss = Math.max(0, need - s.res.food);
  ev.push({ t: 'meal', need, miss }); if (miss) note(s, 'faim', { n: miss });
  gain(s, ev, 'food', -need);
  if (miss) {
    const order = [...s.people].filter(p => p.id !== s.chief).sort((a, b) => b.age - a.age);
    for (const p of order.slice(0, miss)) die(s, ev, p, 'faim'); oathKo(s, ev, 'faim');
  } else oathTick(s, ev, 'faim', 3);
  if (alea(s, 'rats') && s.res.food > RATS) { ev.push({ t: 'aleaend', k: 'rats' }); gain(s, ev, 'food', RATS - s.res.food); }
  if (alea(s, 'froid')) { const v = freezing(s); ev.push({ t: 'aleaend', k: 'froid', ok: !v }); if (v) die(s, ev, v, 'froid'); else gain(s, ev, 'wood', -FROID); }
  // L'âge
  const old = s.people.filter(p => rnd(s) < risk(s, p));
  for (const p of old) if (p.id !== s.chief) die(s, ev, p, 'age');
  for (const p of s.people) p.age += !adult(p) && count(s, 'nourrice') ? 10 : 5;
  const c = chief(s);
  if (c && old.includes(c)) { c.age -= 5; chiefDies(s, ev, 'age'); }
  if (s.phase === 'over' || s.phase === 'won') return;
  s.queue.push('spring');
}

function blow(s, ev) { // l'aléa de l'hiver, s'il y en a un
  if (s.year < 3 || s.year >= LAST_YEAR || rnd(s) > .5) return; const ok = Object.keys(ALEAS).filter(k => !(s.blown ??= []).includes(k) && ALEAS[k].need(s) && !(ALEAS[k].at && frozen(s, ALEAS[k].at))); if (!ok.length) return;
  const k = pick(s, ok); s.alea = { k }; s.blown.push(k); if (s.blown.length > 7) s.blown.shift(); if (k === 'brume') s.weaken += 3;
  if (k === 'fievre') { const p = s.people.filter(p => adult(p) && p.id !== s.chief).sort((a, b) => b.age - a.age)[0]; s.alea.id = p.id; p.acts = 0; } ev.push({ t: 'alea', k });
}
function spring(s, ev) {
  s.year++; s.alea = null;
  ev.push({ t: 'year', year: s.year });
  s.away = null; for (const p of s.people) p.acts = p.id === s.chief && count(s, 'cor') ? 2 : 1;
  for (const c of s.places) { c.used = 0; c.who = []; }
  const w = legendSum(s, 'wood', l => l + 1), g = legendSum(s, 'raid');
  for (const c of s.places) {
    if (c.kind === 'moutons') { if (c.n < herdMax(s)) { c.n++; ev.push({ t: 'lamb', id: c.id }); } gain(s, ev, 'food', c.n, c.id); }
    if (c.kind === 'ruche') gain(s, ev, 'gold', 1, 'kruche');
  }
  if (count(s, 'coffre')) gain(s, ev, 'gold', Math.min(4, Math.floor(s.res.gold / 5)), 'kcoffre');
  if (TERRES[s.terre].drift) gain(s, ev, 'wood', TERRES[s.terre].drift);
  for (const k in s.isles) if (ISLES[k].res && s.isles[k].loy > 0) gain(s, ev, ISLES[k].res, yieldOf(s, k), 'i' + k);
  for (const b of s.nbs) if (b.throne) gain(s, ev, 'gold', THRONE, 'nb' + b.id);
  if (rank(s) > 1) gain(s, ev, 'gold', 2); if (law(s, 'foret')) gain(s, ev, 'wood', 3); if (law(s, 'large')) gain(s, ev, 'food', 3); if (law(s, 'marchand')) gain(s, ev, 'gold', 3);
  if (w) gain(s, ev, 'wood', w, 'legend');
  if (g) gain(s, ev, 'gold', g, 'legend');
  blow(s, ev); s.offers = rollOffers(s); s.rolls = 0;
  const tg = TARGETS[s.year];
  if (tg) {
    const pool = Object.keys(OBSTACLES);
    s.raid = { v: 2, on: [], used: [], pool: 0, name: tg.name, tier: (s.year - 2) / 3, crew: [], held: {}, step: 0, loot: 0, fb: 0,
      stages: tg.f.map(f => ({ ob: pool.splice(Math.floor(rnd(s) * pool.length), 1)[0], f: Math.max(1, f + Math.floor(rnd(s) * 3) - 1) })) };
    let what = tg.what; if (s.draugr && s.year >= 5) { s.raid.name = `Tertre de ${s.draugr.name}`; what = `${s.draugr.name}, ton ancien chef, y garde sa Légende`; s.raid.stages[2] = { ob: 'draugr', f: tg.f[2] + 1 }; }
    s.raid.what = what; ev.push({ t: 'target', name: s.raid.name, what });
  }
  if (s.gel && s.year in GEL) { const k = s.gel[GEL[s.year]]; ev.push({ t: 'freeze', k, n: count(s, k) }); note(s, 'gel', { kind: k }); }
  if (doom(s) === 'roi' && COUR[s.year]) { const b = s.nbs.filter(b => !b.throne && !b.pact && b.rel > 0).sort((a, b) => b.rel - a.rel)[0]; if (b) { b.rel--; ev.push({ t: 'nbrel', n: b.rel, up: false, name: b.name, c: b.id, why: 'roi' }); } }
  if (s.year === 10 && s.destins.includes('guerre')) ev.push({ t: 'omen', k: doom(s) });
  nbYear(s, ev);
  if (checkWin(s, ev)) return;
  if (BATTLES[s.year]) {
    const k = foeKind(s, s.year), e = FOES[k], name = foeName(s, s.year), av = avenger(s, s.year);
    s.enemy = { name, kind: k, force: Math.max(0, foeBase(s, s.year) - s.weaken), fighters: [], glorious: false, held: {}, at: {}, posts: k === 'hiver' ? planOf(s, s.year) : ['mur', ...planOf(s, s.year)], ease: s.weaken, ...(av && { nb: av.id }) };
    ev.push({ t: 'enemy', name, rule: e.rule, txt: e.txt, say: planOf(s, s.year).map(k => PLANS[k].say) });
  }
  const talk = secrets(s).find(o => o.l.born < s.year && o.who.id !== s.chief && rnd(s) < .25);
  if (talk) { s.leak = talk.l.id; s.event = 'temoin'; s.phase = 'event'; return; }
  const nb = !s.enemy && nbEvent(s); if (nb) { s.event = nb; s.phase = 'event'; return; }
  if (!s.enemy && s.year > 3 && s.year < 14) { const told = s.told ??= [], k = !told.includes('tisse') ? s.year % 3 === 1 && rnd(s) < .8 && 'tisse' : !told.includes('p_chien') && hit(s, 'tisse') && rnd(s) < .7 && 'p_chien'; if (k) { s.event = k; told.push(k); s.phase = 'event'; return; } } // la couverture, puis le chien
  if (!s.enemy && (s.year % 3 === 1 || rnd(s) < .45)) {
    const old = Object.keys(EVENTS).filter(k => EVENTS[k].past && k !== 'p_chien' && !(s.told ??= []).includes(k) && EVENTS[k].past(s)); if (old.length && rnd(s) < .6) { s.event = pick(s, old); s.told.push(s.event); s.phase = 'event'; return; } // le passé d'abord
    const pool = Object.keys(EVENTS).filter(k => !EVENTS[k].x && !EVENTS[k].past && !s.seen.includes(k) && (!EVENTS[k].need || EVENTS[k].need(s)));
    if (pool.length) { s.event = pick(s, pool); s.seen.push(s.event); if (s.seen.length > 14) s.seen.shift(); s.phase = 'event'; return; }
  }
  s.phase = 'play';
}

// Déroule la file jusqu'à ce qu'une décision du joueur soit nécessaire.
function resume(s, ev) {
  while (s.queue.length) {
    const step = s.queue.shift();
    if (step === 'spring') { spring(s, ev); return ev; }
    if (step === 'feed') { feed(s, ev); if (s.phase === 'over' || s.phase === 'won') return ev; continue; }
    if (step === 'reward') { s.phase = 'reward'; s.rewards = rollOffers(s, 3, true); return ev; }
    if (step === 'tale') { s.phase = 'tale'; return ev; }
    if (step === 'testament') { s.wills = s.year < LAST_YEAR ? wills(s) : []; if (!s.wills.length) continue; s.phase = 'testament'; return ev; }
    if (step === 'heir') { s.phase = 'heir'; return ev; }
    if (step === 'oath') { s.oaths = shuffle(s, Object.keys(OATHS).filter(k => OATHS[k].need(s))).slice(0, 3); if (s.slain && s.oaths.length && OATHS.venger.need(s) && !s.oaths.includes('venger')) s.oaths[0] = 'venger'; continue; } // facultatif : proposé sur la fiche du chef, jusqu'à la fin de l'hiver
  }
  s.phase = 'play';
  return ev;
}

export function chooseHeir(s, id) {
  const p = heirs(s).find(p => p.id === id);
  if (s.phase !== 'heir' || !p) return [];
  const lw = banned(s, 'heir', id), ev = [{ t: 'crown', id }], j = slighted(s, id), h = legacy(s, p);
  s.chief = id; s.reigns++; note(s, 'crown', { id, name: p.name, g: p.g, age: p.age, par: p.par, over: j?.name, overG: j?.g }); if (h) { s.marks[h.deed] = 2; ev.push({ t: 'heritage', deed: h.deed, name: h.name }); } s.queue.unshift('oath'); seal(s, ev, id); // devenu chef, le témoin protège le mensonge
  breakLaw(s, ev, lw); if (law(s, 'aine')) p.force += 2;
  if (count(s, 'cor') && p.acts === 1) p.acts = 2;
  for (const k in s.isles) { const c = s.isles[k]; if (c.loy > 0 && --c.loy === 0) ev.push({ t: 'rebel', k, name: c.name }); } // les colons avaient juré fidélité au précédent
  if (j) { s.jilted = j.id; s.event = 'frere'; s.phase = 'event'; return ev; }
  return resume(s, ev);
}
export function chooseReward(s, i) {
  if (s.phase !== 'reward' || !s.rewards[i]) return [];
  const ev = [];
  obtain(s, ev, s.rewards[i]); s.rewards = null;
  if (checkWin(s, ev)) return ev;
  return resume(s, ev);
}
export function chooseRaid(s, k) {
  const ev = [], o = s.phase === 'raid' && raidOptions(s).find(o => o.k === k);
  if (!o || o.why) return ev;
  const q = s.raid, st = q.stages[q.step], ob = OBSTACLES[st.ob], dr = () => q.step < 3 && q.stages[2].ob === 'draugr';
  let end = k === 'home', full = false; const team = k === 'force' ? [...q.on] : [];
  if (k === 'force') { q.pool -= raidState(s).help; const doom = team.filter(id => q.used.includes(id)); q.used = [...new Set([...q.used, ...team])]; q.crew = q.crew.filter(i => !doom.includes(i)); q.used = q.used.filter(i => !doom.includes(i)); q.doom = doom; } q.on = [];
  if (k === 'flash') { ev.push({ t: 'flash', txt: ob.fb }); gain(s, ev, ob.res, -flashCost(s)); q.fb++; }
  if (k === 'hold' && dr()) freeDraugr(s, ev, 0);
  if ((k === 'force' || k === 'calm') && st.ob === 'draugr') freeDraugr(s, ev, k === 'calm' ? 1 : 0);
  if (k === 'hold') { while (q.step < 3) q.loot += lootAt(s, q.step++); end = full = true; ev.push({ t: 'hold' }); mark(s, ev, 'raid', 2); }
  else if (!end) {
    q.loot += lootAt(s, q.step++); ev.push({ t: 'pass', step: q.step, loot: q.loot, how: k, team }); for (const id of q.doom || []) die(s, ev, s.people.find(p => p.id === id), 'raid'); q.doom = null;
    if (q.crew.includes(s.chief)) mark(s, ev, 'raid', 1);
    if (q.step === 3) end = full = true;
  }
  if (!end) return ev;
  ev.push({ t: 'home', loot: q.loot, full });
  gain(s, ev, 'gold', q.loot);
  if (full) { s.treasures++; note(s, 'treasure', { name: q.name }); oathOk(s, ev, 'large'); ev.push({ t: 'treasure', n: s.treasures }); s.queue.unshift('reward'); }
  if (k === 'hold') chiefDies(s, ev, 'combat');
  s.raid = null;
  if (checkWin(s, ev) || s.phase === 'over') return ev;
  s.phase = 'play';
  return resume(s, ev);
}
export function eventOptions(s) {
  const e = EVENTS[s.event];
  return ['a', 'b', 'c'].filter(k => e[k]).map(k => ({ k, t: typeof e[k].t === 'function' ? e[k].t(s) : e[k].t, d: typeof e[k].d === 'function' ? e[k].d(s) : e[k].d, why: e[k].ok && !e[k].ok(s) ? typeof e[k].why === 'function' ? e[k].why(s) : e[k].why : '', law: e[k].law && law(s, e[k].law) || null }));
}
export const eventText = s => { const e = EVENTS[s.event], f = v => typeof v === 'function' ? v(s) : v; return { title: f(e.title), txt: f(e.txt), since: e.past?.(s)?.y || 0 }; };
export function chooseEvent(s, k) {
  const o = EVENTS[s.event]?.[k], ev = [];
  if (s.phase !== 'event' || !o || (o.ok && !o.ok(s))) return ev;
  s.phase = 'play';
  o.run(s, ev);
  if (checkWin(s, ev) || s.phase === 'over') return ev;
  return resume(s, ev);
}

// ---------- Conséquences : la règle elle-même, jouée sur une copie, dit ce qui va se passer ----------
const twin = (s, r = 0) => { const c = JSON.parse(JSON.stringify(s)); c.rng = (c.rng + r) | 0; return c; };
const snap = s => ({ food: s.res.food, wood: s.res.wood, gold: s.res.gold, n: s.people.length, need: mouths(s), cap: cap(s), weaken: s.weaken, rel: s.nbs.map(b => b.rel), marks: { ...s.marks }, chief: s.chief, leg: chief(s) ? legendIf(s, false) : null });
export function outcome(s, k) { // ce que cette réponse change, en dehors du hasard
  const o = EVENTS[s.event]?.[k]; if (!o || (o.ok && !o.ok(s))) return null; const a = snap(s), [x, y] = [0, 7919].map(r => { const c = twin(s, r); c.phase = 'play'; o.run(c, []); return snap(c); }), same = f => JSON.stringify(f(x)) === JSON.stringify(f(y)), out = { a, b: x, foe: nextEnemy(s) };
  for (const f of ['food', 'wood', 'gold', 'n', 'weaken', 'rel', 'marks', 'chief']) if (!same(q => q[f])) x[f] = a[f]; return out;
}
export function foresee(s) { // la bataille, si on la livrait maintenant
  if (!s.enemy || s.enemy.kind === 'hiver') return null; const c = twin(s), ev = [], g = c.res.gold, f = c.res.food, b = c.chief; battle(c, ev);
  return { win: ev.find(e => e.t === 'battle').win, all: ev.find(e => e.t === 'battle').all, dead: ev.filter(e => e.t === 'death').map(e => e.name), chief: ev.some(e => e.t === 'chiefDeath'), gold: c.res.gold - g, food: c.res.food - f, end: c.phase === 'over', card: c.queue.includes('reward'), burnt: ev.find(e => e.t === 'burn')?.kind || null };
}
