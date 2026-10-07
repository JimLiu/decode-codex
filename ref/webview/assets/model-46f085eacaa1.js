import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = { min: -16, max: 16, step: 1, defaultValue: 12 }),
      (n = { min: 0.4, max: 0.75, step: 0.05, defaultValue: 0.6 }),
      (r = { min: 0, max: 210 }),
      (i = 40),
      (a = {
        autonomousShift: t.defaultValue,
        marginalPropensityToConsume: n.defaultValue,
      }),
      (o = (e, t, n) => Math.min(n, Math.max(t, e))),
      (s = (e, t) => (Number.isFinite(e) ? e : t)),
      (c = (e) => ({
        autonomousShift: o(s(e.autonomousShift, t.defaultValue), t.min, t.max),
        marginalPropensityToConsume: o(
          s(e.marginalPropensityToConsume, n.defaultValue),
          n.min,
          n.max,
        ),
      })),
      (l = (e) => {
        let t = c(e),
          n = 1 / (1 - t.marginalPropensityToConsume),
          a = 28 * n,
          o = 28 + t.autonomousShift,
          s = o * n,
          l = Math.max(r.min + 10, s - i),
          u = Math.min(r.max - 8, s + i);
        return {
          ...t,
          baselineEquilibrium: a,
          equilibrium: s,
          equilibriumChange: s - a,
          multiplier: n,
          baselineIntercept: 28,
          shiftedIntercept: o,
          belowOutput: l,
          belowPlannedExpenditure: o + t.marginalPropensityToConsume * l,
          aboveOutput: u,
          abovePlannedExpenditure: o + t.marginalPropensityToConsume * u,
        };
      }));
  }))();
}
export { l as a, n as i, r as n, u as o, a as r, c as s, t };
//# sourceMappingURL=model-46f085eacaa1.js.map
