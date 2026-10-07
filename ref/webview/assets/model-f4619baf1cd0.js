import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((t = [`elastic`, `inelastic`]),
      (n = { defaultValue: -0.5, min: -2, max: 2, step: 0.1 }),
      (r = 5),
      (i = 6),
      (a = 3),
      (o = 9),
      (s = 0),
      (c = 10),
      (l = (e) => typeof e == `string` && t.includes(e)),
      (u = (e) => ({
        initial_elasticity: l(e.initial_elasticity)
          ? e.initial_elasticity
          : `elastic`,
        price_change:
          typeof e.price_change == `number` && Number.isFinite(e.price_change)
            ? Math.min(n.max, Math.max(n.min, e.price_change))
            : n.defaultValue,
      })),
      (d = (e) => {
        let t = u(e),
          n = t.initial_elasticity === `elastic` ? -0.55 : -1.7,
          a = (e) => r + (e - i) / n,
          o = i,
          s = i + t.price_change,
          c = a(o),
          l = a(s),
          d =
            t.price_change < 0
              ? `decrease`
              : t.price_change > 0
                ? `increase`
                : `unchanged`;
        return {
          elasticity: t.initial_elasticity,
          priceChange: d,
          startPrice: o,
          endPrice: s,
          startQuantity: c,
          endQuantity: l,
          lowQuantity: Math.min(c, l),
          highQuantity: Math.max(c, l),
          quantityChange: Math.abs(l - c),
          slope: n,
        };
      }),
      (f = (e) => {
        let t = (t) => r + (t - i) / e.slope,
          n = (t) => i + e.slope * (t - r),
          l = Math.max(s, t(o)),
          u = Math.min(c, t(a));
        return { from: { x: l, y: n(l) }, to: { x: u, y: n(u) } };
      }));
  }))();
}
export { p as a, f as i, n, u as o, d as r, t };
//# sourceMappingURL=model-f4619baf1cd0.js.map
