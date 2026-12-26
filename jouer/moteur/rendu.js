// Matières, lumière et finition de l'image, propres à chaque style.
import * as T from './lib/three.module.min.js';
export const U={nuit:{value:0},t:{value:0},nuages:{value:0}};
const RIVE=`float rive(float x){return 37.+3.5*sin(x*.07+.5)+1.6*sin(x*.19+1.);}`;
export function matieres(S){
  if(S.reel)return matieresReelles(S);
  const degrade=()=>{const g=new T.DataTexture(new Uint8Array([0,0,0,0,60,60,190,190,255,255,255,255].flatMap(v=>[v,v,v,255])),12,1);g.minFilter=g.magFilter=T.NearestFilter;g.needsUpdate=true;return g};
  const base=o=>S.toon?new T.MeshToonMaterial({...o,gradientMap:degrade()}):new T.MeshStandardMaterial({...o,roughness:S.plat?.95:.62,metalness:0});
  const mat=base({vertexColors:true,side:T.DoubleSide});
  mat.onBeforeCompile=s=>{s.uniforms.uNuit=U.nuit;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float lueur;varying float vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=lueur;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uNuit;varying float vL;').replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      if(vL<-.01)totalEmissiveRadiance+=vec3(1.,.66,.28)*uNuit*(-vL)*1.25; else if(vL>.01)totalEmissiveRadiance+=diffuseColor.rgb*vL*(.12+uNuit*.95);`)};
  const mer=base({color:0xffffff});if(!S.toon)mer.roughness=S.plat?.6:.28;const M=S.mer.map(c=>new T.Color(c));
  mer.onBeforeCompile=s=>{s.uniforms.uT=U.t;s.uniforms.uNuit=U.nuit;M.forEach((c,i)=>s.uniforms['m'+i]={value:c});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
    const mode=S.plaque?1:S.plat?2:3;
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vW;uniform float uT,uNuit;uniform vec3 m0,m1,m2;${RIVE}
      float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.55);}
      float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
      float cel(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=vec2(h1(i+g),h1(i+g+37.));o=.5+.42*sin(uT*.55+6.28*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}`)
     .replace('#include <color_fragment>',`#include <color_fragment>
      {float d=vW.z-rive(vW.x);float w=nz(vW.xz*.22+uT*.08);vec3 c=mix(m0,m1,smoothstep(-.5,9.,d+w*3.));c=mix(c,m2,smoothstep(7.,34.,d+w*6.));float bord=0.;
      float va=.9*sin(uT*.5+vW.x*.05)+.5*sin(uT*.8+vW.x*.13);
      ${mode===1?`float k=1.-smoothstep(.02,.09,cel(vW.xz*.34));c+=k*.065*(1.-smoothstep(4.,30.,d));bord=smoothstep(.75,.2,abs(d-.6-va+w))+.55*smoothstep(.35,.0,abs(d-3.2-va*1.6+w*1.5));`
       :mode===2?`c=mix(c,m1,.0);bord=step(abs(d-.7-va*.6),.34)+.6*step(abs(d-2.9-va),.16);c+=.05*step(.72,nz(vec2(vW.x*.12+uT*.1,vW.z*.5)));`
       :`float b1=step(2.6+va,d),b2=step(9.+va*1.5+3.*sin(vW.x*.06),d);c=mix(m0,m1,b1);c=mix(c,m2,b2);bord=step(abs(d-.5-va*.7),.42);float r=step(.80,nz(vec2(vW.x*.16+floor(vW.z*.9)*7.3+uT*.12,floor(vW.z*.9)*3.1)))*step(.62,fract(vW.z*.9));bord+=r*.6*step(3.,d);`}
      bord*=step(-.895,vW.y+.0);if(vW.y<-.92)c=mix(m2,m1,.35);
      diffuseColor.rgb=mix(c,vec3(1.,.985,.94),clamp(bord,0.,1.)*.9);}`)};
  return{mat,mer}}

const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const cam0=new T.OrthographicCamera(-1,1,1,-1,0,1),geo=new T.PlaneGeometry(2,2);
export class Chaine{
  constructor(R,w,h,plein=true){this.R=R;this.plein=plein;this.sc=new T.Scene();this.q=new T.Mesh(geo);this.q.frustumCulled=false;this.sc.add(this.q);
    const p=(f,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
    this.ao=p(`varying vec2 v;uniform sampler2D tD;uniform mat4 P,Pi;uniform vec2 px;uniform float R;
      vec3 pos(vec2 u){float d=texture2D(tD,u).r;vec4 c=Pi*vec4(vec3(u,d)*2.-1.,1.);return c.xyz/c.w;}
      void main(){float d=texture2D(tD,v).r;if(d>.99999){gl_FragColor=vec4(1.);return;}vec3 p=pos(v);vec3 r=pos(v+vec2(px.x,0.))-p,l=p-pos(v-vec2(px.x,0.)),u=pos(v+vec2(0.,px.y))-p,b=p-pos(v-vec2(0.,px.y));
      vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l,abs(u.z)<abs(b.z)?u:b));float s=0.;float an=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283;float ech=P[1][1]*.5/-p.z;float larg=max(R*ech,px.y*3.);
      for(int i=0;i<14;i++){float f=(float(i)+.5)/14.;float a=an+float(i)*2.4;vec2 o=vec2(cos(a),sin(a))*sqrt(f)*larg;o.x*=px.x/px.y;vec3 q=pos(v+o)-p;float L=length(q);s+=max(0.,dot(q/L,n)-.12)*smoothstep(R*2.2,R*.4,L);}
      gl_FragColor=vec4(vec3(clamp(1.-s/14.*2.3,0.,1.)),1.);}`,{tD:{value:null},P:{value:null},Pi:{value:null},px:{value:new T.Vector2()},R:{value:1.7}});
    this.fl=p(`varying vec2 v;uniform sampler2D t;uniform vec2 d;void main(){vec4 s=vec4(0.);float w=0.;for(int i=-4;i<5;i++){float k=exp(-float(i*i)*.1);s+=texture2D(t,v+d*float(i))*k;w+=k;}gl_FragColor=s/w;}`,{t:{value:null},d:{value:new T.Vector2()}});
    this.cl=p(`varying vec2 v;uniform sampler2D t;uniform float seuil;void main(){vec3 c=min(texture2D(t,v).rgb,vec3(4.));gl_FragColor=vec4(c*smoothstep(seuil,seuil+.75,max(c.r,max(c.g,c.b))),1.);}`,{t:{value:null},seuil:{value:.95}});
    this.fin=p(`varying vec2 v;uniform sampler2D t,tA,tB,tF;uniform float film,ao,flou,grain,vign,sat,uT,halo;uniform vec2 px;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
      void main(){vec3 c=texture2D(t,v).rgb;float a=texture2D(tA,v).r;c*=mix(vec3(1.),mix(vec3(.42,.33,.45),vec3(1.),a),ao);
      if(flou>0.){float k=smoothstep(.27,.52,abs(v.y-.47))*flou;c=mix(c,texture2D(tF,v).rgb,k);}
      c+=texture2D(tB,v).rgb*halo;c=mix(vec3(dot(c,vec3(.3,.59,.11))),c,sat);if(film>0.){c*=film*.92;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);}else{vec3 e=max(c-.78,0.);c=min(c,vec3(.78))+.22*(1.-exp(-e/.22));}
      c=mix(c*12.92,1.055*pow(max(c,0.),vec3(.4167))-.055,step(.0031,c));vec2 q=v-.5;c*=1.-vign*smoothstep(.25,.95,dot(q,q)*2.2);
      if(grain>0.){float g=h(floor(gl_FragCoord.xy/1.5)+floor(uT*8.));float pa=h(floor(gl_FragCoord.xy/2.));c+=(g-.5)*.035*grain+(pa-.5)*.04*grain;c=mix(c,c*vec3(1.02,1.,.95)+vec3(.012,.004,0.),grain);}
      gl_FragColor=vec4(c,1.);}`,{t:{value:null},tA:{value:null},tB:{value:null},tF:{value:null},film:{value:0},ao:{value:0},flou:{value:0},grain:{value:0},vign:{value:0},sat:{value:1},uT:U.t,halo:{value:.55},px:{value:new T.Vector2()}});
    const bl=new T.DataTexture(new Uint8Array([255,255,255,255]),1,1);bl.needsUpdate=true;this.blanc=bl;this.taille(w,h)}
  taille(w,h){this.w=w;this.h=h;for(const k of['A','B','C','D','E','F','G'])this[k]?.dispose();const o={type:T.HalfFloatType,minFilter:T.LinearFilter,magFilter:T.LinearFilter,depthBuffer:false};
    this.A=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:4});if(this.plein){this.A.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);const a=w>>1,b=h>>1;this.B=new T.WebGLRenderTarget(a,b,o);this.C=new T.WebGLRenderTarget(a,b,o);this.F=new T.WebGLRenderTarget(w>>1,h>>1,o);this.G=new T.WebGLRenderTarget(w>>1,h>>1,o)}
    this.D=new T.WebGLRenderTarget(w>>2,h>>2,o);this.E=new T.WebGLRenderTarget(w>>2,h>>2,o)}
  passe(m,cible){this.q.material=m;this.R.setRenderTarget(cible);this.R.render(this.sc,cam0)}
  brouille(src,tmp,dst,k){const f=this.fl.uniforms;f.t.value=src.texture;f.d.value.set(k/dst.width,0);this.passe(this.fl,tmp);f.t.value=tmp.texture;f.d.value.set(0,k/dst.height);this.passe(this.fl,dst)}
  rendre(scene,cam,S,cible=null){const R=this.R;R.setRenderTarget(this.A);R.render(scene,cam);const u=this.fin.uniforms;
    if(this.plein){const a=this.ao.uniforms;a.tD.value=this.A.depthTexture;a.P.value=cam.projectionMatrix;a.Pi.value=cam.projectionMatrixInverse;a.px.value.set(2/this.w,2/this.h);this.passe(this.ao,this.B);this.brouille(this.B,this.C,this.B,.8);u.tA.value=this.B.texture;if(S.flou){this.brouille(this.A,this.G,this.F,1.3);u.tF.value=this.F.texture}}else u.tA.value=this.blanc;
    this.cl.uniforms.t.value=this.A.texture;this.cl.uniforms.seuil.value=S.sculpt?1.25:.95;this.passe(this.cl,this.D);this.brouille(this.D,this.E,this.D,1.1);this.brouille(this.D,this.E,this.D,2.2);
    u.t.value=this.A.texture;u.tB.value=this.D.texture;u.ao.value=this.plein?S.ao:0;u.flou.value=this.plein?S.flou:0;u.grain.value=S.grain;u.film.value=S.film||0;u.vign.value=S.vign;u.sat.value=S.sat;this.passe(this.fin,cible)}
}

// ——— le style réaliste : matières calculées (brique, tuile, bitume, bois…), relief, ciel reflété ———
const BRUIT=`float h1(vec2 p){p=fract(p*vec2(.1031,.1137));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x*7.);}
 float nz(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
 float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*nz(p);p=p*2.13+vec2(3.7,9.1);a*=.5;}return s;}`;
const RELIEF=`vec3 creuse(vec3 pos,vec3 n,float h){vec3 a=dFdx(pos),b=dFdy(pos),r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-g);}`;
// La peinture : aplats nuancés au pinceau, arêtes éclaircies, motifs gros et rares. Rien de photographique.
const PEINTE=`void matiere(inout vec3 c){int m=int(vM+.5);vec3 n=normalize(vN);gR=.68;gK=0.;gH=0.;vec3 up=vec3(0,1,0);bool plat=abs(n.y)>.96;float u=plat||abs(n.z)>=abs(n.x)?vP.x:vP.z;float v=plat?vP.z:vP.y;vec2 q=vec2(u,v);
     float px=length(fwidth(vP)),ar=clamp(length(fwidth(vN))/max(px,1e-4)*.085,0.,1.)*clamp(1.3-px*3.,.25,1.);
     float net_=1.-smoothstep(.22,.42,ar);float gros=fb(q*.19+floor(n.xz*1.4+.5)*7.+3.),pin=nz(vec2(u*.8+gros*3.,v*3.1)),coup=smoothstep(.40,.60,pin);
     if(m==10){vec2 b=vP.y>0.?vec2(u,vP.y)/vec2(2.6,3.):vec2(0.);vec2 id=floor(b);float ha=h1(id+3.1),al=h1(id+17.3);float d=u*.62+vP.y*.8+ha*3.;float re=smoothstep(.44,.5,fract(d*.42))*smoothstep(.72,.66,fract(d*.42));c=mix(c*vec3(.42,.46,.60),c*vec3(1.0,1.06,1.0),smoothstep(.0,1.,fract(b.y)*.7+.35*nz(q*.8)));c=mix(c,vec3(.62,.82,.82),re*.42);vec3 ri=ha>.9?vec3(.62,.30,.22):ha>.8?vec3(.34,.44,.46):vec3(.80,.68,.48);c=mix(c,ri*(.62+.38*smoothstep(.2,.9,fract(b.y))),step(.66,ha)*.8*(1.-smoothstep(.45,.47,abs(fract(b.y+.12)-.62))*step(ha,.84)));gP=vec3(.9,.70,.42)*mix(.22,.85,uNuit)*(al<.25?.06:.35+.85*al)*mix(.75,1.15,smoothstep(1.,.1,fract(b.y)));gR=.22;return;}
     if(m==16){float d=u*.9+vP.y*1.2;c=mix(c*.8,vec3(.30,.52,.60),smoothstep(.45,.5,fract(d*.8))*smoothstep(.75,.7,fract(d*.8))*.5*clamp(1.4-px*8.,0.,1.));gR=.2;return;}
     if(m==17){c*=.95+.1*gros;c*=mix(vec3(.90,.90,1.02),vec3(1.05,1.03,.98),n.y*.5+.5);gR=.36;return;}
     if(m==14){gR=.85;c*=.93+.14*nz(q*5.);return;}
     if(m==15){c*=.86+.2*nz(vP.xz*2.);gR=.85;return;}
     if(m<4&&!plat){float bas=smoothstep(0.,3.4,vP.y+gros*1.6-.5);c=mix(c*vec3(.70,.63,.74),c,.25+.75*bas);}
     c*=.88+.24*gros;c*=mix(.955,1.03,coup*clamp(1.3-px*2.4,0.,1.));
     if((m==2||m==1)&&abs(n.y)<.3){float H=.52,L=1.35,r=floor(v/H);vec2 b=vec2(u/L+.5*mod(r,2.)+.13*h1(vec2(r,2.)),v/H),f=(fract(b)-.5)*vec2(L,H),id=floor(b);float k=h1(id+3.),zone=smoothstep(.0,.04,fb((id*vec2(L,H))*(m==2?.30:.17)+floor(n.xz*1.4+.5)*9.)+(m==2?.10:.03)*(k-.5)-(m==2?.50:.615))*net_;vec2 w=abs(f)-vec2(L,H)*.5+.13;float d=length(max(w,0.))+min(max(w.x,w.y),0.)-.09;float a=clamp(1.5-px*5.5,0.,1.),br=smoothstep(.02,-.03,d);c*=1.+zone*a*(mix(-.30,(k-.42)*.42,br)+.10*smoothstep(-.09,-.0,d)*br*step(0.,f.y));c=mix(c,c*vec3(.96,.93,1.),zone*.5);gH=br*zone*.04*a;gR=.84;}
     else if(m==3&&!plat){float H=.62,f=fract(v/H),k=h1(vec2(floor(v/H),floor(n.x*2.)+n.z));float a=clamp(1.5-px*4.5,0.,1.)*net_;c*=1.+a*(.12*(k-.5)-.34*smoothstep(.12,.0,f)+.07*smoothstep(.80,.97,f));gH=a*smoothstep(0.,.1,f)*smoothstep(1.,.93,f)*.03;gR=.78;}
     else if(m==4&&!plat){float H=.86,L=1.0;v=vP.y*1.3;float r=floor(v/H);float y=fract(v/H),x=u/L+.5*mod(r,2.),e=1.5*(fract(x)-.5)*(fract(x)-.5);vec2 id;float g;if(y>e+.02){id=vec2(floor(x),r);g=(y-e);}else{float x2=u/L+.5*mod(r-1.,2.);id=vec2(floor(x2),r-1.);g=1.+y-1.5*(fract(x2)-.5)*(fract(x2)-.5);}float a=clamp(1.5-px*3.2,0.,1.)*net_,k=h1(id+9.);c*=1.+a*(.36*(k-.5)-.40*smoothstep(.66,1.02,g)+.20*smoothstep(.17,.05,g)*smoothstep(0.,.03,g));gR=.82;}
     else if(m==5){vec2 g=abs(n.y)>.5?vP.xz:vec2(abs(n.x)>abs(n.z)?vP.z:vP.x,vP.y);float w=nz(vec2(g.x*4.,g.y*.6));c*=mix(1.,.80+.36*smoothstep(.3,.7,w),clamp(1.4-px*6.,0.,1.));gR=.82;}
     else if(m==6){float a=fb(vP.xz*.10),b=smoothstep(.47,.53,nz(vP.xz*vec2(.31,.29)+a*2.));c*=.90+.16*a+.055*b;c=mix(c,c*vec3(1.10,1.02,.92),smoothstep(.4,.7,a));gR=.9;}
     else if(m==7){vec2 b=vP.xz/2.05,f=(fract(b)-.5)*2.05;vec2 w=abs(f)-1.025+.16;float d=length(max(w,0.))+min(max(w.x,w.y),0.)-.12,a=clamp(1.5-px*4.,0.,1.),j=smoothstep(.02,-.04,d);j=plat?j:1.;c*=1.+a*(.13*(h1(floor(b)+4.)-.5)-.26*(1.-j));gH=j*.03*a;gR=.88;}
     else if(m==8){float a=fb(vP.xz*.055+9.),b=nz(vP.xz*vec2(1.25,.8)+fb(vP.xz*.5)*2.),d=a+.10*(b-.5);vec3 cl=c*vec3(1.20,1.13,.80),fo=c*vec3(.66,.84,.74);c=mix(c,cl,smoothstep(.50,.545,d)*.75);c=mix(c,fo,smoothstep(.40,.355,d)*.75);c*=mix(1.,.93+.13*smoothstep(.45,.6,nz(vP.xz*vec2(3.4,1.5))),clamp(1.3-px*2.2,0.,1.));gR=.95;}
     else if(m==9){float a=fb(vP.xz*.16),k=sin(vP.z*2.1+vP.x*.25+fb(vP.xz*.35)*8.);c*=.90+.2*a;c*=1.+.045*smoothstep(-.2,.5,k)*clamp(1.4-px*2.,0.,1.);gH=k*.03*clamp(1.4-px*2.,0.,1.);gR=.95;}
     else if(m==11){float k=sin(u*5.2)*clamp(1.4-px*3.,0.,1.);if(!plat)c*=1.+.09*smoothstep(-.3,.3,k)*net_;gR=.42;gK=.12;}
     else if(m==12){c*=mix(vec3(.74,.84,1.02),vec3(1.08,1.03,.84),smoothstep(-.5,.85,n.y));gR=.8;ar*=.5;}
     else if(m==13){c*=.94+.12*coup;c*=mix(vec3(.86,.86,1.),vec3(1.06,1.03,.96),n.y*.5+.5);gR=.9;}
     else{gH+=fb(q*.9)*.035;gR=m==1?.85:.55;}
     c*=mix(vec3(.93,.93,1.04),vec3(1.035,1.01,.96),n.y*.5+.5);c=mix(c,c*1.22+vec3(.075,.056,.03),ar*.75);
    }`;
const REELLE=`void matiere(inout vec3 c){int m=int(vM+.5);vec3 n=normalize(vN);gR=.6;gK=0.;gH=0.;vec3 up=vec3(0,1,0);bool plat=abs(n.y)>.93;vec3 t=plat?vec3(1,0,0):normalize(cross(up,n));float u=dot(vP,t);float v=plat?vP.z:vP.y/max(.25,sqrt(1.-n.y*n.y));vec2 q=vec2(u,v);
     float gros=fb(q*.35+vec2(n.x,n.z)*7.),fin=nz(q*9.);if(m<4&&!plat){float co=smoothstep(.5,.85,nz(vec2(u*3.1,v*.16)))*net(3.);c*=1.-.2*co;c=mix(c,c*vec3(.62,.58,.52),smoothstep(1.1,.0,vP.y+gros*.9-.35)*.6);}if(m==0&&plat&&n.y>0.){c=mix(c,c*vec3(.60,.58,.54),smoothstep(.35,.7,fb(vP.xz*.6))*.8);}
     if(m==0){gR=.42+.2*gros;c*=.93+.14*gros;}
     else if(m==1){float k=fb(q*2.3);c*=.80+.3*gros+.12*(k-.5);c*=mix(.72,1.,smoothstep(.0,1.6,vP.y+gros-.3));float co=smoothstep(.62,.8,nz(vec2(u*2.2,v*.12)));c*=1.-.13*co;gR=.9;gH=(k*.012+fin*.006*net(9.));}
     else if(m==2){float H=.27,L=.86;float r=floor(v/H);vec2 b=vec2(u/L+.5*mod(r,2.),v/H);vec2 f=fract(b),w=vec2(.045,.12);float j=smoothstep(0.,w.x,f.x)*smoothstep(1.,1.-w.x,f.x)*smoothstep(0.,w.y,f.y)*smoothstep(1.,1.-w.y,f.y);float a=net(3.4);float id=h1(floor(b)+3.);vec3 br=c*(.72+.5*id*a+.25*(1.-a));br=mix(br,br*vec3(1.12,.95,.88),step(.7,id)*a);c=mix(mix(br,c*.6+vec3(.24,.22,.19),1.-j),br*.93+vec3(.02),1.-a);c*=.82+.3*gros;gR=.92;gH=j*.03*a+fin*.008*net(9.);}
     else if(m==3){float f=fract(v/.3),a=net(3.);float o=smoothstep(0.,.12,f);c*=mix(1.,mix(.5,1.,o)*(.93+.1*f),a)*(.84+.28*gros);c*=.92+.16*nz(vec2(u*.7,v*14.))*net(14.);c*=mix(.75,1.,smoothstep(0.,1.3,vP.y+gros-.3));gR=.75;gH=(f*-.05+o*.03)*a;}
     else if(m==4){if(plat){c*=.6+.5*fb(q*3.);gR=.95;gH=fin*.02;}else{float H=.46,L=.36;float r=floor(v/H);vec2 b=vec2(u/L+.5*mod(r,2.),v/H),f=fract(b);float a=net(2.9),id=h1(floor(b)+9.);float bm=sin(f.x*3.1416);float o=smoothstep(0.,.16,f.y);c*=mix(1.,(.70+.5*id)*mix(.42,1.,o)*mix(.68,1.08,bm),a)*(.78+.4*gros);c=mix(c,c*.7+vec3(.05,.06,.03),smoothstep(.62,.85,fb(q*.8+4.))*.5);gR=.82;gH=(bm*.06-f.y*.06)*a;}}
     else if(m==5){vec2 g=abs(n.y)>.5?vP.xz:vec2(abs(n.x)>abs(n.z)?vP.z:vP.x,v);float w=nz(vec2(g.x*13.,g.y*1.1))*net(13.)+fb(g*vec2(4.,.7));c*=.62+.45*w;gR=.8;gH=w*.02;}
     else if(m==6){float a=fb(vP.xz*.28),b=nz(vP.xz*26.)*net(26.),k=smoothstep(.035,.0,abs(nz(vP.xz*.62+3.)-.5))*smoothstep(.45,.6,nz(vP.xz*.13));c*=.74+.42*a+.22*(b-.4);c*=1.-.16*k*net(4.);c=mix(c,c*.62,smoothstep(.63,.66,nz(vP.xz*.17+20.))*.55);gR=.88-.16*a;gH=b*.012;}
     else if(m==7){vec2 b=vP.xz/1.35,f=fract(b);float a=net(2.),j=smoothstep(0.,.035,f.x)*smoothstep(1.,.965,f.x)*smoothstep(0.,.035,f.y)*smoothstep(1.,.965,f.y);j=plat?j:1.;c*=mix(1.,mix(.58,1.,j)*(.9+.2*h1(floor(b))),a)*(.78+.4*gros);gR=.9;gH=j*.02*a+fin*.008*net(9.);}
     else if(m==8){float a=fb(vP.xz*.11),b=fb(vP.xz*1.7),d=nz(vP.xz*11.)*net(11.);c*=.62+.55*b+.28*d;c=mix(c,vec3(.34,.29,.13),smoothstep(.5,.78,a)*.42);c=mix(c,c*vec3(.72,.95,.6),smoothstep(.5,.25,a)*.55);gR=1.;gH=b*.10+d*.05;}
     else if(m==9){float a=fb(vP.xz*.5),b=nz(vP.xz*17.)*net(17.),k=sin(vP.z*7.+fb(vP.xz*.9)*9.)*net(3.);c*=.86+.2*a+.1*(b-.5)+.025*k;gR=.97;gH=k*.012+a*.12+b*.012;}
     else if(m==10){vec3 V=normalize(vP-cameraPosition);vec3 d=vec3(dot(V,t),V.y,max(.12,-dot(V,n)*sign(-dot(V,n)+1e-4)));vec2 k=vec2(2.7,3.05),b=vec2(u,vP.y-.35)/k,id=floor(b),f=fract(b)*k;float pr=3.2;
      float tx=(d.x>0.?k.x-f.x:-f.x)/(abs(d.x)<1e-3?1e-3:d.x),ty=(d.y>0.?k.y-f.y:-f.y)/(abs(d.y)<1e-3?1e-3:d.y),tz=pr/d.z,tt=min(tx,min(ty,tz));vec3 q3=vec3(f,0.)+d*tt;float ha=h1(id+floor(vP.xz*.0)+3.1);vec3 pa=mix(vec3(.44,.40,.34),vec3(.34,.38,.40),ha);vec3 ro=tt==tz?pa*.8:tt==ty?(d.y>0.?vec3(.55):vec3(.20,.14,.10)):pa*.62;if(tt==tz)ro*=1.-.6*step(q3.y,1.+ha)*step(abs(q3.x-k.x*.5),.4+ha*.6);ro*=exp(-tt*.16);float rid=step(.62,h1(id+7.7));float store=rid*(smoothstep(k.x*.32,k.x*.3,f.x)+smoothstep(k.x*.7,k.x*.72,f.x));ro=mix(ro,vec3(.62,.58,.50),store*.75);float al=h1(id+17.3);gP=ro*(al<.22?.05:.3+1.1*al*al)*mix(vec3(1.),vec3(.62,.85,1.35),step(.93,al));c=ro*.20;gR=.05;gK=0.;}
     else if(m==11){float k=sin(u*13.)*net(2.4);c*=.72+.34*gros+.09*k;c=mix(c,vec3(.33,.19,.11),smoothstep(.66,.82,fb(q*.9+8.))*.5);gR=.5+.2*gros;gK=.45;gH=k*.035;}
     else if(m==12){float a=h1(floor(vP.xz*3.1)+floor(vP.y*3.3)*7.);c*=.62+.75*a;c=mix(c,c*vec3(1.35,1.15,.7),step(.8,a)*.6);gR=.72;}
     else if(m==13){float a=fb(q*1.3);c*=.6+.75*a;gR=.94;gH=a*.16+fin*.02;}
     else if(m==14){gR=.85;c*=.9+.2*nz(q*6.);}
     else if(m==16){c=vec3(.018,.022,.026);gR=.04;gK=0.;}
     else{float a=smoothstep(.30,.42,fb(vP.xz*2.1));c=mix(vec3(.10),c,a*.85);gR=.8;}
    }`;
function matieresReelles(S){
  const mat=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:1,metalness:0});
  mat.onBeforeCompile=s=>{s.uniforms.uVent=U.t;s.uniforms.uNuit=U.nuit;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uVent;attribute float lueur,mati;attribute vec3 membre;varying float vL;flat varying float vM;varying vec3 vP,vN;\nvoid plie(inout vec3 p,float py,float pz,float t){float c=cos(t),s=sin(t),y=p.y-py,z=p.z-pz;p.y=py+y*c-z*s;p.z=pz+y*s+z*c;}').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=lueur;vM=mati;vN=normal;\n#ifdef USE_INSTANCING\nif(mati>11.5&&mati<12.5){vec2 o=instanceMatrix[3].xz;float b=sin(uVent*1.1+o.x*.13+o.y*.09),h=max(0.,position.y-.5);transformed.x+=b*h*.012+sin(uVent*2.6+position.z*1.7+o.x)*.045;transformed.y+=sin(uVent*2.1+position.x*1.9+position.z*1.3+o.y)*.05;}\nif(dot(membre,membre)>0.){float f=dot(instanceMatrix[3].xz,normalize(instanceMatrix[2].xz))*4.33,s;if(abs(membre.x)+membre.y>0.){s=abs(membre.x)>0.?sign(membre.x):sign(position.x);plie(transformed,.47,.005,membre.y*max(0.,cos(f)*s*.75+.12)*1.05);plie(transformed,.88,0.,-sin(f)*s*.42*abs(membre.x));}if(membre.z!=0.){s=sign(membre.z);plie(transformed,1.34,-.015,sin(f)*s*.42*abs(membre.z));}}\n#endif\nvec4 pI=vec4(transformed,1.);\n#ifdef USE_INSTANCING\npI=instanceMatrix*pI;vN=mat3(instanceMatrix)*normal;\n#endif\nvP=(modelMatrix*pI).xyz;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    uniform float uNuit;varying float vL;flat varying float vM;varying vec3 vP,vN;${BRUIT}${RELIEF}float gR,gK,gH;vec3 gP=vec3(1.);
    float net(float f){return clamp(1.35-1.6*f*length(fwidth(vP)),0.,1.);}
    ${S.sculpt?PEINTE:REELLE}`)
    .replace('#include <color_fragment>','#include <color_fragment>\nmatiere(diffuseColor.rgb);')
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;').replace('#include <metalnessmap_fragment>','float metalnessFactor=gK;')
    .replace('#include <normal_fragment_maps>',(S.sculpt?'':'if(vM>11.5&&vM<12.5)normal=normalize(vNormal);\n')+'normal=creuse(-vViewPosition,normal,gH);')
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
      if(vL<-.01){totalEmissiveRadiance+=vec3(1.,.66,.34)*gP*uNuit*(-vL)*3.4;}else if(vL>.01)totalEmissiveRadiance+=mix(diffuseColor.rgb,vec3(1.,.72,.42),.45)*vL*(.04+uNuit*1.7);
      if(vM>11.5&&vM<12.5)totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.2,.5)*.09*(1.-uNuit*.9);`)};
  const base0=mat.onBeforeCompile;mat.onBeforeCompile=s=>{base0(s);s.uniforms.uT=U.t;s.uniforms.uNuages=U.nuages;s.fragmentShader=s.fragmentShader.replace('uniform float uNuit;','uniform float uNuit,uT,uNuages;').replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      {float cl=smoothstep(.44,.62,fb(vP.xz*.0085+vec2(uT*.006,uT*.0025)));reflectedLight.directDiffuse*=1.-.62*cl*uNuages;reflectedLight.directSpecular*=1.-.8*cl*uNuages;
      ${S.sculpt?`float ri=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),2.6);reflectedLight.indirectDiffuse*=vec3(1.0,.98,1.06);reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(.55,.68,1.)*ri*.55*max(0.,.35+vN.y*.65)*(1.-uNuit*.7);float lu=dot(reflectedLight.directDiffuse,vec3(.33))/max(.02,dot(diffuseColor.rgb,vec3(.33)));reflectedLight.directDiffuse*=mix(vec3(1.10,.90,.82),vec3(1.),smoothstep(.05,.75,lu));`:''}
      if(vM>9.5&&vM<10.5||vM>15.5&&vM<16.5){float fr=pow(1.-max(0.,dot(normal,normalize(vViewPosition))),3.);reflectedLight.indirectSpecular*=3.6+7.*fr;}}`)};
  const mer=new T.MeshStandardMaterial({color:0xffffff,roughness:.09,metalness:0});const M=S.mer.map(c=>new T.Color(c));
  mer.onBeforeCompile=s=>{s.uniforms.uT=U.t;s.uniforms.uNuit=U.nuit;M.forEach((c,i)=>s.uniforms['m'+i]={value:c});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
     varying vec3 vW;uniform float uT,uNuit;uniform vec3 m0,m1,m2;float gE;${RIVE}${BRUIT}${RELIEF}
     float vague(vec2 p){float px=length(fwidth(p));float h=0.;h+=.5*fb(p*vec2(.22,.42)+vec2(uT*.07,-uT*.16));h+=.22*fb(p*vec2(.8,1.3)+vec2(-uT*.22,-uT*.3))*clamp(1.4-px*2.,0.,1.);h+=.075*nz(p*3.6+vec2(uT*.7,-uT*.5))*clamp(1.3-px*5.,0.,1.);return h;}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
     {float d=vW.z-rive(vW.x),w=fb(vW.xz*.3+uT*.03);vec3 sab=vec3(.56,.47,.31);vec3 c=mix(m0,m1,smoothstep(.5,11.,d+w*4.));c=mix(c,m2,smoothstep(8.,40.,d+w*9.));c=mix(mix(sab,m0,.42),c,smoothstep(-.6,3.4,d));c*=.8+.4*w;
      float va=1.1*sin(uT*.42+vW.x*.045+w*2.);float br=fb(vW.xz*vec2(1.5,2.4)+vec2(0.,uT*.12)),f=smoothstep(1.5,.1,abs(d-.5-va+(br-.5)*1.6))*smoothstep(.36,.62,br+.12);float d2=d-4.6-va*1.7;f+=smoothstep(1.,.0,abs(d2+(br-.5)*1.4))*smoothstep(.46,.72,br)*.75;f+=smoothstep(.71,.8,br*fb(vW.xz*.6+uT*.05)*2.)*.35*smoothstep(26.,6.,d);
      ${S.sculpt?`f=smoothstep(.30,.42,f);{float o=fb(vW.xz*vec2(.16,.34)+vec2(uT*.03,-uT*.05));c=mix(c,c*vec3(.80,.90,.98),smoothstep(.40,.45,o)*.6);c=mix(c,c*1.22+vec3(.01,.03,.03),smoothstep(.60,.64,o)*.8);}`:''}
      f=clamp(f,0.,1.);gE=f;diffuseColor.rgb=mix(c,vec3(.93,.95,.94),f*.9);}`)
    // la nuit, les lampes du bord de mer s'étirent dans l'eau, et la lune y laisse des éclats
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
     if(uNuit>.02){float d=vW.z-rive(vW.x);vec2 D=normalize(vW.xz-cameraPosition.xz);if(d>.3&&d<60.&&D.y<-.2){float l=d/-D.y,X=vW.x+D.x*l,on=nz(vec2(X*1.7,l*2.1-uT*1.1));X+=(on-.5)*(.5+l*.05);float i=floor(X/4.3),r=h1(vec2(i,4.7)),c=(fract(X/4.3)-.5)*4.3-(r-.5)*2.;
      float tr=exp(-c*c/(.10+.012*l))*step(.42,r)*smoothstep(.3,2.5,d)*exp(-l/(4.+11.*fract(r*7.3))),o=smoothstep(.30,.62,on);vec3 k=r>.93?vec3(1.,.34,.24):r>.86?vec3(.40,.68,1.):vec3(1.,.68,.34);totalEmissiveRadiance+=k*tr*o*uNuit*uNuit*1.05;}
      float e=nz(vW.xz*vec2(1.1,2.6)+vec2(uT*.35,-uT*.5))*nz(vW.xz*vec2(2.3,4.7)-uT*.4);totalEmissiveRadiance+=vec3(.55,.70,1.)*smoothstep(.70,.90,e)*smoothstep(4.,18.,d)*uNuit*uNuit*.26;}`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.1,.8,gE);').replace('#include <normal_fragment_maps>','normal=creuse(-vViewPosition,normal,vague(vW.xz)*.85);')};
  return{mat,mer}}
