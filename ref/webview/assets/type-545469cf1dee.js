import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `PV_NRT_EQUATION`),
      (n = `pvnrt-v1`),
      (r = `PV = nRT`),
      (i = [
        `P V = n R T`,
        `P = nRT / V`,
        `P = \\frac{nRT}{V}`,
        `V = nRT / P`,
        `V = \\frac{nRT}{P}`,
        `n = PV / RT`,
        `n = \\frac{PV}{RT}`,
        `T = PV / nR`,
        `T = \\frac{PV}{nR}`,
        `R = PV / nT`,
        `R = \\frac{PV}{nT}`,
      ]),
      (a = {
        P: { kind: `number`, defaultValue: 1, min: 0.01, max: 100 },
        V: { kind: `number`, defaultValue: 24, min: 0.01, max: 1e4 },
        n: { kind: `number`, defaultValue: 1, min: 0.01, max: 1e3 },
        T: { kind: `number`, defaultValue: 298, min: 1, max: 5e3 },
        solveFor: {
          kind: `enum`,
          defaultValue: `P`,
          allowedValues: [`P`, `V`, `n`, `T`],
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
//# sourceMappingURL=type-545469cf1dee.js.map
