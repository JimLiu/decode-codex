import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `MATRIX_INVERSE_2D`),
      (n = `matrix-inverse-2d-v1`),
      (r = `A^{-1}A=I\\quad A^{-1}Ax=x`),
      (i = {
        matrixA: { kind: `number`, defaultValue: 0, min: -2, max: 2 },
        matrixB: { kind: `number`, defaultValue: 1, min: -2, max: 2 },
        matrixC: { kind: `number`, defaultValue: -1, min: -2, max: 2 },
        matrixD: { kind: `number`, defaultValue: 0, min: -2, max: 2 },
        vectorX: { kind: `number`, defaultValue: 1, min: -5, max: 5 },
        vectorY: { kind: `number`, defaultValue: 2, min: -5, max: 5 },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-654523ab98b5.js.map
