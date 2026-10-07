import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = { min: -100, max: 100, step: 5, defaultValue: 40 }),
      (n = { min: 0, max: 100 }),
      (r = 0.75),
      (i = { policy_size: t.defaultValue }),
      (a = (e, t, n) => Math.min(n, Math.max(t, e))),
      (o = (e, t) => (Number.isFinite(e) ? e : t)),
      (s = (e) => ({
        policy_size: a(o(e.policy_size, t.defaultValue), t.min, t.max),
      })),
      (c = (e) => {
        let t = (e - 14) / 1.75;
        return { output: t, priceLevel: 14 + r * t };
      }),
      (l = (e) => {
        let n = s(e),
          r = n.policy_size > 0,
          i = (n.policy_size / t.max) * 30,
          a = 102 + i,
          o = c(102),
          l = c(a),
          u = l.output - 65;
        return {
          ...n,
          isExpansionary: r,
          signedShift: i,
          shiftedAdIntercept: a,
          originalOutput: o.output,
          originalPriceLevel: o.priceLevel,
          output: l.output,
          priceLevel: l.priceLevel,
          gap: u,
          gapType:
            Math.abs(u) < 0.25
              ? `none`
              : u < 0
                ? `recessionary`
                : `inflationary`,
        };
      }));
  }))();
}
export { l as a, r as i, i as n, u as o, t as r, s, n as t };
//# sourceMappingURL=model-e92d364c8275.js.map
