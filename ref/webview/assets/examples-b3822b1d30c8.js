import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          ax: -5.5,
          ay: -5.5,
          triangleCenterX: -2,
          triangleCenterY: -2,
          triangleWidth: 1,
          triangleHeight: 1,
          triangleRotationDegrees: -90,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          ax: 5.5,
          ay: 5.5,
          triangleCenterX: 2,
          triangleCenterY: 2,
          triangleWidth: 4,
          triangleHeight: 4,
          triangleRotationDegrees: 90,
        },
      },
      { name: `objectMode: point`, initialValues: { objectMode: `point` } },
      {
        name: `reflectionLine: x_axis`,
        initialValues: { reflectionLine: `x_axis` },
      },
      {
        name: `reflectionLine: y_axis`,
        initialValues: { reflectionLine: `y_axis` },
      },
      {
        name: `reflectionLine: y_equals_negative_x`,
        initialValues: { reflectionLine: `y_equals_negative_x` },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-b3822b1d30c8.js.map
