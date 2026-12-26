// 桌上的东西。单位：1 ＝ 3 厘米。x 向右，z 朝坐着的人。桌面在 y＝0。
import * as THREE from 'three';
import { Kit } from './kit.js'; import { C } from './pal.js'; import { LAPROWS, MECROWS } from './tex.js';
const M = (x, y, z, ry = 0, rx = 0, rz = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(1, 1, 1));
// 在自己的坐标里搭，搭完整个搬过去
Kit.prototype.at = function (m, fn) { const a = this.flat.p.length, b = this.round.p.length, l = this.lines.length; fn(); const v = new THREE.Vector3(), N = new THREE.Matrix3().setFromMatrix4(m);
  for (const [B, s] of [[this.flat, a], [this.round, b]]) for (let i = s; i < B.p.length; i += 3) { v.set(B.p[i], B.p[i + 1], B.p[i + 2]).applyMatrix4(m); B.p[i] = v.x; B.p[i + 1] = v.y; B.p[i + 2] = v.z; v.set(B.n[i], B.n[i + 1], B.n[i + 2]).applyMatrix3(N); B.n[i] = v.x; B.n[i + 1] = v.y; B.n[i + 2] = v.z; }
  for (let i = l; i < this.lines.length; i++) this.lines[i].pts = this.lines[i].pts.map(p => { v.set(...p).applyMatrix4(m); return [v.x, v.y, v.z]; }); return this; };
// 圆角板，平放
Kit.prototype.slab = function (w, d, h, r, y, col, o = {}) { const P = []; for (const [cx, cz, a0] of [[w / 2 - r, d / 2 - r, 0], [-w / 2 + r, d / 2 - r, 90], [-w / 2 + r, -d / 2 + r, 180], [w / 2 - r, -d / 2 + r, 270]]) for (let i = 0; i <= 5; i++) { const a = (a0 + 18 * i) * Math.PI / 180; P.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); }
  const T = P.map(([x, z]) => [x, y + h, z]), B = P.map(([x, z]) => [x, y, z]); this.poly([...T].reverse(), o.top || col, { dark: o.dark }); P.forEach((_, i) => { const q = (i + 1) % P.length; this.quad(B[q], B[i], T[i], T[q], col, { dark: o.sd ?? .1 }); }); const lw = o.lw ?? 2.2; if (lw) { this.loop(T, lw); if (h > .12) this.loop(B, lw * .8); } };
const paper = (k, w, d, y, col, uv, o = {}) => { const c = o.c ?? .25, P = [[-w / 2, y, d / 2], [w / 2, y + (o.r || 0), d / 2 - .02], [w / 2, y + c * .3, -d / 2], [-w / 2, y, -d / 2]]; k.quad(...P, col, { uv }); k.loop(P, o.lw ?? 1.7); };

export const LAP = { x: -2.2, z: -1.6, ry: .10, tilt: .30, w: 10.6, d: 7.3, sw: 9.9, sh: 6.19, h: .34 };
export const PH = { x: 1.1, z: 6.4, ry: -.10, w: 3.7, l: 7.7, h: .34 };
export const MON = { x: 9.6, z: -5.6, ry: -.30, w: 6.9, h: 12.1, y: 2.2 };
export const lapM = () => M(LAP.x, 0, LAP.z, LAP.ry), lidM = () => lapM().multiply(M(0, LAP.h, -LAP.d / 2, 0, -LAP.tilt)), phM = () => M(PH.x, 0, PH.z, PH.ry), monM = () => M(MON.x, MON.y, MON.z, MON.ry, -.03);

