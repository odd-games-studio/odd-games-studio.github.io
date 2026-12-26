// Les gens : ceux qu'on connaît déjà et qui te snobent, ceux que personne ne connaît et qu'on fait monter, les cours de théâtre. Les règles, sans images.
import{lien,aimer,LIEUX}from'./affaires.js';import{service,etageDe}from'./immeuble.js';import{partenaire}from'./amours.js';
const borne=(x,a,b)=>Math.max(a,Math.min(b,x)),e=p=>p.g==='f'?'e':'',il=p=>p.g==='f'?'elle':'il',Il=p=>p.g==='f'?'Elle':'Il',pre=p=>p.nom.split(' ')[0];
export const T1={snob:1.05,seuil:24,gros:18,cours:300,sem:5,places:2,gain:.8,film:.25,scene:.2,bon:.15,...globalThis.process?.env?.TREG?JSON.parse(process.env.TREG):{}};
// id, nom, genre, métier, talents, célébrité, ego, caractère, visage, âge, studio
const N=(id,nom,g,metier,t,cel,ego,trait,visage,studio=null)=>({id,nom,g,metier,t,cel,ego,trait,visage,loy:0,studio,films:0,repos:0,diner:-99});
export const NOUVEAUX=()=>[
 N('vera','Vera Lindt','f','acteur',[5,4,2,3],92,90,'Perfectionniste',41),N('max','Max Corvin','m','acteur',[2,2,5,3],86,75,'Vénal',42,'large'),N('celeste','Céleste Amari','f','acteur',[4,2,2,5],78,35,'Généreux',43),N('augustin','Augustin Roy','m','acteur',[4,4,3,4],74,80,'Génie',44,'minerve'),N('leo','Léo Santi','m','acteur',[4,1,3,4],64,65,'Fêtard',45),N('dolores','Dolorès Vega','f','acteur',[3,5,4,1],70,85,'Ambitieux',46,'large'),
 N('basile','Basile Petit','m','acteur',[1,1,1,2],1,15,'Fidèle',51),N('zoe','Zoé Kanté','f','acteur',[1,1,2,1],2,45,'Fêtard',52),N('ernest','Ernest Vidal','m','acteur',[1.5,2,1,1],0,10,'Généreux',53),N('lila','Lila Moreno','f','acteur',[2,1,1,1],4,55,'Ambitieux',54),N('jules','Jules Ferrand','m','acteur',[1.5,1,1,1],7,70,'Vénal',55),N('colette','Colette Marin','f','acteur',[1,1,1,2],1,25,'Fidèle',56),N('samir','Samir Haddad','m','acteur',[1,1.5,2,1],3,40,'Génie',57),N('agathe','Agathe Brun','f','acteur',[1,2,1,1],2,20,'Perfectionniste',58),N('theo','Théo Blanc','m','acteur',[1,1,2,1.5],3,35,'Jaloux',59),
 N('wilma','Wilma Stern','f','real',[4,5,2,3],80,70,'Génie',61,'minerve'),N('orson','Orson Bell','m','real',[2,3,5,4],72,85,'Vénal',62,'large'),N('remi','Rémi Cordier','m','real',[1.5,1,1,2],2,40,'Jaloux',63),N('yuki','Yuki Tanabe','f','real',[1,2,2,1],3,30,'Perfectionniste',64)];
export const AGE={sacha:29,paul:58,nora:52,gus:36,ines:33,oscar:42,mila:25,tom:34,lise:31,marcel:61,anna:37,dany:28,rose:30,karl:44,hugo:40,jeanne:35,vera:43,max:45,celeste:38,augustin:70,leo:33,dolores:42,basile:24,zoe:23,ernest:68,lila:26,jules:27,colette:57,samir:30,agathe:25,theo:29,wilma:62,orson:55,remi:36,yuki:28};
const LIENS=[['vera','lise',-45],['celeste','rose',40],['leo','dany',45],['leo','celeste',-55],['augustin','jeanne',40],['wilma','nora',-35],['orson','oscar',35],['ernest','colette',30],['zoe','theo',25],['basile','mila',20],['samir','agathe',15],['yuki','sacha',25],['max','dolores',60],['remi','gus',30],['jules','lila',-15],['vera','augustin',30]];
// ce qu'on sait d'eux avant de les voir jouer
export const AVANT={basile:'Livre des pizzas. Répète ses textes à vélo.',zoe:'Danse dans le métro le week-end.',ernest:'Facteur à la retraite. Voulait faire du théâtre à vingt ans.',lila:'Vendeuse de chaussures. A déjà choisi son nom de scène.',jules:'Mannequin pour des catalogues de pulls.',colette:'Tient un café. Imite tous ses clients.',samir:'Étudiant en médecine. N’a jamais raté un film.',agathe:'Bibliothécaire. Lit le texte des autres mieux qu’eux.',theo:'Moniteur d’auto-école. Fait ses cascades lui-même.',remi:'Filme des mariages.',yuki:'Réglait les lumières chez Minerve. On ne lui a jamais demandé son avis.'};
const DEB=['sacha','mila','rose','ines',...Object.keys(AVANT)];
// jusqu'où chacun peut aller : on ne le sait pas au départ, et ça change à chaque partie
export function promesse(p,al,force){const m=Math.max(...p.t),k=p.t.indexOf(m),L=[0,1,2,3].filter(g=>g!==k).sort(()=>al()-.5),r=force??(al()+(p.id==='mila'||p.id==='sacha'?.1:0)),o=[0,0,0,0];
 if(r<.22){for(let g=0;g<4;g++)o[g]=p.t[g]+.4+al()*.5}else if(r<.68){o[k]=3.8+al()*.5;o[L[0]]=3+al()*.6;o[L[1]]=2.6;o[L[2]]=2.2}else{o[k]=5;o[L[0]]=4+al()*.6;o[L[1]]=3.2;o[L[2]]=2.8}
 p.max=o.map((v,g)=>Math.round(borne(Math.max(v,p.t[g]),1,5)*4)/4)}
