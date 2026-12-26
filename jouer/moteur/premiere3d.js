// Le tapis rouge, devant le cinéma du centre : la voiture, la foule, les photographes, les invités, et l'appareil photo.
import*as T from'./lib/three.module.min.js';import{Tas,cyl,boule,lis}from'./formes.js';import{passant}from'./gens.js';import{voitureReelle}from'./quartiers.js';import{Chaine}from'./rendu.js';import{personnage}from'./soir3d.js';
const H2=Math.PI/2,SOL=.2,Z0=19.95,MARQUE=-10.6,DEPART=[-20.6,21],mel=(a,b,k)=>a+(b-a)*k,bosse=u=>lis(0,.2,u)*(1-lis(.82,1,u));
export function creerTapis({S,mat,scene,R3,cam,halo,laVille}){let G=null,foule,PF,eclairs=[],voit,acteurs=[],cine=null,caches=[],petite=null,rt,oeil=new T.PerspectiveCamera(16,1.5,.5,900),eclat=0,joie=0,liste=null,cb=null,idx=-1,ph='',t0=0,tt=0,fige=false,cx=-15,cy=1.2,cz=Z0,fov=30;
 function batir(){G=new T.Group();const t=new Tas(S);t.b(17.4,.1,2.5,'rouge',-15.1,.1,Z0,{r:0});for(const s of[-1,1]){t.b(17.4,.03,.12,'jaune',-15.1,.185,Z0+s*1.13,{r:0});const z=Z0+s*1.62;for(let i=0;i<8;i++){const x=-22.6+i*2.05;if(s<0&&Math.abs(x+16)<1)continue;t.a(cyl(.2,.24,.06,14),'jaune',x,.12,z);t.a(cyl(.045,.045,1,10),'jaune',x,.12,z);t.a(boule(.085,2),'jaune',x,1.16,z);if(i<7)for(let k=0;k<6;k++){const a=k/6,b=(k+1)/6,y=u=>1.0-.95*u*(1-u),X=x+a*2.05,L=Math.hypot(2.05/6,y(b)-y(a));t.a(cyl(.04,.04,L,7),'rouge',X,y(a),z,{rz:-H2+Math.atan2(y(b)-y(a),2.05/6)})}}}
  // deux projecteurs sur pied, qui tiennent lieu de lumière
  for(const[x,z,a]of[[-7.4,22.9,-2.1],[-7.2,17.9,-1.1]]){for(let i=0;i<3;i++)t.a(cyl(.035,.035,1.5,5),'sombre',x+Math.cos(i*2.09)*.4,.1,z+Math.sin(i*2.09)*.4,{rx:Math.sin(i*2.09)*-.42,rz:Math.cos(i*2.09)*.42});t.a(cyl(.04,.04,3,6),'sombre',x,.1,z);t.dans(x,3,z,a,()=>{t.b(1.1,.85,.3,'sombre',0,0,0);t.b(.95,.7,.1,'blanc',0,.07,.17,{l:3,r:0})})}
  const m=t.objet(mat);m.receiveShadow=true;G.add(m);
  // la voiture : longue, noire, bien cirée
  const v=new Tas(S);voitureReelle(v,'sombre',0);voit=v.objet(mat);voit.scale.set(1.1,1.06,1.5);voit.rotation.y=H2;voit.castShadow=true;G.add(voit);
  // la foule, derrière les cordons
  const NT=14,PAR=6;PF=[];for(let i=0;i<NT*PAR;i++){let x,z,ry;if(i<44){const r=i%2;x=-23+(i>>1)*.66+r*.3+((i*37)%7)*.03;z=22.3+r*.72;ry=Math.PI+.4*Math.sin(i*2.3)}else if(i<74){const k=i-44,r=k%2;x=-21.6+(k>>1)*.74+r*.33;if(x>-17.2&&x<-14.6)x-=2.6;z=17.75-r*.6;ry=.35*Math.sin(i*1.7)}else{const k=i-74;x=-9.3+(k%5)*.62;z=22.0+(k/5|0)*.7;ry=-1.9-.12*(k%5)}PF.push({x,z,ry,p:i*1.9,s:.96+((i*31)%9)*.01})}
  foule=Array.from({length:NT},(_,k)=>{const g=passant(S,k);g.setAttribute('membre',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3));const im=new T.InstancedMesh(g,mat,PAR);im.castShadow=true;im.receiveShadow=true;im.frustumCulled=false;G.add(im);return im});
  for(let i=0;i<14;i++){const s=new T.Sprite(new T.SpriteMaterial({map:halo,color:0xe8f0ff,blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));const p=PF[i<8?74+i%10:(i*7)%44];s.position.set(p.x-.2,1.72,p.z-.25);s.visible=false;G.add(s);eclairs.push({s,t:-1,n:i<8})}
  G.visible=false;scene.add(G)}
 const M=new T.Matrix4(),Q=new T.Quaternion(),Y=new T.Vector3(0,1,0),P=new T.Vector3(),K=new T.Vector3();
 function peupler(t){PF.forEach((p,i)=>{const h=joie*Math.max(0,Math.sin(t*(7+i%4)+p.p))*.13;foule[i%14].setMatrixAt(i/14|0,M.compose(P.set(p.x,(p.z<18.4?.14:.15)+h,p.z),Q.setFromAxisAngle(Y,p.ry+Math.sin(t*.7+p.p)*.1),K.setScalar(p.s)))});for(const f of foule)f.instanceMatrix.needsUpdate=true}
 const flash=(n=1,fort=.5)=>{for(let k=0;k<n;k++){const e=eclairs[Math.random()*eclairs.length|0];e.t=.13+Math.random()*.05}eclat=Math.max(eclat,fort)};
 const seconde=(m,x)=>(m.dernier?3.2:0)+x;
 function poserActeur(a,dt,t){const p=a.mesh.position;let o={},ry=a.ry0;if(a.etat==='marche'){const dx=a.but[0]-p.x,dz=a.but[1]-p.z,d=Math.hypot(dx,dz),v=a.v*Math.min(1,.35+d*1.4,.4+a.age*2);a.age+=dt;if(d<.04||fige){if(!fige){a.etat='la';a.suite?.()}}else{p.x+=dx/d*Math.min(d,v*dt);p.z+=dz/d*Math.min(d,v*dt);a.dist+=v*dt}a.vr=Math.atan2(dx,dz);const k=d>.3?1:d/.3;ry=a.ry=tourne(a.ry,mel(a.ry1??H2,a.vr,k>.5?1:0),dt*7);o={pas:a.dist*4.1,amp:.85*Math.min(1,v/1.2)*lis(0,.25,d),tete:[.25*Math.sin(t*1.3+a.g),.02,0]}}
  else{ry=a.ry=tourne(a.ry,a.ry1??H2,dt*6);o={tete:[.35*Math.sin(t*.6+a.g*3),.03*Math.sin(t*.9+a.g),.04*Math.sin(t*.5)],roule:.015*Math.sin(t*1.1+a.g)}}
  if(a.geste){const u=a.u=(tt-a.g0)/a.gd,e=bosse(Math.min(1,u));if(u>=1){a.geste=null;a.humeur('c');a.dz=0}else{const r=GESTES[a.geste](u,t,e,a);o={...o,...r};if(r.ry!=null)ry=tournev(a.ry,r.ry,e);a.dz=(r.dz||0)*e;a.dx=(r.dx||0)*e}}
  a.mesh.rotation.y=ry;a.poser(o);a.mesh.position.y=SOL+(o.y||0)}
 const mod=a=>{a=(a+Math.PI)%(2*Math.PI);if(a<0)a+=2*Math.PI;return a-Math.PI},tourne=(a,b,k)=>a+mod(b-a)*Math.min(1,k),tournev=(a,b,e)=>a+mod(b-a)*e;
 // chaque geste rend une pose ; g et d : [vers l'avant, sur le côté, coude]
 const GESTES={salue:(u,t,e)=>({g:[2.35*e,.42*e,(.55+.35*Math.sin(t*10))*e],tete:[.2*Math.sin(t*2)*e,.04,.1*e]}),
  bras:(u,t,e)=>({g:[2.6*e,.5*e,.15*e],d:[2.6*e,.5*e,.15*e],tete:[.3*Math.sin(t*2.2)*e,.12*e,0],buste:-.07*e,y:.05*Math.max(0,Math.sin(t*8))*e}),
  sourit:(u,t,e)=>({tete:[.1*e,-.03*e+.07*Math.sin(t*3)*e,.16*e],d:[.5*e,-.1*e,1.0*e]}),
  regarde:(u,t,e)=>({g:[.75*e,-.15*e,1.1*e],d:[.8*e,-.15*e,1.15*e+.12*Math.sin(t*14)*e],tete:[.06,-.32*e,0]}),
  soupire:(u,t,e,a)=>{a.humeur(e>.2?'f':'c');return{g:[.8*e,-.25*e,1.35*e],tete:[.5*e,-.36*e,0],buste:.04*e}},
  cherche:(u,t,e)=>({tete:[.75*Math.sin(u*11)*e,.02,0],g:[.35*e,-.1*e,.9*e]}),
  trebuche:(u,t,e)=>{const c=Math.sin(Math.min(1,u*1.35)*Math.PI);return{buste:1.05*c,g:[1.9*c,.5*c,.1],d:[1.5*c,.75*c,.1],tete:[0,.5*c,.2*Math.sin(t*9)*c],pas:t*11,amp:.9*c,dx:.75,y:-.06*c}},
  grimace:(u,t,e,a)=>{a.humeur(e>.2?'f':'c');return{ry:H2+.5,tete:[.55*e,.26*e,-.08*e],g:[.1*e,.12*e,.2]}},
  parle:(u,t,e,a)=>a.rang?{ry:H2-.25,tete:[-.3*e,.03,-.14*e]}:{ry:Math.PI-.5,buste:.13*e,tete:[.25*e,-.04,.1*e],g:[.7*e,-.1*e,1.2*e],dz:-.2},
  baiser:(u,t,e,a)=>{const dh=a.h-a.autre.h,gr=dh>=0,s=a.rang?1:-1,b=.13+Math.max(0,dh)*1.15;return{ry:a.rang?.05:Math.PI-.05,dz:s*.12,y:-Math.max(0,dh)*.5*e,buste:b*e,g:gr?[.72*e,.06*e,.5*e]:[1.5*e,.12*e,.35*e],d:gr?[.8*e,.06*e,.42*e]:[1.62*e,.12*e,.28*e],tete:[0,(gr?.06:.2)*e,.26*e]}},
  rient:(u,t,e,a)=>({ry:a.rang?H2-.75:H2+.75,dz:a.rang?.12:-.12,buste:(.1+.09*Math.sin(t*9+a.rang*2))*e,tete:[a.rang?-.1:.1,(.1+.14*Math.sin(t*9+a.rang*2+.7))*e,(a.rang?.1:-.1)*e],[a.rang?'d':'g']:[.55*e,-.1*e,1.3*e]}),
  dispute:(u,t,e,a)=>{a.humeur(e>.15?'f':'c');const q=Math.sin(t*(a.rang?8:9.5)+a.rang*2);return{ry:a.rang?.2:Math.PI-.2,dz:a.rang?-.05:.05,buste:(.1+.07*q)*e,tete:[.12*q*e,.03,0],[a.rang?'g':'d']:[(1.25+.25*q)*e,.08*e,(.35-.3*q)*e],[a.rang?'d':'g']:[.2*e,.35*e,.9*e]}},
  dos:(u,t,e,a)=>{if(a.rang)a.humeur(e>.2?'f':'c');return a.rang?{ry:-.75,dz:-.12,tete:[-.25*e,.1*e,0],g:[.6*e,-.35*e,1.5*e],d:[.6*e,-.35*e,1.5*e]}:{ry:H2,dx:.45,g:[2.2*e,.45*e,.6*e],tete:[0,.08*e,.08*e]}},
  posent:(u,t,e,a)=>({ry:H2+(a.rang?-.28:.28),dz:a.rang?.12:-.12,tete:[a.rang?.2*e:-.2*e,.03,(a.rang?.09:-.09)*e],[a.rang?'g':'d']:[.2*e,.3*e,.9*e]})};
 const aller=(a,x,z,ry1,suite,v=1.75)=>{a.etat='marche';a.but=[x,z];a.ry1=ry1;a.suite=suite;a.v=v;a.age=0};
 const place=i=>[-12.9-i*.95,18.95+(i%2)*.25];
 // la suite de la soirée : on entre, il se passe quelque chose, on s'écarte
 function enchainer(){idx++;const m=liste[idx];if(!m){ph='fin';t0=tt;return}
  const Q_=m.qui.map(i=>acteurs.find(a=>a.id===i)),deux=Q_.length>1,C=deux?[[MARQUE,Z0+.36],[MARQUE,Z0-.36]]:[[MARQUE,Z0]];let reste=0;const pret=()=>{if(--reste<=0){ph='moment';t0=tt;Q_.forEach((a,k)=>{a.geste=m.g;a.rang=k;a.autre=Q_[1-k];a.g0=tt;a.gd=cb.temps});joie=Math.max(joie,m.v>=4?1:m.v>=3?.45:.1);flash(m.v,.3);cb.moment?.(m,idx)}};
  ph='marche';for(const a of acteurs)if(!Q_.includes(a)&&a.sorti&&Math.abs(a.mesh.position.x-MARQUE)<1.4)aller(a,...place(a.g),H2-.5);
  Q_.forEach((a,k)=>{if(!a.sorti){a.sorti=1;a.mesh.visible=true;a.mesh.position.set(DEPART[0],SOL,DEPART[1]);a.ry=Math.PI;cb.sort?.(a.id)}if(Math.hypot(a.mesh.position.x-C[k][0],a.mesh.position.z-C[k][1])>.1){reste++;const loin=a.mesh.position.x<-16;aller(a,...C[k],H2,pret,loin?2.5:1.9)}});if(!reste){reste=1;setTimeout(pret,0)}}
 return{get actif(){return!!cine},get prise(){return cine},get phase(){return ph},acteurs:()=>acteurs,
  async preparer(ids){if(!G)batir();for(const a of acteurs){G.remove(a.mesh);a.libre()}acteurs=[];for(const[i,id]of ids.entries()){const p=await personnage(id,mat);p.mesh.visible=false;Object.assign(p,{g:i,ry:H2,ry1:H2,dist:0,etat:'la',sorti:0,dz:0,dx:0});p.mesh.geometry.attributes.lueur.array.fill(.045);G.add(p.mesh);p.poser({});acteurs.push(p)}},
  ouvrir(rappels){cb=rappels;liste=rappels.liste;idx=-1;ph='voiture';tt=t0=0;fige=false;joie=.5;eclat=0;cx=-18;cz=20.6;cy=1.15;fov=32;G.visible=true;voit.position.set(-46,.15,21.9);peupler(0);caches=[];for(const m of laVille().G.children){const p=m.position;if(m.isInstancedMesh&&m.userData.pres||m.isMesh&&Math.abs(p.y-.15)<.02&&p.z>18&&p.z<23.5){if(m.visible){m.visible=false;caches.push(m)}}}cine={p:[-16.2,1.72,29.4],c:[-14.9,3.3,17.4],f:34}},
  fermer(){if(!cine)return;cine=null;ph='';G.visible=false;for(const m of caches)m.visible=true;caches=[];for(const a of acteurs){G.remove(a.mesh);a.libre()}acteurs=[];liste=null},
  image(t,dt){if(!cine)return;if(!fige)tt+=dt;const d=fige?0:dt;joie*=Math.exp(-d*.5);eclat*=Math.exp(-dt*11);
   if(ph==='voiture'){const u=Math.min(1,tt/2.6),x=mel(-46,-22.6,1-(1-u)**3);voit.position.x=x;voit.position.y=.15+(u<1?Math.sin(t*23)*.008:0);if(tt>3.1)enchainer()}
   else if(ph==='moment'&&tt-t0>cb.temps){cb.passe?.(liste[idx],idx);if(liste[idx+1])enchainer();else{ph='fin';t0=tt}}
   else if(ph==='fin'&&tt-t0>1&&!cb.clos){cb.clos=1;cb.fini?.()}
   for(const a of acteurs)if(a.sorti&&!fige){const p=a.mesh.position;p.z-=a.pz||0;p.x-=a.px||0;poserActeur(a,d,t);p.z+=a.pz=a.dz||0;p.x+=a.px=a.dx||0}
   if(!fige)peupler(t);if(!fige&&Math.random()<dt*(1.2+joie*9))flash(1,.12+.2*joie);for(const e of eclairs){if(e.t>0){e.t-=dt;e.s.visible=true;e.s.scale.setScalar(.5+Math.max(0,e.t)*13)}else e.s.visible=false}
   // l'œil suit celui qui avance, puis se rapproche
   const m=liste?.[idx],A=m?m.qui.map(i=>acteurs.find(a=>a.id===i)):[];let bx=-19,bz=20.7,by=1.1,bf=31;if(A.length){const x=A.reduce((s,a)=>s+a.mesh.position.x,0)/A.length,z=A.reduce((s,a)=>s+a.mesh.position.z,0)/A.length,k=lis(-19,-11.5,x);bx=x;bz=mel(z,Z0,.4);by=mel(1.15,1.28,k);bf=mel(27,A.length>1?28:26,k)-(ph==='moment'?2.2:0)}
   const s=1-Math.exp(-dt*2.6);cx+=(bx-cx)*s;cy+=(by-cy)*s;cz+=(bz-cz)*s;fov+=(bf-fov)*s;if(ph==='voiture'){const u=lis(0,3.4,tt);cine.p=[-16.2+u*.7,1.72,29.4-u*1.2];cine.c=[-14.9,3.3-.25*u,17.4];cine.f=34;return}cine.p=[-5.3+.05*Math.sin(t*.7),1.62+.018*Math.sin(t*1.7),20.7+.05*Math.cos(t*.9)];cine.c=[cx,cy+.012*Math.sin(t*2.1),cz];cine.f=fov},
  passer(s){tt+=s},
  // la lumière des projecteurs, et l'éclair des flashs
  eclairer(so,ci){if(!cine)return;const w=so.shadow.camera;so.target.position.set(-13,0,20);so.position.set(-13+34,30,20+22);so.color.setRGB(1,.84,.62);so.intensity=1.95+eclat*2.4;ci.intensity*=1.05+eclat*4;w.left=-13;w.right=13;w.top=10;w.bottom=-10;w.near=10;w.far=110;w.updateProjectionMatrix()},
  // la seule photo de la soirée
  declencher(){const m=ph==='moment'?liste[idx]:null,u=m?(tt-t0)/cb.temps:0,net=m&&u>.24&&u<.8;fige=true;eclat=.62;const A=m?m.qui.map(i=>acteurs.find(a=>a.id===i)):acteurs.filter(a=>a.sorti).slice(-1);petite??=new Chaine(R3,780,520,false);rt??=new T.WebGLRenderTarget(780,520);
   const x=A.length?A.reduce((s,a)=>s+a.mesh.position.x,0)/A.length:-20,z=A.length?A.reduce((s,a)=>s+a.mesh.position.z,0)/A.length:20.8,h=A.length?Math.max(...A.map(a=>a.h)):1.6,leve=m&&(m.g==='bras'||m.g==='salue'||m.g==='dos'),haut=m?(A.length>1?1.32:1.2)*(leve?1.5:1):1.9;oeil.position.set(...cine.p);oeil.position.y=1.5;const d=oeil.position.distanceTo(new T.Vector3(x,1.3,z));oeil.fov=2*Math.atan(haut/2/d)*57.3;oeil.lookAt(x,h-haut*(leve?.2:.36)+(m?.02:-.25),z);if(!m)oeil.rotateZ(.09);oeil.updateProjectionMatrix();oeil.updateMatrixWorld();
   return{m,net,tirer:()=>{petite.rendre(scene,oeil,S,rt);const W=780,H=520,b=new Uint8Array(W*H*4);R3.readRenderTargetPixels(rt,0,0,W,H,b);const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),I=g.createImageData(W,H);for(let y=0;y<H;y++)I.data.set(b.subarray((H-1-y)*W*4,(H-y)*W*4),y*W*4);g.putImageData(I,0,0);const o=document.createElement('canvas');o.width=520;o.height=347;const q=o.getContext('2d');q.imageSmoothingQuality='high';const fl=m?net?1:2.4:9;if(fl>1){const s=document.createElement('canvas');s.width=520/fl;s.height=347/fl;const y=s.getContext('2d');y.imageSmoothingQuality='high';y.drawImage(c,0,0,s.width,s.height);q.drawImage(s,0,0,520,347)}else q.drawImage(c,0,0,520,347);return o.toDataURL('image/jpeg',.72)}}}}}
