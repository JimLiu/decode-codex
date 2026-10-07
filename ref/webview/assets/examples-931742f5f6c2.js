import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          matrixA: -2,
          matrixB: -2,
          matrixC: -2,
          matrixD: -2,
          vectorX: -5,
          vectorY: -5,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          matrixA: 2,
          matrixB: 2,
          matrixC: 2,
          matrixD: 2,
          vectorX: 5,
          vectorY: 5,
        },
      },
      {
        name: `Identity is its own inverse`,
        initialValues: { matrixA: 1, matrixB: 0, matrixC: 0, matrixD: 1 },
      },
      {
        name: `Quarter-turn and reverse rotation`,
        initialValues: { matrixA: 0, matrixB: 1, matrixC: -1, matrixD: 0 },
      },
      {
        name: `Undo a horizontal shear`,
        initialValues: { matrixA: 1, matrixB: 1, matrixC: 0, matrixD: 1 },
      },
      {
        name: `Reflection is its own inverse`,
        initialValues: { matrixA: -1, matrixB: 0, matrixC: 0, matrixD: 1 },
      },
      {
        name: `Nearly collapsed but still invertible`,
        initialValues: { matrixA: 1, matrixB: 1, matrixC: 1, matrixD: 1.25 },
      },
      {
        name: `Shear and scaling remain invertible`,
        initialValues: { matrixA: 1.5, matrixB: 0.5, matrixC: 0.5, matrixD: 1 },
      },
      {
        name: `Singular collapse has no inverse`,
        initialValues: { matrixA: 1, matrixB: 1, matrixC: 1, matrixD: 1 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-931742f5f6c2.js.map
