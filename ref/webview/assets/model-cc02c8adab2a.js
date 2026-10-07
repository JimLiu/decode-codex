import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `TAXES_AND_SUBSIDIES`),
      (n = `taxes-and-subsidies-v1`),
      (r = {
        subsidy_per_unit: {
          kind: `number`,
          defaultValue: 1.2,
          min: 0,
          max: 4.2,
        },
      }),
      (i = { type: t, version: 5, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      (o = 0.01),
      (s = 8),
      (c = -0.6),
      (l = 2),
      (u = 0.6),
      (d = (e, t, n) => Math.min(n, Math.max(t, e))),
      (f = (e) => (Math.abs(e) < 1e-9 ? 0 : e)),
      (p = (e) => {
        let t = i.parameters.subsidy_per_unit,
          n = Number.isFinite(e.subsidy_per_unit)
            ? e.subsidy_per_unit
            : t.defaultValue;
        return { subsidy_per_unit: f(d(n, t.min, t.max)) };
      }),
      (m = (e) => {
        let { subsidy_per_unit: t } = p(e),
          n = h(5),
          r = (6 + t) / 1.2,
          i = h(r),
          a = g(r);
        return {
          subsidyPerUnit: t,
          originalQuantity: 5,
          originalPrice: n,
          newQuantity: r,
          buyerPrice: i,
          sellerPrice: a,
          quantityIncrease: f(r - 5),
          buyerBenefit: f(n - i),
          sellerBenefit: f(a - n),
        };
      }),
      (h = (e) => s + c * e),
      (g = (e) => l + u * e),
      (_ = (e, t) => g(e) - t),
      (v = (e, t) => Math.max(e, (t - l) / u)));
  }))();
}
export {
  y as a,
  g as c,
  v as i,
  a as l,
  m as n,
  p as o,
  h as r,
  _ as s,
  o as t,
  i as u,
};
//# sourceMappingURL=model-cc02c8adab2a.js.map
