import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `LD50_DOSE_RESPONSE_CURVE`),
      (n = `ld50-dose-response-curve-v1`),
      (r = {
        reference_ld50_mg_per_kg: {
          kind: `number`,
          defaultValue: 100,
          min: 3,
          max: 300,
        },
        comparison_ld50_mg_per_kg: {
          kind: `number`,
          defaultValue: 30,
          min: 3,
          max: 300,
        },
      }),
      (i = { type: t, version: 5, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = i.parameters.reference_ld50_mg_per_kg),
      (s = i.parameters.comparison_ld50_mg_per_kg),
      (c = { min: o.min, max: o.max, defaultValue: o.defaultValue }),
      (l = { min: s.min, max: s.max, defaultValue: s.defaultValue }),
      (u = { min: 1, max: 1e3, defaultValue: 30 }),
      (d = 0.01),
      (f = (e, t, n) => Math.min(n, Math.max(t, e))),
      (p = (e, t, n, r) => (Number.isFinite(e) ? f(e ?? t, n, r) : t)),
      (m = (e) => ({
        reference_ld50_mg_per_kg: p(
          e.reference_ld50_mg_per_kg,
          c.defaultValue,
          c.min,
          c.max,
        ),
        comparison_ld50_mg_per_kg: p(
          e.comparison_ld50_mg_per_kg,
          l.defaultValue,
          l.min,
          l.max,
        ),
        administeredDoseMgPerKg: p(
          e.administeredDoseMgPerKg,
          u.defaultValue,
          u.min,
          u.max,
        ),
      })),
      (h = (e, t) =>
        100 / (1 + Math.exp(-4 * (Math.log10(e) - Math.log10(t))))),
      (g = (e) =>
        Array.from({ length: 121 }, (t, n) => {
          let r = 0 + (3 * n) / 120;
          return { x: r, y: h(10 ** r, e) };
        })),
      (_ = (e) => {
        let t = m(e),
          n =
            t.reference_ld50_mg_per_kg < t.comparison_ld50_mg_per_kg
              ? `reference`
              : t.comparison_ld50_mg_per_kg < t.reference_ld50_mg_per_kg
                ? `comparison`
                : `equal`;
        return {
          ...t,
          referenceMortalityPercent: h(
            t.administeredDoseMgPerKg,
            t.reference_ld50_mg_per_kg,
          ),
          comparisonMortalityPercent: h(
            t.administeredDoseMgPerKg,
            t.comparison_ld50_mg_per_kg,
          ),
          moreToxic: n,
        };
      }));
  }))();
}
export {
  _ as a,
  m as c,
  c as i,
  a as l,
  u as n,
  g as o,
  d as r,
  v as s,
  l as t,
  i as u,
};
//# sourceMappingURL=model-5e134de0146d.js.map
