import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          rStart: 0,
          r: 0,
          thetaStart: 0,
          theta: 0,
          zStart: 0,
          z: 0,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          rStart: 5,
          r: 5,
          thetaStart: 6.283185307179586,
          theta: 6.283185307179586,
          zStart: 5,
          z: 5,
        },
      },
      {
        name: `Half-cylinder`,
        initialValues: { r: 3, theta: 3.141592653589793, z: 4 },
      },
      { name: `shape: sector`, initialValues: { shape: `sector` } },
      {
        name: `shape: cylindrical-shell`,
        initialValues: { shape: `cylindrical-shell` },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-15ffc9753e37.js.map
