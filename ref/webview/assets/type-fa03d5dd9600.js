import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `CHARLES_LAW`),
      (n = `charles-law-v1`),
      (r = `\\frac{V_1}{T_1} = \\frac{V_2}{T_2}`),
      (i = [
        `V_1/T_1 = V_2/T_2`,
        `v1/t1=v2/t2`,
        `v2/t2=v1/t1`,
        `v/t=k`,
        `k=v/t`,
        `v=kt`,
        `kt=v`,
      ]),
      (a = {
        v1: { kind: `number`, defaultValue: 12, min: 0.01, max: 1e4 },
        t1: { kind: `number`, defaultValue: 300, min: 1, max: 5e3 },
        v2: { kind: `number`, defaultValue: 18, min: 0.01, max: 1e4 },
        t2: { kind: `number`, defaultValue: 450, min: 1, max: 5e3 },
        solveFor: {
          kind: `enum`,
          defaultValue: `v2`,
          allowedValues: [`v1`, `t1`, `v2`, `t2`],
        },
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
//# sourceMappingURL=type-fa03d5dd9600.js.map
