// Le face-à-face, à l'écran : ce qu'il dit en bas de l'image, trois choses à faire, et tout ce qu'il y a dans son bureau sur quoi on peut cliquer.
import{ic}from'./icones.js';
export function creerEcranRachat(J){const{A,esc,son,ouvrir,prix,pre,bureau,fete}=J,R=A.Rachat;let N=null,cours=0,pris=true,somme=0,pas=500,objets=[],dit_='',demande=0;
 const att=ms=>new Promise(r=>setTimeout(r,ms)),B=()=>document.querySelector('.b-rachat'),M=()=>R.MOTS[N.id],S_=()=>J.E.studios[N.id]||A.STUDIOS[N.id],f=()=>N.id==='minerve',Il=()=>f()?'Elle':'Il',il=()=>f()?'elle':'il',au=L=>L[Math.floor(Math.random()*L.length)];
 const dire=(t,cl='')=>{dit_=t;const d=B()?.querySelector('.dit');if(d)d.innerHTML=t?`<p class="${cl}">${esc(t)}</p>`:''};
 const conte=t=>/^(Il|Elle|«) (?!en manque|m’en|ne marche)/.test(t)&&!/^Il (paraît|fait)/.test(t)||t.startsWith('«')||t===M().nuit;
 const parle=t=>dire(t,conte(t)?'narre':'');
 const HEURE=n=>n>=6?'La nuit est tombée.':n>=4.5?`${Il()} a regardé sa montre deux fois.`:n>=3?'Le soir tombe.':n>=1.5?'Le soleil commence à descendre.':`${Il()} a tout son temps.`;
 // la bande du bas
 function bande(mode){const b=B();if(!b)return;const bas=b.querySelector('.bas'),n=J.E;pris=!mode;b.classList.toggle('libre',mode==='tour');
  bas.querySelector('.quoi').innerHTML=`<h2>${esc(S_().patron)}</h2><p>${N.dit?`${Il()} en est à ${prix(N.dit)}.`:demande?`${Il()} demande ${prix(demande)}.`:''}</p><p class="gs">${mode==='tour'&&!N.vus.length&&!n.guide?.vu?.rachat?`Clique sur ce qu’${il()} regarde.`:HEURE(N.t)}</p>`;
  const z=bas.querySelector('.faire');z.className='faire '+(mode||'');z.innerHTML='';const bt=(t,s,g,o={})=>{const e=document.createElement('button');e.innerHTML=t+(s?`<small>${s}</small>`:'');e.disabled=!!o.non;if(o.cl)e.className=o.cl;e.onclick=g;z.append(e);return e};
  if(mode==='tour'){const der=N.t>=R.X1.heures;bt('Poser de l’argent',`Tu as ${prix(n.argent)}`,()=>{son('papier');bande('offre')});if(!der)bt('Ne rien dire',N.sil?'Encore une fois':`On va voir ce qu’${il()} fait`,taire,{non:N.sil>2});bt('Te lever',der?'Ce sera pour une autre fois':N.offre?`Pour voir si ${il()} te rappelle`:'Et partir',lever)}
  if(mode==='offre'){z.innerHTML=`<div class="pose"><button class="mp" data-m="-1" aria-label="Moins">−</button><b></b><button class="mp" data-m="1" aria-label="Plus">+</button></div>`;let t=0;const change=k=>{const m=Math.min(n.argent,N.prix),v=k<0?(somme%pas?Math.floor(somme/pas)*pas:somme-pas):Math.min(m,Math.floor(somme/pas)*pas+pas);if(v<pas||v===somme)return false;somme=v;son(k>0?'liasse':'billet',{v:.8});voirSomme();return true};
   z.querySelectorAll('.mp').forEach(e=>{const k=+e.dataset.m;e.onpointerdown=()=>{change(k);clearInterval(t);t=setTimeout(function re(){if(change(k))t=setTimeout(re,95)},380)};e.onpointerup=e.onpointerleave=()=>clearTimeout(t);e.onclick=ev=>{if(!ev.detail)change(k)}});
   bt('C’est mon offre','',()=>{clearTimeout(t);offrir()},{cl:'bt'});bt('Retour','',()=>{clearTimeout(t);son('papier');bande('tour')},{cl:'mo'});voirSomme()}
  if(mode==='promesse'){const v=N.v&&pre(n.gens[N.v]),[t,d]=R.PROMESSE[N.secret](N.id,v);bt(esc(t),esc(d),()=>promettre(true));bt('Non',`${Il()} vendra plus cher`,()=>promettre(false))}}
 const voirSomme=()=>{const b=B()?.querySelector('.pose b');if(b)b.innerHTML=prix(somme);bureau.argent(Math.round(somme/pas))};
 // les choses de la pièce : un cercle au crayon quand on passe dessus
 function suivre(){if(!N||!bureau.actif||J.ecran!=='rachat')return;for(const e of objets){const p=J.pointDe(...bureau.etiq(e.dataset.o));e.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) translate(-50%,0)`}}
 const regards=()=>new Promise(r=>bureau.regarder(R.regards(J.E,N),r));
 async function apres(c){if(c!==cours)return;bureau.heureA(N.t/R.X1.heures);if(N.t>=R.X1.heures){if(!N.soir){N.soir=1;bureau.geste('montre',2.2);parle(M().nuit);await att(1700)}if(c===cours)bande('tour');return}if(!N.trouve)await regards();if(c===cours)bande('tour')}
 async function offrir(){const c=++cours,r=R.offrir(J.E,N,somme);bande();son('liasse');dire('');
  if(r==='signe')return signer(c);if(r==='nuit')return finir(c,M().fin);
  await att(500);if(c!==cours)return;
  if(r==='presque'){bureau.geste('hesite',3);await att(500);parle(au(M().presque));await att(2300)}else if(r==='vexe'){bureau.geste('vexe',2.8);son('peu',{v:.6});parle(au(M().vexe));await att(2500)}else{bureau.geste('non',1.7);parle(au(M().non));await att(1600)}return apres(c)}
 async function parler(o){if(pris)return;const c=++cours,r=R.parler(N,o);if(r==='deja')return;(J.E.guide.vu??={}).rachat=1;bande();son('crayon');bureau.regarder([[o,1.1]]);if(o==='vedette')setTimeout(()=>bureau.retourner(),500);await att(900);if(c!==cours)return;
  if(r==='touche'){bureau.geste('touche',9,true);son('souffle',{v:.5});const t=M().touche[o],v=N.v&&pre(J.E.gens[N.v]);parle(typeof t==='function'?t(v):t);bureau.heureA(N.t/R.X1.heures);await att(2600);if(c===cours)bande('promesse');return}
  parle(M().rien[o]);bureau.geste('ecoute');await att(2300);return apres(c)}
 async function promettre(oui){const c=++cours;R.promettreLui(N,oui);son(oui?'crayon':'carton');bande();bureau.geste(oui?'oui':'vexe',oui?1.6:2.4);parle(oui?M().merci:M().tant);await att(1900);return apres(c)}
 async function taire(){const c=++cours,n=R.seTaire(N);bande();dire('');bureau.geste('muet',3.4);await att(2300);if(c!==cours)return;if(n){N.dit=Math.min(n,N.dit||n);bureau.geste('oui',1.5);parle(M().silence[N.sil-1](J.fmt(N.dit)))}else parle(M().muet);await att(2100);return apres(c)}
 async function lever(){const c=++cours,r=R.seLever(N);bande();dire('');son('chute',{v:.35,ton:1.5});await att(1100);if(c!==cours)return;if(r==='rappelle'){bureau.geste('montre',1.2);parle(M().rappel);N.dit=Math.min(N.dit||1e9,Math.round(N.seuil*1.02/500)*500);await att(1900);return apres(c)}return finir(c,M().laisse)}
 async function finir(c,t){bureau.geste('part',4,true);parle(t);R.rater(J.E,N);await att(2600);if(c!==cours)return;const p=S_().patron,i=N.id;await partir();J.dire(`${p.split(' ')[0]} ne te recevra pas avant deux mois.`)}
 async function signer(c){const E=J.E,n=N,nom=S_().nom,v=n.v&&E.gens[n.v];bureau.geste('signe',3.6,true);son('liasse',{dans:.15});son('tampon',{dans:.95});parle(M().signe);R.signerRachat(E,n);await att(1000);fete.fete(120,2.4);son('caisse',{dans:.3});son('bravo',{dans:.7});await att(2700);if(c!==cours)return;await partir(true);
  if(n.promis==='nom'){J.sauter(n.id);J.dire(`${nom} garde son nom. Tout le reste est à toi.`);return J.suite()}
  await J.enseigne(n.id);J.dire(n.promis==='vedette'&&v?`${nom} est à toi. ${pre(v)} a déjà vidé sa loge.`:`${nom} est à toi.`);J.suite()}
 async function partir(tait){J.voile(true);await att(330);N=null;cours++;bureau.fermer();J.scene(false,tait);J.voile(false)}
 async function voir(id){const E=J.E,c=++cours;if(R.recoit(E,id)!=='ok')return;J.pause();J.voile(true);N=R.asseoir(E,id);J.sauver();demande=N.prix;pas=Math.max(500,Math.round(N.prix/20/500)*500);somme=Math.min(E.argent,Math.round(N.prix*.65/pas)*pas);
  const im=await new Promise(r=>{if(!N.v)return r(null);const i=new Image;i.onload=()=>r(i);i.onerror=()=>r(null);i.src=`gens/${N.v}-c.jpg`});await Promise.all([bureau.ouvrir(id,im),att(320)]);J.scene(true);
  ouvrir(`<div class="objets">${R.OBJETS[id].map(o=>`<button class="oj o-${o}" data-o="${o}"><i></i><span>${R.NOMS[id][o]}</span></button>`).join('')}</div><div class="dit"></div><div class="bas"><div class="quoi"></div><div class="faire"></div></div>`,b=>{objets=[...b.querySelectorAll('.oj')];objets.forEach(e=>{e.onclick=()=>parler(e.dataset.o)})},'rachat');demande=0;bande();suivre();J.voile(false);
  await att(900);if(c!==cours)return;parle(M().entre);bureau.geste('oui',1.6);await att(1900);if(c!==cours)return;demande=N.prix;bande();parle(M().annonce(J.fmt(N.prix)));await att(2300);if(c!==cours)return;await regards();if(c===cours)bande('tour')}
 return{voir,suivre,get N(){return N},get pris(){return pris},parler}}
