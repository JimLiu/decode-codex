import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `TAX_INCIDENCE_AND_ELASTICITY`),
      (n = `tax-incidence-and-elasticity-v1`),
      (r = {
        taxPerUnit: { kind: `number`, defaultValue: 10, min: 5, max: 35 },
        relativeElasticity: {
          kind: `enum`,
          defaultValue: `balanced`,
          allowedValues: [
            `balanced`,
            `demand_more_inelastic`,
            `supply_more_inelastic`,
          ],
        },
      }),
      (i = { type: t, version: 5, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = {
        taxPerUnit: i.parameters.taxPerUnit.defaultValue,
        relativeElasticity: i.parameters.relativeElasticity.defaultValue,
      }),
      (s = {
        min: i.parameters.taxPerUnit.min,
        max: i.parameters.taxPerUnit.max,
        step: 1,
      }),
      (c = { xMin: 0, xMax: 100, yMin: 0, yMax: 100 }),
      (l = 58),
      (u = 50),
      (d = {
        balanced: { demandSlope: 0.6, supplySlope: 0.6 },
        demand_more_inelastic: { demandSlope: 1, supplySlope: 0.35 },
        supply_more_inelastic: { demandSlope: 0.35, supplySlope: 1 },
      }),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e) =>
        typeof e == `string` &&
        i.parameters.relativeElasticity.allowedValues.includes(e)),
      (m = (e) => ({
        taxPerUnit: Number.isFinite(e.taxPerUnit)
          ? f(
              e.taxPerUnit,
              i.parameters.taxPerUnit.min,
              i.parameters.taxPerUnit.max,
            )
          : o.taxPerUnit,
        relativeElasticity: p(e.relativeElasticity)
          ? e.relativeElasticity
          : o.relativeElasticity,
      })),
      (h = (e) => {
        let t = m(e),
          { demandSlope: n, supplySlope: r } = d[t.relativeElasticity],
          i = l - t.taxPerUnit / (n + r),
          a = n * (l - i),
          o = r * (l - i),
          s = u + a,
          c = u - o,
          f = l - i;
        return {
          ...t,
          demandSlope: n,
          supplySlope: r,
          untaxedQuantity: l,
          untaxedPrice: u,
          taxedQuantity: i,
          buyerPrice: s,
          sellerPrice: c,
          buyerBurden: a,
          sellerBurden: o,
          buyerTaxRevenue: a * i,
          sellerTaxRevenue: o * i,
          taxRevenue: t.taxPerUnit * i,
          deadweightLoss: (t.taxPerUnit * f) / 2,
        };
      }),
      (g = (e, t) => u + t.demandSlope * (l - e)),
      (_ = (e, t) => u + t.supplySlope * (e - l)));
  }))();
}
export {
  g as a,
  m as c,
  h as i,
  a as l,
  c as n,
  _ as o,
  s as r,
  v as s,
  o as t,
  i as u,
};
//# sourceMappingURL=model-49a33d251c4c.js.map
