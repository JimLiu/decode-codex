import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `INITIAL_RATE_EXPERIMENT`),
      (n = `initial-rate-experiment-v1`),
      (r = `\\frac{r_{0,2}}{r_{0,1}}=\\left(\\frac{[X]_{0,2}}{[X]_{0,1}}\\right)^p`),
      (i = {
        order_a: {
          kind: `enum`,
          defaultValue: `first`,
          allowedValues: [`zero`, `first`, `second`],
        },
        order_b: {
          kind: `enum`,
          defaultValue: `second`,
          allowedValues: [`zero`, `first`, `second`],
        },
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
var s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    if (
      (o(),
      (s = (e) => e === `zero` || e === `first` || e === `second`),
      (c = (e) => e === `A` || e === `B`),
      (l = a.parameters.order_a),
      (u = a.parameters.order_b),
      !s(l.defaultValue) ||
        !s(u.defaultValue) ||
        !l.allowedValues.every(s) ||
        !u.allowedValues.every(s))
    )
      throw Error(`Initial-rate experiment manifest contains an invalid order`);
    ((d = { defaultValue: 2, min: 1, max: 4, step: 1 }),
      (f = {
        order_a: l.defaultValue,
        order_b: u.defaultValue,
        variedReactant: `A`,
        concentrationMultiplier: d.defaultValue,
      }),
      (p = (e) =>
        Number.isFinite(e)
          ? Math.min(d.max, Math.max(d.min, Math.round(e)))
          : d.defaultValue),
      (m = (e) => ({
        order_a: s(e.order_a) ? e.order_a : f.order_a,
        order_b: s(e.order_b) ? e.order_b : f.order_b,
        variedReactant: c(e.variedReactant)
          ? e.variedReactant
          : f.variedReactant,
        concentrationMultiplier: p(e.concentrationMultiplier),
      })),
      (h = { zero: 0, first: 1, second: 2 }),
      (g = (e) => {
        let t = m(e),
          n = t.variedReactant === `A` ? t.order_a : t.order_b,
          r = h[n],
          i = t.concentrationMultiplier ** r;
        return {
          safeValues: t,
          variedReactant: t.variedReactant,
          heldReactant: t.variedReactant === `A` ? `B` : `A`,
          order: n,
          exponent: r,
          concentrationRatio: t.concentrationMultiplier,
          baselineRate: 1,
          comparisonRate: i,
          rateRatio: i,
          tangentEndTime: Math.min(1.15, 3.8 / i),
          canInferOrder: t.concentrationMultiplier > 1,
        };
      }),
      (_ = (e, t) => 5 * (1 - Math.exp((-t * e) / 5))),
      (v = (e) =>
        Array.from({ length: 121 }, (t, n) => {
          let r = (4 * n) / 120;
          return { x: r, y: _(r, e) };
        })));
  }))();
}
export {
  y as a,
  o as c,
  v as i,
  a as l,
  f as n,
  _ as o,
  g as r,
  m as s,
  d as t,
};
//# sourceMappingURL=model-353d6b580655.js.map
