// Les bureaux des deux patrons, tout en haut de leur vrai bâtiment : la ville derrière la vitre est la vraie, et le soir y tombe pendant qu'on parle.
import*as T from'./lib/three.module.min.js';import{Tas,cyl,boule,tore,lis}from'./formes.js';import{personnage}from'./soir3d.js';import{habit}from'./prise3d.js';
const PI=Math.PI,s_=Math.sin,c_=Math.cos,mel=(a,b,k)=>a+(b-a)*k,bosse=(u,a=.2,b=.8)=>lis(0,a,u)*(1-lis(b,1,u));
// où, à quelle hauteur, et vers où : la ville est derrière le bureau
const OU={large:{id:'victor',x:92,z:-36,y:23,a:1.70,h:{h:'#2b3a58',b:'#1f2a42',c:'#efe9dc'}},minerve:{id:'iris',x:-88,z:-33,y:13.4,a:-1.86,h:{h:'#9a4a34',b:'#4a2f28',c:'#f3ead2'}}};
// où sont posés les objets : devant à gauche, au fond à gauche, au fond à droite, devant à droite, et le cadre sur le bureau
const PL={g1:[-1.42,.82,-.42],g2:[-1.12,.97,-1.95],d2:[1.0,.97,-1.95],d1:[1.42,.82,-.42],b:[-.6,.79,.06]};
const LIEU={large:{nom:'g1',film:'g2',bibelot:'d2',cinema:'d1',vedette:'b'},minerve:{nom:'d1',bibelot:'g1',film:'d2',cinema:'g2',vedette:'b'}};
const FEUX=(t,n,f)=>{for(let i=0;i<n;i++)f(i)};
// ——— les objets ———
const OBJ={
 large:{nom(t){t.b(.4,.05,.34,'bois2');for(let i=0;i<7;i++){t.b(.24,.075,.2,'#2c5f73',0,.05+i*.085,0,{l:.12});t.b(.26,.012,.22,'blanc',0,.122+i*.085,0)}t.b(.27,.03,.23,'metal',0,.645,0);t.b(.3,.1,.03,'#1b1d2c',0,.68,.08);t.b(.26,.05,.012,'jaune',0,.705,.1,{l:1.2})},
  film(t){for(let k=0;k<3;k++)t.a(cyl(.018,.026,1.0,6),'bois',c_(k*2.09+.5)*.24,-.6,s_(k*2.09+.5)*.24,{rx:s_(k*2.09+.5)*-.24,rz:c_(k*2.09+.5)*.24});t.b(.17,.27,.36,'#6b4326',0,.36,0,{ry:.7});t.dans(0,0,0,.7,()=>{for(const z of[-.1,.13])t.a(cyl(.12,.12,.05,20),'#2a2c33',.025,.74,z,{rz:PI/2});t.a(cyl(.045,.055,.16,12),'jaune',0,.48,.17,{rx:PI/2});t.a(cyl(.012,.012,.13,6),'metal',-.1,.46,0,{rz:PI/2})})},
  bibelot(t){t.b(.46,.05,.17,'bois2');t.b(.4,.09,.12,'#8a2c22',0,.07,0,{r:.03});t.b(.44,.03,.14,'blanc',0,.155,0);t.b(.12,.07,.09,'blanc',-.1,.18,0);for(const[x,h]of[[-.02,.44],[.12,.36]]){t.a(cyl(.007,.005,h,5),'bois2',x,.17,0);t.b(.15,h*.62,.012,'#efe6d2',x+.02,.22,0,{ry:.25})}t.b(.003,.003,.003,'rouge',0,.6,0)},
  cinema(t){t.b(.52,.05,.4,'bois2');t.b(.4,.24,.28,'mur:0',0,.05,-.02);t.b(.44,.05,.32,'blanc',0,.29,-.02);t.b(.32,.045,.13,'jaune',0,.13,.16,{l:1});t.b(.3,.07,.02,'rouge',0,.2,.135);t.b(.06,.3,.08,'rouge',.17,.16,.12);FEUX(t,4,i=>t.b(.018,.03,.012,'blanc',.17,.2+i*.06,.165,{l:2}));FEUX(t,5,i=>t.a(boule(.011,1),'blanc',-.13+i*.065,.125,.215,{l:3}));t.b(.1,.09,.02,'sombre',0,.05,.125)}},
 minerve:{nom(t){t.b(.5,.03,.24,'bois2');t.b(.78,.27,.045,'#c9a26a',0,.05,0,{rx:-.16,r:.03});t.b(.82,.035,.055,'bois2',0,.045,.005,{rx:-.16});t.b(.82,.035,.055,'bois2',0,.3,-.045,{rx:-.16})},
  bibelot(t){t.a(cyl(.11,.15,.17,14),'#b9583a');t.a(cyl(.16,.16,.03,14),'#c9694a',0,.16,0);t.a(boule(.105,2),'vert',0,.36,0,{sy:2});t.a(boule(.05,2),'vert',.13,.38,0,{sy:1.7});t.a(boule(.05,2),'vert',-.12,.45,0,{sy:1.5});t.b(.09,.04,.045,'vert',.08,.31,0);t.b(.09,.04,.045,'vert',-.08,.39,0);FEUX(t,16,i=>t.a(boule(.008,0),'blanc',c_(i*2.4)*.105,.23+i*.018,s_(i*2.4)*.105));t.a(boule(.032,1),'#e0567a',.02,.58,.02)},
  film(t){t.b(.36,.04,.4,'bois2');t.dans(0,0,0,-.6,()=>{t.b(.2,.3,.34,'#5d6d5b',0,.04,0,{r:.03});for(const[y,z]of[[.52,-.12],[.5,.17]])t.a(tore(.115,.013,22),'metal',.0,y,z,{ry:PI/2});for(const[y,z]of[[.52,-.12],[.5,.17]])for(let k=0;k<3;k++)t.b(.012,.21,.016,'metal',0,y-.105,z,{rx:k*1.05,r:0});t.a(cyl(.05,.06,.14,12),'#2a2c33',0,.2,.16,{rx:PI/2});t.a(cyl(.03,.03,.012,12),'blanc',0,.2,.3,{rx:PI/2,l:1.4})})},
  cinema(t){t.b(.52,.04,.42,'#c9a26a');t.b(.38,.26,.28,'#d8c9a0',0,.04,-.02,{rz:.03});t.b(.42,.045,.32,'#a8432f',0,.29,-.02,{rz:-.03});t.b(.3,.06,.12,'#e8d9b0',.01,.13,.16,{rz:.05});t.b(.09,.1,.02,'sombre',-.06,.04,.125);t.b(.05,.24,.05,'#a8432f',.18,.22,.1,{rz:-.05});FEUX(t,3,i=>t.b(.02,.03,.012,'jaune',.18,.27+i*.06,.13,{l:1.5}))}}};
