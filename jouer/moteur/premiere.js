// La soirée : quand un film remplit les salles dès la première semaine, on le fête. Une voiture, trois places, un tapis rouge, une seule photo. Les règles, sans images.
import{lien,aimer,STUDIOS}from'./affaires.js';import{unir,partenaire,peutAimer}from'./amours.js';
export const S1={prix:450,repos:8,apres:1,carton:1.6,foule:.7,fort:1.5,joue:7,oubli:-4,seduit:14,aura:.16,sol:.16,calme:12,places:3,temps:2.7,rate:-.02};
const pre=p=>p.nom.split(' ')[0],bo=(x,a,b)=>Math.max(a,Math.min(b,x)),e=p=>p.g==='f'?'e':'',il=p=>p.g==='f'?'elle':'il',cle=(a,b)=>a<b?a+'|'+b:b+'|'+a,lier=(E,a,b,d)=>{E.liens[cle(a,b)]=bo((E.liens[cle(a,b)]||0)+d,-100,100)};
export const HOTES={victor:{id:'victor',st:'large',nom:'Victor Santerre',g:'m'},iris:{id:'iris',st:'minerve',nom:'Iris Valois',g:'f'},solange:{id:'solange',nom:'Solange Riou',g:'f'}};
export const invite=(E,id)=>HOTES[id]||E.gens[id];
// ce que le film rapportera sans doute, d'après ses premières semaines
export const promet=f=>{const n=f.entrees?.length||0;return n?f.entrees.reduce((a,b)=>a+b,0)*.55*2.27/[1,1.65,2.05,2.27][Math.min(3,n-1)]:0};
// un carton : la moitié de la ville est venue la première semaine, et le film rapporte bien plus qu'il n'a coûté
export const carton=f=>f.entrees?.[0]>8700*(1+.22*Math.floor(f.sortie/48))*S1.foule&&promet(f)>f.cout*S1.carton;
// on ne fête que les cartons, et pas toutes les semaines : les photographes se lasseraient
export const peutPremiere=(E,f)=>f&&!(E.guide&&!E.guide.fini)&&f.de==='toi'&&!f.auto&&f.etat==='date'&&!f.soir&&E.s>=f.sortie&&E.s-f.sortie<=S1.apres&&carton(f)&&E.s-(E.derSoir??-99)>=S1.repos;
export const soirees=E=>E.films.filter(f=>peutPremiere(E,f));
// qui accepterait de venir, et pourquoi l'emmener
export function convives(E,f){const L=[],mis=new Set,put=(id,quoi,t)=>{if(!mis.has(id)){mis.add(id);L.push({id,quoi,t})}},dit=[...f.acteurs,f.real];for(const i of dit){const p=E.gens[i];if(p&&!(p.absent>E.s)&&p.loy>-55)put(i,'film',i===f.real?`${il(p)==='il'?'Il':'Elle'} l’a réalisé`:`${il(p)==='il'?'Il':'Elle'} joue dedans`)}
 const G=Object.values(E.gens).filter(p=>!dit.includes(p.id)&&!(p.absent>E.s)&&p.loy>=(p.studio==='toi'?-20:-12)&&E.prestige+45>=p.cel*.5);
 const v=G.filter(p=>p.cel>=36).sort((a,b)=>b.cel-a.cel)[0];if(v)put(v.id,'vedette','Les gens viendront pour '+(v.g==='f'?'elle':'lui'));
 const n=G.filter(p=>p.studio!=='toi'&&!mis.has(p.id)&&p.loy<30).sort((a,b)=>Math.max(...b.t)*12+b.cel*.3-Math.max(...a.t)*12-a.cel*.3)[0];if(n)put(n.id,'seduire',`${n.g==='f'?'Elle':'Il'} verra comment on vit chez toi`);
 if((E.soirs||0)>0){const k=Object.values(HOTES).filter(h=>h.st&&E.studios[h.st]).sort((a,b)=>E.studios[b.st].hostile-E.studios[a.st].hostile)[0];put('solange','critique','Elle écrira ce qu’elle en pense');if(k)put(k.id,'rival',`${k.g==='f'?'Elle':'Il'} dirige ${E.studios[k.st].nom}`)}
 return L.slice(0,7)}
