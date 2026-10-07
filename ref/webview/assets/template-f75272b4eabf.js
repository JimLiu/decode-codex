import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `CIRCLE_AREA`),
      (n = `circle-area-v1`),
      (r = `A = \\pi r^2`),
      (i = [
        `A = \\frac{\\pi d^2}{4}`,
        `\\pi r^2`,
        `\\frac{\\pi d^2}{4}`,
        `pir^2=a`,
        `pid^2/4=a`,
      ]),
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
export { o as a, s as i, c as n, u as r, l as t };
//# sourceMappingURL=template-f75272b4eabf.js.map
