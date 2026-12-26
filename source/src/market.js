// 假行情，但一直在动：给一个时刻，算出那一刻的价、盘口和最后一根 K 线。同一时刻永远一样，录像和拖动都对得上。
const h = (n) => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); }; export const HZ = 6;
const wave = (s) => 3.4 * Math.sin(s * .83) + 2.1 * Math.sin(s * 2.31 + 1.2) + 1.1 * Math.sin(s * 5.7 + .4);
export function market(sec, wild = 1) { const k = Math.floor(sec * HZ), at = (q) => { const s = q / HZ, j = h(q) < .10 ? (h(q + 900) - .5) * 7 : 0; return Math.round((2561.4 + wild * (wave(s) * .55 + (h(q * 3 + 1) - .5) * 1.7 + j)) * 100) / 100; }; const p = at(k), q = at(k - 1);
  // 每一档各跳各的：有的一秒跳好几下，有的半天不动
  const row = (i) => { const per = 1 + Math.floor(h(i * 7.7) * 4), n = Math.floor((k + i * 3) / per), a = Math.pow(h(n * 1.7 + i * 31), 2.1), b = Math.pow(h((n - 1) * 1.7 + i * 31), 2.1), f = ((k + i * 3) % per + 1) / per; return { q: a, w: b + (a - b) * f, hot: (k + i * 3) % per === 0 && Math.abs(a - b) > .22 }; };
  let hi = p, lo = p; for (let i = 0; i < 40; i++) { const v = at(k - i); hi = Math.max(hi, v); lo = Math.min(lo, v); } return { k, p, up: p >= q, row, hi, lo, pct: -24.87 + (p - 2561.4) / 34.1, buy: .5 + .28 * Math.sin(sec * 1.1) + .12 * (h(Math.floor(k / 2)) - .5) }; }
export const fmt = (v) => v.toFixed(2).replace(/^(\d)(\d{3})/, '$1,$2');
