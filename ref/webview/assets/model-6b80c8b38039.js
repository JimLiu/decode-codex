import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = { defaultValue: 4.5, min: 3, max: 7, step: 0.5 }),
      (n = { defaultValue: 0, min: 0, max: 2, step: 1 }),
      (r = { 0: 1.45, 1: 1, 2: 0.45 }),
      (i = (e, t, n) => Math.min(n, Math.max(t, e))),
      (a = (e) => {
        let t = Math.round(Number(e));
        return i(Number.isFinite(t) ? t : n.defaultValue, n.min, n.max);
      }),
      (o = (e) => ({
        price: i(
          Number.isFinite(e.price) ? Number(e.price) : t.defaultValue,
          t.min,
          t.max,
        ),
        elasticityMode: a(e.elasticityMode),
      })),
      (s = (e, t) => {
        let n = r[t];
        return 6 * (e / 5) ** -n;
      }),
      (c = (e) =>
        Array.from({ length: 73 }, (t, n) => {
          let r = 2.4 + (6.1 * n) / 72;
          return { x: s(r, e), y: r };
        }).reverse()),
      (l = (e) => {
        let t = s(e.price, e.elasticityMode),
          n = e.price * t,
          r =
            Math.abs(n - 30) < 0.01 ? `unchanged` : n > 30 ? `higher` : `lower`,
          i =
            Math.abs(e.price - 5) < 0.01
              ? `unchanged`
              : e.price > 5
                ? `higher`
                : `lower`;
        return {
          ...e,
          quantity: t,
          revenue: n,
          referenceRevenue: 30,
          revenueDirection: r,
          priceDirection: i,
          referenceQuantity: 6,
        };
      }));
  }))();
}
export { u as a, c as i, t as n, o, l as r, n as t };
//# sourceMappingURL=model-6b80c8b38039.js.map
