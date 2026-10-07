import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          alveolarOxygenPartialPressureMmHg: 0,
          bloodOxygenPartialPressureMmHg: 0,
          alveolarCarbonDioxidePartialPressureMmHg: 0,
          bloodCarbonDioxidePartialPressureMmHg: 0,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          alveolarOxygenPartialPressureMmHg: 300,
          bloodOxygenPartialPressureMmHg: 300,
          alveolarCarbonDioxidePartialPressureMmHg: 150,
          bloodCarbonDioxidePartialPressureMmHg: 150,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-73e1b9557a70.js.map
