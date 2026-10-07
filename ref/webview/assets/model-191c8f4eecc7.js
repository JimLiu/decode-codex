import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = { regulation: `fair_return` }),
      (n = (e) => 10 - 0.75 * e),
      (r = (e) => 1.7 + 0.1 * e),
      (i = (e) => 6.5 - 0.22 * e + 2 / (e + 1)),
      (a = (e, t) => {
        let n = 1,
          r = 11;
        for (let i = 0; i < 40; i += 1) {
          let i = (n + r) / 2;
          e(i) - t(i) > 0 ? (n = i) : (r = i);
        }
        return (n + r) / 2;
      }),
      (o = a(n, i)),
      (s = a(n, r)),
      (c = (e) => ({
        regulation:
          e.regulation === `marginal_cost` ? `marginal_cost` : `fair_return`,
      })),
      (l = (e) => {
        let { regulation: t } = c(e),
          a = t === `fair_return` ? o : s;
        return {
          regulation: t,
          quantity: a,
          price: n(a),
          averageTotalCost: i(a),
          marginalCost: r(a),
          isAllocativelyEfficient: t === `marginal_cost`,
        };
      }),
      (u = {
        demand: n,
        marginalRevenue: (e) => 10 - 1.5 * e,
        marginalCost: r,
        averageTotalCost: i,
      }));
  }))();
}
export { c as a, d as i, u as n, l as r, t };
//# sourceMappingURL=model-191c8f4eecc7.js.map
