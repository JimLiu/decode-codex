import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: { initial_input_value: 0, initial_comparison_value: 0 },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          initial_input_value: 20,
          initial_comparison_value: 20,
        },
      },
      {
        name: `comparison_operator: >`,
        initialValues: { comparison_operator: `>` },
      },
      {
        name: `comparison_operator: <`,
        initialValues: { comparison_operator: `<` },
      },
      {
        name: `comparison_operator: <=`,
        initialValues: { comparison_operator: `<=` },
      },
      {
        name: `Strict comparison at equality`,
        initialValues: {
          comparison_operator: `>`,
          initial_input_value: 10,
          initial_comparison_value: 10,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-89236b207544.js.map
