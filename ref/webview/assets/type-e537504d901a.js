import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `MATRIX_TRANSFORMATION_2D`),
      (n = `matrix-transformation-2d-v1`),
      (r = `A\\vec{v}=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}\\begin{bmatrix}x\\\\y\\end{bmatrix}`),
      (i = {
        matrixA: { kind: `number`, defaultValue: 2, min: -2, max: 2 },
        matrixB: { kind: `number`, defaultValue: 0, min: -2, max: 2 },
        matrixC: { kind: `number`, defaultValue: 0, min: -2, max: 2 },
        matrixD: { kind: `number`, defaultValue: 2, min: -2, max: 2 },
        vectorX: { kind: `number`, defaultValue: 1, min: -1.5, max: 1.5 },
        vectorY: { kind: `number`, defaultValue: 1, min: -1.5, max: 1.5 },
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
//# sourceMappingURL=type-e537504d901a.js.map
