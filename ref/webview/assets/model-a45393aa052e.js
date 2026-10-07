import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `STANDARD_DEVIATION`),
      (n = `standard-deviation-v1`),
      (r = `\\sigma = \\sqrt{\\frac{1}{N}\\sum_{i=1}^{N}(x_i-\\mu)^2}`),
      (i = [
        `\\sigma=\\sqrt{\\frac{\\sum(x_i-\\mu)^2}{N}}`,
        `\\sigma = \\sqrt{E[(X-\\mu)^2]}`,
      ]),
      (a = { sigma: { kind: `number`, defaultValue: 1.5, min: 0, max: 3 } }),
      (o = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
var c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (s(),
      (c = o.parameters.sigma),
      (l = c.min),
      (u = c.max),
      (d = c.defaultValue),
      (f = 0.1),
      (p = 1e-9),
      (m = [-1.4, -0.9, -0.9, -0.3, -0.3, 0, 0.45, 0.9, 1.24]),
      (h = (e, t, n) => Math.min(Math.max(e, t), n)),
      (g = (e) =>
        e.length === 0 ? 0 : e.reduce((e, t) => e + t, 0) / e.length),
      (_ = (e) => {
        if (e.length === 0) return 0;
        let t = g(e),
          n = e.reduce((e, n) => e + (n - t) ** 2, 0) / e.length;
        return Math.sqrt(n);
      }),
      (v = (() => {
        let e = g(m),
          t = m.map((t) => t - e),
          n = _(t);
        return t.map((e) => e / n);
      })()),
      (y = (e) => h(Number.isFinite(e) ? e : d, l, u)),
      (b = (e, t = 5) => {
        let n = y(e);
        return v.map((e) => h(t + e * n, 0, 10));
      }),
      (x = (e, t) =>
        !e || e.length !== 9 || e.some((e) => !Number.isFinite(e))
          ? b(t)
          : e.map((e) => h(e, 0, 10))),
      (S = (e) => {
        let t = Math.min(...e),
          n = Math.max(...e);
        if (n - t > 10.000000001) return null;
        let r = t < 0 ? 0 - t : n > 10 ? 10 - n : 0;
        return e.map((e) => e + r);
      }),
      (C = (e, t) => {
        let n = x(e, t),
          r = y(t),
          i = g(n);
        if (r <= p) return n.map(() => i);
        let a = _(n),
          o =
            a <= p
              ? v.map((e) => i + e * r)
              : n.map((e) => i + (e - i) * (r / a));
        return S(o) || b(r, 5);
      }),
      (w = (e, t, n) => e.map((e, r) => (r === t ? n : e))),
      (T = (e, t, n) => {
        let r = x(e, 1.5),
          i = r[t];
        if (i === void 0) return r;
        let a = h(n, 0, 10),
          o = w(r, t, a);
        if (_(o) <= u + p) return o;
        let s = 0,
          c = 1;
        for (let e = 0; e < 24; e += 1) {
          let e = (s + c) / 2,
            n = i + (a - i) * e,
            o = w(r, t, n);
          _(o) <= u + p ? (s = e) : (c = e);
        }
        return w(r, t, i + (a - i) * s);
      }),
      (E = (e, t = 0.42) => {
        let n = [];
        return [...e]
          .map((e, t) => ({ index: t, value: e }))
          .sort((e, t) => e.value - t.value || e.index - t.index)
          .map(({ index: e, value: r }) => {
            let i = n.findIndex((e) => r - e >= t);
            return (
              i === -1 && (i = n.length),
              (n[i] = r),
              { index: e, value: r, lane: i }
            );
          })
          .sort((e, t) => e.index - t.index);
      }));
  }))();
}
export {
  o as _,
  f as a,
  g as c,
  D as d,
  T as f,
  s as g,
  y as h,
  l as i,
  _ as l,
  x as m,
  d as n,
  E as o,
  C as p,
  u as r,
  h as s,
  c as t,
  b as u,
};
//# sourceMappingURL=model-a45393aa052e.js.map
