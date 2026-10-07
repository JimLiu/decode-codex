import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    ((t = [`mean`, `median`, `proportion`]),
      (n = [80, 90, 95, 99]),
      (r = {
        mean: [4, 6, 7, 8, 9, 11, 12, 15],
        median: [2, 4, 4, 7, 9, 12, 18, 24],
        proportion: [1, 0, 1, 1, 0, 1, 0, 1],
      }),
      (i = 320),
      (a = 5e3),
      (o = 18),
      (s = (e, t, n) => Math.min(n, Math.max(t, e))),
      (c = (e) => {
        let t = e >>> 0;
        return () => {
          t = (t + 1831565813) >>> 0;
          let e = Math.imul(t ^ (t >>> 15), t | 1);
          return (
            (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
            ((e ^ (e >>> 14)) >>> 0) / 4294967296
          );
        };
      }),
      (l = (e) => t.includes(e)),
      (u = (e) => n.includes(e)),
      (d = (e, t) => {
        if (t === `median`) {
          let t = [...e].sort((e, t) => e - t),
            n = Math.floor(t.length / 2);
          return t.length % 2 == 0 ? (t[n - 1] + t[n]) / 2 : t[n];
        }
        return e.reduce((e, t) => e + t, 0) / e.length;
      }),
      (f = (e, t) =>
        e.map(() => e[Math.floor(s(t(), 0, 1 - 2 ** -52) * e.length)])),
      (p = (e) => {
        let t = l(e) ? e : `mean`,
          n = r[t],
          a = c(t === `mean` ? 2087 : t === `median` ? 4099 : 8111),
          o = [],
          s = [...n];
        for (let e = 0; e < i; e += 1) ((s = f(n, a)), o.push(d(s, t)));
        return {
          statistic: t,
          confidenceLevel: 95,
          statistics: o,
          latestResample: s,
        };
      }),
      (m = (e) => {
        let t = l(e) ? e : `mean`;
        return {
          statistic: t,
          confidenceLevel: 95,
          statistics: [],
          latestResample: [...r[t]],
        };
      }),
      (h = (e) => {
        let t = l(e.statistic) ? e.statistic : `mean`,
          n = r[t],
          i = u(e.confidenceLevel) ? e.confidenceLevel : 95,
          a = Math.min(...n),
          o = Math.max(...n),
          s = Array.isArray(e.statistics)
            ? e.statistics
                .filter(
                  (e) =>
                    Number.isFinite(e) &&
                    e >= a &&
                    e <= o &&
                    (t !== `proportion` ||
                      Math.abs(e * n.length - Math.round(e * n.length)) < 1e-9),
                )
                .slice(-5e3)
            : [],
          c = Array.isArray(e.latestResample)
            ? e.latestResample
                .filter((e) => Number.isFinite(e) && n.includes(e))
                .slice(0, n.length)
            : [];
        return {
          statistic: t,
          confidenceLevel: i,
          statistics: s,
          latestResample: c.length === n.length ? c : [...n],
        };
      }),
      (g = (e, t, n) => {
        let i = h(e),
          o = r[i.statistic],
          c = [...i.statistics],
          l = [...i.latestResample],
          u = a - c.length,
          p = Number.isFinite(t) ? s(Math.floor(t), 0, u) : 0;
        for (let e = 0; e < p; e += 1)
          ((l = f(o, n)), c.push(d(l, i.statistic)));
        return { ...i, statistics: c, latestResample: l };
      }),
      (_ = (e, t) => {
        let n = (e.length - 1) * t,
          r = Math.floor(n),
          i = Math.ceil(n),
          a = n - r;
        return e[r] * (1 - a) + e[i] * a;
      }),
      (v = new WeakMap()),
      (y = (e) => {
        let t = v.get(e);
        if (t) return t;
        let n = h(e),
          i = r[n.statistic],
          a = d(i, n.statistic),
          c = n.statistics,
          l = [...c].sort((e, t) => e - t),
          u = (100 - n.confidenceLevel) / 200,
          f = l.length ? _(l, u) : a,
          p = l.length ? _(l, 1 - u) : a,
          m = c.length > 0 ? c.reduce((e, t) => e + t, 0) / c.length : a,
          g =
            c.length > 1
              ? Math.sqrt(
                  c.reduce((e, t) => e + (t - m) ** 2, 0) / (c.length - 1),
                )
              : 0,
          y = Math.min(...i),
          b = Math.max(...i),
          x = Math.max((b - y) / o, 2 ** -52),
          S = Array.from({ length: o }, () => 0),
          C = Array.from({ length: o }, () => 0),
          w = 0,
          T = 0;
        c.forEach((e) => {
          let t = s(Math.floor((e - y) / x), 0, 17);
          ((S[t] += 1),
            e < f ? ((w += 1), (C[t] += 1)) : e > p && ((T += 1), (C[t] += 1)));
        });
        let E = c.length - w - T,
          D = {
            statistic: n.statistic,
            confidenceLevel: n.confidenceLevel,
            observed: i,
            observedStatistic: a,
            latestResample: n.latestResample,
            latestStatistic: d(n.latestResample, n.statistic),
            statistics: c,
            lower: f,
            upper: p,
            standardError: g,
            tailPercent: (100 - n.confidenceLevel) / 2,
            lowerTailCount: w,
            centralCount: E,
            upperTailCount: T,
            binCounts: S,
            binTailCounts: C,
            binMin: y,
            binMax: b,
            maxCount: Math.max(...S, 1),
          };
        return (v.set(e, D), D);
      }));
  }))();
}
export { m as a, y as i, a as n, p as o, g as r, b as s, n as t };
//# sourceMappingURL=model-7e5397a87b87.js.map
