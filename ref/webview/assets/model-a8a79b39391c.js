import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PAIRED_T_TEST`),
      (n = `paired-t-test-v1`),
      (r = {
        number_of_pairs: { kind: `integer`, defaultValue: 10, min: 4, max: 16 },
        alternative: {
          kind: `enum`,
          defaultValue: `two-sided`,
          allowedValues: [`two-sided`, `greater`, `less`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (a(),
      (o = i.parameters.number_of_pairs),
      (s = i.parameters.alternative),
      (c = { min: -4, max: 4, step: 0.2, defaultValue: 2 }),
      (l = { min: 0.6, max: 3.6, step: 0.1, defaultValue: 1.8 }),
      (u = { min: -11, max: 11 }),
      (d = { min: 66, max: 107 }),
      (f = [78, 92, 84, 97, 73, 88, 81, 94, 76, 90, 85, 99, 79, 87, 82, 95]),
      (p = [
        -1.5, 0.4, 1.1, -0.7, 0.1, 1.7, -1.1, 0.8, -0.2, 1.3, -1.7, 0.6, -0.9,
        1.5, -0.4, 0.9,
      ]),
      (m = (e, t, n) => Math.min(n, Math.max(t, e))),
      (h = (e, t) => (Number.isFinite(e) ? e : t)),
      (g = (e) => ({
        number_of_pairs: Math.round(
          m(h(e.number_of_pairs, o.defaultValue), o.min, o.max),
        ),
        alternative:
          e.alternative === `greater` ||
          e.alternative === `less` ||
          e.alternative === `two-sided`
            ? e.alternative
            : s.defaultValue,
        commonChange: m(h(e.commonChange, c.defaultValue), c.min, c.max),
        differenceSpread: m(
          h(e.differenceSpread, l.defaultValue),
          l.min,
          l.max,
        ),
      })),
      (_ = (e) => {
        let t = [
          0.9999999999998099, 676.5203681218851, -1259.1392167224028,
          771.3234287776531, -176.6150291621406, 12.507343278686905,
          -0.13857109526572012, 9984369578019572e-21, 1.5056327351493116e-7,
        ];
        if (e < 0.5)
          return Math.log(Math.PI) - Math.log(Math.sin(Math.PI * e)) - _(1 - e);
        let n = e - 1,
          r = t.slice(1).reduce((e, t, r) => e + t / (n + r + 1), t[0]),
          i = n + 7.5;
        return (
          0.5 * Math.log(2 * Math.PI) +
          (n + 0.5) * Math.log(i) -
          i +
          Math.log(r)
        );
      }),
      (v = (e, t, n) => {
        let r = 1e-30,
          i = 1,
          a = 1 - ((e + t) * n) / (e + 1);
        ((a = Math.abs(a) < r ? r : a), (a = 1 / a));
        let o = a;
        for (let s = 1; s <= 120; s += 1) {
          let c = 2 * s,
            l = (s * (t - s) * n) / ((e + c - 1) * (e + c));
          ((a = 1 + l * a),
            (a = Math.abs(a) < r ? r : a),
            (i = 1 + l / i),
            (i = Math.abs(i) < r ? r : i),
            (a = 1 / a),
            (o *= a * i),
            (l = -((e + s) * (e + t + s) * n) / ((e + c) * (e + c + 1))),
            (a = 1 + l * a),
            (a = Math.abs(a) < r ? r : a),
            (i = 1 + l / i),
            (i = Math.abs(i) < r ? r : i),
            (a = 1 / a));
          let u = a * i;
          if (((o *= u), Math.abs(u - 1) < 3e-12)) break;
        }
        return o;
      }),
      (y = (e, t, n) => {
        if (e <= 0) return 0;
        if (e >= 1) return 1;
        let r = Math.exp(
          _(t + n) - _(t) - _(n) + t * Math.log(e) + n * Math.log1p(-e),
        );
        return e < (t + 1) / (t + n + 2)
          ? (r * v(t, n, e)) / t
          : 1 - (r * v(n, t, 1 - e)) / n;
      }),
      (b = (e, t) =>
        Math.exp(
          _((t + 1) / 2) -
            _(t / 2) -
            0.5 * Math.log(t * Math.PI) -
            ((t + 1) / 2) * Math.log1p((e * e) / t),
        )),
      (x = (e, t) => {
        if (e === 0) return 0.5;
        let n = t / (t + e * e),
          r = 0.5 * y(n, t / 2, 0.5);
        return e > 0 ? 1 - r : r;
      }),
      (S = (e) => {
        let t = g(e),
          n = p.slice(0, t.number_of_pairs),
          r = n.reduce((e, t) => e + t, 0) / n.length,
          i = n.map((e) => e - r),
          a = Math.sqrt(i.reduce((e, t) => e + t * t, 0) / (i.length - 1)),
          o = i.map((e) => t.commonChange + (e / a) * t.differenceSpread),
          s = o.map((e, t) => ({
            before: f[t],
            after: f[t] + e,
            difference: e,
          })),
          c = t.differenceSpread / Math.sqrt(t.number_of_pairs),
          l = t.commonChange / c,
          u = t.number_of_pairs - 1,
          d = x(l, u),
          h =
            t.alternative === `greater`
              ? 1 - d
              : t.alternative === `less`
                ? d
                : 2 * Math.min(d, 1 - d);
        return {
          ...t,
          pairs: s,
          differences: o,
          meanDifference: t.commonChange,
          standardError: c,
          tStatistic: l,
          degreesOfFreedom: u,
          pValue: m(h, 0, 1),
        };
      }),
      (C = (e, t, n, r = 100) =>
        Array.from({ length: r + 1 }, (i, a) => {
          let o = t + (a / r) * (n - t);
          return { x: o, y: b(o, e) };
        })),
      (w = (e, t, n) => [{ x: t, y: 0 }, ...C(e, t, n, 48), { x: n, y: 0 }]),
      (T = (e) => {
        let t = Array.from({ length: 8 }, () => -1 / 0),
          n = e.map((e) => ({ x: e, y: 0 }));
        return (
          e
            .map((e, t) => ({ x: e, index: t }))
            .sort((e, t) => e.x - t.x)
            .forEach(({ x: e, index: r }) => {
              let i = t.findIndex((t) => e - t >= 1.15);
              (i < 0 && (i = t.indexOf(Math.min(...t))),
                (t[i] = e),
                (n[r] = { x: e, y: -0.43 + i * 0.16 }));
            }),
          n
        );
      }));
  }))();
}
export {
  d as a,
  C as c,
  T as d,
  b as f,
  l as i,
  w as l,
  i as m,
  c as n,
  o,
  a as p,
  u as r,
  S as s,
  s as t,
  E as u,
};
//# sourceMappingURL=model-a8a79b39391c.js.map
