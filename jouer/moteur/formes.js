// Les formes de base, et le « tas » qui les réunit en un seul objet coloré.
import * as T from './lib/three.module.min.js';
export const rnd=g=>()=>{g|=0;g=g+0x6D2B79F5|0;let t=Math.imul(g^g>>>15,1|g);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
export const lis=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const cache=new Map(), garde=(k,f)=>{let g=cache.get(k);if(!g){g=f();if(g.index)g=g.toNonIndexed();cache.set(k,g)}return g};
// un bloc posé au sol, aux arêtes arrondies si r>0
export const bloc=(w,h,d,r=0)=>{r=Math.min(r,w*.45,h*.45,d*.45);return garde(`b${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r.toFixed(3)}`,()=>{
  if(r<.02)return new T.BoxGeometry(w,h,d).translate(0,h/2,0);
  const g=new T.BoxGeometry(2,2,2,3,3,3),p=g.attributes.position,n=g.attributes.normal,H=[w/2,h/2,d/2],v=[0,0,0],i0=[0,0,0];
  for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)];let L=0;for(let k=0;k<3;k++){const s=Math.sign(q[k]),bord=Math.abs(q[k])>.9;i0[k]=s*(H[k]-r);v[k]=bord?s:0;L+=v[k]*v[k]}L=Math.sqrt(L);
    p.setXYZ(i,i0[0]+v[0]/L*r,i0[1]+v[1]/L*r+h/2,i0[2]+v[2]/L*r);n.setXYZ(i,v[0]/L,v[1]/L,v[2]/L)}
  return g})};
export const cyl=(a,b,h,s=16,ouvert=false)=>{const g=garde(`c${a},${b},${h},${s},${ouvert}`,()=>new T.CylinderGeometry(b,a,h,s,1,ouvert).translate(0,h/2,0));g.mince=Math.max(a,b)<.13;return g};
// un bloc taillé : pans coupés dont la lumière glisse d'une face à l'autre ; découpé en hauteur pour pouvoir se courber
export const taille=(w,h,d,r)=>{r=Math.min(r,w*.4,h*.4,d*.4);const ns=h>3?Math.min(10,Math.round(h/2.4)):1;return garde(`z${w.toFixed(3)},${h.toFixed(3)},${d.toFixed(3)},${r.toFixed(3)}`,()=>{const V=[],N=[],H=[w/2,h/2,d/2];
  const pt=(s,ax,f)=>[0,1,2].map(k=>{const e=k===ax?H[k]:H[k]-r;return k===1&&f!=null?(H[1]-r)*(2*f-1):s[k]*e}),nm=(s,ax)=>[0,1,2].map(k=>k===ax?s[k]:0);
  const quad=(A,B,C,D)=>{for(const[p,n]of[A,B,C,A,C,D]){V.push(p[0],p[1]+h/2,p[2]);N.push(...n)}},P=(s,ax,f)=>[pt(s,ax,ax===1?null:f),nm(s,ax)];
  for(let ax=0;ax<3;ax++)for(const e of[-1,1]){const[a,b]=[(ax+1)%3,(ax+2)%3],q=(i,j)=>{const s=[0,0,0];s[ax]=e;s[a]=i;s[b]=j;return s};if(ax===1){quad(P(q(-1,-1),1),P(q(1,-1),1),P(q(1,1),1),P(q(-1,1),1));continue}const y=a===1?0:1;for(let k=0;k<ns;k++){const g=(o,v)=>P(y?q(o,1):q(1,o),ax,v);quad(g(-1,k/ns),g(1,k/ns),g(1,(k+1)/ns),g(-1,(k+1)/ns))}}
  for(const x of[-1,1])for(const z of[-1,1])for(let k=0;k<ns;k++){const s=[x,1,z];quad(P(s,0,k/ns),P(s,2,k/ns),P(s,2,(k+1)/ns),P(s,0,(k+1)/ns))}
  for(const y of[-1,1]){for(const x of[-1,1]){const a=[x,y,-1],b=[x,y,1];quad(P(a,0),P(b,0),P(b,1),P(a,1))}for(const z of[-1,1]){const a=[-1,y,z],b=[1,y,z];quad(P(a,2),P(b,2),P(b,1),P(a,1))}for(const x of[-1,1])for(const z of[-1,1]){const s=[x,y,z];for(const q of[P(s,0),P(s,1),P(s,2)]){V.push(q[0][0],q[0][1]+h/2,q[0][2]);N.push(...q[1])}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N),3));return g})};
