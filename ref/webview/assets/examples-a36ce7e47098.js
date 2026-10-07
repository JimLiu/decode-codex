import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: { xValue: -10, h: 0.05 },
      },
      { name: `Maximum supported values`, initialValues: { xValue: 10, h: 4 } },
      {
        name: `functionExpression: x^3`,
        initialValues: { functionExpression: `x^3` },
      },
      {
        name: `functionExpression: x^3-x`,
        initialValues: { functionExpression: `x^3-x` },
      },
      {
        name: `functionExpression: sin(x)`,
        initialValues: { functionExpression: `sin(x)` },
      },
      {
        name: `functionExpression: cos(x)`,
        initialValues: { functionExpression: `cos(x)` },
      },
      {
        name: `functionExpression: e^x`,
        initialValues: { functionExpression: `e^x` },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-a36ce7e47098.js.map
