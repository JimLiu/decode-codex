import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          treated_pre_outcome: 20,
          control_pre_outcome: 20,
          common_change: -15,
          treatment_effect: -20,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          treated_pre_outcome: 80,
          control_pre_outcome: 80,
          common_change: 15,
          treatment_effect: 20,
        },
      },
      {
        name: `No treatment effect`,
        initialValues: {
          treated_pre_outcome: 65,
          control_pre_outcome: 35,
          common_change: 10,
          treatment_effect: 0,
        },
      },
      {
        name: `Negative effect with a falling common trend`,
        initialValues: {
          treated_pre_outcome: 70,
          control_pre_outcome: 30,
          common_change: -12,
          treatment_effect: -16,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-c3cf0453435a.js.map
