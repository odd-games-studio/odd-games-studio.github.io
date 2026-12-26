// Le décor sculpté (gens/decor.bin) : une géométrie par objet, posée des centaines de fois par la carte graphique.
import*as T from'./lib/three.module.min.js';import{matiere}from'./formes.js';
const buf=await(await fetch(new URL('./gens/decor.bin',import.meta.url))).arrayBuffer(),nj=new DataView(buf).getUint32(0,true),D=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,nj)));let nv=0,nf=0;for(const k in D)for(const p of D[k]){nv=Math.max(nv,p[1]+p[2]);nf=Math.max(nf,p[3]+p[4])}
const al=x=>x+(4-x%4)%4;let o=4+nj;const POS=new Int16Array(buf,o,nv*3);o+=al(nv*6);const NOR=new Int8Array(buf,o,nv*3);o+=al(nv*3);const OMB=new Uint8Array(buf,o,nv);o+=al(nv);const FAC=new Uint16Array(buf,o,nf);
const LUM={blanc:1,rouge:.45};
// c : couleur de la carrosserie (clé) ; feuillage laissé blanc pour être teinté objet par objet
export function objet3d(S,nom,c,teint){const L=D[nom],n=L.reduce((a,p)=>a+p[2],0),m=L.reduce((a,p)=>a+p[4],0),P=new Float32Array(n*3),N=new Float32Array(n*3),K=new Float32Array(n*3),lu=new Float32Array(n),mt=new Float32Array(n),F=new Uint16Array(m),k=new T.Color();let v=0,f=0;
 for(const[cle0,v0,q,f0,w]of L){const cle=cle0==='C'?c:cle0,vif=teint&&(cle==='feuille'||cle==='pin');S.couleur(cle,k);if(teint&&!vif)k.set(k.r/teint.r,k.g/teint.g,k.b/teint.b);const id=nom.startsWith('auto')&&cle!=='vitre'?17:matiere(cle),l=nom.startsWith('auto')?LUM[cle0]||0:0;for(let j=0;j<w;j++)F[f+j]=FAC[f0+j]+v;f+=w;
  for(let j=0;j<q;j++,v++){const s=(v0+j)*3,a=OMB[v0+j]/255,b=.3+.7*a;for(let e=0;e<3;e++){P[v*3+e]=POS[s+e]/1e3;N[v*3+e]=NOR[s+e]/127}K[v*3]=(vif?1:k.r)*b*(.92+.08*a);K[v*3+1]=(vif?1:k.g)*b;K[v*3+2]=(vif?1:k.b)*b*(1.12-.12*a);lu[v]=l;mt[v]=id}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(K,3));g.setAttribute('lueur',new T.BufferAttribute(lu,1));g.setAttribute('mati',new T.BufferAttribute(mt,1));g.setIndex(new T.BufferAttribute(F,1));return g}
// morceaux sans index, pour être fondus dans un tas (une voiture au milieu d'un lieu)
const memo={};export function morceauxDe(nom){return memo[nom]??=D[nom].map(([cle,v0,q,f0,w])=>{const P=new Float32Array(w*3),N=new Float32Array(w*3);for(let j=0;j<w;j++)for(let e=0;e<3;e++){const s=(v0+FAC[f0+j])*3+e;P[j*3+e]=POS[s]/1e3;N[j*3+e]=NOR[s]/127}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('ombre',new T.BufferAttribute(new Float32Array(w).map((_,j)=>OMB[v0+FAC[f0+j]]/255),1));return[cle,g,LUM[cle]||0]})}
// la forêt : chaque arbre demandé est noté, puis posé en une fois
export class Foret{constructor(S){this.S=S;this.L={}}
 plante(nom,cle,t,x,y,z,s,ry,sy=s){const m=new T.Matrix4().multiplyMatrices(t.m,new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),ry),new T.Vector3(s,sy,s)));m.elements[12]+=this.S.decal[0];m.elements[14]+=this.S.decal[1];(this.L[nom]??=[]).push([m,cle])}
 pose(G,mat){const k=new T.Color(),un=new T.Color(1,1,1);for(const nom in this.L){const T0=this.L[nom],geo=objet3d(this.S,nom,null,this.S.couleur(T0[0][1],un)),carres={};
  // les longues listes sont rangées par quartier, pour ne dessiner que ce qui se voit
  for(const e of T0){const m=e[0].elements,c=T0.length>50?(m[12]<-66?0:m[12]>66?2:1)+(m[14]<-80?3:0):0;(carres[c]??=[]).push(e)}
  for(const c in carres){const L=carres[c],im=new T.InstancedMesh(geo,mat,L.length);L.forEach(([m,c],i)=>{im.setMatrixAt(i,m);im.setColorAt(i,this.S.couleur(c,k))});im.castShadow=im.receiveShadow=true;im.computeBoundingSphere();G.add(im)}}}}
