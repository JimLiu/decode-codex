import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((t = { min: 2, max: 16, step: 0.5, defaultValue: 7 }),
      (n = 2.5),
      (r = 9),
      (i = 1),
      (a = 0.4),
      (o = (e, t, n) => Math.min(Math.max(e, t), n)),
      (s = (e, t, n, r) => (Number.isFinite(e) ? o(e ?? t, n, r) : t)),
      (c = (e) => ({
        quotaUnits: s(e.quotaUnits, t.defaultValue, t.min, t.max),
      })),
      (l = (e) => (r - e) / a),
      (u = (e) => (e - i) / a),
      (d = (e) => r - a * e),
      (f = (e) => i + a * e),
      (p = (e) => {
        let t = c(e),
          r = u(n),
          i = l(n),
          o = i - r,
          s = t.quotaUnits < o,
          d = s ? (10 - a * t.quotaUnits) / 2 : n,
          f = u(d),
          p = l(d),
          m = p - f,
          h = (d - n) * m,
          g = s ? ((d - n) * (o - m)) / 2 : 0;
        return {
          quotaUnits: t.quotaUnits,
          worldPrice: n,
          quotaPrice: d,
          freeTradeSupply: r,
          freeTradeDemand: i,
          domesticSupply: f,
          domesticDemand: p,
          imports: m,
          freeTradeImports: o,
          quotaRent: h,
          deadweightLoss: g,
          isBinding: s,
        };
      }));
  }))();
}
export { m as a, f as i, p as n, c as o, d as r, t };
//# sourceMappingURL=model-4103c7cd2d50.js.map
