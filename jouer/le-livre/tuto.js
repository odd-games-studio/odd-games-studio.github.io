// Le tuto se joue pendant la toute première partie. Une leçon : t le texte, ou ce que le halo montre, b le mot du bouton,
// ok elle est acquise, si elle a lieu d'être, seul les seules pages qu'on peut poser, range elles se posent dans l'ordre sans se reprendre.
const deux = ['loup', 'auberge'];
export const LECONS = {
  choix1: [
    { t: "La dernière page est déjà écrite : <b>il meurt devant la mer.</b> Fais-la mentir.", ou: () => ['mer'], b: 'Comment ?', seul: [], range: true },
    { t: "<b>Sa vie.</b> À zéro, il meurt, et l'histoire s'arrête.", ou: () => ['#vie'], b: 'Et là ?', seul: [], range: true },
    { t: '<b class="b">Son courage.</b> C\'est sa force contre les dangers. Il grandit quand il gagne.', ou: () => ['#courage'], b: "D'accord", seul: [], range: true },
    { t: 'Tu écris le milieu. <b>Pose le loup</b> dans le livre : clique dessus, ou fais-le glisser.', ou: g => ['carte', g.carte('loup')], ok: g => g.ids().includes('loup'), seul: ['loup'], range: true },
    { t: 'Le loup a <b class="r">3 de force</b>. Lui, <b class="b">1 de courage</b>. Il lui manque 2 : <b>il perd 2 vies</b>. Tout est toujours écrit d\'avance, sous la page.', ou: () => ['zone', 0], b: 'Et ensuite ?', seul: [], range: true },
    { t: "Il est blessé. <b>Pose l'auberge</b> juste après.", ou: g => ['carte', g.carte('auberge')], ok: g => g.ids().includes('auberge'), seul: deux, range: true },
    { t: "On le soigne, il se fait une amie. Et s'il dormait <b>avant</b> de croiser le loup ? <b>Fais glisser l'auberge sur le loup</b> pour les échanger.", ou: () => ['deux'], ok: g => g.ids()[0] === 'auberge' && g.ids()[1] === 'loup', seul: deux },
    { t: "Reposé, il a <b class=\"b\">3 de courage</b> : assez pour tuer le loup sans perdre de vie. Mais plus d'amie, plus de loup épargné. <b>Une autre histoire.</b>", ou: () => ['deux'], b: 'Je vois', seul: deux },
    { t: "Garde l'ordre que tu préfères, puis <b>choisis une troisième page</b>.", ou: () => ['main'], ok: g => g.pret() },
    { t: "C'est ton histoire. <b>Lis-la.</b>", ou: () => ['#lire'] },
  ],
  lu1: [{ t: "Ce qu'il vit peut laisser un signet. <b class=\"b\">Bleu</b>, on l'aidera. <b class=\"r\">Rouge</b>, on viendra lui réclamer. <b>Plus un signet attend, plus il revient fort.</b>", ou: g => g.signets() ? ['signets'] : null }],
  choix2: [
    { t: "<b>La bougie est la patience du lecteur.</b> Elle brûle à chaque lecture. À zéro, il referme le livre. Les dangers et les retours la rallument.", ou: () => ['#lecteur'], b: "D'accord" },
    { t: 'Une page au bord <b class="b">bleu</b> ou <b class="r">rouge</b> rappelle un signet du même lieu. <b>Pose-la</b>, et regarde qui revient. Ou laisse-le attendre.', si: g => g.appel() >= 0 || g.ids().some(x => x), ou: g => g.appel() >= 0 ? ['carte', g.appel()] : null, b: 'Compris' },
  ],
  choix3: [
    { t: 'Au bout du livre, <b>sa vie et son courage s\'additionnent</b>. Ensemble, ils doivent dépasser la mer. Le compte est écrit là.', ou: () => ['mer'], b: "D'accord" },
    { t: 'Et le lecteur a maintenant <b>une envie</b>. Comble-la, et la bougie remonte.', ou: () => ['#lecteur'], b: 'Compris' },
  ],
  choix4: [{ t: "Tu peux <b>laisser une case vide</b> : le livre l'écrira seul. Le lecteur adore être surpris, mais les dangers du livre sont plus forts.", ou: () => ['zone', 2], b: 'Compris' }],
  choix5: [{ t: 'Le livre ne retient que <b>trois signets</b>. Un <b class="r">signet rouge</b> jamais rappelé attend devant la mer, et la rend plus forte.', ou: g => g.signets() ? ['signets'] : ['mer'], b: 'Compris' },
    { t: "Une page t'encombre ? <b>Brûle-la à la bougie</b> : fais-la glisser sur la flamme. Une autre arrive, mais la mer monte. Une seule par lecture.", ou: () => ['bougie'], b: 'Compris' }],
  choix6: [{ t: "Devant la mer, <b>un seul signet</b> entrera dans la dernière phrase. <b class=\"b\">Un ami gardé jusque-là compte double.</b> Le meilleur est écrit sous la mer.", ou: () => ['mer'], b: 'Compris' }, { t: 'Tu sais tout. Les dangers grandissent jusqu\'au bout. <b>À toi d\'écrire la fin.</b>', b: 'Écrire' }],
};
