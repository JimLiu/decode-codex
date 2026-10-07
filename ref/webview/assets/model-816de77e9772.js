import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `MEAN_VALUE_THEOREM`),
      (n = `mean-value-theorem-v1`),
      (r = `f'(c) = \\frac{f(b) - f(a)}{b - a}`),
      (i = {
        cubicCoefficient: { kind: `number`, defaultValue: 0, min: -5, max: 5 },
        quadraticCoefficient: {
          kind: `number`,
          defaultValue: -0.25,
          min: -10,
          max: 10,
        },
        linearCoefficient: {
          kind: `number`,
          defaultValue: 0.8,
          min: -20,
          max: 20,
        },
        constantTerm: { kind: `number`, defaultValue: 4, min: -100, max: 100 },
        intervalCenter: { kind: `number`, defaultValue: 5, min: -8, max: 8 },
        intervalWidth: { kind: `number`, defaultValue: 2, min: 0.5, max: 16 },
      }),
      (a = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (o(),
      (s = a.parameters),
      (c = {
        min: s.intervalCenter.min - s.intervalWidth.max / 2,
        max: s.intervalCenter.max + s.intervalWidth.max / 2,
        step: 0.1,
        minGap: s.intervalWidth.min,
      }),
      (l = s.intervalCenter),
      (u = s.intervalWidth),
      (d = {
        cubicCoefficient: s.cubicCoefficient.defaultValue,
        quadraticCoefficient: s.quadraticCoefficient.defaultValue,
        linearCoefficient: s.linearCoefficient.defaultValue,
        constantTerm: s.constantTerm.defaultValue,
        intervalCenter: s.intervalCenter.defaultValue,
        intervalWidth: s.intervalWidth.defaultValue,
      }),
      (f = {
        cubicCoefficient: [s.cubicCoefficient.min, s.cubicCoefficient.max],
        quadraticCoefficient: [
          s.quadraticCoefficient.min,
          s.quadraticCoefficient.max,
        ],
        linearCoefficient: [s.linearCoefficient.min, s.linearCoefficient.max],
        constantTerm: [s.constantTerm.min, s.constantTerm.max],
      }),
      (p = 1e-10),
      (m = (e, t, n) => Math.min(Math.max(e, t), n)),
      (h = (e, t, n, r) => m(Number.isFinite(e) ? e : t, n, r)),
      (g = (e) => ({
        cubicCoefficient: h(
          e.cubicCoefficient,
          d.cubicCoefficient,
          ...f.cubicCoefficient,
        ),
        quadraticCoefficient: h(
          e.quadraticCoefficient,
          d.quadraticCoefficient,
          ...f.quadraticCoefficient,
        ),
        linearCoefficient: h(
          e.linearCoefficient,
          d.linearCoefficient,
          ...f.linearCoefficient,
        ),
        constantTerm: h(e.constantTerm, d.constantTerm, ...f.constantTerm),
        intervalCenter: h(e.intervalCenter, d.intervalCenter, l.min, l.max),
        intervalWidth: h(e.intervalWidth, d.intervalWidth, u.min, u.max),
      })),
      (_ = (e, t) =>
        e.cubicCoefficient * t ** 3 +
        e.quadraticCoefficient * t ** 2 +
        e.linearCoefficient * t +
        e.constantTerm),
      (v = (e, t) =>
        3 * e.cubicCoefficient * t ** 2 +
        2 * e.quadraticCoefficient * t +
        e.linearCoefficient),
      (y = (e, t, n) => {
        let r = (t + n) / 2,
          i = Math.max(p, (n - t) * 1e-8);
        return e
          .filter((e) => Number.isFinite(e) && e > t + i && e < n - i)
          .sort((e, t) => Math.abs(e - r) - Math.abs(t - r))[0];
      }),
      (b = (e, t, n, r) => {
        let i = (n - t) * 1e-6,
          a = t + i,
          o = n - i,
          s = (t + n) / 2,
          c = 1 / 0;
        for (let t = 0; t <= 256; t += 1) {
          let n = a + ((o - a) * t) / 256,
            i = Math.abs(v(e, n) - r);
          i < c && ((c = i), (s = n));
        }
        return s;
      }),
      (x = (e) => {
        let t = g(e),
          n = t.intervalCenter - t.intervalWidth / 2,
          r = t.intervalCenter + t.intervalWidth / 2,
          i = _(t, n),
          a = _(t, r),
          o = (a - i) / (r - n),
          s = 3 * t.cubicCoefficient,
          c = 2 * t.quadraticCoefficient,
          l = t.linearCoefficient - o,
          u = [];
        if (Math.abs(s) <= p)
          u = Math.abs(c) <= p ? [n + (r - n) / 2] : [-l / c];
        else {
          let e = c ** 2 - 4 * s * l;
          if (e >= -1e-10) {
            let t = Math.sqrt(Math.max(0, e));
            u = [(-c - t) / (2 * s), (-c + t) / (2 * s)];
          }
        }
        let d = y(u, n, r) ?? b(t, n, r, o);
        return {
          a: n,
          b: r,
          fa: i,
          fb: a,
          secantSlope: o,
          c: d,
          fc: _(t, d),
          tangentSlope: v(t, d),
        };
      }),
      (S = (e, t) => {
        let n = t.b - t.a,
          r = Math.max(1.6, n * 0.22),
          i = t.a - r,
          a = t.b + r,
          o = [];
        for (let n = 0; n <= 80; n += 1) {
          let r = i + ((a - i) * n) / 80;
          o.push(
            _(e, r),
            t.fa + t.secantSlope * (r - t.a),
            t.fc + t.tangentSlope * (r - t.c),
          );
        }
        let s = o.filter(Number.isFinite),
          c = Math.min(...s),
          l = Math.max(...s),
          u = Math.max(6, l - c) * 0.24;
        return { xMin: i, xMax: a, yMin: c - u, yMax: l + u };
      }),
      (C = (e) => {
        let t = Number(e.toFixed(2));
        return Object.is(t, -0) ? `0` : t.toString();
      }));
  }))();
}
export {
  x as a,
  w as c,
  a as d,
  u as i,
  g as l,
  c as n,
  C as o,
  l as r,
  S as s,
  d as t,
  o as u,
};
//# sourceMappingURL=model-816de77e9772.js.map
