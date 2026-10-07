import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = { defaultValue: 4, min: 1, max: 6, step: 0.25 }),
      (n = 2.5),
      (r = (e, t, n) => Math.min(n, Math.max(t, e))),
      (i = (e) => ({
        marketPrice: r(
          Number.isFinite(e.marketPrice) ? e.marketPrice : t.defaultValue,
          t.min,
          t.max,
        ),
      })),
      (a = (e) => 0.7 * e - 0.3),
      (o = (e) => n + 0.08 * (e - 4) ** 2),
      (s = (e) => {
        let { marketPrice: t } = i(e);
        if (t < 2.5)
          return { marketPrice: t, decision: `shutdown`, outputQuantity: 0 };
        let n = (t + 0.3) / 0.7;
        return {
          marketPrice: t,
          decision: t === 2.5 ? `threshold` : `produce`,
          outputQuantity: n,
        };
      }));
  }))();
}
export { c as a, o as i, n, a as o, s as r, i as s, t };
//# sourceMappingURL=model-390bb6a6bec8.js.map
