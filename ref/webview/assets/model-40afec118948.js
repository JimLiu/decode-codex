import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((t = [349.5, 664.5, 979.5, 1294.5, 1609.5, 1924.5, 2239.5, 2554.5]),
      (n = [4, 8, 5, 6, 0, 0, 1]),
      (r = [0, 4, 12, 17, 23, 23, 23, 24]),
      (i = { min: t[0], max: t[t.length - 1], step: 0.5, defaultValue: 1500 }),
      (a = { min: 0, max: 100, step: 1, defaultValue: 50 }),
      (o = (e, t, n, r) =>
        Number.isFinite(e) ? Math.max(t, Math.min(n, e)) : r),
      (s = (e) => ({
        threshold: o(e.threshold, i.min, i.max, i.defaultValue),
        percentile: o(e.percentile, a.min, a.max, a.defaultValue),
      })),
      (c = (e) =>
        Math.min(n.length - 1, Math.max(0, t.findIndex((t) => e <= t) - 1))),
      (l = (e) => {
        let a = o(e, i.min, i.max, i.defaultValue);
        if (a <= t[0]) return 0;
        if (a >= t[t.length - 1]) return 24;
        let s = c(a),
          l = t[s],
          u = t[s + 1],
          d = (a - l) / (u - l);
        return r[s] + n[s] * d;
      }),
      (u = (e) => {
        let n = (24 * o(e, a.min, a.max, a.defaultValue)) / 100;
        if (n <= 0) return t[0];
        if (n >= 24) return t[t.length - 1];
        let i = r.findIndex((e) => e >= n),
          s = i - 1,
          c = r[s],
          l = r[i],
          u = t[s],
          d = t[i];
        return u + ((n - c) / (l - c)) * (d - u);
      }),
      (d = (e) => {
        let r = s(e),
          i = c(r.threshold),
          a = l(r.threshold);
        return {
          ...r,
          thresholdCount: a,
          thresholdPercent: (a / 24) * 100,
          percentileCount: (24 * r.percentile) / 100,
          percentileValue: u(r.percentile),
          classFrequency: n[i],
          classLower: t[i],
          classUpper: t[i + 1],
        };
      }));
  }))();
}
export { d as a, i, r as n, f as o, a as r, s, t };
//# sourceMappingURL=model-40afec118948.js.map
