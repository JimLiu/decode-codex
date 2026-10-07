import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `CROSS_PRICE_ELASTICITY`),
      (n = `cross-price-elasticity-v2`),
      (r = `E_{xy} = \\frac{\\%\\Delta Q_x}{\\%\\Delta P_y}`),
      (i = {
        relationship: {
          kind: `enum`,
          defaultValue: `substitutes`,
          allowedValues: [`substitutes`, `complements`],
        },
        priceChangeDirection: {
          kind: `enum`,
          defaultValue: `increase`,
          allowedValues: [`increase`, `decrease`],
        },
        priceChangeMagnitudePercent: {
          kind: `number`,
          defaultValue: 30,
          min: 5,
          max: 60,
        },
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
var s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      (s = { complements: `complements`, substitutes: `substitutes` }),
      (c = a.parameters.relationship),
      (l = a.parameters.priceChangeDirection),
      (u = a.parameters.priceChangeMagnitudePercent),
      (d = c.allowedValues),
      (f = l.allowedValues),
      (p = { min: 0, max: d.length - 1, step: 1 }),
      (m = (e) => Math.max(0, d.indexOf(e))),
      (h = (e) =>
        d[Math.min(Math.max(Math.round(e), p.min), p.max)] ?? _.relationship),
      (g = { min: u.min, max: u.max, step: 5, defaultValue: u.defaultValue }),
      (_ = {
        relationship: c.defaultValue,
        priceChangeDirection: l.defaultValue,
        priceChangeMagnitudePercent: g.defaultValue,
      }),
      (v = { quantityMin: 0, quantityMax: 100, priceMin: 0, priceMax: 100 }),
      (y = 0.8),
      (b = 80),
      (x = 0.6),
      (S = (e, t, n) => Math.min(Math.max(e, t), n)),
      (C = (e) => (typeof e == `string` && d.includes(e) ? e : _.relationship)),
      (w = (e) =>
        typeof e == `string` && f.includes(e) ? e : _.priceChangeDirection),
      (T = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? S(e, g.min, g.max)
          : g.defaultValue),
      (E = (e) => ({
        relationship: C(e.relationship),
        priceChangeDirection: w(e.priceChangeDirection),
        priceChangeMagnitudePercent: T(e.priceChangeMagnitudePercent),
      })),
      (D = (e, t) => b - x * e + x * t),
      (O = (e) => {
        let t = E(e),
          n = (t.relationship === s.substitutes ? 1 : -1) * y,
          r =
            t.priceChangeMagnitudePercent *
            (t.priceChangeDirection === `increase` ? 1 : -1),
          i = n * r,
          a = 30 / x,
          o = (i / 100) * a,
          c = a + o;
        return {
          relationship: t.relationship,
          elasticity: n,
          priceChangePercent: r,
          quantityChangePercent: i,
          baselineQuantity: a,
          shiftedQuantity: c,
          curveShift: o,
          shiftDirection: o > 0 ? `right` : `left`,
        };
      }));
  }))();
}
export {
  p as a,
  h as c,
  E as d,
  o as f,
  s as i,
  m as l,
  f as n,
  O as o,
  a as p,
  g as r,
  D as s,
  v as t,
  k as u,
};
//# sourceMappingURL=model-71c00d3e4c5e.js.map
