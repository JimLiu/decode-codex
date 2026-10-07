import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = { min: 0, max: 1, step: 1 }),
      (n = { min: 5, max: 50, step: 1, unit: `kJ/mol` }),
      (r = { trace: 1, workCost: 20 }),
      (i = (e, t, n) => Math.min(n, Math.max(t, e))),
      (a = (e) => {
        let a = Number.isFinite(e.trace)
            ? Math.round(i(e.trace ?? 1, t.min, t.max))
            : r.trace,
          o = Number.isFinite(e.workCost)
            ? i(e.workCost ?? 20, n.min, n.max)
            : r.workCost,
          s = o + -30,
          c = s < 0,
          l = s === 0,
          u = c ? 1 : l ? 0.82 : 0.82 - 0.3 * ((o - 30) / (n.max - 30));
        return {
          trace: a,
          workCost: o,
          netDeltaG: s,
          isFavorable: c,
          isAtThreshold: l,
          isWorkFocused: a === 1,
          workCompletion: u,
          workEnergyMarks: o / 5,
          hydrolysisEnergyMarks: 6,
        };
      }));
  }))();
}
export { o as a, a as i, t as n, n as r, r as t };
//# sourceMappingURL=model-7164ede642a6.js.map
