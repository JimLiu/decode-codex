import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `CURRENT_TO_MAGNETIC_FIELD`),
      (n = `current-to-magnetic-field-v3`),
      (r = `B = \\frac{\\mu_0 I}{2\\pi r}`),
      (i = {
        currentDirection: {
          kind: `enum`,
          defaultValue: `up`,
          allowedValues: [`up`, `down`],
        },
        currentStrengthAmperes: {
          kind: `number`,
          defaultValue: 5,
          min: 1,
          max: 10,
        },
      }),
      (a = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (o(),
      (s = {
        currentDirection: a.parameters.currentDirection.defaultValue,
        currentStrengthAmperes:
          a.parameters.currentStrengthAmperes.defaultValue,
        allowedDirections: a.parameters.currentDirection.allowedValues,
        minStrength: a.parameters.currentStrengthAmperes.min,
        maxStrength: a.parameters.currentStrengthAmperes.max,
      }),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = (e) => {
        let t = s.allowedDirections.includes(e.currentDirection)
            ? e.currentDirection
            : s.currentDirection,
          n =
            typeof e.currentStrengthAmperes == `number` &&
            Number.isFinite(e.currentStrengthAmperes)
              ? e.currentStrengthAmperes
              : s.currentStrengthAmperes;
        return {
          currentDirection: t,
          currentStrengthAmperes: c(n, s.minStrength, s.maxStrength),
        };
      }),
      (u = (e) => (e === `up` ? `counterclockwise` : `clockwise`)),
      (d = (e, t, n, r) => {
        let i = e === `up` ? -1 : 1,
          a = -n * Math.sin(t) * i,
          o = r * Math.cos(t) * i,
          s = Math.hypot(a, o) || 1;
        return { x: a / s, y: o / s };
      }),
      (f = (e) => c(e, 0, s.maxStrength) / s.maxStrength));
  }))();
}
export { p as a, a as c, f as i, u as n, l as o, d as r, o as s, s as t };
//# sourceMappingURL=model-b39b238c2140.js.map
