// Ce que les gens ont envie de voir, et les paris du diner. Aucune image ici, les robots jouent avec.
import {avecToi,mesCines,mesQuais,DECORS} from './affaires.js';
export const F={monte:.032,sortie:.42,poids:.36,sature:-.32,envie:.42};
const borne=(x,a,b)=>Math.max(a,Math.min(b,x));
// ——— le goût du public : il se lasse d'un genre qu'on lui sert trop, et réclame celui qu'il n'a pas vu depuis longtemps ———
export const envies=E=>E.faim??=[0,1,2,3].map(g=>E.trend===g?.6:E.trend==null?borne(E.al()*1.1-.4,-.4,.7):0);
// l'envie à une date donnée, en comptant les films déjà annoncés d'ici là
export function envieA(E,g,s,sauf){let x=envies(E)[g],k=E.s;for(const f of E.sorties.filter(f=>f.genre===g&&f!==sauf&&f.id!==sauf?.id&&f.sortie>E.s&&f.sortie<s).sort((a,b)=>a.sortie-b.sortie)){x=borne(Math.min(1,x+F.monte*(f.sortie-k))-F.sortie,-1,1);k=f.sortie}return borne(x+F.monte*Math.max(0,s-k),-1,1)}
export const envieDe=(E,f)=>{let x=f.envie??envieA(E,f.genre,f.sortie??E.s,f);if(E.acquis?.['genre'+f.genre]&&f.de==='toi')x=Math.max(.35,x);return 1+F.poids*x};
export const gout=(E,g)=>{const x=envies(E)[g];return x>F.envie?1:x<F.sature?-1:0};
// à chaque semaine : l'envie remonte doucement, et chaque film qui sort en consomme
export function semaineEnvies(E){const e=envies(E);for(let g=0;g<4;g++)e[g]=Math.min(1,e[g]+F.monte);for(const f of E.sorties)if(f.sortie===E.s){f.envie=e[f.genre];e[f.genre]=Math.max(-1,e[f.genre]-F.sortie)}}
// ——— les paris : au diner, on mise sur toi. Un pari gagné laisse quelque chose pour toute la partie ———
export const DUREEPARI=40;
const G=['d’amour','d’épouvante','d’action','drôles'],V=['Faire pleurer la ville','Faire peur à la ville','Faire courir la ville','Faire rire la ville'],gagne=f=>f.recu>f.cout;
const PARI={
 genre:{ic:g=>['romance','epouvante','action','comedie'][g],n:3,t:g=>V[g],d:g=>`Sortir trois films ${G[g]} qui rapportent de l’argent.`,r:g=>`On ne se lassera plus de tes films ${G[g]}.`},
 duel:{ic:'fin',n:2,t:()=>'Passer devant les autres',d:()=>'Sortir deux films en face d’un autre studio, et faire mieux.',r:()=>'Quand tu sors en face de quelqu’un, on ira d’abord voir ton film.'},
 note:{ic:'etoile',n:1,t:()=>'Clouer le bec au critique',d:g=>`Faire un film qui a au moins ${g} sur 10.`,r:()=>'On te fait crédit de pellicule. Quatre bobines pour la grande scène, au lieu de trois.'},
 eco:{ic:'billet',n:2,t:()=>'Faire beaucoup avec rien',d:g=>`Deux films à moins de ${g.toLocaleString('fr-FR').replace(/\s/g,'\u00a0')}\u00a0$ qui rapportent le double.`,r:()=>'Les décors te coûtent un tiers de moins.'},
 amis:{ic:'coeur',n:3,t:()=>'Remplir la grande table',d:()=>'Trois personnes de plus dans ta bande, et qui t’aiment bien.',r:()=>'La grande table est à toi. Un dîner fait deux fois plus plaisir.'},
 ecran:{ic:'salle',n:1,t:()=>'Avoir un écran de plus',d:()=>'Acheter un cinéma.',r:()=>'Le pop-corn est pour toi. Tes salles rapportent un quart de plus.'},
 debut:{ic:'public',n:2,t:()=>'Lancer des inconnus',d:()=>'Deux films qui marchent, avec quelqu’un que personne ne connaît.',r:()=>'Tout le monde veut apprendre chez toi. Les gens progressent deux fois plus vite.'},
 rythme:{ic:'clap',n:5,t:()=>'Ne jamais s’arrêter',d:()=>'Sortir cinq films.',r:()=>'L’équipe est rodée. Chaque tournage dure une semaine de moins.'},
 decor:{ic:'decor',n:3,t:()=>'Tout faire à la maison',d:()=>'Sortir trois films tournés dans nos décors.',r:()=>'Les peintres t’aiment bien. Repeindre un décor ne coûte plus rien.'},
 mer:{ic:'bateau',n:3,t:()=>'Voir du pays',d:()=>'Faire rentrer trois bateaux avec plus d’argent qu’au départ.',r:()=>'Solange connaît tout le monde. Tes bateaux rapportent un quart de plus.'}};