// le ciel : visible sur les photos, et reflété partout
export const cielU={haut:{value:new T.Color()},bas:{value:new T.Color()},sol:{value:new T.Vector3(0,1,0)},cs:{value:new T.Color()},nuit:U.nuit,uT:U.t};
const cielMat=()=>new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:cielU,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform vec3 haut,bas,sol,cs;uniform float nuit,uT;${BRUIT}
 void main(){vec3 n=normalize(d);float y=max(n.y,0.);vec3 c=mix(bas,haut,pow(clamp(y*1.7,0.,1.),.62));float s=max(0.,dot(n,normalize(sol)));c+=cs*(pow(s,900.)*14.+pow(s,24.)*.28+pow(s,4.)*.10);vec2 p=n.xz/(y+.16)*1.15;float a=fb(p+uT*.006),b=fb(p*2.7+a*2.);float k=smoothstep(.50,.80,a*.72+b*.34)*smoothstep(.01,.2,y);vec3 nu=mix(cs*.42+bas*.45,vec3(dot(haut,vec3(.33)))*.9+bas*.35,smoothstep(.45,.8,b));c=mix(c,nu*mix(1.,.35,nuit),k*.82);
 if(n.y<0.)c=mix(bas*.7,vec3(.20,.19,.14)*(1.-.8*nuit),smoothstep(0.,-.12,n.y));if(nuit>.5&&y>.05){float el=asin(clamp(y,0.,1.))*62.,ce=cos((floor(el)+.5)/62.);vec2 e=vec2(atan(n.z,n.x)*62.*ce,el),g=floor(e),f=fract(e)-.5;float h=h1(g),r=h1(g+31.7);if(h>.955){f-=(vec2(h1(g+5.3),h1(g+9.1))-.5)*.6;c+=vec3(.86,.91,1.)*smoothstep(.05+.11*r*r,.0,length(f))*(.45+.65*r)*(.82+.18*sin(uT*(1.+3.*r)+r*40.))*(1.-k);}}gl_FragColor=vec4(c,1.);}`});
export const dome=()=>{const m=new T.Mesh(new T.SphereGeometry(600,40,24),cielMat());m.renderOrder=-10;m.frustumCulled=false;return m};
let pm,scE;export function reflet(R){pm??=new T.PMREMGenerator(R);if(!scE){scE=new T.Scene();const m=new T.Mesh(new T.SphereGeometry(50,40,24),cielMat());scE.add(m)}return pm.fromScene(scE,0,.1,100)}
