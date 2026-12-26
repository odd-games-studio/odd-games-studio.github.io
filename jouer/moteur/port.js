// Le port : des bateaux emportent tes films à l'étranger et reviennent avec la caisse. Aucune image ici, les robots jouent avec.
import {dol} from './argent.js';import {aimer,lien,GENRES,compterBateau,acquis} from './affaires.js';
export const P={ouvrir:4000,quai:[0,9000,17000],base:1050,puis:1.75,gout:1.7,autre:.55,cheri:1.35,gene:.62,revu:.8,vieux:.55,rival:260};
// sem : semaines de mer, monde : combien de gens là-bas, prix : les copies et le fret
export const VILLES={lisbonne:{nom:'Lisbonne',sem:2,monde:.8,prix:700},buenos:{nom:'Buenos Aires',sem:3,monde:1.25,prix:1000},bombay:{nom:'Bombay',sem:5,monde:2.05,prix:1600},tokyo:{nom:'Tokyo',sem:7,monde:3,prix:2300}};
export const SUR_PLACE=2,GEN=['les histoires d’amour','les films qui font peur','les films d’action','les comédies'];
const borne=(x,a,b)=>Math.max(a,Math.min(b,x)),pre=p=>p.nom.split(' ')[0];
export const port=E=>{if(!E.port){const g=[0,1,2,3];for(let i=3;i;i--){const j=Math.floor(E.al()*(i+1));[g[i],g[j]]=[g[j],g[i]]}E.port={quais:[null,null,null],mer:[],gout:Object.fromEntries(Object.keys(VILLES).map((v,i)=>[v,g[i]])),su:{},cheri:{},assez:{},rivaux:[],n:0,rentres:0}}return E.port};
export const aPort=E=>!!E.port&&E.port.quais.includes('toi');
export const mesQuais=E=>E.port?E.port.quais.filter(q=>q==='toi').length:0;
// il reste toujours une place pour toi : les autres ne prennent jamais le dernier quai avant que tu en aies un
export const quaiPourEux=E=>!E.port||E.port.quais.filter(q=>!q).length>(aPort(E)?0:1);
export const quaiLibre=E=>!E.port||E.port.quais.includes(null);
export const aQuai=E=>mesQuais(E)-(E.port?.mer.length||0); // bateaux qui attendent
export const prixQuai=E=>mesQuais(E)?P.quai[mesQuais(E)]||0:P.ouvrir;
export const prendreQuai=(E,qui='toi')=>{const D=port(E),i=D.quais.indexOf(null),p=prixQuai(E);if(i<0||qui==='toi'&&E.argent<p)return false;if(qui==='toi')E.argent-=p;D.quais[i]=qui;return true};
export const quaisDe=(E,de,a)=>{if(E.port){E.port.quais=E.port.quais.map(q=>q===de?a:q);E.port.rivaux=E.port.rivaux.filter(r=>r.de!==de)}};
// les films qu'on peut envoyer : déjà sortis ici, pas en mer
export const cargaisons=E=>E.films.filter(f=>(f.etat==='fini'||f.etat==='date'&&f.sortie<=E.s)&&!E.port?.mer.some(m=>m.f===f.id)&&Object.keys(VILLES).some(v=>!f.partout?.includes(v)));
export const gene=(E,v)=>E.port?.rivaux.find(r=>r.v===v&&r.fin>E.s+VILLES[v].sem);
export function valeur(E,f,v,sur){const D=port(E),V=VILLES[v],connu=sur||D.su[v],g=connu?(D.gout[v]===f.genre?P.gout:P.autre):(P.gout+3*P.autre)/4,age=Math.max(0,E.s-(f.sortie||E.s)-8);
  return P.base*V.monde*Math.pow(Math.max(.4,f.q)/5,P.puis)*g*(f.acteurs.includes(D.cheri[v])?P.cheri:1)*(gene(E,v)?P.gene:1)*Math.pow(P.revu,f.partout?.length||0)*Math.max(P.vieux,1-age/110)}