export const lire=p=>{const P=PARI[p.id];return{ic:typeof P.ic==='function'?P.ic(p.g):P.ic,n:P.n,titre:P.t(p.g),quoi:P.d(p.g),gain:P.r(p.g)}};
const cleDe=p=>p.id==='genre'?'genre'+p.g:p.id;
export const acquis=(E,k)=>!!E.acquis?.[k];
export const mesAcquis=E=>Object.entries(E.acquis||{}).map(([k,g])=>lire({id:k.startsWith('genre')?'genre':k,g}));
function proposerParis(E){const n=id=>!acquis(E,id),L=[],an=Math.floor(E.s/48);
 for(let g=0;g<4;g++)if(!acquis(E,'genre'+g))L.push({id:'genre',g,p:.4});
 if(n('duel')&&Object.keys(E.studios).length)L.push({id:'duel',p:1});if(n('note'))L.push({id:'note',g:Math.min(8.5,7+.5*an),p:1});if(n('eco'))L.push({id:'eco',g:3000+1000*an,p:1});if(n('amis')&&avecToi(E)<=11)L.push({id:'amis',p:1});if(n('ecran')&&mesCines(E)<4)L.push({id:'ecran',p:.8});if(n('debut'))L.push({id:'debut',p:1});if(n('rythme'))L.push({id:'rythme',p:1});if(n('decor'))L.push({id:'decor',p:E.decors?.length?1.4:.6});if(n('mer')&&mesQuais(E))L.push({id:'mer',p:1});
 const R=[];while(R.length<3&&L.length){let t=L.reduce((a,l)=>a+l.p,0)*E.al(),i=L.findIndex(l=>(t-=l.p)<=0);if(i<0)i=0;const x=L.splice(i,1)[0];if(R.some(r=>r.id===x.id))continue;R.push({id:x.id,...(x.g!=null?{g:x.g}:{})})}return R}
export const parier=(E,i)=>{const p=E.offre?.[i];if(!p)return false;E.pari={...p,fait:0,base:p.id==='amis'?avecToi(E):p.id==='ecran'?mesCines(E):0,fin:E.s+DUREEPARI};E.offre=null;return true};
export const passer=E=>{E.offre=null;E.prochainPari=E.s+12};
// un film vient de quitter les salles, un bateau vient de rentrer
export function compterFilm(E,f){const p=E.pari;if(!p||f.de!=='toi')return;const c={genre:f.genre===p.g&&gagne(f)?1:0,duel:(f.duels||[]).some(d=>d.g)?1:0,note:f.q>=p.g?1:0,eco:f.cout<p.g&&f.recu>=f.cout*2?1:0,debut:f.inconnu&&gagne(f)?1:0,rythme:1,decor:DECORS[f.lieu]?1:0}[p.id]||0;p.fait+=c}
export const compterBateau=(E,r)=>{if(E.pari?.id==='mer'&&r.somme>r.prix)E.pari.fait++};
export function semaineParis(E){const p=E.pari;
 if(p){if(p.id==='amis')p.fait=Math.max(p.fait,avecToi(E)-p.base);if(p.id==='ecran')p.fait=Math.max(p.fait,mesCines(E)-p.base);
  if(p.fait>=PARI[p.id].n){(E.acquis??={})[cleDe(p)]=p.g??1;E.pari=null;E.prochainPari=E.s+5;E.prestige+=4;E.file.push({gagne:{id:p.id,g:p.g}})}
  else if(E.s>=p.fin){E.pari=null;E.prochainPari=E.s+5;E.prestige=Math.max(0,E.prestige-2);E.file.push({mot:`Pari perdu : « ${PARI[p.id].t(p.g)} ». Au diner, on a ri.`})}return}
 if(!E.offre&&E.s>=(E.prochainPari??22)&&E.films.some(f=>f.etat==='fini')){const L=proposerParis(E);if(L.length){E.offre=L;E.file.push({mot:'Au diner, on parie sur toi.',diner:1})}}}
