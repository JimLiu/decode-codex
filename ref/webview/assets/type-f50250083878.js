import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `CHI_SQUARE_GOODNESS_OF_FIT`),
      (n = `chi-square-goodness-of-fit-v1`),
      (r = `\\chi^2 = \\sum \\frac{(O_i-E_i)^2}{E_i}`),
      (i = {
        observedA: { kind: `integer`, defaultValue: 18, min: 5, max: 60 },
        observedB: { kind: `integer`, defaultValue: 22, min: 5, max: 60 },
        observedC: { kind: `integer`, defaultValue: 27, min: 5, max: 60 },
        observedD: { kind: `integer`, defaultValue: 33, min: 5, max: 60 },
      }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-f50250083878.js.map
