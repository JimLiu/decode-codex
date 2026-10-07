import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          initial_dilute_concentration_molar: 1e-4,
          initial_concentrated_concentration_molar: 0.001,
          ion_charge: 1,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          initial_dilute_concentration_molar: 0.001,
          initial_concentrated_concentration_molar: 0.1,
          ion_charge: 3,
        },
      },
      {
        name: `Equal concentrations`,
        initialValues: {
          initial_dilute_concentration_molar: 0.001,
          initial_concentrated_concentration_molar: 0.001,
          ion_charge: 2,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-db4542603ef3.js.map
