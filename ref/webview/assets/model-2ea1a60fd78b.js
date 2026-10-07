import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ANOVA_DECOMPOSITION`),
      (n = `anova-decomposition-v1`),
      (r = `F = \\frac{\\text{between-group variation}}{\\text{within-group variation}}`),
      (i = {
        groupA1: { kind: `number`, defaultValue: 32, min: 0, max: 100 },
        groupA2: { kind: `number`, defaultValue: 36, min: 0, max: 100 },
        groupA3: { kind: `number`, defaultValue: 38, min: 0, max: 100 },
        groupA4: { kind: `number`, defaultValue: 40, min: 0, max: 100 },
        groupA5: { kind: `number`, defaultValue: 43, min: 0, max: 100 },
        groupA6: { kind: `number`, defaultValue: 45, min: 0, max: 100 },
        groupB1: { kind: `number`, defaultValue: 44, min: 0, max: 100 },
        groupB2: { kind: `number`, defaultValue: 47, min: 0, max: 100 },
        groupB3: { kind: `number`, defaultValue: 49, min: 0, max: 100 },
        groupB4: { kind: `number`, defaultValue: 51, min: 0, max: 100 },
        groupB5: { kind: `number`, defaultValue: 53, min: 0, max: 100 },
        groupB6: { kind: `number`, defaultValue: 56, min: 0, max: 100 },
        groupC1: { kind: `number`, defaultValue: 55, min: 0, max: 100 },
        groupC2: { kind: `number`, defaultValue: 58, min: 0, max: 100 },
        groupC3: { kind: `number`, defaultValue: 60, min: 0, max: 100 },
        groupC4: { kind: `number`, defaultValue: 62, min: 0, max: 100 },
        groupC5: { kind: `number`, defaultValue: 65, min: 0, max: 100 },
        groupC6: { kind: `number`, defaultValue: 66, min: 0, max: 100 },
      }),
      (a = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R;
function z() {
  return (z = e(() => {
    (o(),
      (s = [`A`, `B`, `C`]),
      (c = a.parameters.groupA1.min),
      (l = a.parameters.groupA1.max),
      (u = 0.05),
      (d = 7),
      (f = 2147483647),
      (p = { defaultValue: 11, min: 0, max: 24, step: 1 }),
      (m = { defaultValue: 1, min: 0, max: 2.25, step: 0.05 }),
      (h = {
        A: [`groupA1`, `groupA2`, `groupA3`, `groupA4`, `groupA5`, `groupA6`],
        B: [`groupB1`, `groupB2`, `groupB3`, `groupB4`, `groupB5`, `groupB6`],
        C: [`groupC1`, `groupC2`, `groupC3`, `groupC4`, `groupC5`, `groupC6`],
      }),
      (g = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e, t) => (Number.isFinite(e) ? e : t)),
      (v = (e) => a.parameters[e].defaultValue),
      (y = {
        groupA1: a.parameters.groupA1.defaultValue,
        groupA2: a.parameters.groupA2.defaultValue,
        groupA3: a.parameters.groupA3.defaultValue,
        groupA4: a.parameters.groupA4.defaultValue,
        groupA5: a.parameters.groupA5.defaultValue,
        groupA6: a.parameters.groupA6.defaultValue,
        groupB1: a.parameters.groupB1.defaultValue,
        groupB2: a.parameters.groupB2.defaultValue,
        groupB3: a.parameters.groupB3.defaultValue,
        groupB4: a.parameters.groupB4.defaultValue,
        groupB5: a.parameters.groupB5.defaultValue,
        groupB6: a.parameters.groupB6.defaultValue,
        groupC1: a.parameters.groupC1.defaultValue,
        groupC2: a.parameters.groupC2.defaultValue,
        groupC3: a.parameters.groupC3.defaultValue,
        groupC4: a.parameters.groupC4.defaultValue,
        groupC5: a.parameters.groupC5.defaultValue,
        groupC6: a.parameters.groupC6.defaultValue,
        separation: p.defaultValue,
        spread: m.defaultValue,
        seed: d,
        viewMode: `plot`,
      }),
      (b = (e) => ({
        ...Object.fromEntries(
          s.flatMap((t) => h[t].map((t) => [t, g(_(e[t], v(t)), c, l)])),
        ),
        separation: g(_(e.separation, y.separation), p.min, p.max),
        spread: g(_(e.spread, y.spread), m.min, m.max),
        seed: g(Math.round(_(e.seed, y.seed)), 0, f),
        viewMode: e.viewMode === `table` ? `table` : `plot`,
      })),
      (x = (e) => s.map((t) => h[t].map((t) => e[t]))),
      (S = (e) => e.reduce((e, t) => e + t, 0) / e.length),
      (C = (e) => Math.sqrt(S(e.map((e) => e ** 2)))),
      (w = (e) =>
        C(
          e.flatMap((e) => {
            let t = S(e);
            return e.map((e) => e - t);
          }),
        )),
      (T = w(x(y))),
      (E = (e) => {
        let t = x(e),
          n = t.map(S),
          r = S(n),
          i = S(n.map((e) => Math.abs(e - r))) * 1.5,
          a = w(t) / T;
        return { separation: g(i, p.min, p.max), spread: g(a, m.min, m.max) };
      }),
      (D = (e, t, n) => {
        let r = 1e-30,
          i = e + t,
          a = e + 1,
          o = e - 1,
          s = 1,
          c = 1 - (i * n) / a;
        ((c = Math.abs(c) < r ? r : c), (c = 1 / c));
        let l = c;
        for (let u = 1; u <= 200; u += 1) {
          let d = (u * (t - u) * n) / ((o + 2 * u) * (e + 2 * u));
          ((c = 1 + d * c),
            (c = Math.abs(c) < r ? r : c),
            (s = 1 + d / s),
            (s = Math.abs(s) < r ? r : s),
            (c = 1 / c),
            (l *= c * s));
          let f = (-(e + u) * (i + u) * n) / ((e + 2 * u) * (a + 2 * u));
          ((c = 1 + f * c),
            (c = Math.abs(c) < r ? r : c),
            (s = 1 + f / s),
            (s = Math.abs(s) < r ? r : s),
            (c = 1 / c));
          let p = c * s;
          if (((l *= p), Math.abs(p - 1) < 3e-12)) break;
        }
        return l;
      }),
      (O = (e) => {
        let t = [
          676.5203681218851, -1259.1392167224028, 771.3234287776531,
          -176.6150291621406, 12.507343278686905, -0.13857109526572012,
          9984369578019572e-21, 1.5056327351493116e-7,
        ];
        if (e < 0.5)
          return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * e)) - O(1 - e);
        let n = e - 1,
          r = 0.9999999999998099;
        t.forEach((e, t) => {
          r += e / (n + t + 1);
        });
        let i = n + t.length - 0.5;
        return (
          0.5 * Math.log(2 * Math.PI) +
          (n + 0.5) * Math.log(i) -
          i +
          Math.log(r)
        );
      }),
      (k = (e, t, n) => {
        if (e <= 0) return 0;
        if (e >= 1) return 1;
        let r = Math.exp(
          O(t + n) - O(t) - O(n) + t * Math.log(e) + n * Math.log(1 - e),
        );
        return e < (t + 1) / (t + n + 2)
          ? (r * D(t, n, e)) / t
          : 1 - (r * D(n, t, 1 - e)) / n;
      }),
      (A = (e, t, n) => {
        if (!Number.isFinite(e)) return e === 1 / 0 ? 0 : 1;
        if (e <= 0) return 1;
        let r = n / (n + t * Math.max(0, e));
        return g(k(r, n / 2, t / 2), 0, 1);
      }),
      (j = (e) => {
        let t = b(e),
          n = x(t),
          r = n.map(S),
          i = n.flat(),
          a = S(i),
          o = n.reduce(
            (e, t, n) => e + t.reduce((e, t) => e + (t - r[n]) ** 2, 0),
            0,
          ),
          s = r.reduce((e, t, r) => e + n[r].length * (t - a) ** 2, 0),
          c = n.length - 1,
          l = i.length - n.length,
          d = s / c,
          f = o / l,
          p = f === 0 ? (d === 0 ? null : 1 / 0) : d / f,
          m = p === null ? null : A(p, c, l);
        return {
          groups: n,
          groupMeans: r,
          grandMean: a,
          ssWithin: o,
          ssBetween: s,
          ssTotal: o + s,
          dfWithin: l,
          dfBetween: c,
          msWithin: f,
          msBetween: d,
          fStatistic: p,
          pValue: m,
          significant: m === null ? null : m <= u,
        };
      }),
      (M = (e, t, n) => {
        let r = s.flatMap((e, n) => h[e].map((e, r) => [e, g(t[n][r], c, l)]));
        return { ...e, ...Object.fromEntries(r), ...n };
      }),
      (N = (e, t) => {
        let n = b(e),
          r = g(t, p.min, p.max),
          i = x(n),
          a = S(i.flat()),
          o = i.map((e, t) => {
            let n = S(e),
              i = a + (t - 1) * r;
            return e.map((e) => e + i - n);
          });
        return M(n, o, { separation: r });
      }),
      (P = (e, t) => {
        let n = b(e),
          r = g(t, m.min, m.max),
          i = w(x(n)),
          a = T * r,
          o = x(y),
          s = x(n).map((e, t) => {
            let n = S(e);
            if (i > 2 ** -52) return e.map((e) => n + (e - n) * (a / i));
            let r = o[t];
            if (!r) return e;
            let s = S(r),
              c = C(r.map((e) => e - s));
            return r.map((e) => n + ((e - s) / c) * a);
          });
        return M(n, s, { spread: r });
      }),
      (F = (e) => {
        let t = e >>> 0 || 1;
        return () => ((t = (1664525 * t + 1013904223) >>> 0), t / 4294967296);
      }),
      (I = (e) => {
        let t = b(e),
          n = t.seed >= f ? 0 : t.seed + 1,
          r = F(n),
          i = [50 - t.separation, 50, 50 + t.separation].map((e) => {
            let n = Array.from({ length: 6 }, () => r() + r() + r() - 1.5),
              i = S(n),
              a = n.map((e) => e - i),
              o =
                Math.sqrt(S(a.map((e) => e ** 2))) > 2 ** -52
                  ? a
                  : [-5, -3, -1, 1, 3, 5],
              s = Math.sqrt(S(o.map((e) => e ** 2))),
              c = 4 * t.spread;
            return o.map((t) => e + (t / s) * c);
          });
        return M(t, i, { seed: n });
      }),
      (L = (e, t, n, r) => {
        let i = b(e),
          a = s[t],
          o = a ? h[a][n] : void 0;
        if (!o) return i;
        let u = { ...i, [o]: g(r, c, l) };
        return { ...u, ...E(u) };
      }),
      (R = (e) => {
        let t = b({ ...y, ...e, separation: y.separation, spread: y.spread });
        return { ...t, ...E(t) };
      }));
  }))();
}
export {
  l as a,
  P as c,
  I as d,
  z as f,
  a as g,
  o as h,
  m as i,
  j as l,
  L as m,
  s as n,
  c as o,
  b as p,
  p as r,
  N as s,
  u as t,
  R as u,
};
//# sourceMappingURL=model-2ea1a60fd78b.js.map
