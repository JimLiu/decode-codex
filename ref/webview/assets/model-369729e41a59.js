import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = { min: 25, max: 60, step: 1, defaultValue: 42 }),
      (n = { min: 1.8, max: 2.5, step: 0.1, defaultValue: 2 }),
      (r = (e, t, n) => Math.min(Math.max(e, t), n)),
      (i = (e, t, n, i) => (Number.isFinite(e) ? r(e ?? t, n, i) : t)),
      (a = (e) => ({
        wage: i(e.wage, t.defaultValue, t.min, t.max),
        outputPrice: i(e.outputPrice, n.defaultValue, n.min, n.max),
      })),
      (o = (e) => {
        let t = a(e),
          i = t.outputPrice / n.defaultValue,
          o = 75 * i,
          s = 15 * i,
          c = ((o - t.wage) / (o - s)) * 100,
          l = r(c, 0, 100);
        return {
          ...t,
          mrpIntercept: o,
          mrpAtHundred: s,
          employment: l,
          hasInteriorIntersection: c >= 0 && c <= 100,
        };
      }));
  }))();
}
export { a, s as i, t as n, o as r, n as t };
//# sourceMappingURL=model-369729e41a59.js.map
