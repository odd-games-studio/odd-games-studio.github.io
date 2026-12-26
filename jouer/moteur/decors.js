// Le studio : les décors qu'on construit chez soi, qu'on réutilise, qu'on repeint, qu'on prête et qu'on fait sauter. Aucune image ici, les robots jouent avec.
import {acquis} from './paris.js';
export const D={peinture:.5,neuf:[.35,-.15,-.8,-1.5],grand:.2,pret:.34,rythme:9,budget:.8,garde:.012,casse:.6};
// g : les genres qui vont bien dedans ; petit : ça tient dans le garage
export const DECORS={
 appart:{nom:'L’appartement',un:'un appartement',mot:'appartement',dans:'dans l’appartement',prix:1400,g:[3,0],petit:1},
 crypte:{nom:'La crypte',un:'une crypte',mot:'crypte',dans:'dans la crypte',prix:1700,g:[1],petit:1},
 police:{nom:'Le commissariat',un:'un commissariat',mot:'commissariat',dans:'au commissariat',prix:1500,g:[2,3],petit:1},
 hopital:{nom:'L’hôpital',un:'un hôpital',mot:'hôpital',dans:'à l’hôpital',prix:2800,g:[0,1]},
 bal:{nom:'La salle de bal',un:'une salle de bal',mot:'salle de bal',dans:'au bal',prix:3600,g:[0]},
 sousmarin:{nom:'Le sous-marin',un:'un sous-marin',mot:'sous-marin',dans:'dans le sous-marin',prix:3400,g:[2,1]},
 pirate:{nom:'Le bateau pirate',un:'un bateau pirate',mot:'bateau pirate',dans:'chez les pirates',prix:4300,g:[2,3]},
 fusee:{nom:'La fusée',un:'une fusée',mot:'fusée',dans:'dans la fusée',prix:5000,g:[1,0]}};
// genre, titre, histoire, décor, promesse, semaines, budget (le décor se paie à part)
export const SCD=[
 [3,'Les murs sont fins','Un couple se sépare, mais aucun des deux ne veut rendre l’appartement.','appart',3,4,1300],[0,'Le canapé','Il vient récupérer son canapé. Il reste trois jours.','appart',2,3,800],
 [1,'Une de plus','Un gardien compte les tombes tous les soirs. Cette nuit, il y en a une de plus.','crypte',3,4,1400],[3,'Peur du noir','Un vampire de quatre cents ans dort avec la lumière. Sa famille ne doit pas le savoir.','crypte',3,4,1400],
 [2,'La garde à vue','Toute la ville veut récupérer un prisonnier. Il reste deux policiers pour le garder.','police',3,4,1500],[3,'C’est moi, monsieur l’agent','Douze personnes avouent le même vol. Aucune n’a la montre.','police',2,3,1000],
 [0,'Jusqu’à huit heures','Il fait semblant d’être malade pour revoir une infirmière. Elle l’a compris le premier jour.','hopital',4,5,2700],[1,'Le service du fond','Au dernier étage, il y a un service fermé. La nuit, quelqu’un y appelle les infirmières.','hopital',4,5,2800],
 [0,'La dernière valse','Deux danseurs qui ne se parlent plus doivent tenir jusqu’à la fin du concours.','bal',5,6,4100],[2,'Le lustre','Cinq voleurs, une salle de bal, et un diamant accroché au lustre.','bal',4,5,3200],
 [2,'Cent mètres de trop','Le sous-marin descend, et plus aucune commande ne répond.','sousmarin',4,5,3200],[1,'Quelqu’un frappe','À deux cents mètres sous l’eau, quelqu’un frappe à la coque.','sousmarin',5,6,4200],
 [3,'Le mal de mer','Un capitaine pirate a le mal de mer, et son équipage vient de le découvrir.','pirate',4,5,3100],[2,'Pavillon noir','Ils ont volé le bateau du roi. Le roi était dedans.','pirate',5,6,4800],
 [1,'Un de trop','Ils sont partis à cinq. À bord, il y a six couchettes occupées.','fusee',5,6,4500],[0,'Six secondes','Elle est sur la Lune, il est à la radio. Il faut six secondes pour que chaque phrase arrive.','fusee',4,5,2900]];
