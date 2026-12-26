// L'argent. Les règles comptent en petites unités (un film modeste : 900) ; à l'écran, une unité vaut 50 dollars. Tout ce qui s'affiche passe par ici.
export const UNITE=50;
export const dol=n=>{const v=n*UNITE,r=Math.abs(v)<1000?10:Math.abs(v)<20000?50:100;return(Math.round(v/r)*r||0).toLocaleString('fr-FR').replace(/\s/g,'\u00a0')+'\u00a0$'};
// un repas au diner reste le prix d'un repas : 200 dollars pour la table
export const DINER=4;
