import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: { temperature_c: -80, pressure_kpa: 0.001 },
      },
      {
        name: `Maximum supported values`,
        initialValues: { temperature_c: 450, pressure_kpa: 5e4 },
      },
      {
        name: `Normal boiling point`,
        initialValues: { temperature_c: 100, pressure_kpa: 101.325 },
      },
      {
        name: `Triple point`,
        initialValues: { temperature_c: 0.01, pressure_kpa: 0.611 },
      },
      {
        name: `Critical point`,
        initialValues: { temperature_c: 374, pressure_kpa: 22064 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-9442e3d4c72b.js.map
