// La projection, en vrai : au début un drap tendu dans le garage et des chaises dépareillées, plus tard une petite salle à nous. Cinq personnes, le film sur la toile, et sa lumière sur leurs visages.
import*as T from'./lib/three.module.min.js';import{Tas,cyl,boule,tore,lis}from'./formes.js';import{personnage}from'./soir3d.js';import{habit}from'./prise3d.js';
const Y=300,PI=Math.PI,H=PI/2,s_=Math.sin,c_=Math.cos,mel=(a,b,k)=>a+(b-a)*k,FEUX=(n,f)=>{for(let i=0;i<n;i++)f(i)};
// la toile (largeur, hauteur, milieu, fond), les places, le projecteur
const L={garage:{w:4.3,h:2.58,y:2.2,z:-5.3,p:[0,1.42,4.15]},salle:{w:5,h:3,y:2.42,z:-5.5,p:[0,2.62,4.5]}};
const PLACES=[[-1.72,-.1,.12],[-.86,.12,.05],[0,-.12,0],[.86,.1,-.05],[1.72,-.08,-.12]];
const TENUES=[['#7a4a3a','#33303a','#e8dcc4'],['#3f5a78','#2b2d38','#efe6d2'],['#8a7a3f','#3b3630','#f0e6cf'],['#54705a','#2f3336','#e9e2d0'],['#8b4a5e','#35303a','#f1e3d3'],['#6b5a80','#2d2c38','#e6dfd6']];
const COUL=[[1,.74,.55],[.42,.6,1],[1,.7,.42],[1,.92,.76]];
const DECOR={
 garage(t){t.b(9,.2,12,'#6f6a66',0,-.2,-.4,{r:0});FEUX(5,i=>t.b(.03,.012,12,'#5d5956',-3.6+i*1.8,-.005,-.4,{r:0}));t.a(cyl(.7,.7,.012,24),'#4d4946',1.9,-.002,-2.8,{sz:.7});
  // les murs en planches, et le plafond
  for(const s of[-1,1]){t.b(.2,3.9,12,'#7d5a3e',s*3.95,0,-.4,{r:0});FEUX(9,i=>t.b(.05,3.9,.07,'#5d402b',s*3.84,0,-5.6+i*1.35,{r:0}))}t.b(8.2,.2,12,'#4f3a2c',0,3.85,-.4,{r:0});FEUX(4,i=>t.b(8,.2,.18,'#6b4a33',0,3.62,-4.3+i*2.6,{r:.02}));t.b(8.2,3.9,.2,'#6e6460',0,0,-6,{r:0});
  // derrière : la porte du garage, l'établi, les outils, des pots de peinture
  t.b(8.2,3.9,.2,'#7d5a3e',0,0,5.6,{r:0});FEUX(5,i=>t.b(3.1,.52,.06,i%2?'#c9bda6':'#bfb298',-1.85,.05+i*.56,5.46,{r:.02}));FEUX(4,i=>t.b(.5,.3,.03,'#26344e',-2.95+i*.74,2.42,5.42,{r:.01,l:.5}));
  t.b(2.5,.09,.7,'#8a6238',2.45,.92,5.1,{r:.02});for(const x of[1.35,3.5])t.b(.1,.92,.6,'#6b4a2c',x,0,5.1);t.b(2.3,1.15,.05,'#a5855c',2.45,1.45,5.46,{r:.01});
  FEUX(5,i=>{const x=1.62+i*.4;t.b(.05,.44,.04,i%2?'#8a6238':'#b9372e',x,1.72,5.4,{rz:.06*(i-2)});t.b(i%2?.2:.09,.09,.05,'metal',x,2.14,5.4,{r:.01})});FEUX(4,i=>t.a(cyl(.11,.11,.2,14),['#b9372e','#2f6f73','#d9a441','#e9e2d0'][i],1.6+i*.3,1.01,5.05+(i%2)*.1));
  // des pneus, un vélo contre le mur, une échelle
  FEUX(3,i=>t.a(tore(.3,.11,18),'#23232a',-3.35,.12+i*.2,3.4,{rx:H}));t.b(.07,3,.08,'#a5855c',3.6,0,1.6,{rz:-.12});t.b(.07,3,.08,'#a5855c',3.6,0,2.1,{rz:-.12});FEUX(7,i=>t.b(.05,.05,.5,'#8a6238',3.63-.045*i*1.02,.35+i*.38,1.85));
  for(const z of[-1.2,-.05])t.a(tore(.36,.028,26),'#23232a',-3.62,.38,z,{ry:H});t.b(.04,.05,1.0,'#b9372e',-3.62,.62,-.62,{rx:.2});t.b(.04,.5,.05,'#b9372e',-3.62,.4,-.3,{rx:-.3});t.b(.05,.05,.42,'metal',-3.5,.93,-1.05,{ry:H});t.b(.12,.06,.24,'#3a2719',-3.62,.9,-.22);
  // le fil et ses pinces à linge
  t.a(cyl(.012,.012,7.6,5),'sombre',-3.8,3.56,-5.24,{rz:-H});FEUX(8,i=>t.b(.035,.13,.05,'#d9b26a',-2.02+i*.578,3.46,-5.24,{r:.01}));
  // deux caisses et une pile d'annuaires sous le projecteur
  t.b(.72,.56,.62,'#8a6238',0,0,4.15,{r:.02});t.b(.62,.46,.54,'#a5783f',.03,.56,4.15,{ry:.12,r:.02});FEUX(3,i=>t.b(.42,.06,.34,['#c9bda6','#d9a441','#8fa9a3'][i],0,1.02+i*.062,4.15,{ry:.1-.12*i,r:.01}));},
 salle(t){t.b(9,.2,12,'#3a2430',0,-.2,-.4,{r:0});t.b(1.1,.02,9,'#8e2a2a',-3.1,0,.2,{r:0});t.b(1.1,.02,9,'#8e2a2a',3.1,0,.2,{r:0});
  for(const s of[-1,1]){t.b(.2,4.4,12,'#5a2f34',s*3.95,0,-.4,{r:0});t.b(.12,1.05,12,'#6b4326',s*3.82,0,-.4,{r:.02});FEUX(5,i=>t.b(.06,2.6,1.3,'#7a3a3e',s*3.82,1.3,-4.3+i*2.05,{r:.03}));FEUX(3,i=>{t.b(.1,.34,.16,'jaune',s*3.74,2.2,-3.3+i*4.05-(i?0:0),{r:.03});t.a(cyl(.14,.07,.18,14),'#ffe2b0',s*3.68,2.5,-3.3+i*4.05,{l:.55})});FEUX(4,i=>t.b(.26,4.2,.3,i%2?'#8e1f1c':'#a52622',s*(3.62-i*.26),0,-5.5+.05*(i%2),{r:.1}))}
  t.b(8.2,.2,12,'#3a2226',0,4.3,-.4,{r:0});t.b(8.2,4.4,.2,'#2a1c22',0,0,-6,{r:0});t.b(5.36,3.36,.06,'#15141b',0,.74,-5.62,{r:.02});
  // derrière : la cabine et sa petite fenêtre
  t.b(8.2,4.4,.2,'#5a2f34',0,0,5.7,{r:0});t.b(8.2,1.05,.1,'#6b4326',0,0,5.58,{r:.02});t.b(1.5,.95,.1,'jaune',0,2.15,5.56,{r:.03});t.b(1.3,.75,.08,'#1b1a22',0,2.25,5.53,{r:.01});for(const s of[-1,1]){t.b(1.05,2.2,.1,'#7a4a2c',s*2.6,0,5.55,{r:.02});t.b(.72,.26,.06,'#2f8f5a',s*2.6,2.45,5.53,{r:.02,l:.35});t.a(boule(.05,1),'jaune',s*2.25,1.05,5.47)}
  // un rang de fauteuils vides derrière
  FEUX(7,i=>fauteuil(t,-2.58+i*.86,1.75))}};
