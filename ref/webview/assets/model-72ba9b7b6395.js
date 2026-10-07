import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `POPULATION_DENSITY`),
      (n = `population-density-v1`),
      (r = `D = \\frac{P}{A}`),
      (i = {
        population: { kind: `integer`, defaultValue: 5e5, min: 1e3, max: 1e6 },
        landAreaSquareKilometers: {
          kind: `number`,
          defaultValue: 100,
          min: 5,
          max: 1e3,
        },
      }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (o(),
      (s = a.parameters.population),
      (c = a.parameters.landAreaSquareKilometers),
      (l = s.min / c.max),
      (u = s.max / c.min),
      (d = [
        { key: `sparseRural`, lower: l, upper: 50 },
        { key: `village`, lower: 50, upper: 300 },
        { key: `town`, lower: 300, upper: 2500 },
        { key: `city`, lower: 2500, upper: 15e3 },
        { key: `urbanCore`, lower: 15e3, upper: u },
      ]),
      (f = { min: Math.log10(s.min), max: Math.log10(s.max), step: 0.01 }),
      (p = 0.55),
      (m = (2 * Math.log(p / 1)) / Math.log(c.min / c.max)),
      (h = { min: Math.log10(c.min), max: Math.log10(c.max), step: 0.01 }),
      (g = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e, t, n, r) =>
        g(typeof e == `number` && Number.isFinite(e) ? e : t, n, r)),
      (v = (e) => ({
        population: Math.round(_(e.population, s.defaultValue, s.min, s.max)),
        landAreaSquareKilometers: _(
          e.landAreaSquareKilometers,
          c.defaultValue,
          c.min,
          c.max,
        ),
      })),
      (y = (e) => {
        let t = v(e);
        return t.population / t.landAreaSquareKilometers;
      }),
      (b = (e) => Math.log10(Math.max(e, Number.MIN_VALUE))),
      (x = (e) => Math.round(10 ** e / 1e3) * 1e3),
      (S = (e) => Math.max(1, Math.round(10 ** e))),
      (C = (e) =>
        (g(Number.isFinite(e) ? e : s.min, s.min, s.max) / s.max) ** +m),
      (w = (e) =>
        1 *
        (g(Number.isFinite(e) ? e : c.min, c.min, c.max) / c.max) ** (m / 2)),
      (T = (e) => {
        let t = Number.isFinite(e) ? Math.max(0, e) : 0;
        return d.find((e) => t < e.upper) ?? d[d.length - 1];
      }),
      (E = (e) => {
        let t = Number.isFinite(e) ? Math.max(l, e) : l,
          n = d.findIndex((e) => t < e.upper),
          r = n === -1 ? d.length - 1 : n,
          i = d[r],
          a = g(t, i.lower, i.upper),
          o =
            (Math.log10(a) - Math.log10(i.lower)) /
            (Math.log10(i.upper) - Math.log10(i.lower));
        return g((r + (Number.isFinite(o) ? o : 0)) / d.length, 0, 1);
      }));
  }))();
}
export {
  y as a,
  C as c,
  S as d,
  x as f,
  a as g,
  o as h,
  f as i,
  E as l,
  b as m,
  h as n,
  T as o,
  v as p,
  c as r,
  w as s,
  d as t,
  D as u,
};
//# sourceMappingURL=model-72ba9b7b6395.js.map
