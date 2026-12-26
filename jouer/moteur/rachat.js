// Racheter un studio, face à face. Le patron annonce un prix, mais il tient à quelque chose de plus que l'argent, et ça se voit : il le regarde.
// On peut poser de l'argent, parler d'un objet du bureau, se taire, ou se lever. Le soir tombe pendant ce temps, et à la nuit c'est fini. Les règles, sans images.
import{racheter,prixStudio,aimer}from'./affaires.js';
const borne=(x,a,b)=>Math.max(a,Math.min(b,x)),pre=p=>p.nom.split(' ')[0];
export const X1={entree:.6,heures:6,depart:[.93,.99],secret:.17,rien:.04,refus:.03,silence:[.03,.02],lever:.05,presque:.93,non:.74,attente:9,tenir:6,film:1500,...globalThis.process?.env?.XREG?JSON.parse(process.env.XREG):{}};
export const PATRONS=['large','minerve'],SALLE={large:'palace',minerve:'lux'};
const rond=n=>Math.round(n/500)*500;
export const minimum=(E,id)=>rond(prixStudio(E,id)*X1.entree);
export const recoit=(E,id)=>{const S=E.studios[id];return!S||!PATRONS.includes(id)?'non':S.rdv>E.s?'attend':E.argent<minimum(E,id)?'argent':'ok'};
// celui ou celle qui compte le plus dans ce studio
export const vedetteDe=(E,id)=>Object.values(E.gens).filter(p=>p.studio===id&&p.metier==='acteur').sort((a,b)=>b.cel-a.cel)[0]||null;
export const OBJETS={large:['nom','film','bibelot','cinema','vedette'],minerve:['nom','bibelot','film','cinema','vedette']};
export const NOMS={large:{nom:'La tour en petit',film:'La vieille caméra',bibelot:'Le bateau',cinema:'La maquette du Palace',vedette:'Le cadre'},minerve:{nom:'L’enseigne en bois',film:'Le vieux projecteur',bibelot:'Le cactus',cinema:'La maquette du Lux',vedette:'Le cadre'}};
export function asseoir(E,id){const S=E.studios[id],prix=prixStudio(E,id),v=vedetteDe(E,id),L=['nom','film'];if(E.cines[SALLE[id]]===id)L.push('cinema');if(v)L.push('vedette');S.rdv=E.s+X1.attente;const[a,b]=X1.depart;
 return{id,prix,v:v?.id||null,secret:L[Math.floor(E.al()*L.length)],seuil:prix*(a+(b-a)*E.al()+(S.hostile>45?.02:0)),t:0,sil:0,promis:null,refuse:false,offre:0,vus:[],fini:null}}
export const reste=N=>Math.max(0,X1.heures-N.t);
// où il regarde : un coup d'œil pour rien, et un regard qui traîne
export function regards(E,N){if(N.trouve)return[];const A=OBJETS[N.id].filter(o=>o!==N.secret),x=A[Math.floor(E.al()*A.length)];return E.al()<.5?[[x,.55],[N.secret,1.7]]:[[N.secret,1.7],[x,.55]]}
const passe=(N,n=1)=>{N.t=Math.min(X1.heures,N.t+n)};
export function offrir(E,N,somme){somme=Math.min(somme,E.argent);N.offre=somme;const k=somme/N.seuil;if(k>=1){N.fini='signe';return'signe'}const r=k>=X1.presque?'presque':k>=X1.non?'non':'vexe',der=N.t>=X1.heures;if(der){N.fini='nuit';return'nuit'}passe(N,r==='vexe'?2:1);return r}
export function parler(N,o){if(N.vus.includes(o))return'deja';N.vus.push(o);if(o===N.secret){N.trouve=true;passe(N);return'touche'}passe(N,2);N.seuil+=N.prix*X1.rien;return'rien'}
export function promettreLui(N,oui){if(oui){N.promis=N.secret;N.seuil-=N.prix*X1.secret}else{N.refuse=true;N.seuil+=N.prix*X1.refus}}
// se taire : il remplit le vide, et il lâche un chiffre
export function seTaire(N){const k=X1.silence[N.sil++];passe(N);if(k){N.seuil-=N.prix*k;return rond(N.seuil*1.04)}return 0}
export function seLever(N){if(!N.leve&&N.offre>=N.seuil*.88&&N.t<X1.heures){N.leve=1;N.seuil-=N.prix*X1.lever;passe(N);return'rappelle'}N.fini='parti';return'parti'}
// ——— la signature, et ce qu'on a promis ———
export function signerRachat(E,N){const id=N.id,S=E.studios[id],pl=N.promis,v=N.v&&E.gens[N.v],c=SALLE[id],siens=Object.values(E.gens).filter(p=>p.studio===id);if(!racheter(E,id,N.offre))return false;
 if(pl==='nom'){(E.noms??={})[id]=1;E.prestige=Math.max(0,E.prestige-8);for(const p of siens)aimer(E,p.id,14)}
 if(pl==='film')(E.derniers??=[]).push({id,s:E.s+X1.tenir+Math.floor(E.al()*5)});
 if(pl==='vedette'&&v){v.studio=null;aimer(E,v.id,-35)}
 if(pl==='cinema')E.cines[c]=null;return true}