export const KEYS = []; // 每个键：编号、在笔记本坐标里的位置
export function build(box) {
  KEYS.length = 0; const k = new Kit(4); k.jit = .035; const R = k.R;
  // 桌面：几块长木板，木纹是一笔一笔画的
  const X0 = -27, X1 = 27, Z0 = -10.5, Z1 = 14; let z = Z0; const Bz = [4.2, 3.6, 4.4, 3.9, 4.3, 4.1];
  Bz.forEach((b, i) => { const z1 = Math.min(z + b, Z1), c = i % 2 ? C.wood : C.wood.map((v, n) => v * (.95 - n * .01)); k.quad([X0, 0, z1], [X1, 0, z1], [X1, 0, z], [X0, 0, z], c); k.line([[X0, .0, z1], [-9, .0, z1 + .03], [6, .0, z1 - .03], [X1, .0, z1]], 2.2); for (let n = 0; n < 9; n++) { const x = X0 + R() * 48, L = 2 + R() * 7, zz = z + .4 + R() * (b - .8); k.line([[x, 0, zz], [x + L * .4, 0, zz + (R() - .5) * .3], [x + L, 0, zz + (R() - .5) * .2]], .7 + R() * .7); } z = z1; });
  for (const [x, zz] of [[-15, 3.4], [15.5, 9.6], [4.8, -8]]) for (let r = .22; r < .8; r += .2) k.line(Array.from({ length: 13 }, (_, i) => [x + Math.cos(i / 12 * 6.4) * r * 1.9, 0, zz + Math.sin(i / 12 * 6.4) * r * .8]), .9);
  k.box(0, -1.2, Z1 + .02, 54, 1.2, .1, C.woodD, { lw: 2.4 });
  // 墙
  const wz = Z0 - .1; k.quad([-40, -1, wz], [40, -1, wz], [40, 30, wz], [-40, 30, wz], C.wall, { dark: -.6 }); k.line([[-40, 0, wz + .1], [40, 0, wz + .1]], 2.6);
  // 窗
  k.at(M(-15.5, 5.2, wz + .1), () => { const u = box.win; k.quad([-4.6, 0, .1], [4.6, 0, .1], [4.6, 10.6, .1], [-4.6, 10.6, .1], C.blackD, { uv: u, win: 1 }); for (const [x, y, w, h] of [[0, -.5, 10.4, .55], [0, 10.6, 10.2, .5], [-4.85, 0, .5, 10.6], [4.85, 0, .5, 10.6], [0, 0, .32, 10.6], [0, 5.6, 9.4, .3]]) k.box(x, y, .3, w, h, .4, C.wallD, { lw: 1.9 }); });
  // 墙上钉的纸
  const pin = (x, y, w, h, u, col, r) => k.at(M(x, y, wz + .16, 0, 0, r), () => { k.panel([0, 0, 0], [1, 0, 0], [0, 1, 0], w, h, col, { uv: box[u], lw: 1.8, dark: -.6 }); k.ball(0, h / 2 - .22, .12, .14, C.mug, { n: 4, seg: 8 }); });
  pin(-6.2, 11.2, 3.5, 4.9, 'rep2', C.sheet2, .04); pin(-1.9, 12.0, 3.2, 4.4, 'page', C.sheet, -.05); pin(2.0, 11.4, 1.9, 1.9, 'note3', C.note, .08); pin(1.7, 13.8, 1.8, 1.8, 'note2', C.note2, -.06); pin(5.0, 12.6, 3.3, 4.6, 'page2', C.sheet2, .03);
  k.line([[-6.2, 13.5, wz + .4], [-3.8, 12.9, wz + .4], [-1.9, 14.0, wz + .4]], 1.6); k.line([[-1.9, 14.0, wz + .4], [1.4, 13.2, wz + .4], [5, 14.7, wz + .4]], 1.6);
  // ── 笔记本 ──
  k.at(lapM(), () => { const h = LAP.h; k.slab(LAP.w, LAP.d, h - .06, .5, .06, C.metal, { lw: 2.6 });
    k.quad([-4.75, h + .01, -.0], [4.75, h + .01, -.0], [4.75, h + .01, -3.0], [-4.75, h + .01, -3.0], C.blackD); LAPROWS.forEach((row, i) => { let x = -4.65; const u0 = 9.3 / 14.5; row.forEach(([s, u], q) => { const w = u * u0, zz = -2.72 + i * .52, cx = x + w / 2; x += w; const cap = (dz, d, uv) => { KEYS.push([KEYS.length + 1, cx, zz + dz, s]); k.with({ delay: KEYS.length }, () => k.box(cx, h, zz + dz, w - .09, .11, d, C.key, { lw: .9, jit: .010, noBottom: 1, uvT: uv })); }; if (s === '▲') { cap(-.115, .19); cap(.115, .19); } else cap(0, .42, s ? box['l' + i + ',' + q] : undefined); }); }); 
    k.at(M(0, 0, 1.9), () => k.slab(4.1, 2.6, .02, .2, h, C.metalD, { lw: 1.3, dark: 0 })); });
  k.at(lidM(), () => { const w = LAP.w, H = 7.0; k.at(M(0, 0, 0, 0, Math.PI / 2), () => 0); k.box(0, 0, -.13, w, H, .2, C.metal, { lw: 2.8 }); k.quad([-w / 2 + .1, .1, .0], [w / 2 - .1, .1, .0], [w / 2 - .1, H - .1, .0], [-w / 2 + .1, H - .1, .0], C.blackD); k.at(M(4.0, 7.35, .1, 0, 0, .05), () => k.panel([0, 0, 0], [1, 0, 0], [0, 1, 0], 1.7, 1.7, C.note, { uv: box.note1, lw: 1.7, dark: -.6 })); });
  // ── 竖屏 ──
  k.at(M(MON.x, 0, MON.z, MON.ry), () => { k.slab(5.4, 3.8, .22, .5, 0, C.blackD); k.box(0, .2, -.9, 1.1, 7, .5, C.black); });
  k.at(monM(), () => { k.box(0, 0, -.25, MON.w + .5, MON.h + .5, .45, C.blackD, { lw: 3 }); k.box(0, 3, -.8, 3, 4, .7, C.black); k.at(M(-2.4, .4, .06, 0, 0, -.06), () => k.panel([0, -.7, 0], [1, 0, 0], [0, 1, 0], 1.6, 1.6, C.note2, { uv: box.note2, lw: 1.6, dark: -.6 })); k.at(M(-.3, .3, .08, 0, 0, .07), () => k.panel([0, -.6, 0], [1, 0, 0], [0, 1, 0], 1.55, 1.55, C.note, { uv: box.note3, lw: 1.6, dark: -.6 })); });
  // ── 台灯 ──
  k.at(M(-11.3, 0, -6.6, .5), () => { k.lathe(0, 0, 0, [[0, 0], [1.7, 0], [1.75, .3], [1.5, .5], [0, .55]], 26, C.green, { rings: [[3, 1.6]] }); k.tube([[0, .4, 0], [-1.5, 6.0, -.2]], .16, C.brass); k.ball(-1.5, 6.0, -.2, .36, C.brass, { seg: 12 }); k.tube([[-1.5, 6.0, -.2], [2.9, 11.6, .5]], .16, C.brass); k.ball(2.9, 11.6, .5, .32, C.brass, { seg: 12 });
    const m = M(3.4, 11.2, .7, 0, .28, .55); k.at(m, () => { k.lathe(0, 0, 0, [[.5, .5], [.75, .2], [1.2, -.5], [2.0, -1.7]], 30, C.green, { rings: [[3, 2.6]] }); k.lathe(0, 0, 0, [[1.95, -1.66], [1.1, -.4], [.0, .1]], 30, C.paper, { hull: false, flip: false, win: 1 }); k.ball(0, -1.0, 0, .62, C.paper, { seg: 14 }); }); });
  // ── 研报：摞得歪歪扭扭，贴满书签 ──
  k.at(M(-14.6, 0, 1.6, .2), () => { let y = 0; for (let i = 0; i < 8; i++) { const h = .16 + R() * .34, r = (R() - .5) * .26, dx = (R() - .5) * .7, dz = (R() - .5) * .6, c = [C.sheet, C.sheet2, C.kraft, C.sheet][i % 4]; k.at(M(dx, y, dz, r), () => { k.box(0, 0, 0, 6.4, h, 8.8, c, { lw: 2 }); for (let q = 1; q < h / .11; q++) k.line([[-3.2, q * .11, 4.42], [3.2, q * .11 + (R() - .5) * .03, 4.42]], .7); for (let t = 0; t < 2; t++) if (R() < .75) { const zz = -3 + R() * 6; k.quad([3.1, h * .6, zz + .3], [3.1 + .7, h * .6, zz + .3], [3.1 + .7, h * .6, zz - .3], [3.1, h * .6, zz - .3], [C.note, C.note2, C.mug][t + i & 1 ? 0 : 2]); k.loop([[3.1, h * .6, zz + .3], [3.8, h * .6, zz + .3], [3.8, h * .6, zz - .3], [3.1, h * .6, zz - .3]], 1.2); } }); y += h; }
    k.at(M(.1, y + .03, 0, -.07), () => paper(k, 6.3, 8.7, 0, C.sheet, box.rep, { c: .9 })); });
  // ── 摊开的本子和笔 ──
  k.at(M(-6.6, 0, 8.0, .2), () => { k.box(0, 0, 0, 10.4, .12, 7.2, C.mug, { lw: 2 }); for (const s of [-1, 1]) { const n = 6, w = 5, u = box[s < 0 ? 'page' : 'page2'], H = t => .16 + .42 * Math.sin(Math.min(1, t * 1.25) * 2.4) * (1 - t * .45); for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, X = t => s * t * w, u0 = s < 0 ? 1 - b : a, u1 = s < 0 ? 1 - a : b, x0 = s < 0 ? X(b) : X(a), x1 = s < 0 ? X(a) : X(b), y0 = s < 0 ? H(b) : H(a), y1 = s < 0 ? H(a) : H(b), U = t => u[0] + (u[2] - u[0]) * t; k.quad([x0, y0, 3.4], [x1, y1, 3.4], [x1, y1, -3.4], [x0, y0, -3.4], C.sheet, { uv: [U(u0), u[1], U(u1), u[3]] }); } for (const zz of [3.4, -3.4]) k.line(Array.from({ length: 7 }, (_, i) => [s * i / 6 * w, H(i / 6), zz]), 2); k.line([[s * w, H(1), 3.4], [s * w, H(1), -3.4]], 2); } k.line([[0, .17, 3.4], [0, .17, -3.4]], 2.2);
    k.at(M(2.4, .62, .6, .9), () => { k.tube([[0, 0, -2], [0, 0, 1.7]], .17, C.blackD); k.tube([[0, 0, 1.7], [0, 0, 2.3]], [.16, .02], C.brass); k.line([[.12, .16, -1.9], [.12, .16, -.6]], 1.6); }); });
  // ── 机械键盘 ──
  k.at(M(12.7, 0, 3.2, -.16), () => { k.box(0, 0, 0, 11, .62, 4.3, C.black, { lw: 2.6, cols: { t: C.blackD } }); MECROWS.forEach((row, i) => { let x = -5.25; const u = 10.5 / row.reduce((a, b) => a + b[1], 0); row.forEach(([s, n], q) => { const W = n * u, m = s.length > 1 && s[1] !== '/'; k.box(x + W / 2, .62, -1.6 + i * .8, W - .08, .42, .7, s === 'esc' ? C.keyR : m ? C.kraft : C.keyL, { top: .8, lw: 1.3, jit: .018, noBottom: 1, uvT: s ? box['d' + i + ',' + q] : undefined }); x += W; }); }); k.tube([[-4.4, .3, -2.1], [-4.8, .16, -3.4], [-3.4, .14, -4.6], [-1, .14, -4.4], [.5, .14, -5.4]], .11, C.mug); });
  // ── 耳机 ──
  k.at(M(18.6, 0, -.4, -.7), () => { const P = Array.from({ length: 17 }, (_, i) => { const a = i / 16 * Math.PI; return [Math.cos(a) * 2.7, .75 + Math.sin(a) * .5, -Math.sin(a) * 3.6]; }); k.tube(P, .34, C.black, { seg: 9 }); for (const s of [-1, 1]) k.at(M(s * 2.6, .95, .5, s * .25, 0, s * 1.15), () => { k.lathe(0, 0, 0, [[0, .55], [1.1, .5], [1.35, .2], [1.35, -.1]], 24, C.black, { rings: [[1, 1.4]] }); k.lathe(0, 0, 0, [[1.3, -.1], [1.45, -.35], [1.2, -.7], [.7, -.72], [.6, -.4], [0, -.4]], 24, C.blackD, { rings: [[3, 1.2]] }); }); });
  // ── 计算器 ──
  k.at(M(9.3, 0, 10.0, .24), () => { k.box(0, 0, 0, 3.6, .5, 5.6, C.kraft, { lw: 2.4 }); k.quad([-1.45, .53, -1.1], [1.45, .53, -1.1], [1.45, .53, -2.4], [-1.45, .53, -2.4], C.green, { uv: box.calc }); k.loop([[-1.45, .53, -1.1], [1.45, .53, -1.1], [1.45, .53, -2.4], [-1.45, .53, -2.4]], 1.8); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) k.box(-1.2 + i * .8, .5, -.45 + j * .8, .58, .2, .55, i === 3 ? C.keyR : C.keyL, { lw: 1.3, jit: .015 }); });
  // ── 咖啡 ──
  k.at(M(5.6, 0, .6), () => { k.lathe(0, 0, 0, [[0, 0], [1.2, 0], [1.3, .15], [1.36, 2.6], [1.2, 2.6], [1.18, 2.1]], 30, C.mug, { rings: [[3, 2], [4, 1.4]] }); k.lathe(0, 0, 0, [[1.2, 2.1], [0, 2.1]], 30, C.blackD, { hull: false }); const H = Array.from({ length: 9 }, (_, i) => { const a = -1.3 + i / 8 * 2.6; return [1.25 + Math.cos(a) * .95, 1.4 + Math.sin(a) * .9, 0]; }); k.tube(H, .2, C.mug); });
  k.line(Array.from({ length: 24 }, (_, i) => [3.0 + Math.cos(i / 22 * 6) * 1.25, 0, 1.9 + Math.sin(i / 22 * 6) * 1.25]), 1.8);
  // ── 散着的便利贴、纸团 ──
  k.at(M(-1.8, .02, 6.0, .3), () => paper(k, 1.9, 1.9, 0, C.note, box.note2, { c: .7 })); 
  for (const [x, zz, r] of [[14.6, 9.6, .85], [16.6, 8.3, .7], [-15.6, 9.6, .8]]) { k.ball(x, r * .85, zz, r, C.sheet2, { n: 6, seg: 8, sy: .86 }); for (let i = 0; i < 6; i++) { const a = R() * 6, b = R() * 2 - .4; k.line(Array.from({ length: 4 }, (_, q) => { const A = a + q * .3, B = b + (R() - .5) * .7; return [x + Math.cos(A) * Math.cos(B) * r * 1.03, r * .85 + Math.sin(B) * r * .88, zz + Math.sin(A) * Math.cos(B) * r * 1.03]; }), 1.1); } }
  // ── 手机壳子 ──
  k.at(phM(), () => { k.slab(PH.w, PH.l, PH.h, .62, 0, C.metalD, { top: C.blackD, lw: 3 }); k.box(PH.w / 2 + .03, .1, -.9, .08, .14, 1.0, C.metal, { lw: 1.5, jit: .01 }); });
  return k; }

// 胶带卷：平放着，带子有多宽它就有多高。单独一件，拽的时候会转
export const ROLL = { x: 5.7, z: 3.95, r: 1.0, h: .36 };
export function roll() { const k = new Kit(8); k.jit = .01; const o = ROLL.r - .015, i = .70, m = .64, h = ROLL.h; k.lathe(0, 0, 0, [[i, h], [o, h], [o, 0]], 40, C.tape, { rings: [[1, 1.8], [0, 1.3]] }); k.lathe(0, 0, 0, [[m, 0], [m, h + .015], [i, h + .015]], 36, C.kraft, { hull: false, rings: [[1, 1.4]] });
  for (const [r, a, n] of [[.80, .2, 2.1], [.88, 2.6, 2.4], [.93, 4.4, 1.5], [.84, 5.0, 1.0]]) k.line(Array.from({ length: 10 }, (_, q) => [Math.cos(a + n * q / 9) * r, h + .005, Math.sin(a + n * q / 9) * r]), .9); for (const a of [.5, 2.7, 4.6]) k.line([[Math.cos(a) * .72, h + .005, Math.sin(a) * .72], [Math.cos(a + .06) * .97, h + .005, Math.sin(a + .06) * .97]], 1.2); return k; }
