// 一条片子，全是时间的函数：draw(t) 给几秒就是几秒的样子，往回拖也成立。
import * as THREE from 'three'; import { LAP, PH, KEYS, ROLL, lapM, lidM, phM } from './desk.js'; import { SC } from './page.js'; import { SPOT } from './phone.js';
export const T = { RING: 3.7, KEYS: 8.2, LEAP: 10.5, PHONE: 11.3, CALL: 13.6, FAST: 19.2, GRAB: 22.0, RIP: 23.8, SILENT: 25.4, SNAP: 29.0, TAPE: 31.2, OFF: 34.2, DAWN: 35.2, HOME: 38.2, END: 43.1 };
export const BUY = [15.0, 16.9, 18.3, 19.4, 20.05, 20.55, 20.95, 21.28, 21.56], CANCEL = [16.1, 17.7, 18.95, 19.75, 20.32, 20.77, 21.13, 21.43, 21.72];
export const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (t, a, b) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); }, mix = (a, b, k) => a + (b - a) * k;
const V = (x, y, z) => new THREE.Vector3(x, y, z), lap = lapM(), lid = lidM(), ph = phM(), PW = PH.w - .26, U = 9.9 / 2048;
export const on = (px, py, h = 0) => V((px / 1170 - .5) * PW, PH.h + .02 + h, (py / 2532 - .5) * PW * 2532 / 1170).applyMatrix4(ph);
export const homeP = (i) => V((SC.CX[i] / 2048 - .5) * 9.9, 6.615 - .56 - (SC.F - SC.y) * U, .06).applyMatrix4(lid);
const KL = (s, n = 0) => { const k = KEYS.filter(q => q[3] === s)[n]; return { id: k[0], ch: s, p: V(k[1], KY, k[2]).applyMatrix4(lap) }; };
const KY = LAP.h + .13, key = (x, z) => { let b = null, d = 9; for (const k of KEYS) { const q = Math.hypot(k[1] - x, k[2] - z); if (q < d) { d = q; b = k; } } return { id: b[0], p: V(b[1], KY, b[2]).applyMatrix4(lap) }; };
const lp = (x, z, y = LAP.h) => ({ p: V(x, y, z).applyMatrix4(lap) }), at = (px, py) => ({ p: on(px, py) }), W3 = (x, y, z) => ({ p: V(x, y, z) });

class Track { constructor(i) { this.i = i; this.s = [{ t0: -9, t1: -9, a: { p: homeP(i) }, b: { p: homeP(i) }, h: 0, home: 1 }]; }
  hop(t0, d, b, h = 1, o = {}) { const L = this.s[this.s.length - 1]; this.s.push({ t0, t1: t0 + d, a: L.b, b, h, ...o }); return this; }
  get(t) { let i = this.s.length - 1; while (i && this.s[i].t0 > t) i--; const s = this.s[i], n = this.s[i + 1]; let p, sq = 1, air = 0, k = cl((t - s.t0) / Math.max(.001, s.t1 - s.t0));
    if (k < 1) { const e = s.ease ? k * k * (3 - 2 * k) : k; p = s.a.p.clone().lerp(s.b.p, e); p.y += s.h * 4 * k * (1 - k); air = 1; sq = 1 + .16 * Math.min(1, s.h) * Math.abs(1 - 2 * k); } else { p = s.b.p.clone(); const u = t - s.t1; if (s.h) sq = 1 - .34 * Math.min(1, s.h * 1.3) * Math.exp(-u * 13) * Math.cos(u * 24); if (n && n.t0 - t < .12) sq *= 1 - .20 * (1 - (n.t0 - t) / .12); }
    return { p, sq, air, k, s, i, since: t - s.t1, vx: s.b.p.x - s.a.p.x }; } }
