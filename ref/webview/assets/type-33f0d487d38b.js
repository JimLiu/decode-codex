import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `EXPONENTIAL_DECAY`),
      (n = `exponential-decay-v1`),
      (r = `y = e^{-kt}`),
      (i = [
        `y = y_0 \\exp(-kt)`,
        `y = e^{-t}`,
        `y = 2e^{-0.5t}`,
        `N = N_0 e^{-\\lambda t}`,
        `A = A_0 e^{-\\lambda t}`,
      ]),
      (a = {
        initial: { kind: `number`, defaultValue: 6, min: 0.01, max: 1e4 },
        decay: { kind: `number`, defaultValue: 0.6, min: 0.01, max: 1e4 },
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
//# sourceMappingURL=type-33f0d487d38b.js.map
