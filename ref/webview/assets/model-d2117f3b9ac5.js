import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = { defaultValue: -8, min: -11, max: -5, step: 0.1 }),
      (n = { defaultValue: 0, min: 0, max: 2, step: 1 }),
      (r = (e, t, n) => Math.min(n, Math.max(t, e))),
      (i = (e) => ({
        logConcentration: Number.isFinite(e.logConcentration)
          ? r(e.logConcentration ?? t.defaultValue, t.min, t.max)
          : t.defaultValue,
        comparison: Number.isFinite(e.comparison)
          ? Math.round(r(e.comparison ?? n.defaultValue, n.min, n.max))
          : n.defaultValue,
      })),
      (a = (e, t, n) => n / (1 + 10 ** (t - e))),
      (o = (e) => {
        let t = i(e),
          n = t.comparison === 0 ? -7 : t.comparison === 1 ? -8 : -9,
          r = t.comparison === 0 ? 100 : 60;
        return {
          ...t,
          drugA: {
            ec50Log: -8,
            emax: 100,
            halfMax: 50,
            response: a(t.logConcentration, -8, 100),
          },
          drugB: {
            ec50Log: n,
            emax: r,
            halfMax: r / 2,
            response: a(t.logConcentration, n, r),
          },
        };
      }),
      (s = (e, n) =>
        Array.from({ length: 121 }, (r, i) => {
          let o = t.min + i * 0.05;
          return { x: o, y: a(o, e, n) };
        })));
  }))();
}
export { c as a, s as i, t as n, i as o, o as r, n as t };
//# sourceMappingURL=model-d2117f3b9ac5.js.map