// toit à deux pans courbés, avancées relevées, et le pignon qui l'épouse : [toit, pignon]
export const toitCourbe=(w,d,hr,ov,e)=>['T','G'].map((k,quoi)=>garde(`y${k}${w},${d},${hr},${ov},${e}`,()=>{const V=[],N=[],nx=7,nz=6,X=w/2+ov,Z=d/2+ov*.8,ht=(x,z)=>{const t=Math.abs(x)/(w/2);return hr*Math.pow(Math.max(0,1-Math.min(1,t)),1.28)-(t>1?(t-1)*hr*.42:0)-.16*hr*(1-(z/Z)**2)*Math.max(0,1-t)+.06};
  const nor=(x,z)=>{const a=.05,s=Math.abs(x)<.05?0:(ht(Math.abs(x)+a,z)-ht(Math.abs(x)-a,z))/(2*a)*Math.sign(x),b=(ht(x,z+a)-ht(x,z-a))/(2*a),l=Math.hypot(s,1,b);return[-s/l,1/l,-b/l]},face=(P,n)=>{for(const i of[0,1,2,0,2,3]){V.push(...P[i]);N.push(...(n[0].length?n[i]:n))}};
  if(quoi){const q=8;for(const s of[-1,1])for(let i=-q;i<q;i++){const a=i/q*w/2,b=(i+1)/q*w/2,z=s*(d/2-.01);face([[a,-.02,z],[b,-.02,z],[b,ht(b,z)+.1,z],[a,ht(a,z)+.1,z]],[0,0,s])}}
  else{for(let i=-nx;i<nx;i++)for(let j=0;j<nz;j++){const a=i/nx*X,b=(i+1)/nx*X,c=(j/nz*2-1)*Z,f=((j+1)/nz*2-1)*Z,m=(i+.5)>0?1e-3:-1e-3,p=[[a,c],[a,f],[b,f],[b,c]];face(p.map(([x,z])=>[x,ht(x,z)+e,z]),p.map(([x,z])=>nor(x||m*60,z)));face(p.map(([x,z])=>[x,ht(x,z),z]),[0,-1,0])}
   for(const s of[-1,1])for(let i=-nx;i<nx;i++){const a=i/nx*X,b=(i+1)/nx*X,z=s*Z;face([[a,ht(a,z),z],[b,ht(b,z),z],[b,ht(b,z)+e,z],[a,ht(a,z)+e,z]],[[0,0,s],[0,0,s],[0,.55,s*.83],[0,.55,s*.83]])}for(const s of[-1,1])for(let j=0;j<nz;j++){const c=(j/nz*2-1)*Z,f=((j+1)/nz*2-1)*Z,x=s*X;face([[x,ht(x,c),c],[x,ht(x,f),f],[x,ht(x,f)+e,f],[x,ht(x,c)+e,c]],[[s,0,0],[s,0,0],[s*.8,.6,0],[s*.8,.6,0]])}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N),3));return g}));
