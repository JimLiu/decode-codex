import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `COULOMBS_LAW`),
      (n = `coulombs-law-v2`),
      (r = `F = k\\frac{q_1q_2}{r^2}`),
      (i = [
        `F = k \\frac{q_1 q_2}{r^2}`,
        `F = k_e \\frac{q_1 q_2}{r^2}`,
        `F = \\frac{k q_1 q_2}{r^2}`,
        `E = k\\frac{q}{r^2}`,
        `F = k q_1 q_2 / r^2`,
        `k q_1 q_2 / r^2 = F`,
        `r = \\sqrt{\\frac{k q_1 q_2}{F}}`,
        `q_1 = \\frac{F r^2}{k q_2}`,
        `q_2 = \\frac{F r^2}{k q_1}`,
        `k = \\frac{F r^2}{q_1 q_2}`,
      ]),
      (a = {
        q1: { kind: `number`, defaultValue: 3, min: -1e4, max: 1e4 },
        q2: { kind: `number`, defaultValue: -3, min: -1e4, max: 1e4 },
        distance: { kind: `number`, defaultValue: 4, min: 0.01, max: 1e4 },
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
//# sourceMappingURL=type-98e888d7432f.js.map