export const TUGS = [[27.15, .36, 4.7, 6.25], [27.72, .36, 4.1, 6.8], [28.24, .32, 3.5, 7.35]];
let TR = null; export const landings = [];   // 声音要用：什么时候、谁、落在哪种东西上
export function tracks() { if (TR) return TR; const w = new Track(0), c = new Track(1), g = new Track(2); const K = (x, z) => { const k = key(x, z); return { p: k.p, id: k.id, on: 'key' }; };
  // 从屏幕上跳下来，落在最里头那排键
  c.hop(5.75, .5, K(-.3, -2.7), .9); w.hop(6.75, .55, K(-3.4, -2.2), .8); g.hop(7.15, .5, K(3.6, -2.7), .9);
  // 踩着键往外跑
  const run = (q, L) => L.forEach(([t, d, x, z, h]) => q.hop(t, d, z < .2 ? K(x, z) : lp(x, z), h));
  run(c, [[8.2, .28, .3, -2.2, .5], [8.55, .26, -.5, -1.6, .45], [8.88, .26, .5, -1.1, .45], [9.2, .28, .1, -.6, .5], [9.6, .36, .5, 1.4, .6]]);
  run(w, [[8.4, .36, -2.7, -1.6, .65], [8.9, .36, -2.1, -.6, .65], [9.42, .42, -1.6, 1.4, .75]]);
  run(g, [[8.3, .2, 3.1, -2.2, .4], [8.55, .2, 2.6, -1.6, .4], [8.8, .2, 3.1, -1.1, .4], [9.05, .2, 2.5, -.6, .4], [9.35, .3, 2.6, .8, .55], [9.75, .24, 2.3, 1.9, .4]]);
  c.hop(T.LEAP, .85, at(600, 980), 1.7, { big: 1 }); w.hop(T.LEAP + .22, .95, at(260, 1420), 1.9, { big: 1 }); g.hop(T.LEAP + .42, .9, at(960, 1560), 1.7, { big: 1 });
  // 抢：鲸在上面拍买入，云在底下点撤单，蟹两头追
  const b = [250, 1225], x = [1075, 1745]; let e = 14.2; BUY.forEach((t, i) => { const d = Math.min(.62, i ? (t - BUY[i - 1]) * .72 : .62); w.hop(t - d, d, at(...b), mix(1.5, .55, i / 8), { flop: 1 }); }); CANCEL.forEach((t, i) => { const d = Math.min(.5, i ? (t - CANCEL[i - 1]) * .7 : .55); g.hop(t - d, d, at(...x), mix(1.2, .5, i / 8), { flop: 1 }); });
  const ev = [...BUY.map(t => [t, 0]), ...CANCEL.map(t => [t, 1])].sort((p, q) => p[0] - q[0]); ev.forEach(([t, s], i) => { const n = ev[i + 1]?.[0] ?? T.GRAB, d = Math.min(.34, (n - t) * .7); if (t < 21.2) c.hop(t + .10, d, s ? at(800, 1560) : at(560, 1130), .3); });
  // 一把抓住两个
  c.hop(T.GRAB - .45, .42, at(600, 1480), 1.3); w.hop(T.GRAB - .22, .2, at(190, 1480), .2); g.hop(T.GRAB - .2, .2, at(1010, 1480), .2);
  // 撕开，两边摔出去
  w.hop(T.RIP, .7, W3(-1.25, 0, 7.5), 1.3, { fall: 1 }); g.hop(T.RIP, .62, W3(3.75, 0, 7.7), 1.2, { fall: 1 });
  // 找胶带
  g.hop(26.1, .3, W3(4.1, 0, 6.8), .5).hop(26.5, .3, W3(5.25, 0, 5.75), .45); // 到胶带卷跟前
  TUGS.forEach(([t, d, x, z]) => g.hop(t, d, W3(x, 0, z), .06, { drag: 1 }));                                 // 拽着头往后使劲
  w.hop(26.5, .4, at(330, 1500), .7).hop(27.05, .42, at(900, 900), .7).hop(27.75, .4, W3(3.75, 0, 5.0), .7); w.hop(T.SNAP - .5, .5, W3(4.75, .02, 6.1), 1.6, { flop: 1 });
  g.hop(T.SNAP, .3, W3(3.0, 0, 8.0), .35);
  g.hop(29.55, .4, at(1090, 2060), .8).hop(30.15, .34, at(1090, 1500), .5); w.hop(29.5, .42, at(640, 2230), .9).hop(30.08, .4, at(30, 1700), .7); // 一人抬一头
  w.hop(T.TAPE - .26, .26, at(30, 1640), .5); g.hop(T.TAPE - .28, .28, at(1090, 1480), .5);
  [32.1, 32.55].forEach(t => { w.hop(t, .3, at(30, 1640), .5); g.hop(t + .06, .28, at(1090, 1480), .5); });
  c.hop(32.95, .42, { p: V(PH.w / 2 + 1.05, 0, -.75).applyMatrix4(ph) }, .8);
  // 天亮，原路跑回去
  const back = (q, s, L) => L.forEach(([t, d, to, h]) => q.hop(s + t, d, to, h));
  back(g, 36.10, [[0, .32, lp(2.0, 2.2), .7], [.36, .24, lp(2.3, .8), .4], [.62, .2, K(2.6, -.7), .35], [.84, .2, K(2.9, -1.7), .35], [1.08, .2, K(3.0, -2.7), .35]]); back(w, 36.22, [[0, .36, lp(-1.0, 2.2), .8], [.4, .3, lp(-1.8, .8), .5], [.74, .26, K(-2.6, -.7), .4], [1.04, .26, K(-3.2, -2.2), .4]]); back(c, 35.95, [[0, .34, at(900, 700), .5], [.4, .3, lp(.6, 1.6), .7], [.74, .22, K(.2, -.6), .4], [1.0, .2, K(-.2, -1.7), .4], [1.24, .2, K(-.3, -2.7), .4]]);
  w.hop(37.6, .5, { p: homeP(0) }, .8, { in: 1 }); g.hop(37.45, .5, { p: homeP(2) }, .8, { in: 1 }); c.hop(37.8, .5, { p: homeP(1) }, .9, { in: 1 });
  TR = [w, c, g]; TR.forEach((q, i) => q.s.slice(1).forEach(s => landings.push({ t: +s.t1.toFixed(3), who: i, key: !!s.b.id, ch: s.b.ch, drag: !!s.drag, h: s.h, in: !!s.in, big: !!s.big, px: s.b.p.x }))); return TR; }

