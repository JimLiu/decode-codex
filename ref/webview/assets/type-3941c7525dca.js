import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `STANDARD_SCORE_Z`),
      (n = `standard-score-z-v1`),
      (r = `z = \\frac{x - \\mu}{\\sigma}`),
      (i = [
        `z = \\frac{x - \\bar{x}}{s}`,
        `z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}`,
        `z = \\frac{\\bar{x} - \\mu0}{\\sigma / \\sqrt{n}}`,
      ]),
      (a = {
        x: { kind: `number`, defaultValue: 1.2, min: -4, max: 4 },
        mu: { kind: `number`, defaultValue: 0, min: -1.5, max: 1.5 },
        sigma: { kind: `number`, defaultValue: 1, min: 0.4, max: 1.8 },
      }),
      (o = {
        type: t,
        version: 6,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=type-3941c7525dca.js.map