export function rater(E,N){const S=E.studios[N.id];if(!S)return;S.hostile=Math.min(100,S.hostile+(N.fini==='nuit'?6:10))}
export function semaineRachat(E,lettre){for(const d of E.derniers||[])if(d.s<=E.s&&!d.lu){d.lu=1;const l=lettre('dernier',d.id);if(l)E.file.push(l)}}
const QUI={large:['Victor',''],minerve:['Iris','e']};
export const lettreDernier=(E,V,id)=>{const[n]=QUI[id];return{sinon:1,...V(E,'Mon dernier film est fini',id,id==='large'?'Je l’ai tourné en trois semaines, avec des gens qui savaient leur texte. Il dure deux heures dix. Je n’enlèverai rien.':'C’est une histoire avec deux personnages et une fenêtre. J’en suis contente. Je crois que tu ne vas pas aimer la fin.',[{t:'On le sort',d:`${X1.film.toLocaleString('fr-FR')} $ de copies, et on verra bien`,prix:X1.film,f:()=>{E.argent-=X1.film;const k=E.al();if(k<.6){const g=rond(2500+E.al()*5500);E.argent+=g;E.prestige+=9;E.file.push({mot:`Le dernier film de ${n} a rempli les salles. Il rapporte ${g.toLocaleString('fr-FR')} $.`})}else{E.prestige+=2;E.file.push({mot:`Le dernier film de ${n} n’a pas attiré grand monde.`})}}},{sans:`Le dernier film de ${n} est resté dans sa boîte.`,t:'On le garde dans sa boîte',d:'Les gens du métier vont le savoir',f:()=>{E.prestige=Math.max(0,E.prestige-6)}}])}};
// ——— ce qui se dit ———
export const MOTS={large:{
 entre:'Assieds-toi. J’ai un dîner ce soir.',annonce:n=>`Grand Large, c’est ${n}. Tu peux recompter, ça ne changera pas.`,
 vexe:['C’est pour le bureau, ou pour la lampe ?','Range ça, quelqu’un pourrait entrer.','Tu me fais perdre mon temps.'],non:['Non.','Il en manque.','Pas à ce prix-là.'],presque:['Il pose la main sur les billets. Puis il la retire.','Il compte du bout des lèvres, et il s’arrête.'],
 silence:[n=>`Bon. Disons ${n}. Mais ne le répète pas.`,n=>`Tu ne dis rien, tu ne bouges pas. ${n}. Et je suis déjà trop gentil.`],muet:'Il se tait aussi. Il fait ça très bien.',
 rappel:'Attends. Reviens t’asseoir.',laisse:'Il te regarde partir, et il reprend son téléphone.',nuit:'Il fait nuit, il a mis son manteau. C’est ta dernière offre.',fin:'Il éteint la lampe. « Reviens quand tu auras de quoi. »',signe:'Il compte tout, deux fois. « Bon. C’est à toi. »',
 rien:{nom:'C’est la tour en petit. Le dernier étage s’enlève, regarde.',film:'Elle ne marche plus. On l’a mise là pour remplir le coin.',bibelot:'C’est un bateau. Il était déjà là quand je suis arrivé.',cinema:'Un cadeau de la mairie. Il manque une porte.',vedette:'Ça ? C’est la photo qui était dedans quand on a acheté le cadre.'},
 touche:{nom:'C’est mon père qui a trouvé le nom. Il avait le mal de mer. Je voudrais qu’il reste là-haut, sur la tour.',film:'C’est avec elle que j’ai tourné mon premier film. Il était raté. Je voudrais en faire un dernier avant de partir.',cinema:'J’ai vu mon premier film au Palace, debout au fond, sans billet. Je ne veux pas le vendre avec le reste.',vedette:v=>`${v} vendait des chaussures quand on s’est rencontrés. Si je m’en vais, ${v} vient avec moi.`},
 merci:'Il ne dit rien pendant un moment. « Merci. »',tant:'« Tant pis », dit-il. Il se redresse.'},
minerve:{
 entre:'Entre. Pousse le chat, s’il est sur la chaise.',annonce:n=>`Il paraît que tu veux Minerve. C’est ${n}, et je ne discute pas.`,
 vexe:['Tu as oublié le reste chez toi ?','Je vais faire comme si je n’avais rien vu.','Ça ne paie même pas les rideaux.'],non:['Non, pas à ce prix.','Il m’en faut plus.','Tu peux faire mieux.'],presque:['Elle pousse les billets, puis les ramène un peu vers elle.','Elle ouvre la bouche, et la referme.'],
 silence:[n=>`Tu fais exprès de ne rien dire ? Allez, ${n}.`,n=>`J’ai été maîtresse d’école, je connais ce truc. ${n}, et on arrête.`],muet:'Elle croise les mains et attend. Elle a eu des classes de quarante.',
 rappel:'Rassieds-toi, tu vas réveiller le chat.',laisse:'Elle ne lève pas la tête quand tu fermes la porte.',nuit:'Il fait nuit, elle a pris ses clés. C’est ta dernière offre.',fin:'Elle te raccompagne jusqu’à la porte. « Bonne nuit. »',signe:'Elle signe sans relire. « Occupe-toi bien d’eux. »',
 rien:{nom:'Une vieille enseigne. Il y a un trou dans le mur derrière.',film:'Il fait un bruit de tondeuse. Je ne m’en sers plus.',bibelot:'C’est un cactus. Je l’arrose le premier du mois.',cinema:'C’est le Lux. Mon neveu l’a construit, il avait neuf ans.',vedette:'C’est mon chat. Pas celui-ci, un autre.'},
 touche:{nom:'C’est la première enseigne, je l’ai peinte moi-même. Je voudrais que le nom reste sur la façade.',film:'C’est le projecteur de l’école où je travaillais. Je voudrais faire encore un film. Un seul.',cinema:'Le Lux passait des films que personne ne venait voir. Je ne veux pas qu’il parte avec le reste.',vedette:v=>`${v} dormait dans la loge, au début. Si je m’en vais, ${v} vient avec moi.`},
 merci:'Elle hoche la tête, lentement. « Merci. »',tant:'« Comme tu veux », dit-elle. Et elle range ses lunettes.'}};
export const PROMESSE={nom:id=>['Le nom reste',`Il restera sur ${id==='large'?'la tour':'la façade'}, et une partie de la ville croira que c’est toujours chez ${id==='large'?'lui':'elle'}`],film:()=>['Un dernier film, d’accord','Il faudra le sortir, et personne ne sait ce que ça donnera'],cinema:id=>[id==='large'?'Le Palace n’est pas dans le lot':'Le Lux n’est pas dans le lot','Tu devras l’acheter à part, si tu le veux'],vedette:(id,v)=>[`${v} s’en va`,'Et ne tournera pas avec toi de sitôt']};
