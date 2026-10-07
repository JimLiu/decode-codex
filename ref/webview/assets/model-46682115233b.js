import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((t = { demand_change: 0, cost_change: 0 }),
      (n = { min: -16, max: 16, step: 1 }),
      (r = 0.55),
      (i = 0.55),
      (a = 34),
      (o = 46),
      (s = a - i * o),
      (c = (e) =>
        typeof e == `number` && Number.isFinite(e)
          ? Math.max(n.min, Math.min(n.max, e))
          : 0),
      (l = (e) => ({
        demand_change: c(e.demand_change),
        cost_change: c(e.cost_change),
      })),
      (u = (e, t) => {
        let n = e - o;
        return a + t + (n * n) / 190;
      }),
      (d = (e) => {
        let t = l(e),
          n = 96 + t.demand_change,
          i = n,
          a = s + t.cost_change,
          o = t.cost_change,
          c = (i - a) / 1.6500000000000001,
          d = n - r * c,
          f = u(c, o),
          p = d - f;
        return {
          demandChange: t.demand_change,
          costChange: t.cost_change,
          demandIntercept: n,
          marginalRevenueIntercept: i,
          marginalCostIntercept: a,
          atcOffset: o,
          quantity: c,
          price: d,
          averageTotalCost: f,
          profitPerUnit: p,
          totalProfit: c * p,
        };
      }),
      (f = (e) =>
        Array.from({ length: 51 }, (e, t) => t * 2).map((t) => ({
          x: t,
          y: u(t, e),
        }))));
  }))();
}
export { p as a, f as i, n, l as o, d as r, t };
//# sourceMappingURL=model-46682115233b.js.map