const plafond=p=>{p.max=p.t.map(v=>Math.min(5,Math.max(v,v>=3?v+1:v+.75)))};
// ajoute ceux qui manquent : une partie neuve, ou une vieille sauvegarde
export function completer(E){const G=E.gens,neufs=NOUVEAUX().filter(p=>!G[p.id]);for(const p of neufs){if(p.studio&&!E.studios[p.studio]&&E.s>8)p.studio=null;G[p.id]=p;if(!p.studio)p.loy=Math.round(E.al()*14-2);else p.loy=0}
 if(neufs.length)for(const[a,b,v]of LIENS)E.liens[a<b?a+'|'+b:b+'|'+a]??=v;
 for(const p of Object.values(G))if(!p.max)DEB.includes(p.id)&&!p.films?promesse(p,E.al):plafond(p);
 // il y a toujours au moins trois perles à trouver
 if(neufs.length){const D=DEB.map(i=>G[i]).filter(p=>p&&!p.films&&p.id!=='sacha'),pe=D.filter(p=>Math.max(...p.max)>=5);while(pe.length<3){const L=D.filter(p=>!pe.includes(p)),p=L[Math.floor(E.al()*L.length)];promesse(p,E.al,.9);pe.push(p)}}
 if(!E.amours){E.amours=[];E.exs={};if(G.max?.studio==='large'&&G.dolores?.studio==='large')E.amours.push({a:'max',b:'dolores',s:E.s-60});E.exs['lise|tom']=E.s-30;E.exs['celeste|leo']=E.s-20}
 for(const id in E.studios){const S=E.studios[id];S.n0??=3+neufs.filter(p=>p.studio===id).length}return E}