const genre=p=>p.g==='f'?'la':'le';
// ce qui se passera sur le tapis, selon qui est là ; la suite reste une surprise
export function moments(E,f,ids){const al=E.al,P=ids.map(i=>invite(E,i)),R=[],un=p=>{const h=HOTES[p.id];
   if(p.id==='solange')return f.q>=6.4?{qui:[p.id],g:'sourit',v:5,k:'solbien',t:'Solange Riou sourit. Personne n’avait jamais vu ça.'}:f.q>=5?{qui:[p.id],g:'regarde',v:2,k:'solmoy',t:'Solange Riou prend des notes'}:{qui:[p.id],g:'soupire',v:1,k:'solmal',t:'Solange Riou regarde déjà sa montre'};
   if(h)return f.q>=5.6||al()<.35?{qui:[p.id],g:'grimace',v:4,k:'grimace',t:`${p.nom} lit ton nom sur la façade et fait la tête`}:{qui:[p.id],g:'salue',v:2,k:'rival',t:`${p.nom} salue comme si la soirée était à ${p.g==='f'?'elle':'lui'}`};
   if((E.unes||[]).includes(p.id)&&al()<.8)return{qui:[p.id],g:'salue',v:1,k:'encore',t:`${pre(p)} refait le même sourire que la dernière fois`};if(p.trait==='Fêtard'&&al()<.62||al()<.09)return{qui:[p.id],g:'trebuche',v:3,k:'chute',t:`${pre(p)} se prend les pieds dans le tapis`};
   if(p.cel>=52||al()<p.cel/160)return{qui:[p.id],g:'bras',v:bo(Math.round(2.3+p.cel/38),3,5),k:'star',t:`${pre(p)} lève les bras et la rue se met à crier`};
   return al()<.42?{qui:[p.id],g:'cherche',v:1,k:'rien',t:[`${pre(p)} cherche où regarder`,`${pre(p)} remet sa manche en place`,`${pre(p)} attend qu’on lui dise où aller`][Math.floor(al()*3)]}:{qui:[p.id],g:'salue',v:p.cel<22?3:2,k:'salue',t:p.cel<22?`Quelqu’un crie le nom de ${pre(p)}. C’est la première fois.`:`${pre(p)} salue la foule`}},
  deux=(a,b)=>{if(HOTES[a.id]||HOTES[b.id]){const h=HOTES[a.id]?a:b,o=h===a?b:a;if(HOTES[o.id])return null;if(h.st&&al()<.75)return{qui:[h.id,o.id],g:'parle',v:3,k:'debauche',t:`${h.nom} glisse un mot à l’oreille de ${pre(o)}`};return null}const l=lien(E,a.id,b.id);
   const deja=(E.unes||[]).includes(a.id)&&E.unes.includes(b.id);if(l>=42&&!deja&&(partenaire(E,a.id)===b.id||peutAimer(E,a.id,b.id)))return{qui:[a.id,b.id],g:'baiser',v:5,k:'baiser',t:`${pre(a)} embrasse ${pre(b)} devant tout le monde`};if(l>=9)return{qui:[a.id,b.id],g:'rient',v:3,k:'rient',t:`${pre(a)} et ${pre(b)} ne peuvent plus s’arrêter de rire`};
   if(l<=-26)return{qui:[a.id,b.id],g:'dispute',v:4,k:'dispute',t:`${pre(a)} et ${pre(b)} se disputent, et ça s’entend`};if(l<=-9||[a,b].some((p,i)=>p.trait==='Jaloux'&&[b,a][i].cel>p.cel))return{qui:a.trait==='Jaloux'?[a.id,b.id]:[b.id,a.id],g:'dos',v:3,k:'dos',t:a.trait==='Jaloux'?`${pre(a)} se met devant ${pre(b)}`:`${pre(b)} tourne le dos à ${pre(a)}`};
   return al()<.4?{qui:[a.id,b.id],g:'posent',v:2,k:'posent',t:`${pre(a)} et ${pre(b)} posent ensemble`}:null};
  R.push({...un(P[0]),n:1});if(P[1]){R.push({...un(P[1]),n:2});const d=deux(P[0],P[1]);if(d)R.push({...d,n:2})}
  if(P[2]){R.push({...un(P[2]),n:3});const D=[deux(P[1],P[2]),deux(P[0],P[2])].filter(Boolean).sort(()=>al()-.5);for(const d of D.slice(0,R.length>4?1:2))R.push({...d,n:3})}return R}