// le mobilier
const ARCHES=()=>{const f=new T.Shape();f.moveTo(-4,.5);f.lineTo(4,.5);f.lineTo(4,3.4);f.lineTo(-4,3.4);f.closePath();for(const x of[-2.37,0,2.37]){const h=new T.Path();h.moveTo(x-1,.54);h.lineTo(x-1,1.98);for(let i=0;i<=14;i++){const a=PI*i/14;h.lineTo(x-c_(a),1.98+s_(a)*.72)}h.lineTo(x+1,.54);h.closePath();f.holes.push(h)}const g=new T.ExtrudeGeometry(f,{depth:.3,bevelEnabled:false,steps:1});return g.index?g.toNonIndexed():g};
const COQUE={
 large(t){// sol, tapis, baies
  t.b(9,.2,7.6,'#4a2f24',0,-.2,.6,{r:0});FEUX(t,14,i=>t.b(.6,.012,7.5,i%2?'#5b3a2c':'#53352a',-4.1+i*.63,-.006,.6,{r:0}));t.b(4.6,.03,3.4,'#23395b',0,.005,.2,{r:.01});t.b(4.3,.034,3.1,'#c9a24a',0,.006,.2,{r:.01});t.b(4.2,.04,3.0,'#2b456d',0,.007,.2,{r:.01});
  t.b(8,.34,.3,'#20304a',0,0,-2.85,{r:.02});t.b(8,.05,.42,'#c9a24a',0,.34,-2.82,{r:.01});t.b(8,.5,.3,'#20304a',0,2.75,-2.85,{r:.02});for(const x of[-3.55,-1.24,1.24,3.55])t.b(.09,2.5,.12,'#c9a24a',x,.36,-2.86,{r:.01});t.b(8,.045,.07,'#c9a24a',0,2.2,-2.86,{r:0});
  for(const s of[-1,1]){t.b(.2,3.4,6.8,'#6b4326',s*3.55,0,.4,{r:0});FEUX(t,6,i=>{t.b(.05,2.2,.86,'#7a4d2c',s*3.44,.55,-2.1+i*1.02,{r:.02})});t.b(.1,.2,6.8,'#4a2d1d',s*3.44,0,.4,{r:.02});for(let k=0;k<5;k++)t.b(.17,2.75,.19,k%2?'#8e1f1c':'#a52622',s*(3.33-k*.13),.05,-2.62+.03*(k%2),{r:.07})}
  },
 minerve(t){  t.b(9,.2,7.6,'#7a5636',0,-.2,.6,{r:0});FEUX(t,14,i=>t.b(.6,.012,7.5,i%2?'#a67c50':'#9a7147',-4.1+i*.63,-.006,.6,{r:0}));t.a(cyl(2.35,2.35,.03,40),'#8e3f34',0,.004,.1);t.a(cyl(2.2,2.2,.034,40),'#e3cfa2',0,.005,.1);t.a(cyl(2.05,2.05,.038,40),'#a5503f',0,.006,.1);
  t.b(8,.5,.34,'#dfe3cf',0,0,-2.87,{r:.02});t.b(8,.06,.46,'#f5efe0',0,.5,-2.83,{r:.02});t.b(8,.5,.34,'#dfe3cf',0,2.8,-2.87,{r:.02});
  // trois fenêtres en arc
  t.a(ARCHES(),'#dfe3cf',0,0,-3.02);for(const x of[-2.37,0,2.37]){FEUX(t,15,i=>{const a=PI*(i+.5)/15;t.b(.235,.05,.42,'#f5efe0',x-c_(a)*1.0,1.98+s_(a)*.72,-2.85,{r:0,rz:PI/2-a})});t.b(.05,2.2,.06,'#f5efe0',x,.54,-2.87,{r:0});t.b(2,.045,.06,'#f5efe0',x,1.6,-2.87,{r:0})}
  for(const s of[-1,1]){t.b(.2,3.4,6.8,'#7f9a86',s*3.55,0,.4,{r:0});t.b(.08,.95,6.8,'#f0ead8',s*3.46,0,.4,{r:.02});t.b(.12,.06,6.8,'#f5efe0',s*3.44,.95,.4,{r:.02})}
}};
const PIECE={
 large(t){
  t.b(2.1,.08,1.0,'#5a2f1e',0,.71,0,{r:.03});t.b(2.02,.03,.92,'#7a4530',0,.775,0,{r:.01});t.b(1.94,.66,.09,'#4c2718',0,.05,.38,{r:.02});for(const x of[-.63,0,.63])t.b(.55,.46,.04,'#63351f',x,.15,.435,{r:.02});for(const s of[-1,1])t.b(.42,.7,.8,'#4c2718',s*.76,.02,-.02,{r:.03});
  t.b(.86,1.06,.18,'#7a241c',0,.5,-1.12,{r:.08});FEUX(t,9,i=>t.a(boule(.016,1),'jaune',-.28+(i%3)*.28,.92+(i/3|0)*.24,-1.02));for(const s of[-1,1]){t.b(.14,.12,.5,'#7a241c',s*.5,.62,-.92,{r:.05})}
  // la lampe, le téléphone, le sous-main, le stylo, les dossiers
  t.a(cyl(.1,.11,.025,16),'jaune',.9,.8,-.26);t.a(cyl(.013,.013,.3,8),'jaune',.9,.82,-.26);t.a(cyl(.17,.075,.13,18),'#1f6b4f',.9,1.1,-.3,{l:.25});t.a(cyl(.068,.155,.012,18),'blanc',.9,1.095,-.3,{l:3});
  t.b(.2,.06,.16,'#1b1d22',.93,.8,.27,{r:.03});t.b(.27,.045,.05,'#1b1d22',.93,.875,.25,{r:.02,ry:.1});t.b(.72,.012,.42,'#22313f',.05,.803,.2,{r:0});t.b(.24,.008,.32,'#f4efe2',-.12,.815,.2,{r:0,ry:.12});FEUX(t,6,i=>t.b(.16-(i%3)*.03,.002,.006,'#8d8a84',-.125+i*.004,.824,.09+i*.036,{r:0,ry:.12}));t.a(cyl(.007,.007,.16,6),'jaune',.03,.826,.12,{rx:PI/2,ry:.5});
  // les consoles
  for(const s of[-1,1]){t.b(.62,.05,.52,'#7a4530',s*1.42,.77,-.42,{r:.02});t.b(.5,.76,.42,'#4c2718',s*1.42,0,-.42,{r:.03});t.b(.62,.04,.5,'#7a4530',s*1.12,.93,-1.95,{r:.02});if(s>0)t.b(.5,.92,.4,'#4c2718',s*1.12,0,-1.95,{r:.03})}
  t.a(cyl(.16,.13,.4,12),'jaune',3.05,0,-1.4);FEUX(t,9,i=>{const a=i*.7;t.b(.05,.75,.13,'vert',3.05+c_(a)*.13,.38,-1.4+s_(a)*.13,{rz:-c_(a)*.42,rx:s_(a)*.42,r:.02})});},
 minerve(t){
  // la bibliothèque, à gauche
  t.b(.42,2.5,1.9,'#8a6238',-3.2,0,-.9,{r:.02});FEUX(t,4,k=>{t.b(.44,.04,1.8,'#a67c50',-3.17,.45+k*.55,-.9,{r:0});let z=-1.72;for(let i=0;i<13&&z<-.1;i++){const w=.07+((i*37+k*13)%5)*.015,h=.3+((i*17+k*7)%4)*.04;t.b(.3,h,w,['#8e3f34','#2f5d62','#d9a441','#efe6d2','#5b4a72','#3f7f5a'][(i*5+k*3)%6],-3.05,.49+k*.55,z,{r:.01,rx:i%6===5?.12:0});z+=w+.012}});
  // le bureau : une grande table claire
  t.b(2.1,.07,1.0,'#b98a55',0,.72,0,{r:.03});t.b(1.94,.12,.78,'#a5783f',0,.61,0,{r:.02});for(const x of[-.92,.92])for(const z of[-.36,.4])t.a(cyl(.035,.055,.68,10),'#a5783f',x,0,z);t.b(1.84,.5,.03,'#c79a62',0,.14,.36,{r:.01});
  t.b(.76,.98,.12,'#3f7f6a',0,.52,-1.1,{r:.09});t.b(.82,.08,.16,'#a5783f',0,1.46,-1.1,{r:.04});for(const s of[-1,1])t.b(.07,.09,.5,'#a5783f',s*.44,.66,-.9,{r:.03});
  t.a(cyl(.09,.1,.022,16),'#d9b26a',.78,.79,-.2);t.a(cyl(.012,.012,.28,8),'#d9b26a',.78,.8,-.2);t.a(cyl(.16,.08,.16,18),'#e8c98a',.78,1.05,-.2,{l:1.1});
  t.a(cyl(.055,.045,.09,14),'#f5efe0',.72,.79,.3);t.a(tore(.03,.009,14),'#f5efe0',.785,.835,.3);t.a(cyl(.045,.045,.006,14),'#5b3a22',.72,.872,.3);t.b(.24,.008,.32,'#f4efe2',-.12,.793,.2,{r:0,ry:.12});FEUX(t,6,i=>t.b(.16-(i%3)*.03,.002,.006,'#8d8a84',-.125+i*.004,.802,.09+i*.036,{r:0,ry:.12}));t.a(cyl(.007,.007,.16,6),'#2f5d62',.03,.8,.12,{rx:PI/2,ry:.5});FEUX(t,3,i=>t.b(.26-.02*i,.035,.19,['#8e3f34','#efe6d2','#2f5d62'][i],-.86,.79+i*.036,-.12,{ry:.2+i*.16,r:.006}));
  for(const[x,z]of[[-1.42,-.42],[1.42,-.42]]){t.a(cyl(.31,.31,.04,24),'#b98a55',x,.78,z);t.a(cyl(.05,.05,.7,10),'#a5783f',x,.08,z);t.a(cyl(.2,.06,.08,14),'#a5783f',x,0,z)}for(const s of[-1,1]){t.b(.62,.04,.5,'#b98a55',s*1.12,.93,-1.95,{r:.02});t.b(.5,.92,.4,'#c9b48a',s*1.12,0,-1.95,{r:.03})}
  // le chat sur la chaise des visiteurs, et des plantes
  for(const[x,z,k]of[[3.0,-1.5,1.15],[-2.85,.75,.8],[-3.05,-2.3,.9]]){t.a(cyl(.15*k,.19*k,.32*k,14),'#b9583a',x,0,z);FEUX(t,11,i=>{const a=i*2.4,r=.1+.012*i;t.b(.05*k,(.62+.03*i)*k,.17*k,i%3?'vert':'#5f9a5a',x+c_(a)*r,.26*k,z+s_(a)*r,{rz:-c_(a)*(.25+.03*i),rx:s_(a)*(.25+.03*i),r:.02})})}
  t.dans(2.35,0,.95,-.75,()=>{t.b(.6,.09,.58,'#8e3f34',0,.44,0,{r:.04});t.b(.6,.66,.08,'#a5783f',0,.5,-.29,{r:.04});for(const x of[-.25,.25])for(const z of[-.24,.24])t.a(cyl(.022,.028,.45,8),'#a5783f',x,0,z);t.a(boule(.17,2),'#e0a65a',0,.6,0,{sy:.62,sx:1.25});t.a(boule(.095,2),'#e0a65a',.19,.66,.06);for(const s of[-1,1])t.a(cyl(.03,.004,.055,5),'#c98a42',.2+s*.04,.735,.055);t.a(tore(.13,.028,18),'#e0a65a',-.02,.55,.06,{rx:PI/2})})}};
