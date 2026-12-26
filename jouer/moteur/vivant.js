// Les portraits qui vivent : ils respirent, clignent des yeux, regardent ailleurs, penchent ou tournent la tête quand ils s'adressent à toi. Ils ne « parlent » pas : la bouche ne bouge que pour une surprise, ou quand ils jouent une scène.
// Les expressions viennent de l'atelier (dev/vivants.html → gens/vif/) : une bande pour les yeux, une pour la bouche, et le relief, qui permet de tourner un peu la tête.
// Un seul petit moteur graphique pour tout le monde. S'il manque quoi que ce soit, on garde la photo, qui est dessous.
const VS=`#version 300 es
in vec2 p;out vec2 v;uniform vec4 cad;void main(){v=cad.xy+(p*vec2(.5,-.5)+.5)*cad.zw;gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D ph,pl,re;uniform vec4 zy,zb;uniform vec2 tp;uniform vec3 iy,ib;uniform vec4 tete;uniform float souf;
// une bande de la planche, fondue sur ses bords
vec4 bande(vec4 c,vec2 u,vec4 z,float y0,vec3 i,float sans){vec2 q=u*vec2(480.,640.)-z.xy;vec2 b=min(q,z.zw-q);float k=smoothstep(.5,5.5,min(b.x,b.y));if(k<=0.)return c;
 vec2 a=(vec2(q.x,q.y+y0));vec4 A=i.x<sans?c:texture(pl,(a+vec2((i.x-sans)*z.z,0.))/tp),B=i.y<sans?c:texture(pl,(a+vec2((i.y-sans)*z.z,0.))/tp);return mix(c,mix(A,B,i.z),k);}
void main(){vec3 d=texture(re,v,1.2).rgb,m=texture(re,v,3.4).rgb;float g=m.g*m.b,pr=(mix(d.r,m.r,.35)-.52)*m.b;
 vec2 c=vec2(.5,.67),r=(v-c)*vec2(.75,1.),u=v;
 u-=vec2(tete.x,tete.y)*pr*g;                                    // tourner, hocher
 u-=vec2(-r.y/.75,r.x)*tete.z*g;                                 // pencher
 u.y+=souf*m.b*(1.-.35*g);u.y-=tete.w*g;                          // respirer, avancer
 u=clamp(u,.001,.999);vec4 k=texture(ph,u);k=bande(k,u,zy,0.,iy,1.);k=bande(k,u,zb,zy.w,ib,0.);o=vec4(k.rgb,1.);}`;