// ce que chacun dit des deux autres avant de monter dans la voiture
export function ambiance(E,ids){const L=[];for(let i=0;i<ids.length;i++)for(let j=i+1;j<ids.length;j++){const a=E.gens[ids[i]],b=E.gens[ids[j]];if(!a||!b)continue;const l=lien(E,a.id,b.id);if(l>=42)L.push([2,`${pre(a)} et ${pre(b)} s’adorent`]);else if(l>=9)L.push([1,`${pre(a)} et ${pre(b)} s’entendent bien`]);else if(l<=-26)L.push([-2,`${pre(a)} et ${pre(b)} ne se supportent pas`]);else if(l<=-9)L.push([-1,`Entre ${pre(a)} et ${pre(b)}, c’est froid`]);else if(a.trait==='Jaloux'&&b.cel>a.cel||b.trait==='Jaloux'&&a.cel>b.cel)L.push([-1,`${pre(a.trait==='Jaloux'?a:b)} supporte mal d’être ${genre(a.trait==='Jaloux'?a:b)} moins connu${e(a.trait==='Jaloux'?a:b)}`])}return L.sort((x,y)=>Math.abs(y[0])-Math.abs(x[0]))}
export function monterEnVoiture(E,f,ids){if(!peutPremiere(E,f)||E.argent<S1.prix||!ids.length)return null;E.argent-=S1.prix;E.derSoir=E.s;E.soirs=(E.soirs||0)+1;f.soir={ids,m:null};f.elan=f.elan||0;const dit=[...f.acteurs,f.real];
 for(const i of dit)if(!ids.includes(i))aimer(E,i,S1.oubli);for(const i of ids){const h=HOTES[i],p=E.gens[i];if(h?.st&&E.studios[h.st])E.studios[h.st].hostile=Math.max(0,E.studios[h.st].hostile-S1.calme);else if(p){aimer(E,i,dit.includes(i)?S1.joue:p.studio==='toi'?S1.joue-2:S1.seduit);if(!dit.includes(i))f.elan+=S1.fort*S1.aura*p.cel/100}else if(i==='solange')f.elan+=f.q>=6.4?S1.sol:f.q<5?-S1.sol*.8:.03}
 return moments(E,f,ids)}