export const PEEL = [[6.0, 6.8], [5.0, 5.8], [6.45, 7.2]], RINGS = [[4.75, 5.6], [T.RING, 4.75], [5.2, 6.05]], INN = [38.1, 38.3, 37.95];
export const tug = (t) => t < T.GRAB || t > T.RIP ? 0 : Math.sin((t - T.GRAB) * (5 + (t - T.GRAB) * 3.2)) * (.25 + .75 * (t - T.GRAB) / (T.RIP - T.GRAB));
export const openAt = (t) => { let n = 0; for (const b of BUY) if (t >= b) n++; for (const c of CANCEL) if (t >= c) n--; return n > 0; };
const near = (A, t, w) => A.some(b => t >= b && t < b + w), last = (A, t) => { let r = -9; for (const b of A) if (t >= b) r = b; return r; };
export function phoneAt(t) { const on = t < T.PHONE ? 0 : t < T.OFF ? 1 : 0, open = openAt(t), lb = last(BUY, t), lc = last(CANCEL, t), n = t - Math.max(lb, lc); return { on, key: !open ? near(CANCEL, t, .09) ? 'cp' : n < .7 ? 'ct' : 'c' : near(BUY, t, .09) ? 'bp' : n < .7 ? 'ot' : 'o', gr: Math.exp(-(t - lb) * 5), rd: Math.exp(-(t - lc) * 5) }; }
const bl = (t, o) => [6.4, 9.1, 12.4, 13.2, 26.0, 32.8, 34.9].some(b => t > b + o && t < b + o + .12);
export function moods(t) { if (t < T.PHONE) return [bl(t, .2) ? 1 : 0, bl(t, 0) ? 1 : 0, 0]; if (t < T.CALL - .5) return [5, 0, 5]; if (t < T.GRAB) return [2, t > T.FAST - 1 ? 6 : 5, 2]; if (t < T.RIP) return [2, 6, 2]; if (t < T.SILENT + .7) return [3, 3, 3]; if (t < T.TAPE) return [t > T.SNAP - .5 && t < T.SNAP + .3 ? 2 : 5, bl(t, 0) ? 1 : 6, TUGS.some(q => t > q[0] - .1 && t < q[0] + q[1] + .1) ? 2 : t > T.SNAP && t < T.SNAP + .4 ? 3 : 5]; if (t < 32.9) return [4, 4, 4]; if (t < T.OFF) return [0, 2, 0]; return [bl(t, .2) ? 1 : 0, bl(t, 0) ? 1 : 0, 0]; }
// 漫画字
const sh = (s, c, t, d, p, k, rz = 0) => ({ s, c, t, d, p, k, rz }), G = '#2fc27a', R = '#f0505a', Y = '#f2cf63', P = '#f3e6cc';
const PU = '#a45cff', B = '#3b8cf0', O = '#f5832f';
export const NAMES = [['DeepSeek', B], ['Claude', O], ['Codex', '#7c88ff']];
export const shouts = () => { const A = [], q3 = V(0, 0, 0), add = (...a) => { const e = sh(...a); if (/[，！。]/.test(e.s) && !/^[买撤]/.test(e.s)) e.over = 1; A.push(e); return e; }, dir = (p, x, y, z = 0) => p.clone().add(V(x, y, z)), hh = (n) => { const x = Math.sin(n * 91.7 + 4.1) * 4375.8; return x - Math.floor(x); };
  // 登场
  [[0, 6.9, .95], [1, 5.72, 1.0], [2, 7.28, .95]].forEach(([i, t, d]) => { const e = add(NAMES[i][0], NAMES[i][1], t, d, homeP(i).add(V([.1, 0, -.1][i], 2.45, .9)), .52, [.06, -.05, .05][i]); e.tag = 1; });
  // 吵
  add('买！', G, 14.25, .7, on(-150, 700, 1.5), .42, .12); add('撤！', R, 15.55, .55, on(1420, 1380, 1.2), .40, -.1); add('买！', G, 16.45, .5, on(-150, 700, 1.4), .46, .16); add('撤！', R, 17.25, .45, on(1420, 1380, 1.2), .44, -.14); add('买买买！', G, 17.95, .5, on(-60, 640, 1.7), .40, .1); add('撤撤撤！', R, 18.6, .5, on(1300, 1400, 1.5), .38, -.1);
  // 连打：左边一屏全是买，右边一屏全是撤
  for (let i = 0; i < 30; i++) for (const s of [0, 1]) { const t = 19.25 + i * .073 + s * .035, n = hh(i * 2 + s), m = hh(i * 5.3 + s * 9 + 2), w = i / 30; const e = add(s ? '撤' : '买', s ? R : G, t, .34, (s ? on(1075, 1745) : on(250, 1225)).add(V((n - .5) * 3.6, .1 + m * 2.5, n > .72 ? .8 : -.9 - m * .8)), .26 + .22 * w + .12 * hh(i + 40 + s), (n - .5) * .7); e.rush = 1; }
  // 螃蟹
  add('但是，', Y, 22.05, .72, on(585, 700, 2.5), .52, .05); add('我拒绝！', Y, 22.78, .92, on(585, 700, 2.6), .74, -.04); add('……手。', P, 25.5, .78, on(640, 860, 1.5), .42, .05);
  landings.filter(l => l.big).forEach(l => { const s = TR[l.who].s.find(q => Math.abs(q.t1 - l.t) < .002); add('啪', P, l.t, .3, dir(s.b.p, .9, .5, .2), .24, (l.who - 1) * .2); });
  add('咚', P, T.SNAP, .4, V(6.0, 1.7, 5.2), .30, .1); add('啪', Y, T.TAPE, .45, on(330, 1300, 1.75), .24, .12);
  const E = V(PH.w / 2 + .3, 2.5, -1.4).applyMatrix4(ph); add('停。', Y, T.OFF, 1.05, dir(E, -.9, -.2, -.6), .72, -.05); return A; };
