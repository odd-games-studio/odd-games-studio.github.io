// Les bruitages sont synthétisés. La musique vient des fichiers déclarés dans musiques.js ; sans fichier, une nappe et quelques cordes la remplacent.
import { MUSIQUES } from './musiques.js';
let ac, master, sfx, syn, tune, layer, out, wet, muted = false;
const vol = { musique: .7, effets: 1 }; try { Object.assign(vol, JSON.parse(localStorage.getItem('une-belle-mort-volumes'))); } catch { }
export const volumes = vol;
const hz = n => 146.83 * 2 ** (n / 12); // ré
const DORIAN = [0, 2, 3, 5, 7, 9, 10, 12, 14, 15, 17, 19];

export function start() {
  if (ac) return ac.resume();
  ac = new (window.AudioContext || window.webkitAudioContext)();
  const bus = v => { const g = ac.createGain(); g.gain.value = v; g.connect(master); return g; }; master = ac.createGain(); master.gain.value = muted ? 0 : .8;
  const lim = ac.createDynamicsCompressor(); lim.threshold.value = -12; master.connect(lim).connect(ac.destination); sfx = bus(vol.effets); syn = bus(vol.musique / .7); tune = bus(vol.musique); layer = ac.createGain(); layer.gain.value = heat; layer.connect(tune); out = sfx;
  const len = ac.sampleRate * 2.6, ir = ac.createBuffer(2, len, ac.sampleRate);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 3.2; }
  wet = ac.createConvolver(); wet.buffer = ir; const w = ac.createGain(); w.gain.value = .32; wet.connect(w).connect(master); sfx.connect(wet); syn.connect(wet);
  wind(); bar(); setInterval(bar, 4800); follow();
}
export function setMuted(m) { muted = m; if (master) master.gain.setTargetAtTime(m ? 0 : .8, ac.currentTime, .05); }
export function setVolume(k, v) { vol[k] = v; try { localStorage.setItem('une-belle-mort-volumes', JSON.stringify(vol)); } catch { } if (!ac) return; const t = ac.currentTime; sfx.gain.setTargetAtTime(vol.effets, t, .05); syn.gain.setTargetAtTime(vol.musique / .7, t, .05); tune.gain.setTargetAtTime(vol.musique, t, .05); }
document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); }); // rien ne joue dans un onglet caché

// ---------- Musique ----------
// Chaque scène a sa boucle ; s'il en manque une, on garde celle du village. `village-tension` joue par-dessus, calée au même instant, et monte au fil des hivers.
const FADE = 1.6, bufs = new Map(), REPLI = { titre: 'village', bataille: 'village', mer: 'village', fin: 'village' };
let want = 'titre', heat = 0, now = null, turn = 0;
const pickTune = k => MUSIQUES[k] ? k : MUSIQUES[REPLI[k]] ? REPLI[k] : null;
function buf(k) { if (!bufs.has(k)) bufs.set(k, fetch(MUSIQUES[k].f).then(r => { if (!r.ok) throw Error(r.status); return r.arrayBuffer(); }).then(b => ac.decodeAudioData(b)).catch(e => { console.warn('musique', k, e); delete MUSIQUES[k]; return null; })); const p = bufs.get(k); bufs.delete(k); bufs.set(k, p); for (const o of [...bufs.keys()]) if (bufs.size > 4 && o !== now?.k && o !== k && MUSIQUES[o]?.n) bufs.delete(o); return p; } // quatre morceaux décodés au plus, pour les téléphones
function voice(b, m, t, off, to) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = m.pad; s.loopEnd = m.pad + m.n; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + FADE); s.connect(g).connect(to); s.start(t, m.pad + off % m.n); return { s, g }; }
const quiet = (v, t) => { v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value, t); v.g.gain.linearRampToValueAtTime(0, t + FADE); v.s.stop(t + FADE + .1); };
export function scene(k, h = 0) { if (k === want && h === heat) return; want = k; heat = h; if (ac) follow(); }
async function follow() {
  const k = pickTune(want), me = ++turn; layer.gain.setTargetAtTime(heat, ac.currentTime, 2); if (now && now.k === k) return;
  const m = MUSIQUES[k], two = k === 'village' && MUSIQUES['village-tension'], [b, c] = k ? await Promise.all([buf(k), two ? buf('village-tension') : null]) : []; if (me !== turn) return; if (k && !b) return follow();
  const t = ac.currentTime + .05; if (now) { now.at[now.k] = (t - now.t0 + (now.at[now.k] || 0)); quiet(now, t); if (now.top) quiet(now.top, t); } const at = now?.at || {}; if (!k) { now = null; return; }
  const off = k === 'village' ? at.village || 0 : 0; now = { k, at, t0: t, ...voice(b, m, t, off, tune) }; if (c) now.top = voice(c, { ...MUSIQUES['village-tension'], n: m.n }, t, off, layer); // le village reprend là où la bataille l'avait coupé
}
export const debug = () => ({ want, heat, joue: now?.k || null, tension: now?.top ? layer.gain.value : null, etat: ac?.state, decodes: [...bufs.keys()] });
function sting(k) { const m = MUSIQUES[k]; if (!m || m.n) return false; buf(k).then(b => { if (!b) return FX[k](); const s = ac.createBufferSource(), t = ac.currentTime, v = vol.musique; s.buffer = b; s.connect(sfx); s.start(); tune.gain.cancelScheduledValues(t); tune.gain.setTargetAtTime(v * .25, t, .15); tune.gain.setTargetAtTime(v, t + b.duration * .8, .8); }); return true; } // un moment joué d'un fichier baisse la musique le temps de passer

