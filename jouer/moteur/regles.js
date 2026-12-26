// Les règles, sans aucune image : le robot de réglage joue avec les mêmes.
// humeurs : amour, peur, action, rire
export const GENRES=['Romance','Frisson','Action','Comédie'],HEURES=['Le matin','À midi','En fin de journée','La nuit'];
export const FAVORI=[3,2,0,1]; // le matin fait rire, midi bouge, le soir est amoureux, la nuit fait peur
export const LIEUX={
 garage:{n:20,x:46,z:2,nom:'Ton garage',au:'dans un garage',du:'du garage',h:8,g:[0,1,1,2],prix:0,murs:[[-3.4,-1,3.6,4.1],[4,-1.2,3,3.6]]},
 diner:{n:40,x:14.5,z:8,nom:'Le diner',au:'au diner',du:'du diner',h:9.5,g:[1,0,1,3],prix:400,murs:[[0,-1,6.7,4]]},
 parc:{n:60,x:-50,z:3,nom:'Le kiosque',au:'au kiosque',du:'du kiosque',h:7,g:[3,0,0,2],prix:450,murs:[[0,0,3,3]]},
 station:{n:80,x:31,z:8,nom:'La station-service',au:'à la station-service',du:'de la station-service',h:9,g:[0,2,3,1],prix:600,murs:[[-3,-3.6,3.7,2.8]]},
 plage:{n:100,x:24,z:30,nom:'La plage',au:'à la plage',du:'de la plage',h:6,g:[2,0,1,2],prix:700,murs:[]},
 manoir:{n:120,x:-15,z:-46,nom:'Le vieux manoir',au:'au manoir',du:'du manoir',h:16,g:[0,4,0,1],prix:900,murs:[[0,0,5.5,4.8]]},
 banque:{n:140,x:-13.5,z:-4,nom:'La banque',au:'à la banque',du:'de la banque',h:12,g:[0,0,4,0],prix:1200,murs:[[0,-.3,6.8,5.4]]},
 jetee:{n:160,x:-22,z:37,nom:'La jetée',au:'sur la jetée',du:'de la jetée',h:19,g:[3,1,0,2],prix:1500,murs:[]},
 cinema:{n:180,x:-14.5,z:8,nom:'Le cinéma',au:'au cinéma',du:'du cinéma',h:16,g:[2,1,0,2],prix:2000,murs:[[0,0,7.2,6.4]]},
 colline:{n:200,x:-44,z:-42,nom:"L'observatoire",au:"à l'observatoire",du:"de l'observatoire",h:24,g:[3,2,0,0],prix:2500,murs:[[0,0,8.6,5.2]]},
 hotel:{n:220,x:-32,z:8,nom:"L'hôtel",au:"à l'hôtel",du:"de l'hôtel",h:27,g:[2,3,1,1],prix:3000,murs:[[0,.4,8,6.6]]},
 plateau1:{n:230,x:26,z:-46,nom:'Le plateau 1',au:'au studio',du:'du studio',h:12,g:[3,3,3,3],prix:0,etape:2,plateau:1,murs:[[0,0,7.2,8.7]]},
 plateau2:{n:240,x:43,z:-46,nom:'Le plateau 2',au:'au studio',du:'du studio',h:12,g:[4,4,4,4],prix:0,etape:3,plateau:1,murs:[[0,0,7.2,8.7]]},
 western:{n:250,x:45,z:-28,nom:'La rue du western',au:'au far west',du:'du far west',h:8,g:[1,1,5,2],prix:0,etape:3,plateau:1,murs:[[0,-2.6,13,.6]]}};
export const ETAPES=[null,{nom:'Le garage',salles:1,frais:0},{nom:'Le petit studio',salles:4,frais:300,prix:1500},{nom:"L'empire",salles:14,frais:2500,prix:9000}];
export const neuf=(nom='STUDIO')=>({nom,argent:250,etape:1,films:[],envie:3,L:Object.fromEntries(Object.keys(LIEUX).map(k=>[k,{gloire:0,usure:0,amoi:k==='garage'||!!LIEUX[k].plateau}]))});
export const prix=(E,id)=>Math.round(LIEUX[id].prix*(1+.55*E.L[id].gloire)/10)*10;
export const loyer=(E,id)=>LIEUX[id].plateau||id==='garage'?0:Math.round(prix(E,id)*.2*Math.min(1.5,.35+.4*E.L[id].gloire)/5)*5;
export const cachet=(E,id)=>E.L[id].amoi||!E.L[id].gloire?0:Math.round(Math.min(LIEUX[id].prix*2,prix(E,id))*.035*ETAPES[E.etape].salles**.3/5)*5; // un lieu connu se fait payer
// part = place que le lieu prend dans l'image (0..1)
export const cadre=p=>p<.02?0:p<.22?.25+.75*(p-.02)/.2:p<.5?1:Math.max(.55,1-(p-.5)*1.1);
// un plan : quels lieux on voit, et combien
export function plan(E,vus,heure,deja=[]){const tri=Object.entries(vus).filter(v=>v[1]>.02&&LIEUX[v[0]]).sort((a,b)=>b[1]-a[1]).slice(0,3),h=[0,0,0,0];
  tri.forEach(([id,p],k)=>{const L=LIEUX[id],u=1-.3*Math.min(2,E.L[id].usure)-(deja.includes(id)?.35:0);for(let g=0;g<4;g++)h[g]+=L.g[g]*(FAVORI[heure]===g?1.5:1)*cadre(p)*Math.max(.2,u)*(k?.4:1)});
  return{h,lieu:tri[0]?.[0]||null,vus:tri.map(v=>v[0]),q:tri[0]?cadre(tri[0][1]):0,heure}}
