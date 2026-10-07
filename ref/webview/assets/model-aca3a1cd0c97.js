import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((t = { min: 52, max: 78, step: 1, defaultValue: 65 }),
      (n = 29.5),
      (r = 40),
      (i = 0.005),
      (a = 250),
      (o = (e, t, n) => Math.min(Math.max(e, t), n)),
      (s = (e, t, n, r) => (Number.isFinite(e) ? o(e ?? t, n, r) : t)),
      (c = (e) => ({
        marketPrice: s(e.marketPrice, t.defaultValue, t.min, t.max),
      })),
      (l = (e) => n + i * (e - r) ** 2),
      (u = (e) => l(e) + a / e),
      (d = (e) => {
        let t = c(e),
          a = (80 + Math.sqrt(r ** 2 + (3 * (t.marketPrice - n)) / i)) / 3,
          o = u(a),
          s = t.marketPrice - o;
        return {
          ...t,
          profitMaximizingOutput: a,
          atcAtProfitMaximizingOutput: o,
          profitPerUnit: s,
          totalProfit: s * a,
        };
      }));
  }))();
}
export { c as i, d as n, f as r, t };
//# sourceMappingURL=model-aca3a1cd0c97.js.map
