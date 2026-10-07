import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `RADIOMETRIC_DATING`),
      (n = `radiometric-dating-v1`),
      (r = {
        isotope_system: {
          kind: `enum`,
          defaultValue: `carbon-14-to-nitrogen-14`,
          allowedValues: [
            `carbon-14-to-nitrogen-14`,
            `potassium-40-to-argon-40`,
            `uranium-238-to-lead-206`,
          ],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = { min: 0, max: 4, step: 1, defaultValue: 2 }),
      (s = i.parameters.isotope_system.defaultValue),
      (c = 46e8),
      (l = {
        "carbon-14-to-nitrogen-14": {
          parentSymbol: `C-14`,
          convertedSymbol: `C-14`,
          convertedKind: `decayed`,
          materialKind: `once-living`,
          halfLifeYears: 5730,
        },
        "potassium-40-to-argon-40": {
          parentSymbol: `K-40`,
          convertedSymbol: `Ca-40 + Ar-40`,
          convertedKind: `total-daughters`,
          materialKind: `volcanic`,
          halfLifeYears: 125e7,
        },
        "uranium-238-to-lead-206": {
          parentSymbol: `U-238`,
          convertedSymbol: `Pb-206`,
          convertedKind: `daughter`,
          materialKind: `zircon`,
          halfLifeYears: 447e7,
        },
      }),
      (u = Object.keys(l)),
      (d = [
        { elapsedHalfLives: 0, parentPercent: 100, daughterPercent: 0 },
        { elapsedHalfLives: 1, parentPercent: 50, daughterPercent: 50 },
        { elapsedHalfLives: 2, parentPercent: 25, daughterPercent: 75 },
        { elapsedHalfLives: 3, parentPercent: 12.5, daughterPercent: 87.5 },
        { elapsedHalfLives: 4, parentPercent: 6.25, daughterPercent: 93.75 },
      ]),
      (f = (e, t, n) => Math.min(n, Math.max(t, e))),
      (p = (e) => 100 * 2 ** -e),
      (m = (e) => 100 - p(e)),
      (h = (e) => ({
        isotope_system: u.includes(e.isotope_system) ? e.isotope_system : s,
        elapsedHalfLives: Number.isFinite(e.elapsedHalfLives)
          ? f(Math.round(e.elapsedHalfLives), o.min, o.max)
          : o.defaultValue,
      })),
      (g = (e) => {
        let t = h(e),
          n = d[t.elapsedHalfLives] ?? d[o.defaultValue],
          r = l[t.isotope_system];
        return {
          ...t,
          ...n,
          ...r,
          ageYears: t.elapsedHalfLives * r.halfLifeYears,
          isBeyondTerrestrialRange: t.elapsedHalfLives * r.halfLifeYears > c,
        };
      }));
  }))();
}
export {
  g as a,
  p as c,
  i as d,
  s as i,
  h as l,
  o as n,
  m as o,
  u as r,
  _ as s,
  d as t,
  a as u,
};
//# sourceMappingURL=model-d7a1e636d00a.js.map
