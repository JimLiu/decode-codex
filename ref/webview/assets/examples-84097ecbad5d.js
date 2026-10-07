import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Different axis paths: limit does not exist`,
        initialValues: { mode: `dne`, path: `y-zero`, distance: 0.75 },
      },
      {
        name: `Approach along the y-axis`,
        initialValues: { mode: `dne`, path: `x-zero`, distance: 0.6 },
      },
      {
        name: `The x-axis approach reaches zero`,
        initialValues: { mode: `dne`, path: `y-zero`, distance: 0 },
      },
      {
        name: `The y-axis approach reaches zero`,
        initialValues: { mode: `dne`, path: `x-zero`, distance: 0 },
      },
      {
        name: `Shrinking neighborhood: limit exists`,
        initialValues: { mode: `exists`, path: `y-zero`, distance: 0.75 },
      },
      {
        name: `Neighborhood close to the origin`,
        initialValues: { mode: `exists`, path: `y-zero`, distance: 0.08 },
      },
      {
        name: `Neighborhood collapses to the limit`,
        initialValues: { mode: `exists`, path: `y-zero`, distance: 0 },
      },
      { name: `Minimum supported values`, initialValues: { distance: 0 } },
      { name: `Maximum supported values`, initialValues: { distance: 1.2 } },
      { name: `mode: exists`, initialValues: { mode: `exists` } },
      { name: `path: x-zero`, initialValues: { path: `x-zero` } },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-84097ecbad5d.js.map