// ce qu'on en dit avant de partir, une phrase
export function avis(E,f,v){const D=port(E),g=gene(E,v),c=E.gens[D.cheri[v]];if(f.partout?.includes(v))return[-3,'Ils l’ont déjà vu'];if(g)return[-1,`${E.studios[g.de]?.nom||'Un autre studio'} y passe un film en ce moment`];if(c&&f.acteurs.includes(c.id))return[2,`Là-bas, on adore ${pre(c)}`];if(!D.su[v])return[0,'On ne sait pas encore ce qui leur plaît'];return D.gout[v]===f.genre?[2,`Ils adorent ${GEN[f.genre]}`]:[-1,`Ils préfèrent ${GEN[D.gout[v]]}`]}
export function partir(E,id,v){const D=port(E),f=E.films.find(f=>f.id===id),V=VILLES[v];if(!f||aQuai(E)<=0||E.argent<V.prix||f.partout?.includes(v)||!cargaisons(E).includes(f))return null;E.argent-=V.prix;const m={id:++D.n,q:D.quais.findIndex((o,i)=>o==='toi'&&!D.mer.some(x=>x.q===i)),f:id,v,dep:E.s,la:E.s+V.sem,fin:E.s+V.sem*2+SUR_PLACE,k:1};D.mer.push(m);(f.partout??=[]).push(v);return m}
function rentrer(E,m){const D=port(E),f=E.films.find(f=>f.id===m.f);D.mer=D.mer.filter(x=>x!==m);if(!f)return;f.partout=f.partout.filter(x=>x!==m.v);const s=E.s;E.s=m.dep;const r=valeur(E,f,m.v,true)*m.k*(acquis(E,'mer')?1.25:1)*(.9+.2*E.al());E.s=s;f.partout.push(m.v);const V=VILLES[m.v],aime=D.gout[m.v]===f.genre,somme=Math.round(r/10)*10,R={v:m.v,titre:f.titre,genre:f.genre,somme,prix:V.prix,aime,avant:!!D.su[m.v],note:f.q,mouille:m.mouille,film:f.id};
  E.argent+=somme;f.ailleurs=(f.ailleurs||0)+somme;D.rentres++;D.su[m.v]=1;
  // quelqu'un qu'on ne connaissait pas ici devient une vedette là-bas
  if(somme>V.prix*2.2&&f.q>=5&&!f.acteurs.includes(D.cheri[m.v])){const p=f.acteurs.map(i=>E.gens[i]).filter(Boolean).sort((a,b)=>b.t[f.genre]-a.t[f.genre]||a.cel-b.cel)[0];if(p){D.cheri[m.v]=p.id;R.cheri=p.id;p.cel=borne(p.cel+7,0,100);if(p.studio==='toi')aimer(E,p.id,8)}}
  if(aime){D.assez[m.v]=(D.assez[m.v]||0)+1;if(D.assez[m.v]>=2){D.assez[m.v]=0;D.gout[m.v]=(D.gout[m.v]+1+Math.floor(E.al()*3))%4;D.su[m.v]=0;R.lasse=true}}
  if(somme>V.prix)E.prestige=borne(E.prestige+(R.cheri?3:1.5),0,200);R.gout=D.gout[m.v];compterBateau(E,R);E.file.push({retour:R})}
// une fois par semaine
export function semainePort(E,lettre){const D=E.port;if(!D)return;for(const m of D.mer.filter(m=>m.fin<=E.s))rentrer(E,m);D.rivaux=D.rivaux.filter(r=>r.fin>E.s);
  for(const de of D.quais)if(de&&de!=='toi'&&E.studios[de]){E.studios[de].argent+=P.rival;if(!D.rivaux.some(r=>r.de===de)&&E.al()<.1){const L=Object.keys(VILLES).filter(v=>!D.rivaux.some(r=>r.v===v)),v=L[Math.floor(E.al()*L.length)];D.rivaux.push({de,v,dep:E.s,fin:E.s+VILLES[v].sem*2+4})}}
  const m=D.mer.find(m=>!m.lettre&&E.s>m.dep&&E.s<=m.la);if(m&&E.al()<.22){const L=soucis(E,m);if(L.length){m.lettre=1;lettre(L[Math.floor(E.al()*L.length)],m)}}}
