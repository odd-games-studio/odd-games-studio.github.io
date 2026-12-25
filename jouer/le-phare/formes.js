// Les formes : l'île, le phare, les maisons, les bateaux. Tout est lisse, rien en facettes.
import * as T from './lib/three.module.min.js';
const h2=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
export const bruit=(x,y)=>{const i=Math.floor(x),j=Math.floor(y);let a=x-i,b=y-j;a=a*a*(3-2*a);b=b*b*(3-2*b);return (h2(i,j)*(1-a)+h2(i+1,j)*a)*(1-b)+(h2(i,j+1)*(1-a)+h2(i+1,j+1)*a)*b};
export const fbm=(x,y,n=4)=>{let s=0,a=.5;for(let i=0;i<n;i++){s+=a*bruit(x,y);x=x*2.03+7.1;y=y*2.03+3.7;a*=.5}return s};
const lis=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
export const RECIFS=[[30,-17,3.2,2.6],[34.5,-14.5,2,1.5],[27,-20.5,1.7,1.2],[-27,13,2.4,1.6],[-30,9.5,1.6,1],[17,21,1.8,1.1],[52,-28,3,2.2],[56,-24,1.6,1.1]];
// hauteur du sol, négative sous l'eau : sert aussi à dessiner les lignes de rivage
export function sol(x,z){
  const an=Math.atan2(z,x), r=Math.hypot(x*.86,z*1.1);
  const bord=15.5+2.6*Math.sin(an*2+.6)+1.7*Math.sin(an*3-1.1)+3.2*(fbm(x*.13+9,z*.13)-.5)+2.6*(fbm(x*.42+3,z*.42,3)-.5)+.9*(fbm(x*1.3,z*1.3+5,2)-.5);
  const d=bord-r; let h;
  if(d<0) h=d*.5; else {
    const falaise=lis(0,2.6,d)*(2.2+3.2*lis(8,-14,x+z*.5));
    h=falaise+2.6*lis(3,13,d)*lis(9,-9,x)+1.1*(fbm(x*.3,z*.3)-.45)*lis(0,3,d);
    h+=.55*Math.abs(fbm(x*.9+an*2,z*.9,3)-.5)*(1-lis(2,4.5,d))*4;
    // la butte du phare, le replat du port
    const p=Math.hypot(x+7,z+2); h+= (8.2-h)*lis(6.2,2.8,p);
    const q=Math.hypot((x-8)*.8,z-6); h+=(1.15-h)*lis(7.5,3.6,q)*lis(-.2,1.2,d);
  }
  for(const [a,b,R,H] of RECIFS){const e=Math.hypot(x-a,z-b)/R; const k=H*(1-e*e)+(fbm(x*.9,z*.9)-.5)*1.3; if(e<2.6) h=Math.max(h,e<1?k:-(e-1)*R*.5)}
  return h;
}
export function ile(){
  const N=460,S=150,g=new T.PlaneGeometry(S,S,N,N);g.rotateX(-Math.PI/2);
  const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,Math.max(-3,sol(p.getX(i),p.getZ(i))));
  g.computeVertexNormals();return g;
}
export function carteSol(){const N=512,S=150,d=new Float32Array(N*N*4);for(let j=0;j<N;j++)for(let i=0;i<N;i++){d[(j*N+i)*4]=sol(((i+.5)/N-.5)*S,((j+.5)/N-.5)*S)}
  const t=new T.DataTexture(d,N,N,T.RGBAFormat,T.FloatType);t.needsUpdate=true;t.minFilter=t.magFilter=T.LinearFilter;return t}
