import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = {
      label: `F\\;\\text{fixed cost}`,
      min: 0,
      max: 1e3,
      step: 25,
      defaultValue: 600,
    }),
      (n = {
        label: `v\\;\\text{unit cost}`,
        min: 0,
        max: 40,
        step: 1,
        defaultValue: 15,
      }),
      (r = {
        label: `p\\;\\text{price}`,
        min: 5,
        max: 60,
        step: 1,
        defaultValue: 35,
      }),
      (i = (e, t, n) => Math.min(Math.max(e, t), n)),
      (a = (e, t, n, r) => (Number.isFinite(e) ? i(e ?? t, n, r) : t)),
      (o = (e) => ({
        fixedCost: a(e.fixedCost, t.defaultValue, t.min, t.max),
        variableCost: a(e.variableCost, n.defaultValue, n.min, n.max),
        price: a(e.price, r.defaultValue, r.min, r.max),
      })),
      (s = (e) => {
        let t = o(e),
          n = t.price - t.variableCost,
          r = n > 0,
          i = r ? t.fixedCost / n : null,
          a = i === null ? null : i * t.price;
        return {
          ...t,
          contributionMargin: n,
          breakEvenQuantity: i,
          breakEvenRevenue: a,
          hasBreakEven: r,
        };
      }));
  }))();
}
export { c as a, s as i, r as n, o, n as r, t };
//# sourceMappingURL=model-ee512c0edf31.js.map