// ——— ceux qui te snobent ———
export const besoin=p=>Math.max(0,(p.cel-T1.seuil)*T1.snob);
const DIT={vera:'Je tourne avec des gens dont j’ai entendu parler.',max:'Ton budget, c’est mon pourboire.',celeste:'Tu as l’air sympa. Mais je ne te connais pas, et mes amis non plus.',augustin:'J’ai déjà joué ça il y a quarante ans, et c’était déjà vieux.',leo:'On s’est déjà vus\u00a0? Non\u00a0? C’est bien ce que je pensais.',dolores:'Appelle mon agent. Il ne répondra pas.',wilma:'Tu as une caméra. C’est un début.',orson:'Reviens me voir quand tu auras un vrai studio.',lise:'C’est pour un film d’étudiants\u00a0?',tom:'Combien\u00a0? Ah. Non.',oscar:'Je ne lis pas les scénarios écrits à la main.',nora:'Je n’ai pas le temps d’avoir pitié.',karl:'J’ai vu ton dernier film. Enfin, le début.',anna:'Je vise plus haut. Ne le prends pas mal.',hugo:'Moi\u00a0? Avec toi\u00a0? Et qui d’autre est au courant\u00a0?',dany:'Ce soir je peux pas. Demain non plus.',marcel:'Je travaille avec les copains, et on ne se connaît pas.',jeanne:'Ton histoire, je l’ai devinée à la deuxième page.',gus:'Appelle-moi quand tu auras de l’argent pour les pizzas.',paul:'Je préfère ne rien tourner que tourner n’importe quoi.'};
const amis=(E,p)=>Object.values(E.gens).filter(o=>o!==p&&lien(E,o.id,p.id)>=30).sort((a,b)=>a.cel-b.cel),avecNous=(E,o)=>o.studio==='toi'||E.films.some(f=>f.equipe.includes(o.id));
// null : ça marche. Sinon ce qu'on te répond, et ce qui ferait changer d'avis
export function snobe(E,p,sc,contrat){if(p.studio==='toi')return null;const b=besoin(p)-Math.max(0,p.loy)*.2-8*service(E,'casting');if(E.prestige>=b)return null;const o=partenaire(E,p.id);if(o&&E.gens[o].studio==='toi')return null;const non=h=>({t:DIT[p.id]||'Je ne te connais pas.',h});
 if(p.cel>=85&&E.prestige<T1.gros)return non(`${Il(p)} ne répondra pas tant que personne ne te connaît.`);
 if(p.trait==='Vénal')return null;
 if(p.trait==='Généreux'||p.trait==='Fidèle'){const A=amis(E,p);if(A.some(o=>avecNous(E,o)))return null;if(A.length)return non(`${Il(p)} viendrait si ${A[0].nom} travaillait avec toi.`)}
 if(p.trait==='Génie'){if(sc&&!contrat&&sc.pot>=4)return null;return non(contrat?`${Il(p)} ne signera rien tant que les gens ne te connaissent pas mieux.`:`${Il(p)} viendrait pour une grande histoire, rien d’autre.`)}
 if(p.trait==='Perfectionniste'){const q=p.cel>=85?7.4:6;if(E.films.some(f=>f.etat==='fini'&&f.q>=q))return null;return non(`${Il(p)} viendrait si tu faisais un très bon film.`)}
 if(p.trait==='Jaloux'){const A=Object.values(E.gens).filter(o=>lien(E,o.id,p.id)<=-30);if(A.some(o=>avecNous(E,o)))return null;if(A.length)return non(`${Il(p)} viendrait si ${A[0].nom} tournait avec toi. Rien que pour l’embêter.`)}
 if(p.trait==='Fêtard'){if(p.loy>=16)return null;return non(`${Il(p)} viendrait après un bon dîner.`)}
 return non(`${Il(p)} viendra quand on parlera de toi.`)}
// à dîner aussi, il y en a qui ne se déplacent pas
export const vientDiner=(E,p)=>p.studio==='toi'||p.trait==='Fêtard'||p.trait==='Généreux'||p.loy>=20||besoin(p)-E.prestige<26;
export const surcout=(E,p)=>E&&p.studio!=='toi'&&p.trait==='Vénal'&&E.prestige<besoin(p)-Math.max(0,p.loy)*.2; // l'argent remplace la réputation
// ——— faire monter quelqu'un ———
const NIV=v=>v>=4.75?4:v>=3.75?3:v>=2.75?2:v>=1.75?1:0;export const niv=NIV;
export function progresse(E,p,g,d){const m=p.max?.[g]??5,a=p.t[g];if(a>=m)return 0;const b=Math.min(m,a+d*(m-a>1.5?1.4:1)*(p.studio==='toi'?1+.5*service(E,'cours'):1));p.t[g]=b;if(p.studio==='toi')p.eleve=(p.eleve||0)+(b-a);if(NIV(b)>NIV(a)&&NIV(b)>=2)(E.montees??=[]).push({id:p.id,g,n:NIV(b)});return b-a}
export const apresFilm=(E,f,bonus)=>{const v=f.scene?.prises?.at(-1)?.v||0;for(const id of f.equipe)progresse(E,E.gens[id],f.genre,T1.film+(bonus?.25:0)+(v>=4?T1.scene:0)+(f.q>=6?T1.bon:0))};
// le cours de madame Perrin, au petit théâtre ; ceux qui réalisent apprennent au ciné-club
export const PROF={id:'perrin',nom:'Odile Perrin',g:'f',visage:65};
export const enCours=E=>Object.values(E.gens).filter(p=>p.cours&&p.absent>E.s);
export const prixCours=p=>Math.round((T1.cours+90*Math.max(0,...p.t))/50)*50;
export const peutCours=(E,p)=>p.studio!=='toi'||etageDe(E,p.id)>=0?'':p.absent>E.s?'absent':E.films.some(f=>f.etat==='tournage'&&f.equipe.includes(p.id))?'tourne':p.coursF===p.films?'jouer':enCours(E).length>=T1.places?'plein':'ok';
export const LECONS=[['Faire pleurer','romance'],['Faire peur','épouvante'],['Se battre et tomber','action'],['Faire rire','comédie']],LECONSR=[['Filmer deux personnes','romance'],['Filmer le noir','épouvante'],['Filmer la vitesse','action'],['Trouver le rythme','comédie']];
export function envoyer(E,id,g){const p=E.gens[id],c=prixCours(p);if(peutCours(E,p)!=='ok'||E.argent<c)return false;E.argent-=c;p.cours={g,fin:E.s+T1.sem};p.absent=E.s+T1.sem;p.coursF=p.films;p.repos=0;aimer(E,id,6);const k=E.promesses.findIndex(q=>q.id===id);if(k>=0)E.promesses[k].avant+=T1.sem;return true}
// ce qu'on devine de son avenir, une fois qu'on l'a vu travailler
export const devine=p=>p.vu||p.films>=2;
export function avenir(p){if(!p.max||!devine(p))return'';const m=Math.max(...p.max),g=p.max.indexOf(m),r=m-p.t[g],P=['la romance','l’épouvante','l’action','la comédie'][g];if(r<.5)return'';return m>=4.75?`Peut devenir immense pour ${P}.`:m>=3.6?`Peut devenir très bon${p.g==='f'?'ne':''} pour ${P}.`:'N’ira sans doute pas beaucoup plus loin.'}
const RETOUR=[p=>`Avant, on ne l’entendait pas du troisième rang. Maintenant, on l’entend.`,p=>`${Il(p)} a pleuré deux fois, et une fois ce n’était pas prévu.`,p=>`Madame Perrin n’a rien dit. Chez elle, c’est un compliment.`,p=>`${Il(p)} ne sait plus quoi faire de ses mains, mais ${il(p)} le sait.`];
export function semaineTalents(E){for(const p of Object.values(E.gens))if(p.cours&&p.cours.fin<=E.s){const g=p.cours.g,m=(p.max?.[g]??5)-p.t[g],d=progresse(E,p,g,Math.min(T1.gain,m*.55+.1));delete p.cours;p.absent=0;p.vu=1;p.repos=0;aimer(E,p.id,8);E.file.push({rentre:{id:p.id,g,d,t:d<.2?`${pre(p)} a fait ce qu’${il(p)} a pu. Pour ${['pleurer','faire peur','se battre','faire rire'][g]}, ça n’ira pas plus loin.`:RETOUR[Math.floor(E.al()*4)](p)}})}
 for(const m of E.montees||[]){const p=E.gens[m.id];if(p.studio==='toi')E.file.push({monte:m})}E.montees=[]}
