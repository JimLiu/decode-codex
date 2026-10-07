import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `SURFACE_AREA_SPHERE`),
      (n = `surface-area-sphere-v1`),
      (r = `S = 4\\pi r^2`),
      (i = [`S = 4\\pi r^2;`, `a=4pir^2`, `4pir^2=a`, `4pir^2=s`, `4pir^2`]),
      (a = {
        radius: { kind: `number`, defaultValue: 3, min: 0.01, max: 1e4 },
      }),
      (o = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
var c, l;
function u() {
  return (u = e(() => {
    ((c = {
      label: `r`,
      min: 0.5,
      max: 10,
      step: 0.1,
      defaultValue: 3,
      thumbnailDefaultValue: 10,
    }),
      (l = { properties: { radius: c } }));
  }))();
}
export { o as a, s as i, l as n, u as r, c as t };
//# sourceMappingURL=template-c6ddf2ee2bfb.js.map
