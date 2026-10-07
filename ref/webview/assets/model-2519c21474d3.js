import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `T_STAT_P_SCORE`),
      (n = `t-stat-p-score-v1`),
      (r = {
        tStatistic: { kind: `number`, defaultValue: 2, min: -5, max: 5 },
        degreesOfFreedom: {
          kind: `integer`,
          defaultValue: 10,
          min: 1,
          max: 50,
        },
        testType: {
          kind: `enum`,
          defaultValue: `two_sided`,
          allowedValues: [`one_sided`, `two_sided`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (a(),
      (o = `one_sided`),
      (s = `two_sided`),
      (c = i.parameters.tStatistic),
      (l = i.parameters.degreesOfFreedom),
      (u = i.parameters.testType),
      (d = 0.1),
      (f = u.defaultValue),
      (p = [
        0.9999999999998099, 676.5203681218851, -1259.1392167224028,
        771.3234287776531, -176.6150291621406, 12.507343278686905,
        -0.13857109526572012, 9984369578019572e-21, 1.5056327351493116e-7,
      ]),
      (m = 3e-14),
      (h = 1e-300),
      (g = 200),
      (_ = (e, t, n) => Math.min(Math.max(e, t), n)),
      (v = (e) => (Math.abs(e) < h ? (e < 0 ? -1e-300 : h) : e)),
      (y = (e) => {
        if (e < 0.5)
          return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * e)) - y(1 - e);
        let t = e - 1,
          n = p[0];
        for (let e = 1; e < p.length; e += 1) n += p[e] / (t + e);
        let r = t + p.length - 1.5;
        return (
          0.5 * Math.log(2 * Math.PI) +
          (t + 0.5) * Math.log(r) -
          r +
          Math.log(n)
        );
      }),
      (b = (e, t, n) => {
        let r = e + t,
          i = e + 1,
          a = e - 1,
          o = 1,
          s = 1 - (r * n) / i;
        s = 1 / v(s);
        let c = s;
        for (let l = 1; l <= g; l += 1) {
          let u = 2 * l,
            d = (l * (t - l) * n) / ((a + u) * (e + u));
          ((s = v(1 + d * s)),
            (o = v(1 + d / o)),
            (s = 1 / s),
            (c *= s * o),
            (d = (-(e + l) * (r + l) * n) / ((e + u) * (i + u))),
            (s = v(1 + d * s)),
            (o = v(1 + d / o)),
            (s = 1 / s));
          let f = s * o;
          if (((c *= f), Math.abs(f - 1) < m)) break;
        }
        return c;
      }),
      (x = (e, t, n) => {
        if (e <= 0) return 0;
        if (e >= 1) return 1;
        let r = Math.exp(
            y(t + n) - y(t) - y(n) + t * Math.log(e) + n * Math.log1p(-e),
          ),
          i =
            e < (t + 1) / (t + n + 2)
              ? (r * b(t, n, e)) / t
              : 1 - (r * b(n, t, 1 - e)) / n;
        return _(i, 0, 1);
      }),
      (S = (e) => ({
        tStatistic: _(
          typeof e.tStatistic == `number` && Number.isFinite(e.tStatistic)
            ? e.tStatistic
            : c.defaultValue,
          c.min,
          c.max,
        ),
        degreesOfFreedom: Math.round(
          _(
            typeof e.degreesOfFreedom == `number` &&
              Number.isFinite(e.degreesOfFreedom)
              ? e.degreesOfFreedom
              : l.defaultValue,
            l.min,
            l.max,
          ),
        ),
        testType:
          e.testType === `one_sided` || e.testType === `two_sided`
            ? e.testType
            : f,
      })),
      (C = (e, t) => {
        let n = t / 2;
        return (
          Math.exp(y((t + 1) / 2) - y(n) - 0.5 * Math.log(t * Math.PI)) *
          Math.exp((-(t + 1) / 2) * Math.log1p((e * e) / t))
        );
      }),
      (w = (e, t, n) => {
        let r = t / (t + e * e),
          i = x(r, t / 2, 0.5);
        return n === `two_sided` ? i : i / 2;
      }),
      (T = (e) => {
        let t = S(e),
          n = Math.abs(t.tStatistic);
        return {
          ...t,
          magnitude: n,
          pValue: _(w(t.tStatistic, t.degreesOfFreedom, t.testType), 0, 1),
        };
      }),
      (E = (e, t, n) => [
        { x: e, y: 0 },
        ...Array.from({ length: 49 }, (r, i) => {
          let a = e + (i / 48) * (t - e);
          return { x: a, y: C(a, n) };
        }),
        { x: t, y: 0 },
      ]));
  }))();
}
export {
  c as a,
  E as c,
  C as d,
  a as f,
  s as i,
  D as l,
  l as n,
  d as o,
  i as p,
  o as r,
  T as s,
  f as t,
  S as u,
};
//# sourceMappingURL=model-2519c21474d3.js.map