const PLATS=new Set(['verre','vitre','ligne','route','herbe','herbe2','terre','sable','sable2']);
export const boule=(r,d=3)=>garde(`o${r},${d}`,()=>{const g=new T.IcosahedronGeometry(r,d);if(d>1){const p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),l=Math.hypot(x,y,z);n.setXYZ(i,x/l,y/l,z/l)}}return g});
export const caillou=(r,g0,d=1)=>garde(`k${r},${g0},${d}`,()=>{const g=new T.IcosahedronGeometry(r,d),p=g.attributes.position,f=(x,y,z)=>1+.22*Math.sin(x*5.1/r+g0*3.7)*Math.cos(z*4.3/r+g0)+.13*Math.sin(y*6.7/r+g0*1.3);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=f(x,y,z);p.setXYZ(i,x*k,y*k,z*k)}g.computeVertexNormals();return g});
export const tore=(R,r,s=36)=>garde(`t${R},${r},${s}`,()=>new T.TorusGeometry(R,r,8,s));
// pignon triangulaire, arête le long de z
export const pignon=(w,h,d)=>garde(`p${w},${h},${d}`,()=>{const a=w/2,e=d/2,P=[[-a,0,e],[a,0,e],[0,h,e],[a,0,-e],[-a,0,-e],[0,h,-e]],F=[0,1,2,3,4,5,1,3,5,1,5,2,4,0,2,4,2,5];const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(F.flatMap(i=>P[i])),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(F.length*2),2));g.computeVertexNormals();return g});
// toit en voûte, le long de z
export const voute=(w,h,d,s=14)=>garde(`v${w},${h},${d},${s}`,()=>{const V=[],N=[],pt=i=>{const a=Math.PI*i/s;return[-Math.cos(a)*w/2,Math.sin(a)*h]},nm=i=>{const a=Math.PI*i/s;const x=-Math.cos(a)/w,y=Math.sin(a)/h/2,l=Math.hypot(x,y);return[x/l,y/l]},e=d/2;
  for(let i=0;i<s;i++){const A=pt(i),B=pt(i+1),a=nm(i),b=nm(i+1);const q=[[A,e,a],[B,e,b],[B,-e,b],[A,e,a],[B,-e,b],[A,-e,a]];for(const[p,z,n]of q){V.push(p[0],p[1],z);N.push(n[0],n[1],0)}
    V.push(0,0,e,B[0],B[1],e,A[0],A[1],e);N.push(0,0,1,0,0,1,0,0,1);V.push(0,0,-e,A[0],A[1],-e,B[0],B[1],-e);N.push(0,0,-1,0,0,-1,0,0,-1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N),3));return g});
// une palme arquée
export const palme=(L,l,s=6)=>garde(`f${L},${l},${s}`,()=>{const V=[],pt=t=>[t*L*(1-.12*t),L*(.34*Math.sin(t*2.1)-.42*t*t)],la=t=>l*Math.pow(Math.sin(Math.PI*Math.min(1,.09+t*.91)),.6);
  for(let i=0;i<s;i++){const a=i/s,b=(i+1)/s,A=pt(a),B=pt(b),u=la(a),v=la(b);for(const c of[1,-1]){const q=[[A[0],A[1],0],[B[0],B[1],0],[B[0],B[1]-v*.35,c*v],[A[0],A[1]-u*.35,c*u]],o=c>0?[0,2,1,0,3,2]:[0,1,2,0,2,3];for(const k of o)V.push(...q[k])}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(V),3));g.computeVertexNormals();return g});

