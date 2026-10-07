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
          vectorX: -1.5,
          vectorY: -1.5,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          matrixA: 2,
          matrixB: 2,
          matrixC: 2,
          matrixD: 2,
          vectorX: 1.5,
          vectorY: 1.5,
        },
      },
      {
        name: `Identity transformation`,
        initialValues: { matrixA: 1, matrixB: 0, matrixC: 0, matrixD: 1 },
      },
      {
        name: `Diagonal scaling`,
        initialValues: { matrixA: 1.5, matrixB: 0, matrixC: 0, matrixD: 0.75 },
      },
      {
        name: `Horizontal shear`,
        initialValues: { matrixA: 1, matrixB: 1, matrixC: 0, matrixD: 1 },
      },
      {
        name: `Quarter-turn rotation`,
        initialValues: { matrixA: 0, matrixB: -1, matrixC: 1, matrixD: 0 },
      },
      {
        name: `Singular collapse`,
        initialValues: { matrixA: 1, matrixB: 1, matrixC: 1, matrixD: 1 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-34a56abbc9e7.js.map
