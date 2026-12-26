// Les trois directions artistiques : palettes, lumières, formes préférées.
import * as T from './lib/three.module.min.js';
const h=x=>new T.Color(x);
// heures : 0 matin, 1 midi, 2 fin de journée, 3 nuit → soleil(azimut, hauteur, couleur, force), ciel(dessus, dessous, force), fond(haut, bas), nuit
const heure=(az,el,c,i,s,g,hi,f1,f2,n)=>({az,el,c:h(c),i,s:h(s),g:h(g),hi,f1:h(f1),f2:h(f2),n});
export const STYLES=[
 {id:'maquette',nom:'La maquette',rond:.16,plat:false,toon:false,plaque:true,bord:60,arbre:'rond',fov:17,flou:.6,grain:0,vign:.16,ao:1.15,sat:1.04,
  pal:{herbe:'#93b95c',herbe2:'#7ea64e',sable:'#efdcb4',sable2:'#e0c391',terre:'#b48c68',terre2:'#94694a',route:'#5b616d',ligne:'#f4efe3',trottoir:'#d9d4ca',bois:'#a8734a',bois2:'#7f5236',
   mur:['#f3e7d2','#e9b872','#8fb7a6','#e08f73','#cfd9dc','#d8a2a0','#f0d28c','#7f9fc0'],toit:['#c9553f','#3f76a6','#8a5a48','#5d6b78','#4b8a7c'],blanc:'#fbf7ef',verre:'#7ba7bd',metal:'#aab2b8',sombre:'#40434d',
   feuille:['#5f9a4a','#74ad50','#4a8748','#8fbb55'],pin:['#3f7d58','#4b8b5d'],tronc:'#8d6546',rocher:'#a8a49c',rouge:'#d8503f',bleu:'#3f86b8',jaune:'#f2bd4b',vert:'#4f9f85',rose:'#e88f8f',peau:['#e9b48d','#a56a47','#f3cba6','#7a4b33'],tissu:['#d8503f','#3f86b8','#f2bd4b','#4f9f85','#fbf7ef','#7a5a8c','#e07f4f']},
  mer:['#7fd8d0','#2fa9ba','#1d7f9f'],
  heures:[heure(-.12,.62,'#ffe9c8',3.36,'#cfe6f5','#d9c39c',1.93,'#c3dbe4','#f0ead9',0),heure(.22,.98,'#fff4de',3.64,'#d3e9f7','#d9cfae',1.93,'#b4d6e6','#e7efe9',0),heure(1.78,.36,'#ffb676',3.58,'#d9b8c9','#d59a78',1.65,'#e8a98d','#fbdcae',.35),heure(.3,.8,'#8fa9e8',1.18,'#4c5fa0','#3b3d66',1.59,'#232c55','#48588c',1)]},
 {id:'facettes',nom:'La ville à facettes',rond:0,plat:true,toon:false,plaque:false,bord:230,arbre:'facette',fov:11,flou:0,grain:0,vign:.12,ao:.8,sat:.96,
  pal:{herbe:'#a9bf86',herbe2:'#83a873',sable:'#e6cf9a',sable2:'#d3b67e',terre:'#b3a184',terre2:'#8f7d65',route:'#454a63',ligne:'#e9e6dc',trottoir:'#cdc6bd',bois:'#b17a4f',bois2:'#7a5343',
   mur:['#e9d9bf','#d9b58c','#bdb7b0','#c98d6c','#dfe0dc','#a9a4ac','#e3c792','#94a7ad'],toit:['#7a4540','#4d5068','#8b6a57','#5d5f74','#40566a'],blanc:'#f1ece1',verre:'#5c7f93',metal:'#9fa5ab',sombre:'#363a4d',
   feuille:['#3f7a66','#4c8a6d','#356b62','#5d9a6b'],pin:['#2f6660','#38746a'],tronc:'#6d5148',rocher:'#b4aa9b',rouge:'#c4473f',bleu:'#2f7fa3',jaune:'#e5b04c',vert:'#3f8a7a',rose:'#cf8379',peau:['#dba57e','#8d5a40','#e7bd98','#6a4230'],tissu:['#c4473f','#2f7fa3','#e5b04c','#3f8a7a','#f1ece1','#5b5478','#cf7a4a']},
  mer:['#4fa9b4','#23829c','#1b6a89'],
  heures:[heure(-.12,.55,'#ffe6c2',3.35,'#bfd6e6','#b9ad8a',2.11,'#a9ccd8','#dfe6dc',0),heure(.22,.85,'#fff1d8',3.67,'#c4dbea','#bdb592',1.98,'#8fc0d2','#d5e4e2',0),heure(1.78,.34,'#ffac6b',3.56,'#c7a7c4','#b98a72',1.80,'#d98f7c','#f6cf9c',.35),heure(.3,.8,'#88a2e0',1.08,'#435797','#35375d',1.80,'#1d264b','#3f5080',1)]},
 {id:'affiche',nom:"L'affiche",rond:0,plat:false,toon:true,plaque:false,bord:230,arbre:'affiche',fov:14,flou:0,grain:1,vign:.2,ao:.35,sat:1.0,
  pal:{herbe:'#c9b266',herbe2:'#a89a55',sable:'#f6dfae',sable2:'#eac888',terre:'#c07f55',terre2:'#93543f',route:'#74627a',ligne:'#fbeccb',trottoir:'#f0d8ab',bois:'#b5623f',bois2:'#7c3f3b',
   mur:['#fbeed0','#ee8f62','#f7c873','#2f8f8f','#f3b59a','#e4623f','#fbe3b4','#69b3a4'],toit:['#d9452f','#1f6f78','#a83a34','#574064','#e08a3a'],blanc:'#fff4d9',verre:'#2c7f8c',metal:'#c9b9a4',sombre:'#46304f',
   feuille:['#3d8571','#2f7369','#5b9468','#29645f'],pin:['#1f5f5e','#28706a'],tronc:'#8a4a3e',rocher:'#c98f6c',rouge:'#dd3f2c',bleu:'#1f7d8c',jaune:'#f6b534',vert:'#2f8a7c',rose:'#f08d78',peau:['#eba577','#94533d','#f5c394','#6d3b32'],tissu:['#dd3f2c','#1f7d8c','#f6b534','#fff4d9','#46304f','#ee8f62','#2f8a7c']},
  mer:['#7cc9b8','#2f9d9f','#1c7a88'],
  heures:[heure(-.12,.5,'#fff0c4',2.70,'#d9b8d4','#d08f86',2.11,'#f7d9a2','#fcefcf',0),heure(.22,.8,'#fff3cf',2.90,'#cfc2de','#d49c80',1.89,'#84c5bd','#f6e9c3',0),heure(1.78,.34,'#ffb35e',3.10,'#c78fb4','#c0665f',1.73,'#ef7a4f','#fbcf7e',.35),heure(.3,.75,'#93b0e0',1.10,'#5b569f','#4a3a72',1.73,'#2a2558','#7a5088',1)]},
 {id:'reel',nom:'Le réalisme',reel:true,rond:.045,plat:false,toon:false,plaque:false,bord:230,arbre:'reel',fov:24,flou:.55,grain:.3,vign:.26,ao:1.0,sat:.86,film:1.0,
  pal:{herbe:'#66763a',herbe2:'#7f8246',sable:'#d9c49a',sable2:'#a58c66',terre:'#866a4c',terre2:'#6b5440',route:'#5a5854',ligne:'#cfcabb',trottoir:'#a29b8f',bois:'#8a623f',bois2:'#5a3f2d',
   mur:['#ddd2bd','#c59a63','#8b9a88','#8d5443','#d6d6cf','#77727c','#cdb279','#a36a51'],toit:['#8e4a37','#4a5a66','#6d4d3d','#45474d','#3f6257'],blanc:'#e4e0d6',vitre:'#1a2024',verre:'#4d6470',metal:'#9da2a5',sombre:'#2b2c30',
   feuille:['#4f6b2c','#5d7632','#46612d','#6d803c'],pin:['#2c4228','#34502f'],tronc:'#66503d',rocher:'#8f897f',rouge:'#96372b',bleu:'#355a7a',jaune:'#c2964a',vert:'#42675a',rose:'#c08a80',peau:['#c99370','#7d4e36','#dba987','#5c3a28'],jean:'#3a4a5e',lin:'#c9bb9f',roux:'#6d3f25',tif:['#2a1d15','#4a3222','#8f8a82','#6d3f25','#a58a58'],tissu:['#7f3b34','#46617a','#b09a6a','#55695c','#d2cdc0','#4a4452','#8d6248','#8fa0a8']},
  mer:['#5fb0a4','#1f7a88','#0f4c63'],
  heures:[heure(-.12,.55,'#ffdfb6',4.7,'#b9d3ee','#8a7a5c',.55,'#5f97cf','#cfdde4',0),heure(.22,.95,'#fff1dc',5.0,'#b4d2f0','#93866a',.6,'#3f80c4','#bcd4e6',0),heure(1.78,.24,'#ff9a4e',5.2,'#c0a5b8','#94684a',.55,'#6d7fb0','#ffb877',.4),heure(.3,.75,'#9db6ee',1.25,'#4a5f9c','#3a3a52',1.25,'#101c3e','#34487a',1)]},
];
// Le style du jeu : la ville sculptée et peinte de la même main que les personnages.
export const SCULPTE={...STYLES.find(s=>s.reel),id:'sculpte',nom:'La ville sculptée',sculpt:true,rond:.25,grain:.12,sat:1.0,ao:1.1,
  pal:{...STYLES.find(s=>s.reel).pal,herbe:'#6d9242',herbe2:'#93a14b',sable:'#eccb92',sable2:'#c4935c',terre:'#a8714a',terre2:'#7d5238',route:'#5f5a5c',ligne:'#f0e2c4',trottoir:'#c6b69f',bois:'#a8683a',bois2:'#6b402c',
   mur:['#eedcbb','#dc9b50','#7d9f8b','#b04d3a','#b5cdd0','#776a82','#e2ba66','#c97a5a'],toit:['#b84c33','#46677f','#8d5539','#56505b','#3d7d69'],blanc:'#f2e7d2',vitre:'#1d3440',verre:'#3c7f8e',metal:'#a7adb2',sombre:'#312c39',
   feuille:['#647f38','#78883a','#53733f','#8f8f42'],pin:['#2f6048','#44744a'],tronc:'#7e5337',rocher:'#a89a8e',rouge:'#c23f2d',bleu:'#2e6b9e',jaune:'#e6a53a',vert:'#3b8067',rose:'#da8b7e'},
  mer:['#6fc7b4','#1f8f9c','#12557a']};
for(const S of [...STYLES,SCULPTE]){const c={};S.couleur=(k,C)=>{const[n,i]=String(k).split(':');const v=S.pal[n]??n;const x=Array.isArray(v)?v[(+i||0)%v.length]:v;return C.copy(c[x]??=new T.Color(x))}}
