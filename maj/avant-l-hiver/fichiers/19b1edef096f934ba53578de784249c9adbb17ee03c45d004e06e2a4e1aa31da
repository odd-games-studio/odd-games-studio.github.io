// L'arbre brodé : quarante motifs. Quatre branches partent du centre (toi et lui), chacune se sépare en deux,
// et deux fils voisins se croisent. x,y : la place sur une toile de 1600 par 780. t : le dessin, entre -1 et 1.
const { sin, cos, PI } = Math, T2 = 2 * PI;
export const LT = 1600, HT = 780, CX = 800, CY = 390;
const A = (x, y, r, a = 0, b = T2, n = 16, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [x + cos(t) * r, y + sin(t) * ry]; });
const Sp = (x, y, r, n = 2.2, s = 1) => Array.from({ length: 34 }, (_, i) => { const t = i / 33, a = s * t * n * T2; return [x + cos(a) * r * (.1 + .9 * t), y + sin(a) * r * (.1 + .9 * t)]; });
const flamme = (x, y, k) => [[0, -.95], [.18, -.45], [.62, -.02], [.52, .6], [0, .88], [-.52, .6], [-.6, .05], [-.25, -.3], [0, -.95]].map(([a, b]) => [x + a * k, y + b * k]);
const patte = (x, y, k) => [A(x, y + .28 * k, .34 * k, 0, T2, 12, .28 * k), A(x - .42 * k, y - .12 * k, .13 * k, 0, T2, 8, .19 * k), A(x, y - .34 * k, .13 * k, 0, T2, 8, .2 * k), A(x + .42 * k, y - .12 * k, .13 * k, 0, T2, 8, .19 * k)];
// places d'une branche, comptées depuis le centre ; g : le sens de chaque fil
const G = [[165, 98], [292, 84], [414, 114], [530, 84], [640, 108], [236, 214], [352, 268], [472, 234], [598, 272]], SENS = { r: [-1, -1], v: [1, -1], b: [1, 1], o: [-1, 1] };
const COUT = [1, 2, 3, 4, 6, 2, 3, 4, 6];
const branche = (f, L) => L.map((q, i) => ({ ...q, f, x: CX + SENS[f][0] * G[i][0], y: CY + SENS[f][1] * G[i][1], c: { [f]: COUT[i] }, grand: i === 4 || i === 8 ? 1 : 0, de: i ? [L[i === 5 ? 0 : i - 1].id] : [] }));
const croise = (f, g, x, y, de, q) => ({ ...q, f, f2: g, x: CX + x, y: CY + y, c: { [f]: 3, [g]: 3 }, de, croise: 1 });

