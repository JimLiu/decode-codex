import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        content: `z=\\frac{x^2+y^2}{2}`,
        name: `Paraboloid level curve`,
        initialValues: { axis: `z`, level: 1 },
      },
      {
        content: `x^2+y^2=2z`,
        name: `Implicit paraboloid`,
        initialValues: { axis: `z`, level: 1 },
      },
      {
        content: `z=x^2-y^2`,
        name: `Saddle with hyperbolic contours`,
        initialValues: { axis: `z`, level: 0.75 },
      },
      {
        content: `x^2+y^2+z^2=4`,
        name: `Sphere sliced horizontally`,
        initialValues: { axis: `z`, level: 1 },
      },
      {
        content: `x^2+y^2+z^2=4`,
        name: `Sphere sliced at constant x`,
        initialValues: { axis: `x`, level: -0.75 },
      },
      {
        content: `\\frac{x^2}{4}+\\frac{y^2}{2}+z^2=1`,
        name: `Ellipsoid sliced at constant y`,
        initialValues: { axis: `y`, level: 0.5 },
      },
      {
        content: `x+y+z=2`,
        name: `Tilted plane`,
        initialValues: { axis: `z`, level: 1 },
      },
      {
        content: `z=xy`,
        name: `Product saddle`,
        initialValues: { axis: `z`, level: -1 },
      },
      {
        content: `z=\\sin(x)\\cos(y)`,
        name: `Trigonometric ripples`,
        initialValues: { axis: `z`, level: 0.45 },
      },
      {
        content: `x^2+y^2-z^2=1`,
        name: `One-sheet hyperboloid`,
        initialValues: { axis: `x`, level: 1.2 },
      },
      {
        content: `z=x^3-3xy^2`,
        name: `Monkey saddle`,
        initialValues: { axis: `y`, level: 0.6 },
      },
      {
        name: `Minimum supported values`,
        content: `z=\\frac{x^2+y^2}{2}`,
        initialValues: { level: -2 },
      },
      {
        name: `Maximum supported values`,
        content: `z=\\frac{x^2+y^2}{2}`,
        initialValues: { level: 2 },
      },
      {
        name: `axis: x`,
        content: `z=\\frac{x^2+y^2}{2}`,
        initialValues: { axis: `x` },
      },
      {
        name: `axis: y`,
        content: `z=\\frac{x^2+y^2}{2}`,
        initialValues: { axis: `y` },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-632a8426ddec.js.map
