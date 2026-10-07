import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Standard basis decomposition`,
        initialValues: {
          vectorX: 3,
          vectorY: 1,
          basis1X: 1,
          basis1Y: 0,
          basis2X: 0,
          basis2Y: 1,
        },
      },
      {
        name: `Alternative custom basis`,
        initialValues: {
          vectorX: 3,
          vectorY: 1,
          basis1X: 1,
          basis1Y: 1,
          basis2X: 1,
          basis2Y: -1,
        },
      },
      {
        name: `Minimum supported values`,
        initialValues: {
          vectorX: -5,
          vectorY: -5,
          basis1X: -4,
          basis1Y: -4,
          basis2X: -4,
          basis2Y: -4,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          vectorX: 5,
          vectorY: 5,
          basis1X: 4,
          basis1Y: 4,
          basis2X: 4,
          basis2Y: 4,
        },
      },
      {
        name: `Standard basis`,
        initialValues: { basis1X: 1, basis1Y: 0, basis2X: 0, basis2Y: 1 },
      },
      {
        name: `Rotated basis`,
        initialValues: { basis1X: 0, basis1Y: 1, basis2X: -1, basis2Y: 0 },
      },
      {
        name: `Dependent basis vectors`,
        initialValues: { basis1X: 2, basis1Y: 1, basis2X: 4, basis2Y: 2 },
      },
      {
        name: `Negative custom coordinates`,
        initialValues: { vectorX: -3, vectorY: 2 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-8451bf553f1f.js.map
