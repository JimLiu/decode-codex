import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `RESISTORS_IN_PARALLEL_EQUIVALENT`),
      (n = `resistors-in-parallel-equivalent-v1`),
      (r = `\\frac{1}{R_T} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}`),
      (i = [
        `\\frac{1}{R_T} = \\frac{1}{R_1} + \\frac{1}{R_2}`,
        `\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}`,
      ]),
      (a = {
        r1: { kind: `number`, defaultValue: 8, min: 0.1, max: 1e5 },
        r2: { kind: `number`, defaultValue: 8, min: 0.1, max: 1e5 },
        r3: { kind: `number`, defaultValue: 8, min: 0.1, max: 1e5 },
        voltage: { kind: `number`, defaultValue: 12, min: 0, max: 1e3 },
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
//# sourceMappingURL=type-1994a14ca218.js.map
