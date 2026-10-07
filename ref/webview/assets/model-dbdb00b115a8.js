import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `HISTOGRAM`),
      (n = `histogram-v1`),
      (r = {
        distribution_shape: {
          kind: `enum`,
          defaultValue: `roughly symmetric`,
          allowedValues: [
            `roughly symmetric`,
            `skewed right`,
            `bimodal`,
            `gap or outlier`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = [`roughly symmetric`, `skewed right`, `bimodal`, `gap or outlier`]),
      (s = [5, 10, 20]),
      (c = 10),
      (l = { min: 0, max: 100 }),
      (u = {
        "roughly symmetric": [
          18, 22, 25, 28, 31, 33, 35, 37, 38, 39, 41, 42, 43, 44, 45, 46, 47,
          48, 49, 50, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63, 65,
          67, 69, 72, 75, 78, 82,
        ],
        "skewed right": [
          6, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 18, 19, 20, 21, 22, 23, 24,
          25, 26, 27, 28, 29, 30, 31, 33, 35, 37, 39, 41, 44, 47, 51, 55, 60,
          66, 72, 79, 87, 96,
        ],
        bimodal: [
          12, 15, 18, 20, 22, 24, 25, 26, 27, 28, 29, 30, 31, 32, 34, 36, 38,
          40, 42, 45, 55, 58, 60, 62, 64, 66, 68, 69, 70, 71, 72, 73, 74, 75,
          76, 78, 80, 82, 85, 88,
        ],
        "gap or outlier": [
          8, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 20, 21, 22, 23, 24, 25, 26,
          27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43,
          44, 46, 48, 52, 94,
        ],
      }),
      (d =
        o.find((e) => e === i.parameters.distribution_shape.defaultValue) ??
        o[0]),
      (f = { distribution_shape: d, binWidth: c, inspectedValue: 50 }),
      (p = (e) => {
        let t = e.findIndex((e) => e.count > 0),
          n = e.length - 1;
        for (; n >= 0 && e[n].count === 0; ) --n;
        let r = 0,
          i = 0;
        for (let a = t + 1; a < n; a += 1)
          e[a].count === 0 ? ((r += 1), (i = Math.max(i, r))) : (r = 0);
        return i;
      }),
      (m = (e, t) => {
        let n = (l.max - l.min) / t,
          r = Array.from({ length: n }, (e, n) => ({
            start: l.min + n * t,
            end: l.min + (n + 1) * t,
            count: 0,
          }));
        for (let i of e) {
          let e = Math.min(n - 1, Math.floor((i - l.min) / t));
          r[e].count += 1;
        }
        return r;
      }),
      (h = (e) => {
        let t = o.find((t) => t === e.distribution_shape) ?? d,
          n = Number(e.binWidth),
          r = Number.isFinite(n)
            ? s.reduce((e, t) => (Math.abs(t - n) < Math.abs(e - n) ? t : e))
            : c,
          i = u[t],
          a = m(i, r),
          h = a.map((e) => e.count),
          g = Number(e.inspectedValue),
          _ = Number.isFinite(g)
            ? Math.min(l.max, Math.max(l.min, g))
            : f.inspectedValue,
          v = Math.min(a.length - 1, Math.floor((_ - l.min) / r));
        return {
          shape: t,
          binWidth: r,
          observations: i,
          bins: a,
          totalCount: i.length,
          maximumCount: Math.max(...h),
          separatingGapBinCount: p(a),
          inspectedValue: _,
          inspectedBin: a[v],
        };
      }));
  }))();
}
export { h as a, i as c, l as i, f as n, g as o, o as r, a as s, s as t };
//# sourceMappingURL=model-dbdb00b115a8.js.map