const surf=(f,U,V)=>{const p=[],u=[],id=[];for(let j=0;j<=V;j++)for(let i=0;i<=U;i++){p.push(...f(i/U,j/V));u.push(i/U,j/V)}for(let j=0;j<V;j++)for(let i=0;i<U;i++){const a=j*(U+1)+i,b=a+1,c=a+U+1,d=c+1;id.push(a,c,b,b,c,d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();return g};
const cyl=(a,b,r1,r2=r1,n=10)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),L=A.distanceTo(B),g=new T.CylinderGeometry(r2,r1,L,n);g.translate(0,L/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.clone().sub(A).normalize()));g.translate(...a);return g};
const boite=(x,y,z,a,b,c)=>{const g=new T.BoxGeometry(a,b,c);g.translate(x,y+b/2,z);return g};
export {surf,cyl,boite};
export function phare(m){ // m(couleur,options) rend une matière
  const G=new T.Group(),add=(g,mt)=>{const o=new T.Mesh(g,mt);G.add(o);return o};
  const R=y=>1.95-1.0*Math.pow(y/11.5,.72);
  const B=[[0,1.1,'pierre'],[1.1,3.5,'blanc'],[3.5,5.7,'rouge'],[5.7,7.9,'blanc'],[7.9,9.9,'rouge'],[9.9,11.5,'blanc']];
  for(const [a,b,c] of B){const P=[];for(let i=0;i<=10;i++){const y=a+(b-a)*i/10;P.push(new T.Vector2(R(y)+(c==='pierre'?.28-.1*i/10:0),y))}add(new T.LatheGeometry(P,64),m(c,{h:[0,3.4,0]}))}
  const pr=(pts,c,o)=>add(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),64),m(c,o));
  pr([[.95,11.3],[1.1,11.5],[1.55,11.85],[1.62,11.95],[1.62,12.1],[0,12.1]],'pierre',{h:[0,5,0]});
  for(let i=0;i<18;i++){const a=i/18*6.283;add(cyl([1.52*Math.cos(a),12.1,1.52*Math.sin(a)],[1.52*Math.cos(a),12.75,1.52*Math.sin(a)],.025),m('fer'))}
  for(const y of [12.45,12.75]){const t=new T.TorusGeometry(1.52,.032,8,64);t.rotateX(Math.PI/2);t.translate(0,y,0);add(t,m('fer'))}
  pr([[.92,12.1],[.92,12.55],[.86,12.55]],'rouge',{h:[0,4,0]});
  pr([[.8,12.55],[.8,13.95]],'verre',{lum:1});
  for(let i=0;i<10;i++){const a=i/10*6.283;add(cyl([.84*Math.cos(a),12.5,.84*Math.sin(a)],[.84*Math.cos(a),14,.84*Math.sin(a)],.035),m('fer'))}
  pr([[1.12,13.9],[1.1,14],[.95,14.35],[.62,14.75],[.25,14.98],[.12,15.05],[.12,15.2],[.2,15.32],[.12,15.45],[0,15.5]],'rouge',{h:[0,4,0]});
  add(cyl([0,15.4,0],[0,16.5,0],.03,.01),m('fer'));
  // porte et fenêtres
  const an=1.05;for(const [y,l,H] of [[.55,.42,1.25],[4.3,.2,.55],[8.6,.17,.5]]){const r=R(y+.3)+(y<1?.13:0),o=add(new T.BoxGeometry(l*2,H,.22),m(y<1?'bois':'fenetre',y<1?{h:[8,0,0]}:{lum:.9}));o.position.set(r*Math.sin(an),y+H/2,r*Math.cos(an));o.rotation.y=an}
  return G;
}
export function maison(m,{L=3,l=2.1,h=1.35,t=1.25,mur='blanc',toit='ardoise',chem=true,fen=2}={}){
  const G=new T.Group(),add=(g,mt)=>{const o=new T.Mesh(g,mt);G.add(o);return o};
  add(boite(0,-1.2,0,L,h+1.2,l),m(mur,{h:[0,4.5,0]}));
  const s=new T.Shape([[-l/2,0],[l/2,0],[0,t]].map(p=>new T.Vector2(...p)));const pg=new T.ExtrudeGeometry(s,{depth:L,bevelEnabled:false});pg.translate(0,h,-L/2);pg.rotateY(Math.PI/2);add(pg,m(mur,{h:[0,4.5,0]}));
  const an=Math.atan2(t,l/2),H=Math.hypot(t,l/2)+.32;for(const c of [-1,1]){const b=new T.BoxGeometry(L+.4,.09,H);b.rotateX(c*an);b.translate(0,h+t/2-.05,c*(l/4+.04));add(b,m(toit,{h:[0,7,0]}))}
  if(chem)add(boite(L*.3,h+t*.35,0,.38,t*.95,.38),m('brique',{h:[0,7,0]}));
  for(let i=0;i<fen;i++){const x=(i-(fen-1)/2)*L/(fen+.3);add(boite(x,.45,l/2,.42,.52,.06),m('fenetre',{lum:.9}));}
  add(boite(-L*.0+(fen%2?L*.33:0),0,l/2,.42,.95,.07),m('bois',{h:[8,0,0]}));
  return G;
}
export function bateau(m,{L=5,W=1.15,mats=3,coque='coque',voile='voile',lampe=true,casse=false,bande='blanc'}={}){
  const G=new T.Group(),add=(g,mt)=>{const o=new T.Mesh(g,mt);G.add(o);return o};
  const larg=t=>W*Math.pow(Math.max(0,1-Math.pow(Math.abs(t),t>0?2.3:5)),t>0?.75:.6)*(t<0?.92:1)+.02, haut=t=>1.05+.5*t*t+(t<-.55?.42*lis(.55,.75,-t):0), bas=t=>-.75+.75*Math.pow(Math.abs(t),4);
  const X=(t,k)=>t*L+(t>0?1:-.55)*.75*k*Math.pow(Math.abs(t),3);
  const co=(u0,u1)=>surf((u,v)=>{const t=v*2-1,k=u0+(u1-u0)*u,a=(k-.5)*2,s=Math.sign(a),q=Math.abs(a),y=bas(t)+(haut(t)-bas(t))*Math.pow(q,1.5);return [X(t,q),y,s*larg(t)*Math.pow(q,.42)]},20,60);
  add(co(0,.1),m(coque,{h:[0,7,0]}));add(co(.1,.2),m(bande,{h:[0,7,0]}));add(co(.2,.8),m(coque,{h:[0,7,0]}));add(co(.8,.9),m(bande,{h:[0,7,0]}));add(co(.9,1),m(coque,{h:[0,7,0]}));
  add(surf((u,v)=>{const t=v*2-1;return [X(t,.95),haut(t)-.2,(u*2-1)*larg(t)*.97]},4,50),m('pont',{h:[0,0,7]}));
  add(surf((u,v)=>{const t=-1,a=(u*2-1);return [X(t,v),bas(t)+(haut(t)-bas(t))*v,a*larg(-.985)*Math.pow(v,.42)]},8,8),m('pont',{h:[0,7,0]}));
  const M=mats===3?[[-.6,5.9],[-.02,7.4],[.52,6.4]]:mats===2?[[-.3,5.8],[.38,5.5]]:[[.05,5.2]];
  add(cyl([X(1,1)-.7,haut(1)-.25,0],[X(1,1)+1.9,haut(1)+.75,0],.075,.04),m('mat'));
  if(casse)M.length=2;
  M.forEach(([t,H],i)=>{const x=t*L,y0=.6,inc=casse?(i?.5:-.35):0;const P=new T.Group();P.position.set(x,y0,0);P.rotation.z=inc;G.add(P);const ad=(g,mt)=>{const o=new T.Mesh(g,mt);P.add(o)};
    ad(cyl([0,0,0],[0,casse?H*.62:H,0],.09,.04),m('mat'));if(casse)return;
    const et=[[.2,.5,1.75],[.53,.77,1.35],[.8,.96,.95]].slice(0,mats===1?2:3);
    for(const [a,b,w0] of et){const w=w0*(W/1.15)*(.8+.2*H/7),y1=a*H,y2=b*H;ad(cyl([.08,y2,-w*.95],[.08,y2,w*.95],.045),m('mat'));
      ad(surf((u,v)=>{const s=u*2-1,k=1-.13*v;const cr=Math.sin(Math.PI*(.12+.8*(1-v)))*(1-s*s*.75);return [.12+.62*cr*(w0/1.75),y1+(y2-y1)*v+.12*(1-v)*(1-s*s),s*w*k*(1.08-.0*v)]},16,16),m(voile,{h:[0,4.6,0],deux:1}))}
    for(const s of [-1,1])for(const k of [.35,.7])ad(cyl([-k,.35,s*larg(t)*.96],[0,H*.74,0],.014,.012,5),m('fer'));
    const f=surf((u,v)=>[-.9*u,H-.02+.3*v-.05*u+.07*Math.sin(u*6),.1*Math.sin(u*7)],14,3);ad(f,m('rouge',{h:[0,9,0],deux:1}));
  });
  if(!casse){const a=M[M.length-1];const px=a[0]*L,H=a[1];for(const [k,q] of [[.86,1.75],[.62,.6]]){const A=[px+.15,.6+H*k,0],B=[X(1,1)+q,haut(1)+.2+q*.25,0],C=[px+.5,1.75,.25];add(surf((u,v)=>{const w=1-v;const b=Math.sin(Math.PI*u)*w*.35;return [0,1,2].map(i=>A[i]*v+w*(B[i]*(1-u)+C[i]*u)+(i===2?b*Math.sin(Math.PI*Math.min(1,v+.3)):0))},14,14),m(voile,{h:[0,4.6,0],deux:1}))}}
  if(lampe){const s=new T.SphereGeometry(.17,16,12);s.translate(X(-1,1)-.12,haut(-1)+.5,0);add(s,m('verre',{lum:1}))}
  return G;
}
export function rocher(s,g=1){const b=new T.IcosahedronGeometry(1,24),p=b.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=.72+.6*fbm(v.x*1.5+g*3.1+v.z,v.y*1.5+g+v.z*.7,4);v.multiplyScalar(n*s);p.setXYZ(i,v.x,v.y*.8,v.z)}b.computeVertexNormals();return b}
export function arbre(m,g=1){const G=new T.Group();const c=[[0,0,0],[.12,.7,0],[.45,1.35,.05],[.95,1.9,.05]];for(let i=0;i<3;i++)G.add(new T.Mesh(cyl(c[i],c[i+1],.13-.03*i,.1-.03*i),m('mat')));
  for(const [x,y,z,r] of [[1.0,2.05,0,.75],[1.7,2.2,.15,.6],[.45,1.95,-.25,.5],[2.25,2.25,0,.36],[1.3,2.45,-.1,.5]]){const b=rocher(r,g+x);b.scale(1.35,.62,1);b.translate(x,y,z);G.add(new T.Mesh(b,m('feuille',{h:[0,8,0]})))}return G}