// une vedette qui t'avait envoyé promener finit par écrire ; quelqu'un que tu as fait monter te remercie
export const lettresGens=(E,V,met,force)=>{const G=Object.values(E.gens),a=G.find(p=>force?force==='appel'+p.id:!p.studio&&p.sn&&p.cel>=36&&!snobe(E,p)&&!E.vus['appel'+p.id]);
 if(a)met(4,'appel'+a.id,()=>V(E,'Tu te souviens de moi\u00a0?',a.id,`La dernière fois, je crois que je t’ai dit «\u00a0${DIT[a.id]||'non'}\u00a0». Bon. Depuis, j’ai vu ton film, et deux personnes m’en ont parlé à table. Si tu cherches quelqu’un, je suis libre.`,[{t:'On en parle à table',d:'150 $',prix:150,f:()=>{E.argent-=150;aimer(E,a.id,24)}},{sans:`${pre(a)} attendait une réponse.`,t:'Je te rappellerai',d:`${pre(a)} n’a pas l’habitude`,f:()=>{aimer(E,a.id,-8);E.prestige+=2}}]));
 const c=G.find(p=>force?force==='rue'+p.id:p.studio==='toi'&&(p.eleve||0)>=1.2&&p.cel>=34&&!E.vus['rue'+p.id]);
 if(c)met(4,'rue'+c.id,()=>V(E,'On m’a reconnu'+e(c)+' dans la rue',c.id,`Une dame m’a demandé un autographe à la boulangerie. J’ai signé sur le sac du pain. Je ne savais pas quoi écrire, alors j’ai mis ton nom à côté du mien. Sans toi je serais encore ${({basile:'sur mon vélo',zoe:'dans le métro',ernest:'devant ma télé',lila:'au rayon chaussures',jules:'en pull dans un catalogue',colette:'derrière mon comptoir',samir:'à l’hôpital',agathe:'au rayon des romans',theo:'à la place du passager',remi:'à filmer des mariages',yuki:'en haut d’une échelle'})[c.id]||'à attendre qu’on m’appelle'}.`,[{t:'Viens, on fête ça',d:'200 $',prix:200,f:()=>{E.argent-=200;aimer(E,c.id,24)}},{sans:`${pre(c)} attendait un mot de toi.`,t:'C’est toi qui as tout fait',d:`${pre(c)} va prendre confiance`,f:()=>{aimer(E,c.id,8);c.ego=Math.min(95,c.ego+15);c.cel=Math.min(100,c.cel+4)}}]))};