function env(v, a, d, t) { const g = ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d); g.connect(out); return g; }
const noiseBuf = () => { const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; return b; };
let nb; const noise = (t, d) => { const s = ac.createBufferSource(); s.buffer = nb ??= noiseBuf(); s.loop = true; s.start(t, Math.random()); s.stop(t + d); return s; };

function wind() {
  const s = ac.createBufferSource(); s.buffer = nb ??= noiseBuf(); s.loop = true;
  const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 380; f.Q.value = 1.4; const g = ac.createGain(); g.gain.value = .035;
  const l = ac.createOscillator(), lg = ac.createGain(); l.frequency.value = .09; lg.gain.value = 190; l.connect(lg).connect(f.frequency); l.start(); s.connect(f).connect(g).connect(master); s.start();
}
const cache = {};
export function pluck(n, v = .2, when = 0) { // corde pincée (Karplus-Strong)
  if (!ac) return; const f = hz(n);
  cache[n] ??= (() => { const sr = ac.sampleRate, N = Math.round(sr / f), b = ac.createBuffer(1, sr * 2.2, sr), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = i < N ? (Math.random() * 2 - 1) * .8 : (d[i - N] + d[i - N + 1]) * .4982; return b; })();
  const s = ac.createBufferSource(); s.buffer = cache[n]; const g = ac.createGain(); g.gain.value = v; s.connect(g); g.connect(out); s.start(ac.currentTime + when);
}
let step = 0;
function bar() {
  if (muted || document.hidden || !ac || pickTune(want)) return; out = syn;
  const root = [0, 0, -2, 5, 0, 3, -2, 0][step++ % 8], t = ac.currentTime;
  for (const k of [-12, -5]) { const o = ac.createOscillator(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = hz(root + k); f.frequency.value = 260; const g = env(.05, 1.6, 3.6, t); o.connect(f).connect(g); o.start(t); o.stop(t + 5.4); }
  if (step > 1) for (let i = 0; i < 6; i++) if (Math.random() < .55) pluck(DORIAN[Math.random() * 9 | 0], .055 + Math.random() * .04, i * .8); out = sfx;
}
function drum(f = 70, v = .7, when = 0, d = .5) { const t = ac.currentTime + when, o = ac.createOscillator(), g = env(v, .003, d, t); o.frequency.setValueAtTime(f * 2.2, t); o.frequency.exponentialRampToValueAtTime(f, t + .07); o.connect(g); o.start(t); o.stop(t + d + .1); }
function thud(fr, v, when = 0, d = .09, q = 1) { const t = ac.currentTime + when, s = noise(t, d + .1), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = fr; f.Q.value = q; s.connect(f).connect(env(v, .002, d, t)); }
function horn(n, v, when, d) { const t = ac.currentTime + when, f = ac.createBiquadFilter(), g = env(v, .25, d, t); f.frequency.setValueAtTime(200, t); f.frequency.linearRampToValueAtTime(900, t + .5); f.frequency.linearRampToValueAtTime(300, t + d); f.connect(g); for (const de of [-6, 5]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.detune.value = de; o.frequency.setValueAtTime(hz(n) * .96, t); o.frequency.linearRampToValueAtTime(hz(n), t + .2); o.connect(f); o.start(t); o.stop(t + d + .4); } }

const FX = {
  lift: () => { thud(1800, .12, 0, .04); pluck(12, .06); },
  drop: () => { thud(420, .7, 0, .07, 2); drum(110, .35, 0, .12); },
  food: () => { thud(700, .35, 0, .12); pluck(7, .12); }, wood: () => { thud(900, .8, 0, .05, 3); thud(520, .5, .09, .07, 3); },
  gold: () => { for (let i = 0; i < 3; i++) { pluck(31 + i * 5, .1, i * .06); } }, birth: () => [0, 3, 7, 12].forEach((n, i) => pluck(n + 12, .18, i * .09)),
  buy: () => { FX.drop(); pluck(7, .16, .05); pluck(14, .16, .12); }, no: () => { drum(62, .4, 0, .16); },
  enemy: () => { [0, .32, .64, .8].forEach((w, i) => drum(58, .8, w, .5)); horn(-17, .16, .2, 1.8); },
  battle: () => { for (let i = 0; i < 7; i++) { drum(54 + (i % 2) * 14, .8, i * .14, .3); thud(2400 + Math.random() * 1800, .35, i * .14 + Math.random() * .07, .12, 7); } },
  clash: () => { const t = ac.currentTime, b = 1500 + Math.random() * 900; for (const [m, v] of [[1, .10], [1.52, .07], [2.31, .05], [3.17, .03]]) { const o = ac.createOscillator(); o.type = 'triangle'; o.frequency.setValueAtTime(b * m, t); o.frequency.exponentialRampToValueAtTime(b * m * .97, t + .3); o.connect(env(v, .001, .16 + Math.random() * .12, t)); o.start(t); o.stop(t + .4); } thud(5200, .3, 0, .03, 2); },
  block: () => { drum(92 + Math.random() * 20, .55, 0, .14); thud(620 + Math.random() * 200, .8, 0, .06, 2.5); }, blow: () => { drum(46, 1, 0, .5); drum(78, .7, .01, .2); thud(1500, .7, 0, .12, 1.2); thud(300, .9, .02, .2, .8); },
  crack: () => { for (let i = 0; i < 6; i++) thud(500 + Math.random() * 1300, .8, i * .035 + Math.random() * .03, .05 + Math.random() * .05, 3); drum(50, .9, 0, .5); }, step: () => { for (let i = 0; i < 6; i++) drum(60 + (i % 2) * 8, .34, i * .085, .1); },
  roar: () => { const t = ac.currentTime; for (let i = 0; i < 5; i++) { const o = ac.createOscillator(), f = ac.createBiquadFilter(), p = 92 + i * 17 + Math.random() * 9; o.type = 'sawtooth'; o.frequency.setValueAtTime(p * .8, t); o.frequency.linearRampToValueAtTime(p * 1.35, t + .25); o.frequency.linearRampToValueAtTime(p * .85, t + .9); f.type = 'bandpass'; f.Q.value = 2.2; f.frequency.setValueAtTime(420, t); f.frequency.linearRampToValueAtTime(820, t + .3); f.frequency.linearRampToValueAtTime(480, t + .9); o.connect(f).connect(env(.11, .09, .85, t + i * .02)); o.start(t); o.stop(t + 1.1); } thud(900, .22, .05, .6, .8); },
  win: () => { [0, 7, 12].forEach((n, i) => horn(n - 12, .11, i * .22, 1.7)); }, lose: () => { horn(-12, .15, 0, 1.6); horn(-13, .15, .5, 2.4); },
  death: () => { drum(48, .6, 0, .9); pluck(3, .15, .1); pluck(0, .15, .3); },
  valhalla: () => { horn(-12, .17, 0, 3.2); horn(-5, .13, .7, 3); horn(0, .11, 1.5, 3.2); [0, 7, 12, 15, 19, 24].forEach((n, i) => pluck(n, .17, 1.6 + i * .13)); drum(44, .9, 0, 1.4); },
  chief: () => FX.valhalla(),
  crown: () => { drum(60, .7); [0, 7, 10, 14].forEach((n, i) => pluck(n, .2, i * .08)); }, year: () => { drum(50, .5, 0, .8); pluck(0, .14, .1); pluck(7, .14, .3); }, flash: () => { const t = ac.currentTime, s = noise(t, 1.1), f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 2; f.frequency.setValueAtTime(5200, t); f.frequency.exponentialRampToValueAtTime(240, t + .9); s.connect(f).connect(env(.3, .02, 1, t)); [24, 19, 15, 12, 7, 3].forEach((n, i) => pluck(n, .13, i * .07)); drum(46, .7, .45, .8); },
  sail: () => { horn(-12, .15, 0, 1.8); horn(-5, .12, .5, 2); for (let i = 0; i < 5; i++) { drum(52, .5, .3 + i * .5, .4); thud(300, .3, .35 + i * .5, .35, .6); } }, treasure: () => { for (let i = 0; i < 9; i++) pluck(19 + [0, 3, 5, 7, 10, 12, 15, 17, 19][i], .13, i * .06); drum(60, .6); },
  sheep: () => { const t = ac.currentTime, o = ac.createOscillator(), v = ac.createOscillator(), vg = ac.createGain(), f = ac.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.setValueAtTime(330, t); o.frequency.linearRampToValueAtTime(270, t + .5); v.frequency.value = 15; vg.gain.value = 22; v.connect(vg).connect(o.frequency); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 1.6; o.connect(f).connect(env(.12, .04, .5, t)); o.start(t); v.start(t); o.stop(t + .6); v.stop(t + .6); }, tap: () => pluck(12, .07), step: () => thud(600, .12, 0, .05), rune: () => { pluck(19, .12); pluck(24, .12, .1); },
};
export function play(k) { if (ac && !muted && !sting(k)) FX[k]?.(); }
