import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          population_mean: -1e4,
          population_standard_deviation: 0.1,
          sample_size: 2,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          population_mean: 1e4,
          population_standard_deviation: 1e3,
          sample_size: 100,
        },
      },
      {
        name: `population_shape: right-skewed`,
        initialValues: { population_shape: `right-skewed` },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-df3181acc0a6.js.map