// le film : les plans dans l'ordre choisi au montage
export function juger(E,plans){const s=[0,0,0,0];plans.forEach((p,i)=>p.h.forEach((v,g)=>s[g]+=v*(i===plans.length-1?1.6:1)));
  // le genre : celui qui domine
  let g=0;for(let k=1;k<4;k++)if(s[k]>s[g]+1e-6)g=k;
  let monte=0;for(let i=1;i<plans.length;i++)if(plans[i].h[g]>plans[i-1].h[g]+.05)monte++;
  const lieux=[...new Set(plans.map(p=>p.lieu).filter(Boolean))],base=s[g]/(plans.length+.6);
  const bMonte=1+.12*monte,bLieux=1+.07*Math.max(0,lieux.length-1),bEnvie=g===E.envie?1.4:1;
  const note=Math.min(10,base*1.45*bMonte*bLieux),et=ETAPES[E.etape];
  const recette=Math.round(46*Math.pow(note,1.22)*bEnvie*et.salles/10)*10;
  const frais=et.frais+lieux.reduce((a,id)=>a+cachet(E,id),0);
  const meilleur=plans.reduce((a,p)=>p.lieu&&!LIEUX[p.lieu].plateau&&p.h[g]>(a?.h[g]??0)?p:a,null)?.lieu||null;
  return{g,note,monte,lieux,bMonte,bLieux,bEnvie,recette,frais,meilleur,courbe:plans.map(p=>p.h[g])}}
export function sortir(E,plans,titre,al=Math.random){const j=juger(E,plans);E.argent=Math.max(0,E.argent+j.recette-j.frais);const avant={};for(const id in E.L){avant[id]=prix(E,id);E.L[id].usure=Math.max(0,E.L[id].usure-1)}
  let loyers=0;for(const id of j.lieux){const L=E.L[id];if(!LIEUX[id].plateau)L.usure+=2;if(id==='garage'||LIEUX[id].plateau)continue;L.gloire=Math.min(6,L.gloire+(id===j.meilleur?1:.4)*(j.note>=3?1:.3)*Math.min(1.6,.7+j.note/12))}
  for(const id in E.L)if(E.L[id].amoi)loyers+=loyer(E,id);E.argent+=loyers;const e0=E.envie;do E.envie=Math.floor(al()*4);while(E.envie===e0);
  j.loyers=loyers;j.hausses=j.lieux.filter(id=>LIEUX[id].prix).map(id=>[id,avant[id],prix(E,id)]);E.films.push({titre,note:j.note,g:j.g,recette:j.recette});return j}
export const acheter=(E,id)=>{const p=prix(E,id);if(E.L[id].amoi||E.argent<p||!LIEUX[id].prix)return false;E.argent-=p;E.L[id].amoi=true;return true};
export const vendre=(E,id)=>{if(!E.L[id].amoi||!LIEUX[id].prix)return false;E.argent+=prix(E,id);E.L[id].amoi=false;return true};
export const agrandir=E=>{const n=ETAPES[E.etape+1];if(!n||E.argent<n.prix)return false;E.argent-=n.prix;E.etape++;return true};
const T=[['Rendez-vous {au}','Les amants {du}','Un baiser {au}','On s’est aimés {au}'],['Minuit {au}','La chose {du}','Ne va pas {au}','Le secret {du}'],['Le casse {du}','Panique {au}','Course-poursuite {au}','Tout saute {au}'],['Un imbécile {au}','Les rigolos {du}','Gros bazar {au}','Le patron {du}']];
export const titrer=(g,id,al=Math.random)=>{const L=LIEUX[id]||{au:'nulle part',du:'de personne'};return T[g][Math.floor(al()*4)].replace('{au}',L.au).replace('{du}',L.du)};