export function creerBureau({S,mat,scene,laVille}){let G=null,qui='',P=null,vue=null,tt=0,obj={},garde={},billets=[],tas=[],cible=0,heure=0,h0=0,geste='ecoute',g0=0,gd=1,suite=null,tour=[],reg=null,tete=[0,0,0],debout=0,leve=0,cx,cadre,pose_=null,portraitC,verre;
 const forme=(f,net=.012)=>{const l=S.leger,e=S.enseignes;S.leger=true;S.net=net;S.enseignes=null;const t=new Tas(S);f(t);const m=t.objet(mat);S.leger=l;S.enseignes=e;S.net=0;m.castShadow=m.receiveShadow=true;return m};
 const monde=(x,y,z)=>{const L=OU[qui];return[L.x+x*c_(L.a)+z*s_(L.a),L.y+y,L.z-x*s_(L.a)+z*c_(L.a)]};
 const billet=()=>garde.billet??=forme(t=>{t.b(.17,.034,.085,'#8fb98a',0,0,0,{r:.004});t.b(.034,.036,.088,'#f4efe2',0,0,0,{r:0})}).geometry;
 function cadreDe(image){const g=new T.Group(),c=forme(t=>{t.b(.21,.27,.022,'jaune',0,0,0,{r:.01});t.b(.02,.2,.12,'bois2',0,.0,.07,{rx:.5,r:0})});g.add(c);portraitC??=(()=>{const k=document.createElement('canvas');k.width=170;k.height=230;const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;return{k,t}})();const x=portraitC.k.getContext('2d');x.fillStyle='#3d3b45';x.fillRect(0,0,170,230);if(image)x.drawImage(image,0,0,170,230);portraitC.t.needsUpdate=true;const m=new T.Mesh(new T.PlaneGeometry(.17,.23),new T.MeshBasicMaterial({map:portraitC.t,fog:false}));m.position.set(0,.135,-.013);m.rotation.y=PI;g.add(m);return g}
 // le nom peint sur l'enseigne en bois de Minerve
 function planche(){const k=document.createElement('canvas');k.width=390;k.height=130;const x=k.getContext('2d');x.font='86px Moteur';x.fillStyle='#7a2f22';x.textAlign='center';x.textBaseline='middle';let X=36;for(const[i,l]of[...'MINERVE'].entries()){x.save();x.translate(X+22,68+[3,-4,2,-2,5,-3,2][i]);x.rotate([-.05,.06,.02,-.04,.05,-.03,.04][i]);x.fillText(l,0,0);x.restore();X+=48+(i===1?-6:0)}const t=new T.CanvasTexture(k);t.colorSpace=T.SRGBColorSpace;const m=new T.Mesh(new T.PlaneGeometry(.74,.25),new T.MeshBasicMaterial({map:t,transparent:true,fog:false}));m.position.set(0,.185,.012);m.rotation.x=-.16;return m}
 // ——— les gestes, assis derrière le bureau ———
 const POSE={
  ecoute:(u,t)=>({g:[...MA],d:[...MA],buste:.05+.006*s_(t*1.3)}),
  pense:(u,t,e)=>({g:[...MA],d:[mel(.5,1.0,e),mel(-.14,-.8,e),mel(.6,1.62,e)],buste:.07,t:[0,-.08*e,.1*e]}),
  non:(u,t,e)=>({g:[...MA],d:[...MA],buste:.03,t:[.34*s_(u*PI*5)*e,-.05*e,0]}),
  oui:(u,t,e)=>({g:[...MA],d:[...MA],buste:.07,t:[0,-.14*Math.abs(s_(u*PI*2.5))*e,0]}),
  vexe:(u,t,e)=>({g:[mel(.5,.12,e),mel(-.14,-.05,e),mel(.6,.35,e)],d:[mel(.5,.12,e),mel(-.14,-.05,e),mel(.6,.35,e)],buste:mel(.05,-.13,e),t:[.12*s_(t*2)*e,.1*e,.06*e],f:e>.4}),
  hesite:(u,t,e)=>{const k=lis(.1,.3,u)*(1-lis(.62,.82,u));return{g:[...MA],d:[mel(.5,.95,k),mel(-.14,-.2,k),mel(.6,.12,k)],buste:.05+.13*k,t:[-.3*k,-.3*k,0]}},
  montre:(u,t,e)=>({g:[mel(.5,.66,e),mel(-.14,-.7,e),mel(.6,1.05,e)],d:[...MA],buste:.05,t:[.26*e,-.32*e,0]}),
  touche:(u,t,e)=>({g:[...MA],d:[...MA],buste:.09*e+.02,t:[-.1*e,-.24*e,.12*e]}),
  muet:(u,t,e)=>({g:[mel(.5,.52,e),mel(-.14,-.34,e),mel(.6,.62,e)],d:[mel(.5,.52,e),mel(-.14,-.34,e),mel(.6,.62,e)],buste:.0,t:[0,.03,.09*s_(t*.8)*e]}),
  part:(u,t,e)=>({leve:lis(.05,.45,u),g:[.15,.06,.25],d:[.15,.06,.25],buste:.02,t:[.5*lis(.5,.9,u),.02,0]}),
  signe:(u,t,e)=>({leve:lis(.32,.55,u),g:[mel(.9,.12,lis(.28,.45,u)),0,.4],d:[mel(mel(.5,.95,lis(0,.15,u)),.78,lis(.45,.65,u)),-.05,mel(mel(.6,.12,lis(0,.15,u)),.5+.09*s_(t*11)*lis(.62,.7,u)*(1-lis(.88,.95,u)),lis(.3,.5,u))],buste:mel(.18*lis(0,.14,u),.09,lis(.3,.5,u)),t:[0,mel(-.36*lis(0,.12,u),.02,lis(.3,.5,u)),.05]})};
 const HAUT={large:1.7,minerve:1.6};
 // vers quoi la tête se tourne : d'abord la tête, puis tout le corps si c'est loin derrière
 const versObjet=o=>{const p=PL[LIEU[qui][o]],dx=p[0],dz=p[2]+.72,dy=p[1]+(LIEU[qui][o]==='b'?.1:.25)-1.36;return[Math.atan2(dx,dz),Math.atan2(dy,Math.hypot(dx,dz))]};
 function regarder(L,fin){tour=L.map(([o,d])=>({o,d}));reg=null;suite=fin||null;if(!tour.length){const f=suite;suite=null;f?.()}}
 return{get actif(){return!!vue},get prise(){return vue},get heure(){return heure},get qui(){return qui},get patron(){return P},get occupe(){return tour.length>0||!!reg},
  async ouvrir(id,image){this.fermer();qui=id;const L=OU[id];if(!G){G=new T.Group();scene.add(G)}G.position.set(L.x,L.y,L.z);G.rotation.y=L.a;G.clear();{const c=garde['c'+id]??=forme(COQUE[id]);c.castShadow=false;G.add(c,garde[id]??=forme(PIECE[id]))}obj={};for(const o in LIEU[id]){const p=PL[LIEU[id][o]];let m;if(o==='vedette'){m=cadre=cadreDe(image);m.rotation.y=.35;m.userData.a=.35}else{const c=garde[id+o]??=forme(OBJ[id][o]);m=c;if(id==='minerve'&&o==='nom'&&!c.children.length)c.add(planche());m.rotation.y=p[0]<0?.35:-.35;if(o==='film')m.rotation.y=0}m.position.set(...p);m.userData.y=p[1];m.userData.r=m.rotation.y;G.add(m);obj[o]=m}
   P=await personnage(L.id,mat,habit(L.h));P.mesh.scale.setScalar(1.12);P.mesh.geometry.attributes.lueur.array.fill(.06);G.add(P.mesh);tete=[0,0,0];debout=leve=0;billets=[];tas=[];cible=0;heure=h0=0;geste='ecoute';tour=[];reg=null;tt=0;const v=laVille()?.lieux[id];if(v)v.visible=false;G.visible=true;cx={p:[-1.5,2.1,5.6],c:[0,1.0,-.6],f:34};vue={p:[0,0,0],c:[0,0,0],f:34,n:.3};this.cadre(1)},
  fermer(){if(!vue)return;vue=null;const v=laVille()?.lieux[qui];if(v)v.visible=true;G.remove(P.mesh);P.libre();P=null;G.visible=false;tour=[];reg=null;suite=null},
  geste(g,d=2.2,tient=false){geste=g;g0=tt;gd=d;pose_=tient},regarder,
  // le tas de billets sur la table suit la somme (n liasses)
  argent(n){cible=n;while(tas.length<n){const i=tas.length,m=new T.Mesh(billet(),mat);m.castShadow=m.receiveShadow=true;const c=i%5,k=i/5|0;m.position.set(.24+(c%3)*.185-(c>2?-.09:0),.812+k*.036,.13+(c>2?.1:0)+.012*s_(i*7));m.rotation.y=.07*s_(i*5.3);m.userData={y:m.position.y,t:0};m.position.y+=.5;G.add(m);tas.push(m)}while(tas.length>n)G.remove(tas.pop())},
  heureA(h){h0=h},retourner(){cadre.userData.a=PI+.25},
  // la place d'un objet dans la ville, pour poser une étiquette dessus
  etiq(o){const p=PL[LIEU[qui][o]],h={vedette:.36,film:.86,nom:qui==='large'?.8:.38,bibelot:.68,cinema:.46}[o];return monde(p[0],p[1]+h,p[2])},
  cadre(net){if(!vue)return;const k=innerWidth/innerHeight,s=net?1:1-Math.exp(-dtb*2.6),fin=geste==='signe'||geste==='part',C=fin?{p:[-.3,1.55,3.35],c:[0,1.3,-.6],f:32}:{p:[-.18,1.68,3.25],c:[0,1.0,-.7],f:32};if(k<1.6)C.f*=Math.min(1.4,1.6/k);for(const n of['p','c'])for(let j=0;j<3;j++)cx[n][j]+=(C[n][j]-cx[n][j])*s;cx.f+=(C.f-cx.f)*s;vue.p=monde(cx.p[0]+.02*s_(tt*.21),cx.p[1]+.012*s_(tt*.33),cx.p[2]);vue.c=monde(...cx.c);vue.f=cx.f},
  image(t,dt){if(!vue||!P)return;dtb=dt;tt+=dt;heure+=(h0-heure)*(1-Math.exp(-dt*1.1));
   for(const m of tas){m.userData.t+=dt*3.4;const u=Math.min(1,m.userData.t);m.position.y=m.userData.y+.5*(1-u*u)}
   if(cadre)cadre.rotation.y+=(cadre.userData.a-cadre.rotation.y)*(1-Math.exp(-dt*4));
   // les regards, l'un après l'autre
   let but=[0,0],loin=0;if(!reg&&tour.length){reg={...tour.shift(),t:-.2};reg.v=versObjet(reg.o)}if(reg){reg.t+=dt;if(reg.t>0&&reg.t<reg.d+.35){but=reg.v}if(reg.t>reg.d+.5){reg=null;if(!tour.length){const f=suite;suite=null;f?.()}}}
   const u=Math.min(1,(tt-g0)/gd),e=pose_?lis(0,.25,u):bosse(u),o=(POSE[geste]||POSE.ecoute)(u,tt,e);if(u>=1&&!pose_&&geste!=='ecoute')geste='ecoute';
   const k=1-Math.exp(-dt*7.5),q=reg?[0,0,0]:o.t||[.05*s_(tt*.6),.02*s_(tt*.9),.02*s_(tt*.5)];tete[0]+=(but[0]-tete[0])*k;tete[1]+=(but[1]-tete[1])*k;tete[2]+=((o.t?.[2]||0)-tete[2])*k;leve+=((o.leve||0)-leve)*(1-Math.exp(-dt*8));
   const yaw=tete[0],corps=Math.sign(yaw)*Math.max(0,Math.abs(yaw)-.85);P.mesh.rotation.y=corps;P.mesh.position.set(0,-.36*(1-leve)*P.H,-.72);const hv=o.f?'f':'c';if(P.hv!==hv)P.humeur(P.hv=hv);
   P.poser({...o,tete:[yaw-corps+q[0],tete[1]*.9+q[1],tete[2]+.02*s_(tt*.5)]});this.cadre()},
  // le soleil vient de la gauche de l'image, et il descend avec l'heure
  eclairer(so,ci){if(!vue)return;const w=so.shadow.camera,k=heure,C=monde(0,.9,-.4),D=monde(mel(-5.5,-7.5,k),mel(6.6,3.6,k),mel(5,5,k));so.target.position.set(...C);so.position.set(C[0]+(D[0]-C[0])*4,C[1]+(D[1]-C[1])*4,C[2]+(D[2]-C[2])*4);const n=lis(.4,.95,k);if(n>0)so.color.lerp(NUIT,.92*n);so.intensity=mel(so.intensity*.86,2.1,n);ci.intensity*=mel(1,1.15,k);if(n>0)ci.color.lerp(NUIT,.4*n);w.left=-4.6;w.right=4.6;w.top=4.6;w.bottom=-4.6;w.near=8;w.far=70;w.updateProjectionMatrix()}}}
let dtb=.016;const MA=[.5,-.14,.6];const NUIT=new T.Color('#ffcf94');