// ——— les lettres du port ———
const TRAD=[['Cœur en panne','Je t’aime, mais il pleut'],['Attention, derrière','Le monsieur du placard'],['Boum','La voiture va très vite'],['Attention, canard','Le directeur a perdu son pantalon']];
export const soucis=(E,m)=>{const D=port(E),f=E.films.find(f=>f.id===m.f),L=['tempete','titre'];const p=f&&f.acteurs.map(i=>E.gens[i]).find(p=>p.studio==='toi'&&!(p.absent>E.s)&&!E.films.some(x=>x.etat==='tournage'&&x.equipe.includes(p.id)));if(p&&E.s<m.la)L.push('vedette|'+p.id);return L};
export function lettrePort(E,k,n){const V=(titre,qui,texte,choix,o)=>({titre,qui,texte,choix,...o,src:['autre','port',k,n]});
  if(k==='ouvrir')return V('Il me reste un quai','solange','Mon quai est vide depuis des années, et j’ai un cargo qui rouille à côté. Tu fais des films, il y a des cinémas de l’autre côté de l’eau. On devrait se parler.',[{t:'Je prends le quai et le bateau',d:`${dol(P.ouvrir)}, et tes films partent à l’étranger`,prix:P.ouvrir,f:()=>{prendreQuai(E);E.port.neuf=1}},{sans:'le quai est toujours à louer.',t:'Pas maintenant',d:'Le quai reste à louer, sauf si un autre studio le veut',f:()=>{}}]);
  const D=port(E),m=D.mer.find(m=>m.id===n),f=m&&E.films.find(f=>f.id===m.f);if(!f)return null;const N=VILLES[m.v].nom;
  if(k==='tempete')return V('Gros temps au large','solange',`On annonce une tempête sur la route de ${N}. Le bateau peut s’abriter trois semaines. Ou passer quand même, et on compte les bobines à l’arrivée.`,[{t:'Qu’il s’abrite',d:'Trois semaines de retard, mais tout arrive',f:()=>{m.la+=3;m.fin+=3}},{sans:'le bateau est passé dans la tempête.',t:'Qu’il passe',d:'À l’heure, mais on peut perdre la moitié des bobines',f:()=>{if(E.al()<.4){m.k*=.5;m.mouille=1}}}],{sinon:0,mer:m.id});
  if(k==='titre'){const T=TRAD[f.genre][m.id%2];return V('Un souci de traduction','solange',`À ${N}, ils ont traduit « ${f.titre} » par « ${T} ». Les affiches sont déjà collées. Moi, ça me fait rire, mais ce n’est pas mon film.`,[{t:'Qu’ils refassent les affiches',d:'25 000 $',prix:500,f:()=>{E.argent-=500}},{sans:`le film s’appelle « ${T} », là-bas.`,t:'Laisse, c’est très bien',d:f.genre===3?'Pour une comédie, ça peut même aider':'Ça passe ou ça casse',f:()=>{m.k*=f.genre===3?1.25:E.al()<.5?1.2:.75}}],{mer:m.id})}
  if(k.startsWith('vedette')){const p=E.gens[k.split('|')[1]],e=p.g==='f'?'e':'';return V('Il reste une cabine',p.id,`Solange me dit qu’il reste une cabine pour ${N}. Je pourrais y aller, dire bonjour aux gens, signer des photos. Je n’ai jamais pris le bateau.`,[{t:'Va, profites-en',d:`Plus de monde là-bas, mais ${pre(p)} ne tourne rien avant le retour`,f:()=>{m.k*=1.45;p.absent=m.fin;p.ville=N;aimer(E,p.id,16)}},{sans:`${pre(p)} est resté${e} à quai.`,t:'J’ai besoin de toi ici',d:`${pre(p)} sera un peu déçu${e}`,f:()=>aimer(E,p.id,-6)}],{mer:m.id})}
  return null}
