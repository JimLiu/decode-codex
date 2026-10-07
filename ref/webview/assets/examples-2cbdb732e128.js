import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          sample_proportion: 0.02,
          sample_size: 100,
          confidence_level: 0.9,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          sample_proportion: 0.98,
          sample_size: 400,
          confidence_level: 0.99,
        },
      },
      {
        name: `Sparse failures`,
        initialValues: {
          sample_proportion: 0.98,
          sample_size: 100,
          confidence_level: 0.95,
        },
      },
      {
        name: `Between common confidence levels`,
        initialValues: {
          sample_proportion: 0.33,
          sample_size: 100,
          confidence_level: 0.93,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-2cbdb732e128.js.map