// 镜头：[起, 止, 起机位, 止机位, 缓动]。机位 = 站哪、看哪、视角、焦点(虚边)
const C = (p, l, f, F = [.5, .45, .30, .95]) => ({ p: V(...p), l: V(...l), f, F });
export const SHOTS = [
  [0, 3.5, C([-1.2, 13.6, 33], [-.8, 4.7, -2], 37), C([-2.2, 8.6, 17], [-2.5, 3.0, -5.5], 34), 'io'],
  [3.5, 5.85, C([-2.4, 4.6, 5.4], [-2.55, 2.75, -5.8], 26), C([-2.4, 4.2, 4.2], [-2.55, 2.7, -5.8], 25), 'l'],
  [5.85, 8.05, C([-2.5, 6.4, 11.4], [-2.45, 2.0, -5.0], 36), C([-2.5, 5.8, 10.4], [-2.4, 1.6, -4.6], 36), 'l'],
  [8.05, 10.5, C([-.4, 6.9, 9.4], [-2.4, 1.7, -4.2], 38), C([.6, 6.2, 10.4], [-2.2, 1.7, -3.4], 38), 'io'],
  [10.5, 11.95, C([8.4, 2.3, 10.2], [.2, 1.7, 2.4], 36), C([7.6, 3.1, 12.2], [1.0, .8, 5.0], 34), 'io'],
  [11.95, 14.5, C([-1.0, 11.6, 20.5], [1.05, .9, 5.2], 27), C([-1.2, 10.4, 20.0], [1.05, 1.05, 5.0], 26), 'l'],
  [14.5, 19.2, C([-.9, 9.4, 18.6], [1.05, 1.1, 5.3], 26), C([-.2, 7.8, 17.4], [1.05, 1.1, 5.7], 25), 'l'],
  [19.2, 21.55, C([-.9, 4.8, 13.6], [.2, 1.1, 5.9], 25), C([-.7, 4.2, 12.6], [.2, 1.1, 5.9], 25), 'l'],
  [21.55, 23.8, C([.8, 5.0, 19.0], [1.05, 1.35, 6.6], 28), C([.9, 3.2, 15.8], [1.05, 1.3, 6.6], 28), 'i'],
  [23.8, 25.4, C([.9, 3.4, 17.6], [1.1, 1.5, 6.6], 31), C([.6, 5.6, 18.2], [1.0, .9, 6.8], 30), 'o'],
  [25.4, 26.3, C([1.2, 15.5, 11.4], [1.25, 0, 7.0], 31), C([1.2, 15, 11.2], [1.25, 0, 7.0], 31), 'l'],
  [26.3, 28.45, C([12.6, 5.2, 12.2], [5.2, .75, 5.0], 27), C([12.2, 5.0, 13.0], [4.7, .75, 5.7], 29), 'l'],
  [28.45, 29.6, C([11.8, 4.4, 13.0], [5.0, 1.15, 5.5], 31), C([11.4, 4.5, 13.8], [4.6, 1.0, 6.0], 32), 'o'],
  [29.6, 30.75, C([2.6, 5.4, 19.0], [2.0, 1.0, 6.9], 31), C([.9, 4.6, 17.0], [1.05, 1.1, 6.6], 28), 'io'],
  [30.75, 31.9, C([-.2, 4.0, 14.8], [.95, 1.1, 6.6], 27), C([.2, 3.4, 12.6], [.75, 1.15, 6.7], 24), 'io'],
  [31.9, 33.05, C([1.0, 3.8, 16.8], [1.05, 1.15, 6.8], 28), C([1.1, 4.0, 17.4], [1.1, 1.2, 6.8], 28), 'l'],
  [33.05, 35.2, C([7.4, 3.6, 15.4], [3.0, .85, 6.0], 26), C([7.2, 4.6, 16.6], [2.4, .7, 6.0], 27), 'l'],
  [35.2, 37.6, C([-2.4, 13.6, 34], [-2.4, 4.7, -2], 40), C([-1.6, 9.6, 21], [-1.4, 2.4, -1.4], 36), 'io'],
  [37.6, 40.0, C([-2.5, 6.4, 11.4], [-2.45, 2.2, -5.0], 36), C([-2.5, 5.9, 9.6], [-2.45, 2.4, -5.4], 34), 'o'],
  [40.0, 44, C([-2.42, 4.5, 5.0], [-2.55, 2.75, -5.8], 26), C([-2.42, 4.3, 4.3], [-2.55, 2.75, -5.8], 24), 'l'],
];
export const SPLITB = [C([2.6, 5.4, 15.0], [2.2, .95, 7.2], 25), C([2.4, 4.8, 14.0], [2.2, .95, 7.2], 25)];
const E = { l: k => k, io: k => k * k * (3 - 2 * k), i: k => k * k, o: k => 1 - (1 - k) * (1 - k) };
export function camAt(t, B) { let i = SHOTS.length - 1; while (i && SHOTS[i][0] > t) i--; const [a, b, p, q, e] = SHOTS[i], k = E[e](cl((t - a) / (b - a))), [P0, Q0] = B ? SPLITB : [p, q]; const o = { p: P0.p.clone().lerp(Q0.p, k), l: P0.l.clone().lerp(Q0.l, k), f: mix(P0.f, Q0.f, k), F: P0.F, i }; let sk = t > T.GRAB && t < T.RIP ? .05 * (t - T.GRAB) : 0; for (const s of [T.RIP, T.OFF, ...(t < T.FAST ? BUY : [])]) if (t >= s) sk += (s === T.RIP ? .5 : .10) * Math.exp(-(t - s) * 9); o.p.x += Math.sin(t * 71) * sk + Math.sin(t * .9) * .05; o.p.y += Math.cos(t * 83) * sk + Math.sin(t * 1.25) * .05; return o; }

// 拽出来多长：三下，一下比一下多；卷跟着转多少
export const pulled = (t) => TUGS.reduce((a, q, i) => a + ss(t, q[0], q[0] + q[1]) * [.72, .95, 1.0][i], 0);
export { ROLL };