export const places=E=>[1,3,5][Math.min(3,E.plateaux)-1];
export const decors=E=>E.decors??=[];
export const decorDe=(E,id)=>decors(E).find(d=>d.id===id);
export const surPlace=(E,i)=>decors(E).find(d=>d.place===i);
export const tourneDans=(E,id)=>E.films.find(f=>f.etat==='tournage'&&f.lieu===id);
export const prete=(E,d)=>d.fin>E.s;
export const occupe=(E,d)=>prete(E,d)||!!tourneDans(E,d.id);
export const placeLibre=E=>{for(let i=0;i<places(E);i++)if(!surPlace(E,i))return i;return-1};
export const permis=(E,id)=>!!DECORS[id].petit||E.plateaux>1;
const rond=n=>Math.round(n/50)*50;
export const prixDecor=(E,id)=>rond(DECORS[id].prix*(acquis(E,'eco')?.67:1));
export const prixPeinture=(E,d)=>acquis(E,'decor')?0:rond(prixDecor(E,d.id)*D.peinture);
export const prixPret=(E,d)=>rond(300+DECORS[d.id].prix*D.pret);
// un décor se garde au sec : ça coûte un peu chaque semaine
export const gardien=E=>decors(E).reduce((a,d)=>a+DECORS[d.id].prix*D.garde,0);
// il faut un décor pour cette histoire, et on ne l'a pas
export const manque=(E,sc)=>!!DECORS[sc.lieu]&&!decorDe(E,sc.lieu);
// on peut tourner là tout de suite
export const pret=(E,sc)=>{if(!DECORS[sc.lieu])return true;const d=decorDe(E,sc.lieu);return!!d&&!occupe(E,d)};
// construire, au besoin à la place d'un autre
export function construire(E,id,place=placeLibre(E)){const p=prixDecor(E,id),a=surPlace(E,place);if(place<0||place>=places(E)||decorDe(E,id)||!permis(E,id)||E.argent<p||a&&occupe(E,a))return false;if(a)demonter(E,a.id);E.argent-=p;decors(E).push({id,place,vu:0,fin:0,neuf:1});return true}
export const demonter=(E,id)=>{const d=decorDe(E,id);if(!d||occupe(E,d))return false;E.decors=decors(E).filter(x=>x!==d);return true};
// la première couche le remet à neuf, la deuxième cache un peu, et après il ne tient plus que par les clous
export const usé=d=>(d.couches||0)>=2;
export const repeindre=(E,id)=>{const d=decorDe(E,id);if(!d||usé(d)||d.vu<=(d.couches||0)||occupe(E,d))return false;const p=prixPeinture(E,d);if(E.argent<p)return false;E.argent-=p;d.vu=d.couches||0;d.couches=(d.couches||0)+1;d.teinte=((d.teinte||0)+1)%3;return true};
// ce que le décor apporte au film : neuf il étonne, trop vu il lasse
export function apport(E,sc){const X=DECORS[sc.lieu];if(!X)return{q:0,mots:[]};const d=decorDe(E,sc.lieu),n=Math.min(3,sc.vuDecor??d?.vu??0);return{q:D.neuf[n]+(X.petit?0:D.grand)+(X.g.includes(sc.genre)?.1:-.3),mots:n===0?[[1.5,'Personne n’a encore vu ce décor']]:n===2?[[-1.5,'Les gens vont reconnaître le décor']]:n===3?[[-2.5,'Tout le monde connaît ce décor par cœur']]:[]}}
export const etatDecor=(E,d)=>{const f=tourneDans(E,d.id);return f?`On y tourne « ${f.titre} ».`:prete(E,d)?`${E.studios[d.a]?.patron||'Un autre studio'} s’en sert encore ${d.fin-E.s>1?`${d.fin-E.s} semaines`:'une semaine'}.`:['Personne ne l’a encore vu à l’écran.','On l’a déjà vu dans un film.','On l’a vu dans deux films. Les gens commencent à le reconnaître.','Tout le monde le connaît par cœur.'][Math.min(3,d.vu)]};
// ——— la prise qu'on ne fait qu'une fois ———
export const CASSE=[['On laisse le décor brûler',['Tout brûle derrière eux, et {a} ne lâche pas la main de {b}.','Les flammes montent. {a} dit sa phrase quand même, et {r} pleure.']],['On met le feu au décor',['Le feu prend plus vite que prévu. Les cris de {b} sont vrais.','Le plafond tombe derrière {a}. Personne n’avait prévu ça, et tout est filmé.']],['On fait sauter le décor',['Tout saute d’un coup. {a} marche vers la caméra sans se retourner.','Il y a eu une vitre cassée à trois rues d’ici. La prise est parfaite.']],['On fait tout s’écrouler',['Le mur tombe autour de {a}, qui finit de boire son café.','Tout s’écroule dans le bon ordre. {b} est encore debout, avec la poignée de la porte à la main.']]];
export const peutCasser=(E,f)=>!!decorDe(E,f.lieu)&&f.scene&&!f.scene.ok&&!f.scene.casse;
export function casser(E,f){if(!peutCasser(E,f))return null;const[r,a,b]=f.equipe.map(i=>E.gens[i].nom.split(' ')[0]),L=CASSE[f.genre][1],t=L[Math.floor(E.al()*L.length)];f.scene.casse=1;f.place=decorDe(E,f.lieu).place;f.scene.prises.push({v:E.al()<D.casse?5:4,b:t,t:t.replaceAll('{a}',a).replaceAll('{b}',b||a).replaceAll('{r}',r),casse:1});f.casse=1;E.decors=decors(E).filter(d=>d.id!==f.lieu);return f.scene.prises.at(-1)}
// ——— on nous demande un décor ———
export function lettreDecor(E,k,id,de){const d=decorDe(E,id),S=E.studios[de];if(!d||!S)return null;const X=DECORS[id],p=prixPret(E,d);return{titre:`Prête-moi ${X.nom[0].toLowerCase()+X.nom.slice(1)}`,qui:de,studio:de,texte:`Il me faut ${X.un} pour mon prochain film, et je n’ai pas envie d’en construire un. Quatre semaines, je paie d’avance. Je rends les clés dimanche soir.`,choix:[{t:'D’accord, voilà les clés',d:`Tu gagnes ${p.toLocaleString('fr-FR').replace(/\s/g,'\u00a0')}\u00a0$. On ne peut pas y tourner pendant ce temps, et on le verra dans un film de plus`,f:()=>{const d=decorDe(E,id);if(!d||occupe(E,d))return;E.argent+=p;d.fin=E.s+4;d.a=de;d.vu++;S.pret=.5;S.hostile=Math.max(0,S.hostile-12)}},{sans:`${S.patron} a trouvé un décor ailleurs.`,t:'Construis le tien',d:`${S.patron} va le prendre mal`,f:()=>{S.hostile+=6}}]}}
export function semaineDecors(E,ecrire,calme){if(!calme||E.s<(E.prochainPret??24)||!decors(E).length)return;const L=decors(E).filter(d=>!occupe(E,d)&&d.vu<3),S=Object.values(E.studios).filter(S=>S.argent>4000);if(!L.length||!S.length||E.al()>.3)return;E.prochainPret=E.s+D.rythme+Math.floor(E.al()*6);ecrire('louer',L[Math.floor(E.al()*L.length)].id,S[Math.floor(E.al()*S.length)].id)}