export const MOTIFS = [
  ...branche('r', [
    { id: 'pas', n: 'Du même pas', d: 'Côte à côte, vous marchez tous les deux un peu plus vite.', t: [...patte(-.4, .3, .85), A(.5, -.42, .2, 0, T2, 12, .34), A(.5, .12, .15, 0, T2, 10, .13)] },
    { id: 'cote', n: 'Côte à côte', d: 'Tant qu\'il marche près de toi, le froid mord presque deux fois moins.', t: [A(-.32, 0, .5), A(.32, 0, .5)] },
    { id: 'front', n: 'Front contre front', d: 'Te serrer contre lui te réchauffe presque deux fois plus, aussi souvent que tu veux.', t: [A(-.62, .1, .60, -1.25, 1.25), A(.62, .1, .60, PI - 1.25, PI + 1.25), [[-.42, -.47], [-.62, -.88], [-.8, -.45]], [[.42, -.47], [.66, -.95], [.86, -.4]]] },
    { id: 'dos', n: 'Roulé contre toi', d: 'S\'il dort contre toi, tu te réveilles avec bien plus de chaleur.', t: [A(0, .06, .78, -.5, 4.6, 24), [[.06, -.72], [.42, -.62], [.5, -.2], [.1, 0]], A(.12, .1, .3, .2, 3.6, 12)] },
    { id: 'souffle', n: 'Un seul souffle', d: 'Une fois par étape, quand tu tombes de froid, il te relève. Aucun jour perdu.', t: [Array.from({ length: 41 }, (_, i) => { const a = i / 40 * T2; return [.92 * sin(a), .52 * sin(2 * a)]; }), A(-.48, 0, .13, 0, T2, 10), A(.48, 0, .13, 0, T2, 10)] },
    { id: 'pain', n: 'Le même pain', d: 'Ce que l\'un mange nourrit aussi l\'autre.', t: [A(0, .35, .85, PI, T2, 16, .85), [[-.85, .36], [0, .44], [.85, .36]], [[.06, -.5], [-.08, -.22], [.1, .02], [-.02, .42]]] },
    { id: 'accourt', n: 'Il accourt', d: 'Quand il revient vers toi, il court une fois et demie plus vite.', t: [[[.85, -.6], [-.1, -.55], [-.75, .1], [-.1, .62], [.6, .55]], [[.3, .3], [.62, .55], [.32, .85]], [[.8, -.2], [.2, -.16]], [[.9, .12], [.4, .14]]] },
    { id: 'voix', n: 'Te savoir là', d: 'Près de toi, il reprend courage deux fois plus vite. Et il en perd deux fois moins le lendemain.', t: [A(-.6, .1, .2, 0, T2, 12), A(-.6, .1, .55, -.8, .8, 10), A(-.6, .1, .95, -.75, .75, 12), A(-.6, .1, 1.38, -.6, .6, 14)] },
    { id: 'coeurs', n: 'Deux cœurs', d: 'Quand vous êtes ensemble, celui qui va bien porte l\'autre : sa chaleur et son courage s\'égalisent vers le haut.', t: [[[0, .85], [-.75, .1], [-.72, -.45], [-.32, -.66], [0, -.28], [.32, -.66], [.72, -.45], [.75, .1], [0, .85]], [[0, .4], [-.3, .08], [-.26, -.14], [0, .02], [.26, -.14], [.3, .08], [0, .4]]] }]),
  ...branche('v', [
    { id: 'file', n: 'Pattes légères', d: 'Il court un peu plus vite, toujours.', t: [...patte(-.35, .42, .7), ...patte(.38, -.36, .7)] },
    { id: 'loin', n: 'Loin devant', d: 'Loin de toi, il perd courage deux fois moins vite.', t: [[[-.95, .5], [-.7, .38]], [[-.45, .26], [-.2, .13]], [[.05, 0], [.3, -.13]], [[.3, -.62], [.9, -.45], [.62, .1]]] },
    { id: 'foulee', n: 'Longues foulées', d: 'Envoyé seul, il court encore un quart plus vite.', t: [[[-.95, .5], [-.5, -.3], [0, .45]], [[0, .45], [.45, -.45], [.95, .35]], [[-.75, .8], [.75, .8]]] },
    { id: 'gueule', n: 'Double prise', d: 'Il rapporte deux choses à la fois.', t: [[[-.85, -.1], [-.2, -.62], [.75, -.55]], [[-.85, .1], [-.2, .66], [.72, .6]], A(.12, -.2, .17, 0, T2, 10), A(.42, .22, .17, 0, T2, 10)] },
    { id: 'ouvre', n: 'Celui qui ouvre', d: 'Il traverse même le soir, et le mauvais temps ne vous arrête plus.', t: [[[-.8, .85], [0, .3], [.8, .85]], [[-.62, .4], [0, -.05], [.62, .4]], [[-.42, 0], [0, -.35], [.42, 0]], A(0, -.7, .19, 0, T2, 12)] },
    { id: 'gratte', n: 'Il gratte', d: 'Avec sa première trouvaille du jour, il rapporte aussi des racines.', t: [[[-.55, -.7], [-.45, 0], [-.6, .55]], [[0, -.8], [.05, 0], [-.05, .65]], [[.55, -.7], [.5, 0], [.45, .55]], [[-.9, .88], [.9, .88]]] },
    { id: 'nez', n: 'Nez fin', d: 'Quand tu es lui, tout ce qui se ramasse a une odeur, des deux côtés.', t: [[[-.36, .3], [.36, .3], [0, .75], [-.36, .3]], [[-.6, .05], [-.35, -.2], [-.6, -.45], [-.38, -.8]], [[0, .05], [.2, -.2], [-.05, -.45], [.15, -.85]], [[.6, .05], [.8, -.2], [.55, -.45], [.75, -.8]]] },
    { id: 'tard', n: 'Œil de nuit', d: 'Le soir tombe bien plus tard : il a le temps de repartir.', t: [[[-.92, 0], [-.4, -.5], [.4, -.5], [.92, 0], [.4, .5], [-.4, .5], [-.92, 0]], A(0, 0, .3), [[0, -.2], [0, .2]]] },
    { id: 'detour', n: 'Le détour connu', d: 'Contourner un passage prend un jour de moins.', t: [[[-.9, .8], [-.85, -.35], [-.2, -.75], [.45, -.6], [.6, 0]], [[.3, -.22], [.62, .06], [.86, -.28]], [[-.3, .8], [-.25, .25]], [[.1, .85], [.12, .4]], [[.5, .8], [.5, .5]]] }]),
  ...branche('b', [
    { id: 'lit', n: 'Lire les spirales', d: 'Les pierres et les cercles donnent un brin de fil de plus.', t: [Sp(0, 0, .82, 2.4)] },
    { id: 'veille', n: 'Il ne gronde plus', d: 'Même quand il monte la garde, le visiteur vient.', t: [A(0, -.25, .85, .35, PI - .35, 14, .75), [[-.6, .3], [-.78, .58]], [[-.2, .5], [-.26, .85]], [[.2, .5], [.26, .85]], [[.6, .3], [.78, .58]]] },
    { id: 'offrande', n: 'Offrande', d: 'Celui qui vient la nuit laisse aussi une chose utile pour la suite.', t: [A(0, .05, .78, .08, PI - .08, 14, .72), [[-.9, .1], [0, .16], [.9, .1]], A(0, -.32, .22, 0, T2, 12)] },
    { id: 'mains', n: 'Mains ouvertes', d: 'Une pierre rendue à une arche éloigne l\'hiver de deux jours au lieu d\'un.', t: [[[-.9, -.25], [-.72, .35], [-.2, .72], [-.02, .45]], [[.9, -.25], [.72, .35], [.2, .72], [.02, .45]], Sp(0, -.25, .34, 1.8)] },
    { id: 'passe', n: 'Passeur', d: 'Une pierre gravée ouvre n\'importe quel passage.', t: [[[-.8, .92], [-.8, -.1], [-.55, -.68], [0, -.92], [.55, -.68], [.8, -.1], [.8, .92]], Sp(0, .1, .46, 2.3)] },
    { id: 'abri', n: 'L\'abri des pierres', d: 'Près des pierres dressées, tu te réchauffes, même en plein jour.', t: [[[-.85, .75], [-.72, -.55], [-.5, -.6], [-.42, .75]], [[-.12, .75], [-.08, -.85], [.18, -.8], [.2, .75]], [[.48, .75], [.52, -.4], [.78, -.45], [.86, .75]]] },
    { id: 'sillage', n: 'Dans leurs pas', d: 'La neige ne te ralentit presque plus.', t: [A(-.45, .5, .18, 0, T2, 10, .3), A(.1, .02, .18, 0, T2, 10, .3), A(-.3, -.5, .18, 0, T2, 10, .3), [[.55, -.7], [.8, -.5]], [[.62, .1], [.88, .2]], [[.4, .7], [.66, .84]]] },
    { id: 'vents', n: 'Le vent les contourne', d: 'Le vent et la nuit te prennent deux fois moins de chaleur.', t: [[[-.95, -.25], [.3, -.25], [.62, -.5], [.4, -.8], [.12, -.62]], [[-.95, .1], [.7, .1], [.92, .38], [.68, .62], [.45, .46]], [[-.7, .45], [.05, .45], [.2, .7], [0, .88]]] },
    { id: 'hesite', n: 'L\'hiver hésite', d: 'Une étape sur deux, l\'hiver ne gagne pas de jour sur vous.', t: [[[0, -.9], [0, .9]], [[-.78, -.45], [.78, .45]], [[.78, -.45], [-.78, .45]], A(0, 0, .42, 0, T2, 6)] }]),
  ...branche('o', [
    { id: 'bois', n: 'Petit bois', d: 'Une branche jetée au feu le remonte d\'un cran de plus.', t: [[[-.85, .6], [.7, -.45]], [[-.7, -.5], [.85, .55]], [[.1, -.05], [.35, -.62]], [[-.2, .15], [-.5, -.1]]] },
    { id: 'feu', n: 'Bon feu', d: 'Le feu du soir commence deux crans plus haut.', t: [flamme(0, 0, 1), [[0, .1], [.22, .42], [0, .7], [-.2, .42], [0, .1]]] },
    { id: 'lapin', n: 'Rien ne se perd', d: 'Un lapin cuit donne trois parts au lieu de deux.', t: [A(0, .3, .5, 0, T2, 16, .52), [[-.2, -.18], [-.42, -.8], [-.16, -.92], [-.02, -.22]], [[.12, -.2], [.3, -.88], [.52, -.72], [.3, -.12]], A(.46, .7, .14, 0, T2, 8)] },
    { id: 'seve', n: 'Main légère', d: 'La résine ne s\'épuise plus : elle te reste après chaque mélange.', t: [[[0, -.9], [.52, .1], [.42, .65], [0, .86], [-.42, .65], [-.52, .1], [0, -.9]], A(-.02, .3, .26, .4, 2.2, 8)] },
    { id: 'braise', n: 'Braise portée', d: 'Tu emportes une braise du feu : le lendemain, le froid mord deux fois moins.', t: [[[-.7, .1], [-.55, .8], [.55, .8], [.7, .1], [-.7, .1]], [[-.7, .1], [-.5, -.75], [.5, -.75], [.7, .1]], flamme(0, .42, .3)] },
    { id: 'poches', n: 'Grandes poches', d: 'Deux places de plus dans le sac.', t: [[[-.72, -.5], [-.7, .7], [0, .8], [.7, .7], [.72, -.5]], [[-.85, -.55], [0, -.62], [.85, -.55]], [[-.72, -.45], [-.3, .02], [0, .12], [.3, .02], [.72, -.45]]] },
    { id: 'coutures', n: 'Coutures solides', d: 'Ce que vous portez tient une étape de plus.', t: [[[-.9, .3], [-.3, -.1], [.3, .1], [.9, -.3]], [[-.68, -.22], [-.5, .48]], [[-.24, -.42], [-.1, .32]], [[.2, -.3], [.3, .44]], [[.58, -.52], [.72, .22]]] },
    { id: 'noeud', n: 'Nœud coulant', d: 'La corde et la torche ne s\'usent plus : tu les gardes.', t: [[[-.95, .7], [-.4, .35], [.3, .05], [.62, -.35], [.3, -.75], [-.15, -.62], [-.32, -.2], [0, .2], [.45, .48], [.95, .72]]] },
    { id: 'rien', n: 'Faire avec rien', d: 'Une seule branche suffit pour passer n\'importe où.', t: [[[-.5, .2], [-.62, -.35]], [[-.22, 0], [-.26, -.78]], [[.08, -.02], [.12, -.88]], [[.36, .08], [.5, -.62]], [[.5, .38], [.88, .05]], [[-.5, .2], [-.42, .75], [0, .92], [.36, .78], [.5, .38], [.36, .08], [.08, -.02], [-.22, 0], [-.5, .2]]] }]),
  croise('r', 'v', 0, -262, ['pain', 'gratte'], { id: 'regard', n: 'Un seul regard', d: 'Quand tu es lui, le jour passe presque deux fois moins vite.', t: [[[-.95, -.1], [-.5, -.45], [-.05, -.1], [-.5, .25], [-.95, -.1]], [[.05, -.1], [.5, -.45], [.95, -.1], [.5, .25], [.05, -.1]], A(-.5, -.1, .1, 0, T2, 8), A(.5, -.1, .1, 0, T2, 8), [[-.5, .62], [0, .8], [.5, .62]]] }),
  croise('v', 'b', 478, 0, ['foulee', 'offrande'], { id: 'deterre', n: 'Il déterre', d: 'Après chaque passage, il gratte la terre et trouve une pierre gravée.', t: [Sp(0, -.3, .42, 2), [[-.9, .3], [-.4, .72], [.4, .72], [.9, .3]], [[-.3, .95], [-.36, .72]], [[.3, .95], [.36, .72]]] }),
  croise('b', 'o', 0, 262, ['abri', 'poches'], { id: 'quatre', n: 'Tout se répond', d: 'Une pierre rendue à une arche te donne un brin de chaque fil.', t: [[[0, 0], [0, -.9]], [[0, 0], [.9, 0]], [[0, 0], [0, .9]], [[0, 0], [-.9, 0]], A(0, 0, .5)] }),
  croise('o', 'r', -478, 0, ['lapin', 'front'], { id: 'soupe', n: 'La même gamelle', d: 'Si vous avez mangé tous les deux, vous repartez au matin en pleine forme.', t: [A(0, .1, .8, 0, PI, 16, .75), [[-.95, .1], [.95, .1]], [[-.3, -.2], [-.15, -.45], [-.32, -.7], [-.18, -.92]], [[.25, -.2], [.4, -.45], [.22, -.7], [.38, -.92]]] })];
