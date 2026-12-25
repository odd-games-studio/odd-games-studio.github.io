// Tout ce qui est dessiné à la main dans l'interface : titre, pavillons, silhouettes, papiers, croquis. Aucun fichier d'image.
import { PAGES, PISTES, DEMANDES } from './histoire.js';
import { cadre, enClair } from './feuilles.js';
// « Mène-le » ne se coupe pas en fin de ligne
export const nb = x => x.replace(/[\wÀ-ÿ']+-(?:le|la|les|moi|toi|lui|nous|dessus|mâts)\b/g, m => `<span class="nb">${m}</span>`);
const svg = (w, h, x, c = '') => `<svg class="${c}" viewBox="0 0 ${w} ${h}" aria-hidden="true">${x}</svg>`;

// ---- le titre : le A de PHARE est le phare
export const TITRE = (() => {
  const st = (x, y, h, w = 25) => `M${x} ${y}h${w}v${h}h${-w}z`, em = (x, y, w) => `M${x} ${y}h${w}v5h${-w}z`, Y = 78, H = 132, B = Y + H - 5;
  const barre = x => st(x + 9, Y, H) + em(x, Y, 43) + em(x, B, 43), boucle = x => `M${x + 34} ${Y}h26a35 36 0 0 1 0 73h-26v-5h24a18 31.500 0 0 0 0-63h-24z`;
  // chaque morceau de lettre est son propre tracé, pour que les recouvrements ne creusent pas de trous
  const col = d => d.split(/(?=M)/).map(p => `<path d="${p}"/>`).join('');
  const bras = (x, y, w, sens) => `M${x} ${y}h${w}v5h${-w}zM${x + w - 24} ${y + (sens > 0 ? 5 : 0)}h24v${sens * 27}h-4q-3 ${-sens * 20} -20 ${-sens * 27}z`;
  const E = x => st(x + 9, Y, H) + bras(x, Y, 98, 1) + `M${x + 30} ${Y + 61}h34v5h-34zM${x + 58} ${Y + 48}h5v31h-5q-2 -14 -14 -14v-3q12 0 14 -14z` + bras(x, B, 98, -1), L_ = x => em(x, Y, 43) + st(x + 9, Y, H) + bras(x, B, 88, -1);
  const tour = [0, 1, 2, 3, 4].map(i => { const a = i / 5, b = (i + 1) / 5, l = t => 12 + 17 * t; return `<path d="M${318 - l(a)} ${Y + 8 + a * 119}h${2 * l(a)}L${318 + l(b)} ${Y + 8 + b * 119}h${-2 * l(b)}z" fill="${i % 2 ? 'currentColor' : 'var(--brique)'}"/>`; }).join('');
  return svg(640, 226, `<defs><linearGradient id="fg"><stop offset="0" stop-color="#ffe2a0" stop-opacity="0"/><stop offset="1" stop-color="#ffe2a0" stop-opacity=".85"/></linearGradient><linearGradient id="fd"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".85"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></linearGradient></defs>
  <g class="faisceau"><path d="M312 50L-60 8v78z" fill="url(#fg)"/><path d="M324 50L700 8v78z" fill="url(#fd)"/></g>
  <g fill="currentColor">${col(barre(40) + boucle(40) + st(153, Y, H) + em(144, Y, 43) + em(144, B, 43) + st(222, Y, H) + em(213, Y, 43) + em(213, B, 43) + `M170 ${Y + 62}h58v5h-58z` + barre(374) + boucle(374) + `M420 ${Y + 71}h29l31 57h11v4h-39z` + E(500))}<g transform="translate(26 -2) scale(.36)">${col(L_(40) + E(142))}</g></g>
  ${tour}<path d="M286 ${B}h64v5h-64zM301 ${Y + 2}h34v5h-34zM309 ${Y - 6}h2v8h-2zM325 ${Y - 6}h2v8h-2z" fill="currentColor"/><path d="M308 43h20v35h-20z" fill="#ffe7ad"/><path d="M304 43q14 -20 28 0zM317 24h2v10h-2z" fill="var(--brique)"/>`, 'titrage');
})();

// ---- les pavillons : un par monde, reconnaissables sans la couleur
const P = { port: ['#e6b34e', '<path d="M12 1h7v14h-7z" fill="#f3ead2"/>'], marine: ['#3f6da3', '<path d="M0 6.500h30v3H0zM9 1h3v14H9z" fill="#f3ead2"/>'], contrebande: ['#66558c', '<circle cx="11" cy="8" r="4.200" fill="#f3ead2"/><circle cx="13" cy="7" r="3.700" fill="#66558c"/>'], naufrage: ['#b4502f', '<path d="M1 1l19 14h-5L1 5z" fill="#f3ead2"/>'], phare: ['#f3ead2', '<path d="M8 1h6v14H8z" fill="#b4502f"/>'], bien: ['#6f9460', ''], mal: ['#2b2f38', '<path d="M8 5l6 6M14 5l-6 6" stroke="#f3ead2" stroke-width="1.800"/>'], rien: ['#8d8b80', ''] };
let npv = 0; export const pavillon = k => { const [c, x] = P[k] || P.rien, id = 'pv' + npv++; return svg(30, 16, `<clipPath id="${id}"><path d="M0 1h29l-6 7 6 7H0z"/></clipPath><g clip-path="url(#${id})"><path d="M0 0h30v16H0z" fill="${c}"/>${x}</g><path d="M0 1h29l-6 7 6 7H0z" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width=".9"/>`, 'pav'); };

// ---- les silhouettes des bateaux
const mat = (x, h, w) => `M${x} ${20 - h}h1v${h}h-1zM${x + 2} ${21 - h}q${w} ${h * .45} ${w - 1} ${h - 4}h-${w - 1}z`;
const S = { caboteur: [26, `M2 19h22q-2 6 -5 6H6q-3 0 -4 -6z${mat(11, 15, 9)}`], brick: [34, `M1 18l4 1h25l3 -2q-2 8 -6 8H7q-5 0 -6 -7z${mat(9, 15, 8)}${mat(19, 17, 9)}`], galion: [44, `M1 16l5 3h32l5 -3q-2 9 -7 9H9q-6 0 -8 -9z${mat(9, 15, 7)}${mat(19, 19, 9)}${mat(30, 15, 8)}`], marine: [36, `M1 18l4 1h27l3 -2q-2 8 -6 8H7q-5 0 -6 -7zM8 21h1.500v2H8zM14 21h1.500v2H14zM20 21h1.500v2H20zM26 21h1.500v2H26z${mat(9, 14, 8)}${mat(20, 17, 9)}M20 0h8l-3 2 3 2h-8z`], noir: [26, `M2 19h22q-2 6 -5 6H6q-3 0 -4 -6zM11 4h1v16h-1zM13.500 6q10 6 8 13h-8zM9.500 9q-6 6 -5 10h5z`] };
export const silhouette = k => { const [w, d] = S[k]; return `<svg class="sil ${k}" viewBox="0 0 ${w} 26" style="width:${(w / 26 * 1.35).toFixed(2)}em" aria-hidden="true"><path d="${d}" fill="${k === 'noir' ? 'none' : 'currentColor'}" stroke="currentColor" stroke-width="${k === 'noir' ? 1.1 : 0}" fill-rule="evenodd"/></svg>`; };
export const attendus = (c, mots) => { const N = { caboteur: 'caboteur', brick: 'deux-mâts', galion: 'trois-mâts', marine: c.marine > 1 ? 'patrouilles' : 'patrouille', noir: 'sans lanterne' }; return `<div class="attendus">${Object.keys(S).filter(k => c[k]).map(k => `<span class="${k}" title="${N[k]}">${silhouette(k)}<b>${c[k]}</b>${mots ? `<i>${k === 'caboteur' && c[k] > 1 ? 'caboteurs' : N[k]}</i>` : ''}</span>`).join('')}</div>`; };

// ---- le grain du papier, calculé une fois ; les bords déchirés
export function grain() { const c = document.createElement('canvas'); c.width = c.height = 220; const x = c.getContext('2d'), d = x.createImageData(220, 220); let s = 7; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < d.data.length; i += 4) { const v = r(); d.data[i] = d.data[i + 1] = d.data[i + 2] = v > .5 ? 255 : 60; d.data[i + 3] = Math.abs(v - .5) * 26; } x.putImageData(d, 0, 0); x.globalAlpha = .10; for (let i = 0; i < 70; i++) { x.strokeStyle = r() > .5 ? '#6b5636' : '#fff'; x.lineWidth = .6; const a = r() * 220, b = r() * 220, k = r() * 6.300; x.beginPath(); x.moveTo(a, b); x.quadraticCurveTo(a + Math.cos(k) * 9, b + Math.sin(k) * 9, a + Math.cos(k + .5) * 16, b + Math.sin(k + .5) * 16); x.stroke(); } document.documentElement.style.setProperty('--grain', `url(${c.toDataURL()})`); }
// ---- le courrier : l'objet, sa légende, et le même texte en clair. Les feuilles elles-mêmes : feuilles.js
const clair = d => `<div class="clair">${enClair([...(d.date ? [d.date] : []), ...d.t, ...(d.marge ? [d.marge] : []), ...(d.de ? [d.de] : [])]).split('\n').map(x => `<p>${nb(x)}</p>`).join('')}</div>`;
const objet = (cle, titre, sous, d) => ({ cl: 'objet', h: `${cadre(cle)}${clair(d)}<div class="legende"><h2>${titre}</h2>${sous ? `<small>${sous}</small>` : ''}</div>` });
export const feuille = (k, rang) => objet('page:' + k, PAGES[k].d, rang < 3 ? `Le carnet de ton oncle. Page ${rang} sur 3, à relire dans la pause.` : 'Le carnet de ton oncle. Page 3 sur 3 : tu sais tout.', PAGES[k]);
export const lettre = k => objet('lettre:' + k, DEMANDES[k].titre, '', DEMANDES[k]);
export const motBris = (r, amie) => objet('bris:' + (amie ? 'amie' : 'rancune'), r.titre, '', r);
export const carnet = L => `${cadre('cuir:0', 'cuir')}<h2>Le carnet de ton oncle</h2><div class="pages">${Object.keys(PAGES).map(k => L.includes(k) ? `<button class="page" title="Agrandir">${cadre('page:' + k)}${clair(PAGES[k])}</button>` : `<div class="page vide">${cadre('talon:0', 'talon')}<p>Page arrachée.</p><p>${PISTES[k]}</p></div>`).join('')}</div>`;
