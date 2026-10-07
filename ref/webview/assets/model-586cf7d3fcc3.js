import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `STRAIGHT_LINE_DEPRECIATION`),
      (n = `straight-line-depreciation-v1`),
      (r = `D = \\frac{C-S}{L}`),
      (i = {
        costUsd: { kind: `number`, defaultValue: 6e4, min: 2e4, max: 1e5 },
        salvageFraction: {
          kind: `number`,
          defaultValue: 0.1,
          min: 0,
          max: 0.5,
        },
        usefulLifeYears: { kind: `integer`, defaultValue: 5, min: 3, max: 10 },
        ageFraction: { kind: `number`, defaultValue: 0.4, min: 0, max: 1 },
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
var s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (o(),
      (s = a.parameters.costUsd),
      (c = a.parameters.salvageFraction),
      (l = a.parameters.usefulLifeYears),
      (u = a.parameters.ageFraction),
      (d = {
        costUsd: s.defaultValue,
        salvageFraction: c.defaultValue,
        usefulLifeYears: l.defaultValue,
        ageFraction: u.defaultValue,
      }),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e, t, n, r) =>
        f(typeof e == `number` && Number.isFinite(e) ? e : t, n, r)),
      (m = (e) => ({
        costUsd: p(e.costUsd, s.defaultValue, s.min, s.max),
        salvageFraction: p(e.salvageFraction, c.defaultValue, c.min, c.max),
        usefulLifeYears: Math.round(
          p(e.usefulLifeYears, l.defaultValue, l.min, l.max),
        ),
        ageFraction: p(e.ageFraction, u.defaultValue, u.min, u.max),
      })),
      (h = (e) => {
        let t = m(e),
          n = t.costUsd * t.salvageFraction,
          r = t.costUsd - n,
          i = r / t.usefulLifeYears,
          a = f(
            Math.round(t.ageFraction * t.usefulLifeYears),
            0,
            t.usefulLifeYears,
          ),
          o = a * i,
          s = (e) =>
            e === t.usefulLifeYears ? n : Math.max(n, t.costUsd - e * i),
          c = s(a),
          l = Array.from({ length: t.usefulLifeYears + 1 }, (e, t) => ({
            year: t,
            bookValue: s(t),
          }));
        return {
          ...t,
          salvageValue: n,
          depreciableAmount: r,
          annualDepreciationExpense: i,
          selectedYear: a,
          accumulatedDepreciation: o,
          bookValue: c,
          yearlyBookValues: l,
        };
      }));
  }))();
}
export { o as a, m as i, h as n, a as o, g as r, d as t };
//# sourceMappingURL=model-586cf7d3fcc3.js.map
