import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n;
function r() {
  return (r = e(() => {
    ((t = {
      label: `r`,
      min: 0.5,
      max: 10,
      step: 0.1,
      defaultValue: 3,
      thumbnailDefaultValue: 10,
    }),
      (n = { properties: { radius: t } }));
  }))();
}
var i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((i = `SPHERE_VOLUME`),
      (a = `sphere-volume-v1`),
      (o = `V = \\frac{4}{3}\\pi r^3`),
      (s = [`4/3pir^3=v`, `4/3pir^3`]),
      (c = {
        radius: { kind: `number`, defaultValue: 3, min: 0.01, max: 1e4 },
      }),
      (l = {
        type: i,
        version: 4,
        thumbnailAssetKey: a,
        canonicalFormula: o,
        canonicalFormulaAliases: s,
        parameters: c,
      }));
  }))();
}
export { r as a, n as i, l as n, t as r, u as t };
//# sourceMappingURL=type-6b1390f6b07f.js.map
