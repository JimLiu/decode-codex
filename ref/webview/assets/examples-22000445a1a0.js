import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: { radius: 0.01, height: 0.01 },
      },
      {
        name: `Maximum supported values`,
        initialValues: { radius: 1e4, height: 1e4 },
      },
      { name: `Tall and narrow`, initialValues: { radius: 0.01, height: 1e4 } },
      { name: `Wide and short`, initialValues: { radius: 1e4, height: 0.01 } },
      {
        name: `Same volume, tall and narrow`,
        initialValues: { radius: 1, height: 100 },
      },
      {
        name: `Same volume, wide and short`,
        initialValues: { radius: 10, height: 1 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-22000445a1a0.js.map
