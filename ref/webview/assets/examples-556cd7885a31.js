import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Linear objective on the unit circle`,
        initialValues: { example: `linear`, angleDegrees: 45 },
      },
      {
        name: `Product objective on the unit circle`,
        initialValues: { example: `product`, angleDegrees: 45 },
      },
      {
        name: `Quadratic objective on an ellipse`,
        initialValues: { example: `ellipse`, angleDegrees: 20.704811054635428 },
      },
      { name: `Minimum supported values`, initialValues: { angleDegrees: 0 } },
      {
        name: `Maximum supported values`,
        initialValues: { angleDegrees: 360 },
      },
      { name: `example: product`, initialValues: { example: `product` } },
      { name: `example: ellipse`, initialValues: { example: `ellipse` } },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-556cd7885a31.js.map