const fauteuil=(t,x,z)=>t.dans(x,0,z,0,()=>{t.b(.7,.95,.17,'#a52622',0,.32,.3,{r:.07});t.b(.62,.17,.52,'#8e1f1c',0,.36,0,{r:.06});for(const s of[-1,1]){t.b(.1,.62,.5,'#6b4326',s*.38,0,.04,{r:.03})}t.b(.5,.36,.4,'#4a1c20',0,0,.05,{r:.02})});
const CHAISES=[ // chaque chaise vient d'un endroit différent
 t=>{t.b(.5,.06,.48,'#8a6238',0,.44,0);t.b(.5,.12,.05,'#8a6238',0,.86,.24);t.b(.5,.1,.05,'#8a6238',0,.66,.24);for(const x of[-.22,.22]){t.b(.05,.98,.05,'#6b4a2c',x,0,.24);t.b(.05,.44,.05,'#6b4a2c',x,0,-.2)}},
 t=>{t.b(.58,.12,.56,'#2f6f73',0,.4,0,{r:.05});t.b(.6,.6,.13,'#2f6f73',0,.46,.27,{r:.06});for(const s of[-1,1])t.b(.1,.28,.52,'#27595c',s*.32,.42,0,{r:.04});for(const x of[-.22,.22])for(const z of[-.2,.2])t.a(cyl(.03,.02,.4,8),'#6b4a2c',x,0,z)},
 t=>{t.b(.62,.38,.46,'#d9a441',0,0,.02,{r:.02});t.b(.56,.05,.4,'#b9372e',0,.38,.02,{r:.02});t.b(.46,.5,.07,'#a5783f',0,.42,.27,{r:.02})},
 t=>{for(const x of[-.25,.25]){t.b(.035,.95,.04,'metal',x,0,.24);t.b(.035,.46,.04,'metal',x,0,-.22)}t.b(.52,.05,.46,'#c9574a',0,.43,0);t.b(.52,.34,.04,'#c9574a',0,.6,.25);FEUX(3,i=>t.b(.53,.05,.045,'#f0e6cf',0,.63+i*.11,.25))},
 t=>{t.a(cyl(.25,.27,.07,20),'#4a3a5e',0,.44,0);t.a(tore(.24,.022,22),'#6b4a2c',0,.92,.2);t.a(cyl(.02,.02,.5,7),'#6b4a2c',-.17,.44,.21);t.a(cyl(.02,.02,.5,7),'#6b4a2c',.17,.44,.21);for(const x of[-.18,.18])for(const z of[-.18,.18])t.a(cyl(.022,.026,.45,7),'#6b4a2c',x,0,z)}];
