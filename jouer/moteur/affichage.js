// L'affiche d'un film : trois façons de le vendre, une seule sur les murs. Les règles, sans images (le dessin est dans affiche.js).
import{aimer}from'./affaires.js';
export const AF={scene:[-.05,.02,.07,.13,.2],tete:.0015,dessin:[1,3,5],...globalThis.process?.env?.AFREG?JSON.parse(process.env.AFREG):{}};
const pre=p=>p.nom.split(' ')[0];
export const tetesDe=(E,f)=>f.acteurs.map(i=>E.gens[i]).sort((a,b)=>b.cel-a.cel);
const vScene=f=>f.scene?.prises?.at(-1)?.v||3;
export const effet=(E,f,k)=>k==='scene'?{elan:AF.scene[vScene(f)-1]}:k==='tetes'?{elan:Math.min(.24,tetesDe(E,f)[0].cel*AF.tete+(tetesDe(E,f)[1]?.cel||0)*AF.tete*.35)}:{prestige:AF.dessin[f.q>=6.6?2:f.q>=5?1:0]};
export const modeles=(E,f)=>{const v=vScene(f),[a,b]=tetesDe(E,f),c=a.cel;return[
 {k:'scene',t:'La scène',d:['La scène est ratée, et ça se voit','Ça ne donne pas très envie','Ça donne un peu envie','Ça donne envie de voir le film','On ne peut pas passer devant sans s’arrêter'][v-1]},
 {k:'tetes',t:b?'Les visages':'Le visage',d:c<12?'Personne ne connaît ces têtes-là. Mais ils vont être fiers':c<34?`Quelques personnes reconnaîtront ${pre(a)}`:c<60?`Des gens viendront pour ${pre(a)}`:`Tout le monde viendra pour ${pre(a)}`},
 {k:'dessin',t:'Le dessin',d:f.q>=6.6?'Le métier va en parler pendant des mois':f.q>=5?'Le métier va aimer. Les autres, on verra':'C’est joli. C’est déjà ça'}]};
export function choisirAffiche(E,f,k){if(f.aff)return false;f.aff=k;const x=effet(E,f,k);if(x.elan)f.elan=(f.elan||0)+x.elan;if(x.prestige)E.prestige+=x.prestige;if(k==='tetes')for(const i of f.acteurs)aimer(E,i,4);return true}
export const affichePourEux=(E,f)=>choisirAffiche(E,f,['scene','tetes','dessin'].map(k=>[k,(effet(E,f,k).elan||0)+(effet(E,f,k).prestige||0)*.016]).sort((a,b)=>b[1]-a[1])[0][0]);
