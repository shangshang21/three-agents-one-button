// 程序贴图：噪声、印在东西上的字。不用任何图片素材。
import * as THREE from 'three';

export function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

export function noiseTexture(N = 256) {
  const R = rng(7), d = new Uint8Array(N * N * 4);
  const layer = (cx, cy) => { // 可平铺的值噪声
    const g = new Float32Array(cx * cy).map(() => R());
    return (x, y) => {
      const fx = x / N * cx, fy = y / N * cy, ix = Math.floor(fx), iy = Math.floor(fy);
      let u = fx - ix, v = fy - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
      const a = g[(iy % cy) * cx + ix % cx], b = g[(iy % cy) * cx + (ix + 1) % cx], c = g[((iy + 1) % cy) * cx + ix % cx], e = g[((iy + 1) % cy) * cx + (ix + 1) % cx];
      return (a + (b - a) * u) * (1 - v) + (c + (e - c) * u) * v;
    };
  };
  const f = [layer(6, 6), layer(13, 13), layer(29, 29), layer(61, 61)], w = [.5, .27, .15, .08];
  const s1 = layer(9, 90), s2 = layer(22, 128), p1 = layer(128, 128), p2 = layer(40, 90);
  const rr = new Float32Array(N * N); let lo = 9, hi = -9;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { let v = 0; f.forEach((l, i) => v += l(x, y) * w[i]); rr[y * N + x] = v; lo = Math.min(lo, v); hi = Math.max(hi, v); }
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 4;
    d[i] = (rr[y * N + x] - lo) / (hi - lo) * 255;
    d[i + 1] = (s1(x, y) * .55 + s2(x, y) * .45) * 255;
    d[i + 2] = (R() * .45 + p1(x, y) * .3 + p2(x, y) * .25) * 255;
    d[i + 3] = R() * 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
