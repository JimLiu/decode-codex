import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          standard_cell_potential_volts: -0.3,
          electrons_transferred: 1,
          temperature_kelvin: 250,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          standard_cell_potential_volts: 0.3,
          electrons_transferred: 6,
          temperature_kelvin: 400,
        },
      },
      {
        name: `Thermodynamic boundary`,
        initialValues: {
          standard_cell_potential_volts: 0,
          electrons_transferred: 2,
          temperature_kelvin: 298.15,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-9b3f1fee241a.js.map