export function creerVivants(sobre=matchMedia('(prefers-reduced-motion:reduce)').matches){
 let gl,P,zones=null,mort=sobre;const L={},cv=document.createElement('canvas'),textes={},acteurs={},scene=new Set(),W=720,H=900;
 try{if(!mort){cv.width=W;cv.height=H;gl=cv.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!gl)mort=true}}catch{mort=true}
 if(!mort){const S=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.warn('visages',gl.getShaderInfoLog(o));return o};P=gl.createProgram();gl.attachShader(P,S(gl.VERTEX_SHADER,VS));gl.attachShader(P,S(gl.FRAGMENT_SHADER,FS));gl.bindAttribLocation(P,0,'p');gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))mort=true;else{gl.useProgram(P);for(const n of['cad','ph','pl','re','zy','zb','tp','iy','ib','tete','souf'])L[n]=gl.getUniformLocation(P,n);gl.uniform1i(L.ph,0);gl.uniform1i(L.pl,1);gl.uniform1i(L.re,2);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)}
  cv.addEventListener('webglcontextlost',()=>{mort=true;for(const s of scene)s.c.remove();scene.clear()});
  fetch('gens/vif/zones.json').then(r=>r.ok?r.json():null).then(z=>{zones=z}).catch(()=>{})}
 // une image sur la carte graphique, chargée à la demande ; on en garde une trentaine
 function texte(url,mip){let t=textes[url];if(!t){t=textes[url]={t:null,ok:false,vu:0};const i=new Image();i.onload=()=>{if(mort)return;t.t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t.t);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,i);for(const k of[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);if(mip)gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);t.ok=true};i.src=url;
   const V=Object.entries(textes);if(V.length>36){V.sort((a,b)=>a[1].vu-b[1].vu).slice(0,8).forEach(([u,o])=>{if(o.ok&&performance.now()-o.vu>4000){gl.deleteTexture(o.t);delete textes[u]}})}}t.vu=performance.now();return t}
 const al=(a,b)=>a+Math.random()*(b-a);
 // ——— ce que fait un personnage : il garde son attitude même quand son image est refaite ———
 function acteur(id){return acteurs[id]??={id,hu:'n',x:0,y:0,z:0,w:0,vx:0,vy:0,vz:0,vw:0,bx:0,by:0,bz:0,bw:0,ph:al(0,9),oeil:[0,0,1],bou:[0,0,1],cl:al(.6,2.5),clT:-1,reg:0,regT:al(2,5),sour:0,dit:0,mv:0,joue:0,syl:0,geste:0,gT:0}}
 const poser=(p,k,v)=>{const a=p[k];if(a[1]!==v){a[0]=a[2]>.5?a[1]:a[0];a[1]=v;a[2]=0}};
 function vivre(p,dt,t){const f=p.hu==='f',c=p.hu==='c';
  // les yeux : cligner (souvent quand le regard change), regarder ailleurs, lever les sourcils
  p.cl-=dt;if(p.cl<0&&p.clT<0){p.clT=0;p.cl=Math.random()<.16?.32:al(f?2.8:1.9,f?6.5:5)}
  if((p.regT-=dt)<0){if(p.reg||p.dit>0&&Math.random()<.5){p.reg=0;p.regT=al(2.4,6)}else{p.reg=Math.random()<.5?4:5;p.regT=al(.5,1.5)}if(Math.random()<.45&&p.clT<0)p.clT=0;p.bx=(p.reg===4?-1:p.reg===5?1:0)*al(.5,1)+al(-.25,.25);p.by=al(-.5,.5);p.bz=al(-1,1)*(c?1:.6)}
  p.sour-=dt;let y=p.reg||(p.sour>0?3:0);if(p.clT>=0){p.clT+=dt;y=p.clT<.045?1:p.clT<.125?2:p.clT<.17?1:y;if(p.clT>.17)p.clT=-1}poser(p,'oeil',y);p.oeil[2]=Math.min(1,p.oeil[2]+dt/(y===1||y===2?.028:.07));
  // quand il s'adresse à toi : une suite de petits mouvements, jamais deux fois le même de suite, puis il écoute
  let hx=p.bx,hy=p.by,hz=p.bz,hw=0;if(p.dit>0){p.dit-=dt;p.reg=0;p.regT=Math.max(p.regT,.6);if((p.mv-=dt)<0){const M=['penche','tourne','hoche','avance','sourcils','penche','hoche'].filter(m=>m!==p.mq);p.mq=M[Math.random()*M.length|0];p.mv=al(.9,1.9);const s=Math.random()<.5?-1:1;if(p.mq==='penche'){p.bz=s*al(1.6,2.6);p.bx=-s*al(.2,.7)}else if(p.mq==='tourne'){p.bx=s*al(1.1,1.9);p.bz=s*al(.2,.8)}else if(p.mq==='hoche'){p.geste='oui';p.gT=.12}else if(p.mq==='avance'){p.bw=al(.8,1.5);p.by=al(.2,.7)}else{p.sour=al(.6,1.2);p.by=-al(.4,.9)}if(p.mq!=='avance')p.bw=0;if(Math.random()<.4&&p.clT<0)p.clT=0}hw=p.bw;if(p.dit<=0){p.bw=0;p.regT=al(1.5,3)}}
  // la bouche : pendant une prise seulement (ils jouent), ou entrouverte de surprise
  if(p.joue>0){p.joue-=dt;if((p.syl-=dt)<0){const r=Math.random();poser(p,'bou',p.bou[1]&&r<.45?0:r>.7?2:1);p.syl=al(.08,.17);if(Math.random()<.3){p.vy+=al(6,12);p.vx+=al(-9,9);p.vz+=al(-7,7)}if(Math.random()<.15)p.sour=al(.3,.7)}}else poser(p,'bou',p.geste==='oh'&&p.gT<.55?1:0);p.bou[2]=Math.min(1,p.bou[2]+dt/.05);
  // un geste demandé par le jeu : oui, non, surprise
  if(p.geste){p.gT+=dt;const g=p.gT;if(p.geste==='oui')hy+=Math.sin(g*13)*2.6*Math.max(0,1-g/.95);else if(p.geste==='non')hx+=Math.sin(g*12)*2.4*Math.max(0,1-g/1.1);else if(p.geste==='oh'){hy-=1.5*Math.max(0,1-g/.9);hw=1.2*Math.max(0,1-g/.9)}if(g>1.1)p.geste=0}
  hx+=Math.sin(t*.53+p.ph)*.35;hy+=Math.sin(t*.41+p.ph*2)*.3;hz+=Math.sin(t*.37+p.ph*3)*.35;
  for(const[k,h]of[['x',hx],['y',hy],['z',hz],['w',hw]]){p['v'+k]+=((h-p[k])*58-p['v'+k]*11)*dt;p[k]+=p['v'+k]*dt}}
 // ——— sur la page : un portrait <span class="port" data-vif="ines-n"> reçoit une toile par-dessus sa photo ———
 function monter(el,parle){if(mort||!zones||el._viv)return el._viv;const[id,hu]=el.dataset.vif.split('-');if(!zones[id]||el.closest('.vitre,.ph:not(.deux)'))return null;const cs=getComputedStyle(el);if(cs.position==='static')el.style.position='relative';el.style.overflow='hidden';const c=document.createElement('canvas');c.setAttribute('aria-hidden','true');c.style.cssText='position:absolute;inset:0;width:100%;height:100%;opacity:0';el.append(c);const p=acteur(id);if(p.hu!==hu){p.hu=hu;p.sour=.8}
  const s=el._viv={el,c,x:c.getContext('2d'),p,id,hu,w:0};scene.add(s);if(parle){p.dit=Math.max(p.dit,parle);p.mv=al(.2,.6);p.sour=.7}return s}
 function cadrer(s){const w=s.el.clientWidth,h=s.el.clientHeight;if(!w||!h)return false;if(w!==s.w||h!==s.h){s.w=w;s.h=h;const k=Math.min(2,devicePixelRatio||1,W/w,H/h);s.c.width=Math.round(w*k);s.c.height=Math.round(h*k);const cs=getComputedStyle(s.el),bs=cs.backgroundSize,[px,py]=cs.backgroundPosition.split(' ').map(parseFloat),l=bs==='cover'?Math.max(w,h*.75):parseFloat(bs)/100*w,e=l*4/3;s.cad=[-(w-l)*(px||0)/100/l,-(h-e)*(py||0)/100/e,w/l,h/e]}return true}
 let der=0,tour=0;
 return{get pret(){return!mort&&!!zones},get mort(){return mort},scene,acteurs,
  // à appeler après avoir écrit du HTML : ceux qui ont data-parle (en secondes) s'adressent à toi, les autres écoutent
  regarder(racine){if(mort||!zones)return;for(const el of racine.querySelectorAll('.port[data-vie]'))monter(el,+el.dataset.parle||0)},
  // ceux qu'on survole se réveillent
  reveiller(el){if(el?._viv||!el?.dataset?.vif)return;const s=monter(el,0);if(s){s.tenu=1;s.p.sour=.5;s.p.reg=0;s.p.regT=al(1,2)}},endormir(el){const s=el?._viv;if(s?.tenu){s.c.remove();scene.delete(s);el._viv=null}},
  jouer(racine,duree){for(const s of scene)if(racine.contains(s.el)){s.p.joue=duree*al(.85,1);s.p.syl=al(0,.2)}},
  geste(id,g){const p=acteur(id);p.geste=g;p.gT=0},
  image(ms){if(mort||!scene.size){der=ms;return}tour++;if(scene.size>5&&tour%2)return;const dt=Math.min(.05,(ms-der)/1000||.016),t=ms/1000,faits=new Set();der=ms;
   for(const s of scene){if(!s.el.isConnected){scene.delete(s);s.el._viv=null;continue}const p=s.p,ph=texte(`gens/${s.id}-${s.hu}.jpg`),pl=texte(`gens/vif/${s.id}-${s.hu}.webp`),re=texte(`gens/vif/${s.id}.png`,true);if(!ph.ok||!pl.ok||!re.ok||!cadrer(s))continue;if(!faits.has(p)){faits.add(p);vivre(p,dt,t)}
    const w=s.c.width,h=s.c.height,z=zones[s.id][s.hu];gl.viewport(0,0,w,h);[ph,pl,re].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x.t)});gl.uniform4fv(L.cad,s.cad);gl.uniform4fv(L.zy,z.y);gl.uniform4fv(L.zb,z.b);gl.uniform2f(L.tp,z.l,z.h);gl.uniform3fv(L.iy,p.oeil);gl.uniform3fv(L.ib,p.bou);
    gl.uniform4f(L.tete,p.x*.036,p.y*.031,p.z*.0195,p.w*.009);gl.uniform1f(L.souf,Math.sin(t*(p.hu==='f'?1.9:1.45)+p.ph)*.0016);gl.drawArrays(gl.TRIANGLES,0,3);s.x.drawImage(cv,0,H-h,w,h,0,0,w,h);if(!s.vu){s.vu=1;s.c.style.opacity=1}}
   gl.activeTexture(gl.TEXTURE0)}}}
