import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          initial_solute_molality: 0,
          initial_particle_factor: 1,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          initial_solute_molality: 0.25,
          initial_particle_factor: 3,
        },
      },
      { name: `solvent: water`, initialValues: { solvent: `water` } },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-66a57a4615a6.js.map
