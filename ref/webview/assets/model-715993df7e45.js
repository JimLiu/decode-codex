import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `VAPOR_PRESSURE_LOWERING`),
      (n = `vapor-pressure-lowering-v1`),
      (r = `P_{\\mathrm{solution}}=X_{\\mathrm{solvent}}P^\\circ_{\\mathrm{solvent}}`),
      (i = {
        pure_solvent_vapor_pressure_kpa: {
          kind: `number`,
          defaultValue: 100,
          min: 10,
          max: 200,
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
var s, c, l, u, d;
function f() {
  return (f = e(() => {
    (o(),
      (s = a.parameters.pure_solvent_vapor_pressure_kpa),
      (c = { defaultValue: 0.4, min: 0, max: 1, step: 0.01 }),
      (l = (e, t) => (Number.isFinite(e) ? e : t)),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e) => {
        let t = u(
            l(e.pure_solvent_vapor_pressure_kpa, s.defaultValue),
            s.min,
            s.max,
          ),
          n = u(l(e.soluteMoleFraction, c.defaultValue), c.min, c.max),
          r = 1 - n;
        return {
          purePressureKpa: t,
          soluteFraction: n,
          solventFraction: r,
          solutionPressureKpa: r * t,
          loweringKpa: n * t,
        };
      }));
  }))();
}
export { o as a, f as i, c as n, a as o, d as r, s as t };
//# sourceMappingURL=model-715993df7e45.js.map
