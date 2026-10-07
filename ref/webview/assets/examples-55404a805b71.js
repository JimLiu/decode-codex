import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          hypothesized_mean: 0,
          sample_mean: 0,
          sample_standard_deviation: 0.1,
          sample_size: 3,
          significance_level: 0.001,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          hypothesized_mean: 100,
          sample_mean: 100,
          sample_standard_deviation: 100,
          sample_size: 100,
          significance_level: 0.2,
        },
      },
      {
        name: `alternative: greater`,
        initialValues: { alternative: `greater` },
      },
      { name: `alternative: less`, initialValues: { alternative: `less` } },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-55404a805b71.js.map
