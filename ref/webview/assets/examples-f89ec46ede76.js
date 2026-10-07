import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      { name: `Minimum supported values`, initialValues: { sample_size: 1 } },
      { name: `Maximum supported values`, initialValues: { sample_size: 100 } },
      {
        name: `population_shape: uniform`,
        initialValues: { population_shape: `uniform` },
      },
      {
        name: `population_shape: bimodal`,
        initialValues: { population_shape: `bimodal` },
      },
      {
        name: `population_shape: normal`,
        initialValues: { population_shape: `normal` },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-f89ec46ede76.js.map
