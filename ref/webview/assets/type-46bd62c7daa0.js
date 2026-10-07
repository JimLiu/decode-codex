import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `QUADRATIC_FORMULA`),
      (n = `quadratic-formula-v1`),
      (r = `x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}`),
      (i = [`x = (-b \\pm \\sqrt{b^2 - 4ac})/(2a)`]),
      (a = {
        a: {
          kind: `number`,
          defaultValue: 1,
          min: -5,
          max: 5,
          multipleOf: 0.5,
        },
        b: {
          kind: `number`,
          defaultValue: 0,
          min: -5,
          max: 5,
          multipleOf: 0.5,
        },
        c: {
          kind: `number`,
          defaultValue: -4,
          min: -5,
          max: 5,
          multipleOf: 0.5,
        },
      }),
      (o = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=type-46bd62c7daa0.js.map
