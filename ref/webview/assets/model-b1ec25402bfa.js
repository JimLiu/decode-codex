import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = {
      label: `r`,
      min: 0,
      max: 20,
      step: 0.5,
      defaultValue: 8,
      thumbnailDefaultValue: 14,
    }),
      (n = {
        label: `n`,
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 5,
        thumbnailDefaultValue: 8,
      }),
      (r = { properties: { discountRate: t, years: n } }),
      (i = (e, t, n) => Math.min(Math.max(e, t), n)),
      (a = (e, t) => (Number.isFinite(e) ? e : t)),
      (o = (e) => ({
        discountRate: i(a(e.discountRate, t.defaultValue), t.min, t.max),
        years: Math.round(i(a(e.years, n.defaultValue), n.min, n.max)),
      })),
      (s = (e) => {
        let t = o(e),
          n = 1 / (1 + t.discountRate / 100) ** t.years,
          r = 100 * n;
        return { ...t, discountFactor: n, presentValue: r };
      }));
  }))();
}
export { c as a, s as i, r as n, o, n as r, t };
//# sourceMappingURL=model-b1ec25402bfa.js.map
