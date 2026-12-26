// La grande scène : la pellicule tourne, la scène monte, retombe ou déraille, et c'est à toi de crier « Coupez ! ». Les règles, sans images.
export const V={n:7,haut:.4,mou:.3,signe:[.2,.36],chance:[.06,.34],mieux:.3,...globalThis.process?.env?.VPR?JSON.parse(process.env.VPR):{}};
const borne=(x,a,b)=>Math.max(a,Math.min(b,x)),pre=p=>p.nom.split(' ')[0],lien=(E,a,b)=>E.liens[a<b?a+'|'+b:b+'|'+a]||0;
// chaque moment : ce qu'on voit, et le geste qui va avec (prise3d.js). {a} et {b} jouent, {r} dirige. Le genre du film change tout.
const T={

 bon:[
  [['{a} s’approche de {b}.','approche'],['{b} ne répond pas tout de suite.','detourne'],['{a} prend la main de {b}.','main'],['{b} sourit, et ce n’était pas écrit.','sourit'],['Ils se mettent à danser.','danse']],
  [['{a} a entendu quelque chose.','derriere'],['{b} recule d’un pas.','recule'],['{a} parle tout bas.','chuchote'],['{b} regarde derrière {a}.','montre'],['La lumière baisse.','derriere']],
  [['{a} sort son arme.','vise'],['{b} lève les mains.','menace'],['{a} évite un coup.','esquive'],['Ils se tournent autour.','face'],['{b} montre la sortie.','montre']],
  [['{a} n’a pas vu {b}.','double'],['{b} hausse les épaules.','hausse'],['{a} glisse et se rattrape.','glisse'],['{b} explique. {a} ne comprend rien.','explique'],['{a} cache quelque chose dans son dos.','cache']]],
 haut:[
  [['{a} regarde {b} une seconde de trop.','main'],['Ils s’embrassent, et plus personne ne respire.','baiser'],['{a} pose sa tête contre {b}.','contre']],
  [['Une ombre se lève derrière {b}.','ombre'],['{b} hurle. Le perchiste aussi.','cri'],['{a} se retourne trop tard.','ombre']],
  [['Dos à dos, ils ne tremblent pas.','dosados'],['{a} envoie {b} au tapis.','poing'],['{b} plonge au dernier moment.','plonge']],
  [['{a} écrase la tarte sur {b}.','tarte'],['{a} s’étale de tout son long.','chute'],['{b} fait la danse de la victoire.','gigue']]],
 plat:[[['Ils disent leur texte.','recite'],['{a} cherche un peu.','recite'],['{b} regarde ses chaussures.','traine'],['{a} attend sa phrase.','attend']],[['Il ne se passe rien.','attend'],['{a} attend encore.','attend'],['{b} dit bonsoir.','recite'],['{a} écoute.','traine']],[['Ils reprennent leur souffle.','traine'],['{a} répète sa phrase.','recite'],['{b} attend.','attend'],['{a} compte les portes.','derriere']],[['La blague ne prend pas.','recite'],['{b} attend son tour.','attend'],['{a} recommence plus fort.','explique'],['Personne n’a ri.','traine']]],
 mou:[['Ça traîne.','traine'],['{b} commence à s’ennuyer.','traine'],['On a déjà compris, et ça continue.','recite'],['{r} regarde sa montre.','traine']]};
// ce qui annonce les ennuis ; [ce qu'on voit avant, le geste], [si ça rate], [si ça devient un miracle]
const SIGNES={
 perche:[['Le micro descend un peu trop…','perche'],['{a} prend le micro sur la tête.','assomme'],['{a} attrape le micro et finit la scène dedans.','attrape']],
 rire:[['{b} se mord la lèvre…','retient'],['{b} éclate de rire.','rient'],['Ils rient pour de vrai. C’est mieux que le scénario.','rient']],
 trou:[['{a} ne dit plus rien…','trou'],['{a} a oublié son texte.','oubli'],['{a} dit autre chose, et c’est plus beau que notre phrase.','haut']],
 lampe:[['Une lampe clignote…','lampe'],['La lampe éclate. {b} jure très fort.','lampe2'],['La lumière s’éteint, et {b} continue dans le noir.','noir']]};
