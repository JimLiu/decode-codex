import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: { v1: 0.01, t1: 1, v2: 0.01, t2: 1 },
      },
      {
        name: `Maximum supported values`,
        initialValues: { v1: 1e4, t1: 5e3, v2: 1e4, t2: 5e3 },
      },
      { name: `solveFor: v1`, initialValues: { solveFor: `v1` } },
      { name: `solveFor: t1`, initialValues: { solveFor: `t1` } },
      { name: `solveFor: t2`, initialValues: { solveFor: `t2` } },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-292ce16cdffb.js.map
