import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `AVOGADROS_LAW`),
      (n = `avogadros-law-v1`),
      (r = `\\frac{V_1}{n_1}=\\frac{V_2}{n_2}`),
      (i = {
        reference_amount_mol: {
          kind: `number`,
          defaultValue: 1,
          min: 0.25,
          max: 5,
        },
        reference_volume_l: {
          kind: `number`,
          defaultValue: 22.4,
          min: 1,
          max: 120,
        },
      }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u;
function d() {
  return (d = e(() => {
    (o(),
      (s = a.parameters),
      (c = { defaultValue: 2, min: 0.5, max: 2.5, step: 0.1 }),
      (l = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(r, Math.max(n, e)) : t),
      (u = (e) => {
        let t = l(
            e.reference_amount_mol,
            s.reference_amount_mol.defaultValue,
            s.reference_amount_mol.min,
            s.reference_amount_mol.max,
          ),
          n = l(
            e.reference_volume_l,
            s.reference_volume_l.defaultValue,
            s.reference_volume_l.min,
            s.reference_volume_l.max,
          ),
          r = l(e.amountFactor, c.defaultValue, c.min, c.max);
        return {
          referenceAmount: t,
          referenceVolume: n,
          amountFactor: r,
          amount: t * r,
          volume: n * r,
          volumePerMole: n / t,
          particleCount: Math.round(12 * r),
          pistonFillRatio: r / c.max,
        };
      }));
  }))();
}
export { a, o as i, u as n, d as r, c as t };
//# sourceMappingURL=model-5a84276bd5aa.js.map
