import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: { radius: 0.01, slantHeight: 0.01 },
      },
      {
        name: `Maximum supported values`,
        initialValues: { radius: 1e4, slantHeight: 1e4 },
      },
      {
        name: `Tall and narrow`,
        initialValues: { radius: 0.01, slantHeight: 1e4 },
      },
      {
        name: `Wide and shallow`,
        initialValues: { radius: 9999, slantHeight: 1e4 },
      },
      {
        name: `Flat cone boundary`,
        initialValues: { radius: 10, slantHeight: 10 },
      },
      {
        name: `Near-flat cone`,
        initialValues: { radius: 9999.99, slantHeight: 1e4 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-c04bb3635865.js.map
