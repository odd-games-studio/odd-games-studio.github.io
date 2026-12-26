// La salle de montage : un tournage laisse des morceaux de pellicule, on en garde quatre et on choisit l'ordre. Aucune image ici, les robots jouent avec.
import{service}from'./immeuble.js';import {DECORS,LIEUX,lien,aimer} from './affaires.js';
export const M={base:-.98,force:.13,fin:2,bien:.36,bof:.04,pareil:-.2,surprise:.25,perdu:-.6,essais:2,chutes:3};
const borne=(x,a,b)=>Math.max(a,Math.min(b,x)),pre=p=>p.nom.split(' ')[0],au=(E,L)=>L[Math.floor(E.al()*L.length)];// ce que quelqu'un sait faire de mieux à part le genre du film : c'est ce qu'il apporte en plus
export const don=(p,g,sauf)=>[0,1,2,3].filter(m=>m!==g&&m!==sauf).sort((a,b)=>p.t[b]-p.t[a]||(a-g+4)%4-(b-g+4)%4)[0];const fort=(p,g)=>p.t[g]>=Math.max(...p.t)-.1?g:p.t.indexOf(Math.max(...p.t));
// ce que chacun laisse sur la pellicule, selon ce qu'il sait faire
const SEUL=[['{a} relit la lettre une dernière fois','{a} reste sur le quai','{a} danse tout{e} seul{e}','{a} garde le manteau','{a} ne trouve pas quoi répondre'],
 ['{a} entend marcher au-dessus','{a} ouvre la porte du fond','{a} parle à quelqu’un, et il n’y a personne','La lumière s’éteint derrière {a}','{a} compte les chaises, il y en a une de trop'],
 ['{a} passe par la fenêtre','{a} saute juste à temps','{a} court sans se retourner','{a} conduit d’une seule main','{a} arrive avant la police'],
 ['{a} tombe dans le gâteau','{a} se trompe de porte','{a} se cache derrière un rideau trop court','{a} répond au mauvais téléphone','{a} salue la mauvaise personne']],
 DEUX=[['{a} et {b} sous le même parapluie','{a} raccompagne {b} à pied'],['{a} cherche {b} dans le noir','{b} n’est plus derrière {a}'],['{a} rattrape {b} au dernier moment','{a} et {b} s’enfuient par les toits'],['{a} et {b} portent un canapé','{a} imite {b}, qui est juste derrière']],
 LIEU=[['Le jour se lève, personne ne parle','Une fenêtre s’allume en face'],['Un couloir vide, très longtemps','La même image, mais sans les gens'],['Tout s’arrête, puis tout repart','Quelque chose brûle au loin'],['Un chien traverse l’image','Un bout de décor tombe, on l’a gardé']];
const morceau=(m,v,t,o)=>({m,v:borne(Math.round(v),1,5),t,...o}),ecrire=(t,a,b)=>t.replaceAll('{a}',a?pre(a):'').replaceAll('{b}',b?pre(b):'').replaceAll('{e}',a?.g==='f'?'e':'');
// ce qui arrive pendant le tournage peut laisser un morceau de plus
export const trouver=(f,m,v,t,qui,fx)=>{const L=f.extra??=[];if(L.length<2)L.push(morceau(m,v,t,fx?{fx}:{qui}))};
export function morceaux(E,f){if(f.mor)return f.mor;const[r,a,b]=f.equipe.map(i=>E.gens[i]),g=f.genre,h=()=>(E.al()-.5)*1.5,L=[],n=x=>x.t+(x.qui||'');
 const met=x=>{if(!L.some(y=>n(y)===n(x)))L.push(x)};
 for(const p of[a,b])if(p){let m=don(p,g);if(p===b&&m===don(a,g)){const o=don(p,g,m);if(p.t[o]>p.t[m]-.6)m=o}met(morceau(m,p.t[m]+h()-.2,ecrire(au(E,SEUL[m]),p),{qui:p.id}))}
 if(b)met(morceau(g,(a.t[g]+b.t[g])/2+.3+lien(E,a.id,b.id)/60+h(),ecrire(au(E,DEUX[g]),a,b),{qui:a.id,et:b.id}));else met(morceau(g,a.t[g]+h(),ecrire(au(E,SEUL[g]),a),{qui:a.id}));
 {const m=fort(r,g);met(morceau(m,r.t[m]+h()-.2,au(E,LIEU[m]),{lieu:f.lieu}))}
 for(const x of f.extra||[])if(!x.qui&&!x.lieu)x.lieu=f.lieu;met(morceau(g,f.scene?.prises.at(-1)?.v??3,'La grande scène',{lieu:f.lieu,scene:1}));for(const x of f.extra||[])met(x);
 return f.mor=L.map((x,i)=>({...x,id:i}))}
