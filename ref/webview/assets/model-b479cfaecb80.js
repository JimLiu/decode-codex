import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = { min: 1, max: 9, step: 0.5, defaultValue: 3.5 }),
      (n = (e, t, n) => Math.min(Math.max(e, t), n)),
      (r = (e) => ({
        quantity: Number.isFinite(e.quantity)
          ? n(e.quantity ?? t.defaultValue, t.min, t.max)
          : t.defaultValue,
      })),
      (i = (e) => 9.5 - 0.9 * e),
      (a = (e) => 0.5 + 0.9 * e),
      (o = (e) => {
        let { quantity: t } = r(e),
          n = i(t),
          o = a(t),
          s = t - 5;
        return {
          quantity: t,
          marginalBenefit: n,
          marginalCost: o,
          efficientQuantity: 5,
          efficientValue: 5,
          allocationState:
            Math.abs(s) < 0.01
              ? `efficient`
              : s < 0
                ? `underallocated`
                : `overallocated`,
        };
      }));
  }))();
}
export { s as a, a as i, o as n, r as o, i as r, t };
//# sourceMappingURL=model-b479cfaecb80.js.map
