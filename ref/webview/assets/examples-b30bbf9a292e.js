import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          population_size: 12,
          population_successes: 0,
          sample_size: 1,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          population_size: 24,
          population_successes: 12,
          sample_size: 12,
        },
      },
      {
        name: `Both endpoints constrained`,
        initialValues: {
          population_size: 12,
          population_successes: 9,
          sample_size: 10,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-b30bbf9a292e.js.map