// tableau de nombres qui grandit, bien plus rapide que les listes ordinaires
class Flot{constructor(){this.a=new Float32Array(4096);this.length=0}push(...v){this.place(v.length);for(const x of v)this.a[this.length++]=x}place(n){if(this.length+n>this.a.length){const b=new Float32Array(Math.max(this.a.length*2,this.length+n));b.set(this.a);this.a=b}}fin(){return this.a.slice(0,this.length)}}
const M=new T.Matrix4(),Q=new T.Quaternion(),EU=new T.Euler(),P=new T.Vector3(),SC=new T.Vector3(),CO=new T.Color();
export class Tas{
  constructor(S,ox=0,oz=0){this.S=S;this.pos=new Flot;this.nor=new Flot;this.col=new Flot;this.lu=new Flot;this.mt=new Flot;this.pile=[new T.Matrix4().makeTranslation(-ox,0,-oz)]}
  get m(){return this.pile[this.pile.length-1]}
  dans(x,y,z,ry,f){this.pile.push(this.m.clone().multiply(new T.Matrix4().makeRotationY(ry).setPosition(x,y,z)));f();this.pile.pop();return this}
  // un bâtiment de guingois : pied et tête élargis (e), élancé (k), penché (px, pz), vrillé (v)
  tordre(o,f){if(!this.S.sculpt||this.tors){f();return this}const m=this.m.clone(),i=m.clone().invert(),p=new T.Vector3(),{H,e=.05,k=0,px=0,pz=0,v=0}=o;this.tors=(x,y,z)=>{p.set(x,y,z).applyMatrix4(i);const t=Math.max(0,Math.min(1.35,p.y/H)),s=1+e*((2*t-1)**2-.4)+k*t,a=v*t,c=Math.cos(a),q=Math.sin(a),X=p.x*s,Z=p.z*s;return p.set(X*c+Z*q+px*p.y,p.y,Z*c-X*q+pz*p.y).applyMatrix4(m)};f();this.tors=null;return this}
  // couleur : une clé de la palette ('mur',i) ; l : lumière propre la nuit (négatif = fenêtre)
  a(g,cle,x=0,y=0,z=0,o={}){
    M.compose(P.set(x,y,z),Q.setFromEuler(EU.set(o.rx||0,o.ry||0,o.rz||0,'YXZ')),SC.set(o.sx??o.s??1,o.sy??o.s??1,o.sz??o.s??1));if(g.mince&&this.S.sculpt){SC.x*=1.45;SC.z*=1.45;M.compose(P,Q,SC)}M.premultiply(this.m);const om=g.attributes.ombre?.array;
    const e=M.elements,p=g.attributes.position.array,n=g.attributes.normal.array,N=p.length,c=this.S.couleur(cle,CO),l=o.l||0,mt=o.mt??(this.S.reel?matiere(cle):0);
    const isx=1/(SC.x*SC.x),isy=1/(SC.y*SC.y),isz=1/(SC.z*SC.z),plat=this.S.plat&&!o.lisse;const W=[];
    for(let i=0;i<N;i+=3){const x=p[i],y=p[i+1],z=p[i+2];W.push(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]);
      if(!plat){const a=n[i]*isx,b=n[i+1]*isy,d=n[i+2]*isz;let X=e[0]*a+e[4]*b+e[8]*d,Y=e[1]*a+e[5]*b+e[9]*d,Z=e[2]*a+e[6]*b+e[10]*d;const L=Math.hypot(X,Y,Z)||1;this.nor.push(X/L,Y/L,Z/L)}
      if(om){const a=om[i/3],b=.3+.7*a;this.col.push(c.r*b*(.92+.08*a),c.g*b,c.b*b*(1.12-.12*a))}else this.col.push(c.r,c.g,c.b);this.lu.push(l);this.mt.push(mt)}
    if(plat)for(let i=0;i<W.length;i+=9){const ax=W[i+3]-W[i],ay=W[i+4]-W[i+1],az=W[i+5]-W[i+2],bx=W[i+6]-W[i],by=W[i+7]-W[i+1],bz=W[i+8]-W[i+2];let X=ay*bz-az*by,Y=az*bx-ax*bz,Z=ax*by-ay*bx;const L=Math.hypot(X,Y,Z)||1;for(let k=0;k<3;k++)this.nor.push(X/L,Y/L,Z/L)}
    if(this.tors)for(let i=0;i<W.length;i+=3){const p=this.tors(W[i],W[i+1],W[i+2]);W[i]=p.x;W[i+1]=p.y;W[i+2]=p.z}
    for(let i=0;i<W.length;i++)this.pos.push(W[i]);return this}
  b(w,h,d,cle,x=0,y=0,z=0,o={}){if(this.S.sculpt){const n=String(cle).split(':')[0];if(PLATS.has(n)&&o.r===0||h<.13&&Math.min(w,d)>3)return this.a(bloc(w,h,d,0),cle,x,y,z,o);const L=Math.max(w,h,d),g=v=>v<.15&&v>.04&&L>.5?v*1.4:v,W=g(w),D=g(d),H=h>w&&h>d?h:g(h),m=Math.min(W,H,D);return this.a(m<.05||this.S.leger&&m<.29&&L<4?bloc(W,H,D,0):taille(W,H,D,Math.min(this.S.net||.3,m*(o.r===0?.16:.27))),cle,x,y,z,o)}return this.a(bloc(w,h,d,o.r??this.S.rond*Math.min(1,Math.min(w,h,d)*.6)),cle,x,y,z,o)}
  // un texte en vrais bâtons, centré, face à +z
  texte(t,cle,x,y,z,h,ep,o={}){if(this.S.enseignes&&!o.dur){const m=this.m.clone().multiply(new T.Matrix4().makeTranslation(x,y,z+(o.p??ep)/2+(this.tors?.05:.02)));if(this.tors){const p=this.tors(m.elements[12],m.elements[13]+h/2,m.elements[14]);m.elements[12]=p.x;m.elements[14]=p.z}this.S.enseignes.push({t,cle,h,l:o.l||0,m,d:this.S.decal});return this}const L=h*.62,pas=h*.86;t=t.toUpperCase();const W=t.length*pas-(pas-L);[...t].forEach((c,i)=>{const s=LETTRES[c];if(!s)return;const x0=x-W/2+i*pas;for(const q of s.split(' ')){const A=PT(q[0]),B=PT(q[1]),ax=A[0]*L,ay=A[1]*h,bx=B[0]*L,by=B[1]*h,l=Math.hypot(bx-ax,by-ay);this.a(bloc(l+ep,ep,o.p??ep,0),cle,x0+(ax+bx)/2+(by-ay)/l*ep/2,y+(ay+by)/2-(bx-ax)/l*ep/2,z,{rz:Math.atan2(by-ay,bx-ax),l:o.l})}});return this}
  // le même tas, découpé en carrés de terrain : la carte graphique saute ceux qui sont hors du champ
  decoupe(c,cy){const n=this.lu.length/3,R=new Map();while(this.mt.length<this.lu.length)this.mt.push(9);const p=this.pos.a;for(let i=0;i<n;i++){const j=i*9,k=Math.floor((p[j]+p[j+3]+p[j+6])/3/c+.5)+','+Math.floor((p[j+2]+p[j+5]+p[j+8])/3/c+.5)+(cy?','+Math.floor((p[j+1]+p[j+4]+p[j+7])/3/cy):'');let l=R.get(k);if(!l)R.set(k,l=[]);l.push(i)}
    return[...R.values()].map(l=>{const t=new Tas(this.S);for(const[nom,e]of[['pos',9],['nor',9],['col',9],['lu',3],['mt',3]]){const s=this[nom].a,d=new Float32Array(l.length*e);l.forEach((i,q)=>{for(let k=0;k<e;k++)d[q*e+k]=s[i*e+k]});t[nom].a=d;t[nom].length=d.length}return t})}
  objet(mat){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(this.pos.fin(),3));g.setAttribute('normal',new T.BufferAttribute(this.nor.fin(),3));g.setAttribute('color',new T.BufferAttribute(this.col.fin(),3));g.setAttribute('lueur',new T.BufferAttribute(this.lu.fin(),1));while(this.mt.length<this.lu.length)this.mt.push(9);g.setAttribute('mati',new T.BufferAttribute(this.mt.fin(),1));this.pos=this.nor=this.col=this.lu=this.mt=null;const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m}
}
// matières du style réaliste : 0 peinture 1 enduit 2 brique 3 bardage 4 tuile 5 bois 6 bitume 7 dalles 8 herbe 9 sable 10 verre 11 métal 12 feuille 13 pierre 14 tissu 15 marquage
const MT={toit:4,bois:5,bois2:5,tronc:5,route:6,trottoir:7,herbe:8,herbe2:8,sable:9,sable2:9,terre:13,terre2:13,verre:10,metal:11,feuille:12,pin:12,rocher:13,peau:14,vitre:16,tissu:14,jean:14,lin:14,roux:14,tif:14,ligne:15},MUR=[1,1,2,2,3,3,1,2];
export const matiere=k=>{const[n,i]=String(k).split(':');return n==='mur'?MUR[+i||0]:MT[n]??0};
// feuillage : des centaines de petites feuilles sur une boule, ou des rameaux de sapin
const feuilles=(n,g0,f)=>{const r=rnd(g0),V=[],N=[];for(let i=0;i<n;i++)f(r,i/n,(p,a,b,nn)=>{const q=[[p[0]+a[0],p[1]+a[1],p[2]+a[2]],[p[0]+b[0],p[1]+b[1],p[2]+b[2]],[p[0]-a[0],p[1]-a[1],p[2]-a[2]],[p[0]-b[0],p[1]-b[1],p[2]-b[2]]];for(const k of[0,1,2,0,2,3]){V.push(...q[k]);N.push(...nn)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(V),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N),3));return g};
export const touffe=(n,l,g0)=>garde(`h${n},${l},${g0}`,()=>feuilles(n,g0*97+3,(r,t,q)=>{const u=r()*2-1,a=r()*6.283,s=Math.sqrt(1-u*u),d=[Math.cos(a)*s,u,Math.sin(a)*s],R=.72+.34*r(),b=r()*6.283,c=r()*2-1,e=Math.sqrt(1-c*c);const A=[Math.cos(b)*e,c,Math.sin(b)*e];let B=[A[1]*d[2]-A[2]*d[1],A[2]*d[0]-A[0]*d[2],A[0]*d[1]-A[1]*d[0]];const L=Math.hypot(...B)||1,k=l*(.7+r()*.6);let nn=[d[0]+(r()-.5)*.7,d[1]+.35+(r()-.5)*.7,d[2]+(r()-.5)*.7];const M_=Math.hypot(...nn);q(d.map(v=>v*R),A.map(v=>v*k),B.map(v=>v/L*k*.62),nn.map(v=>v/M_))}));
export const rameaux=(n,g0)=>garde(`r${n},${g0}`,()=>feuilles(n,g0*31+7,(r,t,q)=>{const y=t,a=t*n*2.39996,R=(1-t)*(.62+.38*Math.abs(Math.sin(t*22)))+.02,c=Math.cos(a),s=Math.sin(a),l=R*.62+.05,w=.1*(1-t)+.035;q([c*R*.62,y-.05*R,s*R*.62],[c*l,-.17*l-.02,s*l],[-s*w*1.7,.01,c*w*1.7],[c*.62,.72,s*.62])}));
export const fronde=(L,g0)=>garde(`w${L},${g0}`,()=>{const n=30,V=[],r=rnd(g0+5),pt=t=>[t*L*(1-.12*t),L*(.34*Math.sin(t*2.1)-.46*t*t),0];for(let i=1;i<n;i++){const t=i/n,A=pt(t),B=pt(Math.min(1,t+.026)),l=L*.30*Math.pow(Math.sin(Math.PI*(.08+t*.86)),.7)*(.9+r()*.2);for(const c of[1,-1]){const e=[A[0]+l*.55,A[1]-l*.42,c*l];c>0?V.push(...A,...e,...B):V.push(...A,...B,...e)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(V),3));g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<N.count;i++)if(N.getY(i)<0)N.setXYZ(i,-N.getX(i),-N.getY(i),-N.getZ(i));return g});
const PT=c=>[(+c%3)/2,Math.floor(+c/3)/2];
const LETTRES={A:'06 68 82 35',B:'06 67 75 35 52 20',C:'86 60 02',D:'06 67 75 51 10',E:'86 60 02 35',F:'06 68 34',G:'86 60 02 25 54',H:'06 82 35',I:'17',J:'82 20 03',K:'06 38 32',L:'60 02',M:'06 64 48 82',N:'06 62 28',O:'06 68 82 20',P:'06 68 85 53',Q:'06 68 82 20 42',R:'06 68 85 53 42',S:'86 63 35 52 20',T:'68 71',U:'60 02 28',V:'61 18',W:'60 04 42 28',X:'62 80',Y:'64 84 41',Z:'68 80 02',0:'06 68 82 20',1:'17',2:'68 85 53 30 02',3:'68 82 20 35',4:'63 35 82',5:'86 63 35 52 20',6:'86 60 02 25 53',7:'68 80',8:'06 68 82 20 35',9:'53 36 68 82'};
