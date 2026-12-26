// Les affiches à l'écran : fabriquer celle de chaque film (affiche.js) quand la machine a le temps, et choisir la sienne parmi trois avant la sortie.
import{composer}from'./affiche.js';import{images}from'./ecran-prise.js';
const hz=t=>{let n=7;for(const c of String(t))n=(n*31+c.charCodeAt(0))>>>0;return n};
export function creerAffiches(J){const{A,esc,son,ouvrir,fete,affiches}=J;const file=[];let occupe=false;
 const prime=f=>J.E.palmares?.some(p=>p.titre===f.titre&&p.de===f.de);
 const cle=f=>`@${J.E?.graine||0}-${f.id}-${f.aff}${prime(f)?'-p':''}`;
 // les films des autres studios n'ont pas de choix à faire : l'affiche dépend du titre
 const maison=f=>{if(f.de&&f.de!=='toi'&&!f.aff){const n=hz(f.titre);f.aff=['tetes','dessin','scene','tetes','dessin'][n%5]}return f.aff};
 async function faire(f,k,prix=prime(f)){const E=J.E,mien=f.de==='toi'||f.acteurs,ids=(f.acteurs||f.equipe||[]).filter(i=>E.gens[i]?.metier==='acteur'),noms=ids.map(id=>({id,nom:E.gens[id].nom})),lieu0=await J.photo(f);let scene=null;const u=mien&&f.image&&images.de(E,f);if(u&&k==='scene')scene=await new Promise(o=>{const i=new Image();i.onload=()=>o(i);i.onerror=()=>o(null);i.src=u});
  return composer({f,k,noms,real:E.gens[f.real],studio:J.nomDe(f.de||'toi'),patron:mien?null:E.studios[f.de]?.patron,lieu:f.lieu?J.ou(f.lieu):null,scene,lieu0,prix,graine:E.graine})}
 const ranger=(id,c)=>new Promise(ok=>c.toBlob(b=>{const o=affiches[id]||(affiches[id]={els:[]}),u=URL.createObjectURL(b),i=new Image();o.url=u;i.onload=()=>{o.c=i;document.querySelectorAll('.aff').forEach(e=>{if(e.dataset.t===id){e.style.backgroundImage=`url(${u})`;e.classList.add('vraie');e.textContent=''}});ok(o)};i.onerror=()=>ok(o);i.src=u},'image/jpeg',.9));
 function demander(f){const id=cle(f);if(affiches[id])return affiches[id];const o=affiches[id]={url:'',els:[]};file.push([id,f,J.E]);avancer();
  // les affiches des vieux films des autres ne servent plus
  const V=Object.keys(affiches).filter(k=>k[0]==='@'&&affiches[k].url);if(V.length>110){const x=V.find(k=>k.includes('-r'));if(x&&x!==id){URL.revokeObjectURL(affiches[x].url);delete affiches[x]}}return o}
 async function avancer(){if(occupe||!file.length)return;occupe=true;const[id,f,E]=file.shift();try{if(E===J.E){const c=await faire(f,f.aff);if(c&&E===J.E){await ranger(id,c);J.peindre(f)}}}catch(e){console.warn('affiche',f.titre,e)}occupe=false;if(file.length)setTimeout(avancer,60)}
 // pour la scène de la Nuit : jamais les lauriers, ils diraient qui gagne
 async function nue(f){if(!maison(f))return null;const id=cle(f).replace(/-p$/,'');if(!affiches[id]?.c)await ranger(id,await faire(f,f.aff,false));return affiches[id].c}
 // ——— laquelle on colle ? ———
 function choisir(f){const E=J.E,M=A.modeles(E,f),faites={};J.pause();let fait=false;
  ouvrir(`<div class="ta-tete"><h2>On colle laquelle ?</h2><p>Il n’y en aura qu’une dans la rue.</p><button class="mo" data-fermer>Décider plus tard</button></div><div class="ta-trois">${M.map(m=>`<button data-k="${m.k}"><span class="ta-cad"></span><b>${m.t}</b><i>${esc(m.d)}.</i></button>`).join('')}</div>`,b=>{b.querySelector('[data-fermer]').onclick=J.fermer;
   M.reduce((p,m,i)=>p.then(()=>faire(f,m.k)).then(c=>{if(!c||!b.isConnected)return;faites[m.k]=c;const q=b.querySelector(`[data-k=${m.k}] .ta-cad`);q.append(c);q.classList.add('la');son('papier',{v:.5,ton:.94+i*.06})}),Promise.resolve()).catch(e=>console.warn('affiche',e));
   b.querySelectorAll('[data-k]').forEach(x=>x.onclick=()=>{if(fait)return;const k=x.dataset.k;fait=true;A.choisirAffiche(E,f,k);J.sauver();if(faites[k])ranger(cle(f),faites[k]).then(()=>J.peindre(f));else demander(f);b.classList.add('prise');x.classList.add('elue');son('tampon',{min:0});fete.secouer(b,1);fete.papiers(x.querySelector('.ta-cad'),44,1.2);setTimeout(()=>{if(b.isConnected)J.dater(f)},matchMedia('(prefers-reduced-motion:reduce)').matches?300:1150)})},'affiche')}
 return{cle,maison,demander,nue,choisir,faire,get reste(){return file.length+(occupe?1:0)}}}
