import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = { min: 2, max: 10, step: 0.5 }),
      (n = { wageFloor: 7 }),
      (r = 5),
      (i = (e, t, n) => Math.min(n, Math.max(t, e))),
      (a = (e) => ({
        wageFloor: i(
          Number.isFinite(e.wageFloor) ? Number(e.wageFloor) : n.wageFloor,
          t.min,
          t.max,
        ),
      })),
      (o = (e) => {
        let t = a(e),
          n = r,
          o = t.wageFloor - n,
          s =
            Math.abs(o) < 0.01
              ? `equilibrium`
              : o > 0
                ? `binding`
                : `nonbinding`,
          c = i(6 - o * 0.8, 1, 10),
          l = i(6 + o * 0.8, 1, 10),
          u = s === `binding` ? l - c : 0;
        return {
          equilibriumWage: n,
          equilibriumEmployment: 6,
          laborDemanded: c,
          laborSupplied: l,
          employment: s === `binding` ? c : 6,
          unemploymentGap: u,
          status: s,
        };
      }));
  }))();
}
export { a, s as i, t as n, o as r, n as t };
//# sourceMappingURL=model-35b78974597f.js.map
