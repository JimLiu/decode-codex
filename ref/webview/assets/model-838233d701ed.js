import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = {
      label: `D\\;\\text{annual demand}`,
      min: 1e3,
      max: 6e3,
      step: 250,
      defaultValue: 3500,
    }),
      (n = {
        label: `S\\;\\text{order cost}`,
        min: 25,
        max: 225,
        step: 5,
        defaultValue: 120,
      }),
      (r = {
        label: `H\\;\\text{holding cost}`,
        min: 4,
        max: 30,
        step: 1,
        defaultValue: 12,
      }),
      (i = (e, t, n) => Math.min(Math.max(e, t), n)),
      (a = (e, t, n, r) => (Number.isFinite(e) ? i(e ?? t, n, r) : t)),
      (o = (e) => ({
        annualDemand: a(e.annualDemand, t.defaultValue, t.min, t.max),
        orderCost: a(e.orderCost, n.defaultValue, n.min, n.max),
        holdingCost: a(e.holdingCost, r.defaultValue, r.min, r.max),
      })),
      (s = (e) => {
        let t = o(e),
          n = Math.sqrt((2 * t.annualDemand * t.orderCost) / t.holdingCost),
          r = (t.annualDemand * t.orderCost) / n,
          i = (t.holdingCost * n) / 2;
        return {
          ...t,
          eoq: n,
          orderingCostAtEoq: r,
          holdingCostAtEoq: i,
          totalCostAtEoq: r + i,
        };
      }));
  }))();
}
export { c as a, s as i, r as n, o, n as r, t };
//# sourceMappingURL=model-838233d701ed.js.map
