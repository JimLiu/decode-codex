import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = { min: 20, max: 80, step: 5, defaultValue: 40 }),
      (n = (e, t, n) => Math.min(n, Math.max(t, e))),
      (r = (e) => (e === `floor` ? `floor` : `ceiling`)),
      (i = (e) => ({
        policyType: r(e.policyType),
        controlledPrice: Number.isFinite(e.controlledPrice)
          ? n(e.controlledPrice ?? t.defaultValue, t.min, t.max)
          : t.defaultValue,
      })),
      (a = (e) => {
        let t = i(e),
          n =
            t.policyType === `ceiling`
              ? t.controlledPrice < 50
              : t.controlledPrice > 50;
        if (!n)
          return {
            ...t,
            isBinding: n,
            quantityDemanded: 50,
            quantitySupplied: 50,
            gap: 0,
            outcome: `nonbinding`,
          };
        let r = 100 - t.controlledPrice,
          a = t.controlledPrice,
          o = Math.abs(r - a);
        return {
          ...t,
          isBinding: n,
          quantityDemanded: r,
          quantitySupplied: a,
          gap: o,
          outcome: t.policyType === `ceiling` ? `shortage` : `surplus`,
        };
      }));
  }))();
}
export { i, a as n, o as r, t };
//# sourceMappingURL=model-810f62e56c58.js.map