// la photo du lendemain : m = ce qu'on a photographié (ou rien), net = prise au bon moment
export function photo(E,f,m,net){const S=f.soir;if(!S||S.fait)return null;S.fait=1;const c=[],P=(m?.qui||[]).map(i=>invite(E,i)),[a,b]=P,k=net?1.25:1,el=v=>{f.elan+=v*k*S1.fort},cel=(p,v)=>{if(E.gens[p.id])p.cel=bo(p.cel+v*k,0,100)};let t;
 if(!m){f.elan+=S1.rate;S.k='flou';return{t:'On ne reconnaît personne',c:[['non','La photo ne sert à rien. Personne n’en parlera.']],n:0}}
 S.k=m.k;S.qui=m.qui;E.unes=[...m.qui.filter(i=>E.gens[i]),...(E.unes||[])].slice(0,5);switch(m.k){
  case'baiser':t=`${pre(a)} et ${pre(b)}, c’est officiel`;el(.24);cel(a,6);cel(b,6);lier(E,a.id,b.id,8);c.push(['public','Tout le monde veut voir le film.'],['etoiler',`On connaît mieux ${pre(a)} et ${pre(b)}.`]);if(!E.vus['couple'+cle(a.id,b.id)]){E.vus['couple'+cle(a.id,b.id)]=1;unir(E,a.id,b.id);aimer(E,a.id,-5);aimer(E,b.id,-5);c.push(['non','Ils auraient préféré le dire eux-mêmes.'])}break;
  case'dispute':t=`${pre(a)} et ${pre(b)} règlent leurs comptes sur le tapis`;el(.2);aimer(E,a.id,-9);aimer(E,b.id,-9);lier(E,a.id,b.id,-10);E.prestige=Math.max(0,E.prestige-2);c.push(['public','On ira voir le film pour les voir ensemble.'],['non',`${pre(a)} et ${pre(b)} t’en veulent d’avoir gardé celle-là.`]);break;
  case'rient':t=`On s’amuse bien chez ${E.nom}`;el(.1);lier(E,a.id,b.id,14);cel(a,3);cel(b,3);aimer(E,a.id,3);aimer(E,b.id,3);c.push(['coeur',`${pre(a)} et ${pre(b)} ne se quittent plus.`],['public','Ça donne envie de voir le film.']);break;
  case'posent':t=`${pre(a)} et ${pre(b)} sur leur trente et un`;el(.05);cel(a,4);cel(b,4);lier(E,a.id,b.id,5);c.push(['etoiler',`On connaît un peu mieux ${pre(a)} et ${pre(b)}.`]);break;
  case'dos':t=`Il y a de l’eau dans le gaz entre ${pre(a)} et ${pre(b)}`;el(.12);cel(a,4);aimer(E,b.id,-6);lier(E,a.id,b.id,-8);c.push(['public','Les gens veulent savoir pourquoi.'],['non',`${pre(b)} n’a pas aimé la photo.`]);break;
  case'star':t=`${a.nom} met la rue à l’envers`;el(.05+.03*m.v);cel(a,4);aimer(E,a.id,5);c.push(['public',`Les gens veulent voir ${pre(a)}.`],['coeur',`${pre(a)} a découpé la photo.`]);break;
  case'salue':t=a.cel<22?`Mais qui est ${a.nom} ?`:`${a.nom} était de la fête`;if(a.cel<22){cel(a,13);aimer(E,a.id,9);el(.05);c.push(['etoiler',`Hier, personne ne connaissait ${pre(a)}. Aujourd’hui, si.`],['coeur',`${pre(a)} ne l’oubliera pas.`])}else{cel(a,5);aimer(E,a.id,4);el(.03);c.push(['etoiler',`On parle un peu plus de ${pre(a)}.`])}break;
  case'chute':t=`${a.nom} arrive à plat ventre`;el(.13);cel(a,5);aimer(E,a.id,a.trait==='Fêtard'?2:-8);c.push(['public','Toute la ville a ri, et tout le monde a retenu le titre.'],a.trait==='Fêtard'?['coeur',`${pre(a)} en a commandé dix exemplaires.`]:['non',`${pre(a)} n’a pas ri.`]);break;
  case'encore':t=`Encore ${a.nom}`;cel(a,1);aimer(E,a.id,2);c.push(['rien','On a déjà vu cette photo la dernière fois.']);break;
  case'rien':t=`${a.nom} était là aussi`;cel(a,3);aimer(E,a.id,3);c.push(['etoiler',`Au moins, on a vu la tête de ${pre(a)}.`]);break;
  case'solbien':t='Même Solange Riou a souri';el(.22);E.prestige+=4;c.push(['critique','Si elle a aimé, tout le monde ira voir.'],['etoiler','On te prend plus au sérieux.']);break;
  case'solmoy':t='Solange Riou réserve son jugement';el(.04);c.push(['critique','On attendra son article.']);break;
  case'solmal':t='Solange Riou part avant la fin';el(-.08);c.push(['critique','Tu n’aurais pas dû garder celle-là.']);break;
  case'grimace':{t=`${a.nom} n’a pas l’air dans son assiette`;const s=E.studios[HOTES[a.id].st];el(.08);E.prestige+=3;if(s){s.face=Math.min(4,(s.face||0)+.5);s.hostile+=9}c.push(['etoiler','Ce soir, le grand studio, c’était toi.'],['non',`${s?.nom||'Son studio'} va s’en souvenir.`]);break}
  case'rival':{t=`${a.nom} vole la vedette`;el(.02);const s=E.studios[HOTES[a.id].st];if(s)s.hostile=Math.max(0,s.hostile-8);c.push(['rien',`${pre(a)} est ravi${e(a)}. C’est toujours ça.`]);break}
  case'debauche':t=`Que voulait ${a.nom} à ${pre(b)} ?`;el(.07);cel(b,5);aimer(E,b.id,6);c.push(['etoiler',`Tout le monde se demande qui aura ${pre(b)}.`],['coeur',`${pre(b)} se sent important${e(b)}.`]);break}
 f.elan=bo(f.elan,-.3,1.3);S.t=t;return{t,c,n:m.v}}