// tout ce qu'on peut coller : les morceaux du film et la boîte à chutes
export const table=(E,f)=>[...morceaux(E,f),...(E.chutes||[]).map((x,i)=>({...x,id:'c'+i}))];
// ——— ce qui marche après quoi : dans chaque ville, chaque émotion en appelle une autre. On l'apprend en projetant ses films ———
export const raccords=E=>E.raccords??={v:[0,1,2,3].map(m=>(m+1+Math.floor(E.al()*3))%4),su:{}};
export const raccord=(E,a,b)=>a===b?'pareil':raccords(E).v[a]===b?'bien':'bof';
export const sait=(E,a,b)=>a===b||!!raccords(E).su[a+'>'+b];
export const connus=E=>Object.keys(raccords(E).su).map(k=>k.split('>').map(Number)).filter(([a,b])=>raccord(E,a,b)==='bien');
export function juger(E,f,L){const n=[0,0,0,0];L.forEach(x=>n[x.m]++);const g=n.findIndex(k=>k>=3),genre=g<0?f.genre:g,J=[];let q=M.base,perdu=!n[genre];L.forEach((x,i)=>{q+=M.force*(x.v-3)*(i===3?M.fin:1);if(i){const k=raccord(E,L[i-1].m,x.m);J.push(k);q+=M[k]}});if(perdu)q+=M.perdu;if(genre!==f.genre)q+=M.surprise;return{genre,change:genre!==f.genre,q,joints:J,perdu}}
// la salle réagit : ce qu'on vient d'essayer, on le sait pour toujours
export function projeter(E,f,L){const r=juger(E,f,L),S=raccords(E).su;f.vues=(f.vues||0)+1;r.neufs=[];L.forEach((x,i)=>{if(!i)return;const a=L[i-1].m,k=a+'>'+x.m;if(a!==x.m&&!S[k]){S[k]=1;if(r.joints[i-1]==='bien')r.neufs.push([a,x.m])}});return r}
export const encore=f=>M.essais+(f.plusvues||0)-(f.vues||0);
export function coller(E,f,L){if(f.monte)return null;const r=juger(E,f,L),T=table(E,f);f.q=borne(f.q+r.q+.24*service(E,'projection'),.5,10);f.coupe=L.map(({m,v,t,scene})=>({m,v,t,scene}));f.monte=1;if(r.change){f.voulu=f.genre;f.genre=r.genre;aimer(E,f.real,-10)}
 // le meilleur morceau qui reste part dans la boîte à chutes, pour un autre film
 const reste=T.filter(x=>!L.some(y=>y.id===x.id)),box=reste.filter(x=>String(x.id)[0]==='c'),mieux=reste.filter(x=>String(x.id)[0]!=='c'&&!x.scene&&x.v>=3).sort((a,b)=>b.v-a.v)[0];if(mieux)box.push({...mieux,de:f.titre});E.chutes=box.slice(-M.chutes).map(({id,...x})=>x);delete f.mor;delete f.extra;return r}
// quelqu'un d'autre s'en charge : la grande scène à la fin, et on évite de se répéter
export function monterSeul(E,f){if(f.monte)return null;const T=table(E,f).filter(x=>String(x.id)[0]!=='c'),fin=T.find(x=>x.scene)||T[0],L=[fin];while(L.length<4){const s=L[0].m,R=T.filter(x=>!L.includes(x));if(!R.length)return null;const g=L.filter(x=>x.m===f.genre).length;L.unshift(R.sort((a,b)=>(b.v-(b.m===s?1.5:0)+(g<2&&b.m===f.genre?.4:0))-(a.v-(a.m===s?1.5:0)+(g<2&&a.m===f.genre?.4:0)))[0])}return coller(E,f,L)}
