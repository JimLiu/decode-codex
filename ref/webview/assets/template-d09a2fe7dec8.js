import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `CIRCLE_CIRCUMFERENCE`),
      (n = `circle-circumference-v1`),
      (r = `C = 2\\pi r`),
      (i = [
        `2\\pi r = C`,
        `C = \\pi d`,
        `\\pi d = C`,
        `r = \\frac{C}{2\\pi}`,
        `d = \\frac{C}{\\pi}`,
      ]),
      (a = {
        radius: { kind: `number`, defaultValue: 3, min: 0.01, max: 1e4 },
      }),
      (o = {
        type: t,
        version: 5,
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
    (s(),
      (c = {
        label: `r`,
        min: 0.5,
        max: 20,
        step: 0.1,
        defaultValue: o.parameters.radius.defaultValue,
        thumbnailDefaultValue: 3,
      }),
      (l = { properties: { radius: c } }));
  }))();
}
export { o as a, s as i, c as n, u as r, l as t };
//# sourceMappingURL=template-d09a2fe7dec8.js.map
