import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `UNIT_CIRCLE`),
      (n = `unit-circle-v1`),
      (r = `x^2 + y^2 = 1`),
      (i = [
        `1 = x^2 + y^2`,
        `x^2 + y^2 = 1^2`,
        `(x-0)^2 + (y+0)^2 = 1`,
        `(\\cos\\theta, \\sin\\theta)`,
      ]),
      (a = {
        angleDeg: { kind: `number`, defaultValue: 45, min: -36e3, max: 36e3 },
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
export { o as n, s as t };
//# sourceMappingURL=type-4677b661e846.js.map
