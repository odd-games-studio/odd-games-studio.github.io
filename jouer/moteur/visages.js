// Portraits de la bande : têtes sculptées et peintes pour le jeu dans l'atelier (dev/atelier.js, dev/gens.js), trois humeurs chacune.
const QUI=['sacha','paul','nora','gus','ines','oscar','mila','tom','lise','marcel','anna','dany','rose','karl','hugo','jeanne','victor','iris','solange','perrin','vera','max','celeste','augustin','leo','dolores','basile','zoe','ernest','lila','jules','colette','samir','agathe','theo','wilma','orson','remi','yuki'],prets=[];
export const humeur=p=>(p.loy??0)>=30?'c':(p.loy??0)<=-20?'f':'n';
export const vif=(p,h=humeur(p))=>QUI.includes(p.id)?`${p.id}-${h}`:'';
export const portrait=(p,h=humeur(p))=>`gens/${QUI.includes(p.id)?p.id:'tom'}-${h}.jpg`;
// chargées d'avance, pour que les fiches s'ouvrent sans attendre
export const charger=()=>{for(const h of['n','c','f'])for(const q of QUI){const i=new Image();i.decoding='async';i.src=`gens/${q}-${h}.jpg`;prets.push(i)}};