const RIRE_SEUL=['{a} se mord la lèvre…','{a} éclate de rire.','{a} rit pour de vrai. C’est mieux que le scénario.'];
// comment ça se présente : le talent, les caractères, et comment ces deux-là s'entendent
export function humeurPlateau(E,f){const[r,a,b]=f.equipe.map(i=>E.gens[i]),L=[a,b].filter(Boolean),g=f.genre,t=k=>[r,...L].some(p=>p.trait===k),s=(r.t[g]+L.reduce((x,p)=>x+p.t[g],0)/L.length)/2;return{s,l:b?lien(E,a.id,b.id):0,parfait:t('Perfectionniste'),genie:t('Génie'),fete:t('Fêtard'),seul:!b}}
export const chance=(E,f)=>{const h=humeurPlateau(E,f);return borne(V.chance[1]+(h.genie?.17:0)+(h.fete?.1:0)+h.l*.0022+(h.s-2.5)*.05,.12,.8)};
// toute la prise est décidée d'avance ; le joueur ne sait pas ce qui vient
export function preparer(E,f,impro){const h=humeurPlateau(E,f),al=E.al,g=f.genre,noms=f.equipe.map(i=>pre(E.gens[i])),vus=new Set,B=[];
 const dire=t=>t.replaceAll('{r}',noms[0]).replaceAll('{a}',noms[1]).replaceAll('{b}',noms[2]||noms[1]),tire=L=>{let M=L.filter(x=>!vus.has(x[0])&&(!h.seul||!x[0].includes('{b}')&&!/^Ils|^Dos/.test(x[0])));if(!M.length)M=L.filter(x=>!h.seul||!x[0].includes('{b}'));if(!M.length)M=T.plat[g].slice(0,1);const x=M[Math.floor(al()*M.length)];vus.add(x[0]);return x},met=(k,v,x,o)=>B.push({k,v,b:x[0],t:dire(x[0]),g:x[1],...o});
 const monte=borne(V.haut+.12*(h.s-2.5)+(impro?-.02:h.parfait?.12:0)+borne(h.l/(impro?500:900),-.12,.12),.24,.86);let v=2,der='';
 met('debut',2,[['On joue comme c’est écrit.','attend'],['On n’a pas de texte. On verra bien.','attend']][impro?1:0]);
 for(let i=1;i<V.n;i++){const x=al();
  if(i>1&&der!=='signe'&&x<V.signe[impro?1:0]){const c=Object.keys(SIGNES),s=c[Math.floor(al()*c.length)],Q=SIGNES[s],q=j=>s==='rire'&&h.seul?[RIRE_SEUL[j],Q[j][1]]:h.seul?[Q[j][0].replaceAll('{b}','{a}'),Q[j][1]]:Q[j],bien=al()<(impro?chance(E,f):V.chance[0]);met('signe',v,q(0),{s});if(bien){v=Math.min(5,Math.max(4,v+2));const m=q(2);met('miracle',v,m[1]==='haut'?[m[0],['main','chuchote','menace','double'][g]]:m,{s})}else{met('rate',1,q(1),{s});break}der='signe';continue}
  der='';const y=al(),haut=v>=3;
  if(v<5&&y<(v===4?monte*V.mieux:v===3?monte*.62:monte)){v++;met(v>=4?'haut':'bon',v,tire(haut?T.haut[g]:T.bon[g]))}
  else if(v>2&&i>2&&y>1-V.mou*(v>=4?1.7:1)){v--;met('mou',v,tire(T.mou))}
  else met(v>=3?'tient':'plat',v,tire(v>=3?T.bon[g]:T.plat[g]))}
 return B}
// la bobine est entamée dès qu'on dit « moteur » : fermer le jeu ne la rend pas
export function lancer3(E,f,impro,nb){const c=f.scene;if(!c||c.ok||c.casse||c.prises.length>=nb)return null;const M=preparer(E,f,impro);c.prises.push({v:1,b:'x',t:'On n’a jamais su comment ça finissait.',impro:!!impro});return M}
// couper pendant le moment i : pendant un signe, on garde ce qu'on avait avant
export function couper(E,f,M,i){const c=f.scene,p=c.prises.at(-1);let m=M[i];const s=m.k==='signe';if(s)m=M.slice(0,i).at(-1);Object.assign(p,{v:m.v,b:m.b,t:i===0?'On a coupé avant que ça commence.':m.t,n:i,g:m.g,juste:s?1:0});return p}
// quelqu'un d'autre crie « coupez » : ni trop bête, ni très malin
export function jouerSeul(E,f,impro,nb,fin=.72){const M=lancer3(E,f,impro,nb);if(!M)return null;let i=0;for(;i<M.length-1;i++){const m=M[i];if(m.v>=4&&m.k!=='signe'&&E.al()<fin)break;if(m.k==='signe'&&E.al()<(impro?1-chance(E,f):.8)*fin)break}return couper(E,f,M,i)}