const VS=`varying vec2 v;varying float vz;void main(){v=uv;vz=position.z;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
export function creerSalle({S,mat,scene,halo}){let G=null,genre='',piece={},toile,mt,faisceau,mf,pous,lueur,bobines=[],gens=[],chef=null,prise=null,vue='dos',tt=0,film=null,f0=0,fps=10,im=null,lum=0,lumB=0,m=3,salleB=0,salleA=0,noir=null,amorce=[],vis=0,choc=0;
 const forme=f=>{const l=S.leger,e=S.enseignes;S.leger=true;S.net=.014;S.enseignes=null;const t=new Tas(S);f(t);const o=t.objet(mat);S.leger=l;S.enseignes=e;S.net=0;o.castShadow=o.receiveShadow=true;return o};
 const drap=(w,h,mou)=>{const g=new T.PlaneGeometry(w,h,28,16),p=g.attributes.position;if(mou)for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),b=.5-y/h;p.setZ(i,.045*s_(x*5.4+y*.6)*b+.02*s_(x*13)*b);p.setY(i,y-.05*Math.abs(s_((x/w+.5)*PI*7))*Math.max(0,y/h)*1.4+.03*s_(x*2.3)*b)}g.computeVertexNormals();return g};
 function batir(){G=new T.Group();G.position.y=Y;scene.add(G);const nu=document.createElement('canvas');nu.width=nu.height=2;noir=new T.CanvasTexture(nu);
  mt=new T.ShaderMaterial({vertexShader:VS,uniforms:{t:{value:noir},l:{value:0},b:{value:0},T:{value:0},plis:{value:1}},fragmentShader:`varying vec2 v;varying float vz;uniform sampler2D t;uniform float l,b,T,plis;float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
   void main(){float q=floor(T*11.);vec2 u=v+vec2(h(vec2(q,1.))-.5,h(vec2(q,2.))-.5)*vec2(.0022,.0045);vec3 c=pow(texture2D(t,clamp(u,0.,1.)).rgb,vec3(2.2));c=mix(c,c*vec3(1.08,.98,.84),.7);
    vec2 d=v-.5;float bord=(1.-smoothstep(.485,.5,abs(d.x)))*(1.-smoothstep(.475,.5,abs(d.y)));c*=(1.-.75*dot(d,d))*bord;
    float ra=h(vec2(q,3.));c+=step(.55,ra)*.12*(1.-smoothstep(.0,.0016,abs(v.x-h(vec2(floor(q/5.),4.)))))*bord;vec2 pp=vec2(h(vec2(q,5.)),h(vec2(q,6.)));c*=1.-.8*step(.35,ra)*(1.-smoothstep(.004,.009,length((v-pp)*vec2(1.66,1.))));
    float vac=.93+.07*h(vec2(floor(T*22.),7.));vec3 tissu=vec3(.86,.84,.8)*(1.+plis*vz*5.);gl_FragColor=vec4((c*1.75*l*vac+vec3(.055,.06,.075)+b*vec3(.52,.47,.4))*tissu,1.);}`});
  toile=new T.Mesh(drap(1,1,0),mt);G.add(toile);
  mf=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{c:{value:new T.Color(1,1,1)},l:{value:0},T:{value:0}},vertexShader:`attribute float k;varying float vk;varying vec3 p;void main(){vk=k;p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying float vk;varying vec3 p;uniform vec3 c;uniform float l,T;void main(){float f=.55+.45*sin(p.x*3.+p.y*4.+T*.5)*sin(p.y*5.-T*.33+p.z*.8);gl_FragColor=vec4(c*l*(.16*pow(max(0.,1.-vk),1.5)+.018)*f,1.);}`});
  lueur=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xfff0d0,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));G.add(lueur);
  const n=70,P=new Float32Array(n*3);pous=new T.Points(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(P,3)),new T.PointsMaterial({map:halo,size:.05,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:0xfff0d8,fog:false,opacity:.6}));pous.frustumCulled=false;pous.userData.g=Array.from({length:n},(_,i)=>[s_(i*12.9)*.5,s_(i*78.2)*.5,((i*37)%n)/n,.02+.03*((i*7)%5)/5]);G.add(pous);
  for(let k=3;k>0;k--){const c=document.createElement('canvas');c.width=560;c.height=336;const x=c.getContext('2d');x.fillStyle='#d8cfba';x.fillRect(0,0,560,336);x.strokeStyle='#3a342c';x.lineWidth=4;x.beginPath();x.moveTo(0,168);x.lineTo(560,168);x.moveTo(280,0);x.lineTo(280,336);x.stroke();x.fillStyle='rgba(58,52,44,.22)';x.beginPath();x.moveTo(280,168);x.arc(280,168,400,-H,-H+PI*2*(.25+.22*(3-k)));x.fill();for(const r of[118,136]){x.beginPath();x.arc(280,168,r,0,PI*2);x.stroke()}x.fillStyle='#2a251f';x.font='190px Moteur';x.textAlign='center';x.textBaseline='middle';x.fillText(k,280,180);const t=new T.CanvasTexture(c);amorce.push({texture:t})}}
 function meubler(g){if(genre===g)return;for(const k in piece)piece[k].visible=false;genre=g;const A=L[g];
  if(!piece[g]){const q=piece[g]=new T.Group();const coque=forme(DECOR[g]);coque.castShadow=false;q.add(coque);PLACES.forEach(([x,z,a],i)=>{const c=forme(t=>g==='garage'?CHAISES[i](t):fauteuil(t,0,0));c.position.set(x,0,z+.12);c.rotation.y=a+(g==='garage'?[.12,-.08,.05,.1,-.14][i]:0);q.add(c)});
   // le projecteur : deux bobines qui tournent
   const [px,py,pz]=A.p;const pr=forme(t=>{t.b(.26,.3,.5,'#4a5a50',0,-.14,0,{r:.04});t.a(cyl(.055,.07,.2,14),'metal',0,.0,-.26,{rx:-H});t.b(.12,.16,.2,'#2a2c33',.17,-.08,.05,{r:.02});t.b(.04,.34,.06,'metal',0,.12,-.14,{rx:.5});t.b(.04,.34,.06,'metal',0,.12,.14,{rx:-.5})});pr.position.set(px,py,pz);q.add(pr);q.userData.b=[[.42,-.3],[.42,.32]].map(([y,z])=>{const b=forme(t=>{t.a(tore(.19,.018,26),'metal',0,0,0,{ry:H});t.a(cyl(.15,.15,.035,24),'#23232a',-.017,0,0,{rz:-H});FEUX(3,k=>t.b(.045,.34,.03,'metal',0,-.17*c_(k*1.05),-.17*s_(k*1.05),{rx:k*1.05,r:0}))});b.position.set(px,py+y,pz+z);q.add(b);return b});
   if(g==='garage'){const am=forme(t=>{t.a(cyl(.008,.008,.7,5),'sombre',0,0,0);t.a(cyl(.2,.06,.13,16),'#2f6f5a',0,-.1,0);});const am2=new T.Mesh(boule(.075,2),new T.MeshBasicMaterial({color:0xffe2b0,fog:false}));am2.position.y=-.13;am.add(am2);q.userData.am2=am2;am.position.set(.4,3.0,-.8);q.userData.am=am;q.add(am)}G.add(q)}
  piece[g].visible=true;bobines=piece[g].userData.b;toile.geometry.dispose();toile.geometry=drap(A.w,A.h,g==='garage');toile.position.set(0,A.y,A.z);mt.uniforms.plis.value=g==='garage'?1:0;
  const [x,y,z]=A.p,w=A.w/2,h=A.h/2,O=[x,y,z-.36],C=[[-w,A.y-h],[w,A.y-h],[w,A.y+h],[-w,A.y+h]],P=[],K=[];FEUX(4,i=>{const a=C[i],b=C[(i+1)%4];P.push(...O,a[0],a[1],A.z+.06,b[0],b[1],A.z+.06);K.push(0,1,1)});if(faisceau){G.remove(faisceau);faisceau.geometry.dispose()}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('k',new T.Float32BufferAttribute(K,1));faisceau=new T.Mesh(q,mf);faisceau.frustumCulled=false;faisceau.renderOrder=5;G.add(faisceau);lueur.position.set(...O)}
 // ——— ce que font les gens dans le noir ———
 const MAINS={g:[.42,-.12,1.1],d:[.42,-.12,1.1]},me=(a,b,e)=>a.map((v,i)=>v+(b[i]-v)*e),bras=(g,d,e)=>({g:me(MAINS.g,g||MAINS.g,e),d:me(MAINS.d,d||MAINS.d,e)});
 const GE={
  rire:(u,t,e,a)=>{const r=s_(t*(11+a.i%3)+a.i);return{...bras([.5,-.22,1.5],a.i%2?null:[.75,-.3,1.9],e),tete:[.1*s_(t*1.7+a.i)*e,(.14+.09*r)*e,.1*s_(t*2.1+a.i)*e],buste:(-.03+.055*r)*e,y:.012*Math.abs(r)*e}},
  sursaut:(u,t,e,a)=>{const k=lis(0,.05,u)*(1-lis(.16,.5,u)),r=lis(.3,.55,u)*(1-lis(.88,1,u));return{...bras([1.15,-.12,2.0],[1.05,-.16,2.1],Math.max(k,r*.72)),tete:[.05*s_(t*3)*r,.16*k-.05*r,0],buste:-.2*k+.07*r,y:.11*k,f:k>.2||r>.3}},
  pleure:(u,t,e,a)=>({...bras(null,[1.12,-.38,2.28],e),tete:[-.05*e,-.1*e+.015*s_(t*5)*e,.13*e],buste:.05*e+.012*s_(t*6)*e}),
  captive:(u,t,e,a)=>({...bras([.6,-.26,.75],[.6,-.26,.75],e),tete:[.04*s_(t*.9+a.i)*e,.12*e,0],buste:(.23+.012*s_(t*1.7+a.i))*e}),
  baille:(u,t,e,a)=>({...bras(null,[1.05,-.42,2.3],lis(.15,.35,u)*(1-lis(.8,1,u))),tete:[.12*e,.24*bosse(u),.12*e],buste:-.07*bosse(u)}),
  dort:(u,t,e,a)=>{const k=lis(0,.5,u);return{tete:[0,-.42*k+.04*s_(t*1.4),.26*k*(a.i%2?1:-1)],buste:.07*k}},
  montre:(u,t,e,a)=>({...bras([.85,-.42,1.65],null,e),tete:[.16*e,-.34*e,.05*e]}),
  voisin:(u,t,e,a)=>({tete:[(a.i<2?-.85:.85)*e,.02,.05*s_(t*4)*e],buste:.03*e,roule:(a.i<2?.03:-.03)*e}),
  applaudit:(u,t,e,a)=>{const c=.72+.17*s_(t*(14+a.i%3)+a.i*2);return{g:me(MAINS.g,[1.05,-.22,c],e),d:me(MAINS.d,[1.05,-.22,c],e),tete:[.12*s_(t*1.6+a.i)*e,.06*e,.04*e],leve:a.debout?lis(0,.16,u):0}},
  part:(u,t,e,a)=>({leve:lis(0,.16,u),va:lis(.14,1,u),pas:t*7,amp:.7*lis(.16,.3,u),g:u<.16?MAINS.g:[0,0,.25],d:u<.16?MAINS.d:[0,0,.25],f:1,tete:[0,-.06,0]})};
 const bosse=u=>lis(0,.25,u)*(1-lis(.75,1,u));
 function anime(a,t){const base={...MAINS,tete:[.05*s_(t*.5+a.i*2),.04+.02*s_(t*.8+a.i),.03*s_(t*.37+a.i)],buste:.02+.008*s_(t*1.2+a.i)};let o=base;if(a.g){const u=(tt-a.g0)/a.gd;if(u<0){}else if(u>=1&&!a.tient)a.g=null;else{const e=a.tient?lis(0,.12,u):bosse(Math.min(1,u));o={...base,...GE[a.g](Math.min(1,u),t,e,a)}}}
  const l=o.leve||0,va=o.va||0,s=a.x<0?-1:1;a.mesh.position.set(a.x+s*va*3.2,mel(-.4*a.H,0,l)+(o.y||0),a.z-(l?.18*l:0)+va*.9);a.mesh.rotation.y=PI+a.a+(va?s*-1.35*lis(0,.12,va):0);const h=o.f||a.triste?'f':'c';if(h!==a.hum){a.hum=h;a.humeur(h)}a.poser(o)}
 const CADRES={dos:g=>g==='garage'?{p:[.3,1.88,3.45],c:[.02,.98,-5.3],f:36}:{p:[.3,2.1,3.6],c:[.02,1.0,-5.3],f:39},
  tous:()=>({p:[-.5,1.62,-4.75],c:[0,.83,0],f:32}),gauche:()=>({p:[.35,1.45,-3.5],c:[-1.02,.93,0],f:27}),droite:()=>({p:[-.35,1.45,-3.5],c:[1.02,.93,0],f:27}),fin:()=>({p:[.75,1.78,-4.85],c:[0,.9,.2],f:35})};let cx=null;
 return{get actif(){return!!prise},get prise(){return prise},gens:()=>gens,get temps(){return tt},GE,
  async preparer(g,ids,real){if(!G)batir();meubler(g);this.vider();const X=await Promise.all([...ids.map((id,i)=>{const c=TENUES[(id.charCodeAt(0)+i*2)%6];return personnage(id,mat,habit({h:c[0],b:c[1],c:c[2]}))}),personnage(real,mat,habit({h:'#6d6a5c',b:'#3b3a3c',c:'#d9d2c2'}))]);chef=X.pop();chef.mesh.position.set(-1.15,0,3.55);chef.mesh.rotation.y=PI-.25;G.add(chef.mesh);
   gens=X.map((a,i)=>{Object.assign(a,{i,x:PLACES[i][0],z:PLACES[i][1],a:PLACES[i][2],g:null,hum:'c',triste:0});a.mesh.geometry.attributes.lueur.array.fill(.015);G.add(a.mesh);return a})},
  vider(){for(const a of[...gens,chef])if(a){G.remove(a.mesh);a.libre()}gens=[];chef=null},
  ouvrir(){tt=0;lum=lumB=0;salleB=salleA=.55;film=null;im=null;m=3;vis=choc=0;G.visible=true;prise={p:[0,0,0],c:[0,0,0],f:30,n:.2};this.plan('dos')},
  fermer(){if(!prise)return;prise=null;G.visible=false;this.vider()},
  // un morceau de film : une suite d'images, et sa couleur sur les visages
  passer(images,mood,vite=10){film=images;f0=tt;fps=vite;m=mood;lumB=1;salleB=0},amorce(){film=amorce;f0=tt;fps=2.9;m=3;lumB=.85;salleB=0},
  lumiere(k){salleB=k;if(k>.5){lumB=0;film=null}},
  plan(v){vue=v;const C=CADRES[v](genre);cx={p:[...C.p],c:[...C.c],f:C.f,t:tt}},
  geste(i,g,d=2.4,{dans=0,tient=false}={}){const a=gens[i];if(a){a.g=g;a.g0=tt+dans;a.gd=d;a.tient=tient}},triste(i,k){if(gens[i])gens[i].triste=k},debout(i){if(gens[i])gens[i].debout=1},
  image(t,dt){if(!prise)return;tt+=dt;lum+=(lumB-lum)*(1-Math.exp(-dt*9));salleA+=(salleB-salleA)*(1-Math.exp(-dt*3));const n=film?Math.min(film.length-1,Math.floor((tt-f0)*fps)):-1;im=n>=0?film[n].texture:noir;const U=mt.uniforms;U.t.value=im;U.l.value=lum;U.b.value=salleA;U.T.value=tt;
   const vac=.86+.14*s_(tt*31)*s_(tt*17+1),k=COUL[m];mf.uniforms.l.value=lum*vac*(vue==='dos'?.62:.2);mf.uniforms.T.value=tt;mf.uniforms.c.value.setRGB(mel(k[0],1,.4),mel(k[1],1,.4),mel(k[2],1,.4));lueur.material.opacity=lum;lueur.scale.setScalar((vue==="dos"?.01:.75)*(.9+.1*vac));for(const b of bobines)b.rotation.x-=dt*(lum>.1?3.1:0);
   const A=L[genre],O=lueur.position,P=pous.geometry.attributes.position;pous.userData.g.forEach((g,i)=>{const k=(g[2]+tt*g[3]*.25)%1,w=k*A.w*.92,h=k*A.h*.92;P.setXYZ(i,mel(O.x,0,k)+g[0]*w+.05*s_(tt*.6+i),mel(O.y,A.y,k)+g[1]*h+.05*s_(tt*.5+i*2),mel(O.z,A.z,k))});P.needsUpdate=true;pous.material.opacity=.5*lum*vac;const am=piece[genre].userData.am;if(am){am.rotation.z=.03*s_(tt*.9);const k=.12+2.6*salleA*salleA;piece[genre].userData.am2.material.color.setRGB(k,k*.8,k*.52)}
   const deux=Math.round(tt*60)%2;gens.forEach((a,i)=>{if(a.g||(i+deux)%2)anime(a,tt)});if(chef&&deux)chef.poser({g:[.6,-.34,1.6],d:[.62,-.34,1.55],tete:[.14*s_(tt*.7),-.02+.03*s_(tt*1.1),.03],buste:.03,roule:.012*s_(tt*.8)});
   const K=innerWidth/innerHeight,u=tt-cx.t,z=vue==='dos'?1:1;let f=cx.f*(K<1.6?Math.min(1.45,1.6/K):1);f-=Math.min(1.6,u*.32);prise.p=[cx.p[0]-u*.02,cx.p[1]+Y+.008*s_(tt*1.1),cx.p[2]-(vue==='dos'?u*.05:-u*.03)*z];prise.c=[cx.c[0],cx.c[1]+Y,cx.c[2]];prise.f=f},
  // pendant le film, toute la lumière vient de la toile ; après, on rallume
  eclairer(so,ci){if(!prise)return;const w=so.shadow.camera,A=L[genre],a=salleA,k=COUL[m],vac=.8+.2*s_(tt*27)*s_(tt*13+2)+(m===2?.16*s_(tt*8):0),P=[mel(-.35,1.2,a),mel(2.3,6.2,a)+Y,mel(A.z+.2,-3.4,a)],C=[0,mel(1.05,.7,a)+Y,.2];so.target.position.set(...C);so.position.set(C[0]+(P[0]-C[0])*3,C[1]+(P[1]-C[1])*3,C[2]+(P[2]-C[2])*3);so.color.setRGB(mel(k[0],1,a),mel(k[1],.8,a),mel(k[2],.56,a));so.intensity=mel((vue==='dos'?2.2:3.5)*lum*vac*(m===1?.9:1),2.1,a);ci.color.setRGB(mel(.32,.95,a),mel(.38,.78,a),mel(.62,.66,a));ci.groundColor.setRGB(mel(.1,.5,a),mel(.1,.36,a),mel(.17,.3,a));ci.intensity=mel(.5,.95,a);w.left=-4.4;w.right=4.4;w.top=3.6;w.bottom=-3.6;w.near=3;w.far=40;w.updateProjectionMatrix()}}}
