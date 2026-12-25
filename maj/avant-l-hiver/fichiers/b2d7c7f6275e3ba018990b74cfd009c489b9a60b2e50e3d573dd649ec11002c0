// Les planches : une petite scène peinte, qui bouge pendant que le pays se dessine et quand le temps passe.
// Tout avance par `transform` : le navigateur continue de les animer même quand le jeu, lui, est occupé.
import { IMAGES as I } from './vignettes.js';
// au second voyage, c'est quelqu'un d'autre qu'on y voit : ses images ne se chargent qu'à ce moment-là
let TR = {}; try { TR = JSON.parse(localStorage.getItem('avant-l-hiver-traces')) || {}; } catch { } const DEUX = TR.acte === 2, I2 = DEUX ? import('./vignettes2.js').then(m => m.IMAGES).catch(() => null) : null;
const css = `
#planche{--m:min(10.4vw,14.6vh);position:fixed;left:50%;top:50%;width:calc(var(--m)*7.4);height:calc(var(--m)*3.25);margin:calc(var(--m)*-1.5) 0 0 calc(var(--m)*-3.7);overflow:hidden;opacity:0;visibility:hidden;transition:opacity 1.1s,visibility 0s 1.1s;pointer-events:none;z-index:3;background:linear-gradient(#c3cbc4,#e6dcbf 72%);-webkit-mask:url(${I.cadre}) center/100% 100% no-repeat;mask:url(${I.cadre}) center/100% 100% no-repeat}
#planche.vue{opacity:1;visibility:visible;transition:opacity 1.1s}
#planche.vite{transition:none}
#planche.haut{margin-top:calc(var(--m)*-2.15)}
#planche i{position:absolute;display:block}
#planche .b{left:0;height:var(--h);width:calc(var(--h)*var(--r)*2);background:0 0/calc(var(--h)*var(--r)) 100% repeat-x;animation:defile var(--d) linear infinite;will-change:transform}
#planche .monts{--h:calc(var(--m)*1.75);--r:4.876;--d:150s;bottom:calc(var(--m)*.5);background-image:url(${I.monts})}
#planche .sapins{--h:calc(var(--m)*2.5);--r:3.939;--d:26s;bottom:calc(var(--m)*.42);background-image:url(${I.sapins});opacity:.62}
/* le lieu où l'on va : peint une fois pour chacun, il glisse lentement derrière eux */
#planche .decor{left:0;bottom:calc(var(--m)*.1);width:118%;height:calc(var(--m)*3.84);background:center/100% 100% no-repeat;opacity:0;transition:opacity .9s;animation:glisse 26s ease-in-out infinite alternate;will-change:transform}
#planche[data-lieu] .decor{opacity:.66}#planche[data-lieu] .monts,#planche[data-lieu] .sapins{opacity:0;transition:opacity .9s}#planche.vite .decor{transition-duration:.35s}
#planche .chemin{--h:calc(var(--m)*.76);--r:10.78;--d:6.83s;bottom:0;background-image:url(${I.chemin})}
#planche .p{overflow:hidden;height:var(--h);width:var(--l)}
#planche .p i{left:0;top:0;height:100%;width:calc(var(--l)*var(--n));background:0 0/100% 100% no-repeat;animation:film var(--d) steps(var(--n)) infinite;will-change:transform}
#planche .marcheur{--h:calc(var(--m)*2.1);--l:calc(var(--m)*1.72);--n:20;--d:.9867s;left:calc(var(--m)*2.35);bottom:calc(var(--m)*.40)}#planche .marcheur i{background-image:url(${I.marcheur})}
#planche .chien{--h:calc(var(--m)*1.06);--l:calc(var(--m)*1.2);--n:12;--d:.4625s;left:calc(var(--m)*4.25);bottom:calc(var(--m)*.36)}#planche .chien i{background-image:url(${I.chien})}
#planche .feu{--h:calc(var(--m)*1.94);--l:calc(var(--m)*3.3);--n:6;--d:.72s;left:calc(var(--m)*2.05);bottom:calc(var(--m)*.22)}#planche .feu i{background-image:url(${I.feu})}
#planche .fixe{background:center bottom/contain no-repeat;animation:souffle 5s ease-in-out infinite alternate;transform-origin:50% 100%}
#planche .sapin{width:calc(var(--m)*3.0);height:calc(var(--m)*3.05);left:calc(var(--m)*2.2);bottom:calc(var(--m)*.16);background-image:url(${I.sapin})}
#planche .dort{width:calc(var(--m)*3.1);height:calc(var(--m)*1.94);left:calc(var(--m)*2.15);bottom:calc(var(--m)*.18);background-image:url(${I.dort})}
#planche .bois{width:calc(var(--m)*6.7);height:calc(var(--m)*2.81);left:calc(var(--m)*.35);bottom:calc(var(--m)*.14);background-image:url(${I.bois})}
#planche .teinte{inset:0;background:var(--t,transparent);mix-blend-mode:multiply}
#planche .lueur{left:calc(var(--m)*2.6);bottom:calc(var(--m)*-1.1);width:calc(var(--m)*4.6);height:calc(var(--m)*3.6);background:radial-gradient(closest-side,rgba(255,176,84,.55),rgba(255,150,60,.16) 55%,transparent);animation:lueur 1.7s ease-in-out infinite alternate}
#planche .brume{inset:-10% -60%;background:radial-gradient(38% 40% at 30% 62%,rgba(232,230,218,.92),transparent),radial-gradient(34% 34% at 68% 48%,rgba(232,230,218,.85),transparent),radial-gradient(50% 30% at 50% 88%,rgba(232,230,218,.8),transparent);animation:brume 19s ease-in-out infinite alternate}
#planche .neige{left:-30%;top:calc(var(--m)*-3.6);width:160%;height:calc(var(--m)*10.8);background:url(${I.neige}) 0 0/calc(var(--m)*1.8) calc(var(--m)*1.8);animation:neige 7.5s linear infinite;will-change:transform}
#planche .neige.b2{opacity:.6;background-size:calc(var(--m)*.9) calc(var(--m)*.9);animation-duration:14s}
#planche [data-si]{display:none}
#planche[data-scene~=marche] [data-si~=marche],#planche[data-scene~=voyageur] [data-si~=voyageur],#planche[data-scene~=seul] [data-si~=seul],#planche[data-scene~=feu] [data-si~=feu],#planche[data-scene~=sapin] [data-si~=sapin],#planche[data-scene~=dort] [data-si~=dort],#planche[data-scene~=bois] [data-si~=bois],#planche[data-scene~=brume] [data-si~=brume],#planche[data-scene~=neige] [data-si~=neige]{display:block}
#planche:not([data-scene~=marche]):not([data-scene~=voyageur]):not([data-scene~=seul]) .b{animation-play-state:paused}
/* chaque voyageur a ses couleurs, comme dans le jeu (TENUES, histoire.js) */
#planche[data-deux] .marcheur,#planche[data-deux] .fixe,#planche[data-deux] .feu{visibility:hidden}#planche[data-tenue="1"] .marcheur{filter:sepia(.75) hue-rotate(-18deg) saturate(1.25) brightness(.94)}#planche[data-tenue="2"] .marcheur{filter:hue-rotate(48deg) saturate(.8)}#planche[data-tenue="3"] .marcheur{filter:sepia(.6) hue-rotate(14deg) saturate(1.1)}
#planche[data-scene~=nuit]{--t:#59617f;background:linear-gradient(#5d6880,#a69c98 78%)}
#planche[data-scene~=froid]{--t:#c9d6df;background:linear-gradient(#aebcc4,#dfddd0 74%)}
#planche[data-scene~=gris]{--t:#cfd2cc}
@keyframes glisse{to{transform:translate3d(-15%,0,0)}}@keyframes defile{to{transform:translate3d(-50%,0,0)}}@keyframes film{to{transform:translate3d(-100%,0,0)}}@keyframes souffle{to{transform:scale(1.004,1.012)}}@keyframes lueur{from{opacity:.72}to{opacity:1;transform:scale(1.04)}}@keyframes brume{from{transform:translate3d(-7%,0,0)}to{transform:translate3d(9%,1%,0)}}@keyframes neige{to{transform:translate3d(calc(var(--m)*-1.8),calc(var(--m)*3.6),0)}}
@media(prefers-reduced-motion:reduce){#planche .b,#planche .neige,#planche .brume,#planche .decor,#planche .fixe{animation-play-state:paused}}
#titre.charge{background:#1b1615;justify-content:flex-end;padding-bottom:7vh;box-sizing:border-box}#titre.charge h1{font-size:clamp(34px,5vw,68px)}#titre.charge .t{display:none}`;
const st = document.createElement('style'); st.textContent = css; document.head.append(st);
const D = document.createElement('div'); D.id = 'planche'; if (DEUX) { D.dataset.deux = 'attend'; I2.then(L => { if (L) { const q = document.createElement('style'); q.textContent = `${['marcheur', 'feu'].map(k => `#planche .${k} i{background-image:url(${L[k + 2]})}`).join('')}${['sapin', 'dort', 'bois'].map(k => `#planche .${k}{background-image:url(${L[k + 2]})}`).join('')}`; document.head.append(q); } delete D.dataset.deux; }); } D.setAttribute('aria-hidden', 'true'); D.innerHTML = '<i class="b monts"></i><i class="b sapins"></i><i class="decor"></i><i class="brume" data-si="brume"></i><i class="b chemin"></i><i class="fixe sapin" data-si="sapin"></i><i class="p marcheur" data-si="marche voyageur"><i></i></i><i class="p chien" data-si="marche seul"><i></i></i><i class="fixe dort" data-si="dort"></i><i class="fixe bois" data-si="bois"></i><i class="neige b2" data-si="neige"></i><i class="neige" data-si="neige"></i><i class="teinte"></i><i class="p feu" data-si="feu"><i></i></i><i class="lueur" data-si="feu"></i>'; document.body.append(D);
// les décors, un par lieu ; `apprete` en charge un d'avance
const DEC = {}, LIEUX = ['gorge', 'riviere', 'eboulis', 'chablis', 'glace', 'grand']; export const apprete = l => LIEUX.includes(l) ? DEC[l] ||= import(`./decor-${l}.js`).then(async m => { const i = new Image(); i.src = m.default; await i.decode().catch(() => 0); return m.default; }).catch(() => null) : null;
const lieu = l => { D.dataset.voulu = l; const p = apprete(l); if (!p) return delete D.dataset.lieu; p.then(u => { if (!u || D.dataset.voulu !== l) return; D.querySelector('.decor').style.backgroundImage = `url(${u})`; D.dataset.lieu = l; }); };
// `scene` : ce qu'on y voit, puis le temps qu'il fait, et le lieu. Exemple : 'marche neige froid a-riviere'
let fin = 0; export const planche = (scene, { vite, haut } = {}) => { lieu(/\ba-(\w+)/.exec(scene)?.[1] || ''); clearTimeout(fin); D.classList.toggle('vite', !!vite); D.classList.toggle('haut', !!haut); D.dataset.scene = scene; D.classList.add('vue'); }, cache = () => { clearTimeout(fin); D.classList.remove('vite', 'vue'); fin = setTimeout(() => { delete D.dataset.scene; }, 1300); };
export const pretes = Promise.race([Promise.all(['cadre', 'monts', 'sapins', 'chemin', 'marcheur', 'chien'].map(async k => { const i = new Image(); i.src = DEUX && k === 'marcheur' ? (await I2)?.marcheur2 || I[k] : I[k]; return i.decode().catch(() => 0); })), new Promise(r => setTimeout(r, 1500))]);
// au démarrage : ils marchent, pendant que le pays se dessine
if (!DEUX) D.dataset.tenue = ((TR.passes || 0) + (TR.tombes || 0)) % 4;
{ const t = document.querySelector('#titre'); let q = '', deux = false; try { q = localStorage.getItem('avant-l-hiver-ciel') || ''; deux = JSON.parse(localStorage.getItem('avant-l-hiver'))?.rang > 0; } catch { } if (t) { t.classList.add('charge'); // tant qu'il n'a pas rencontré le chien, il marche seul
  planche((deux ? 'marche ' : 'voyageur ') + (/suite/.test(location.search) ? q : deux ? /\ba-\w+/.exec(q)?.[0] || '' : ''), { vite: 1, haut: 1 }); } }
