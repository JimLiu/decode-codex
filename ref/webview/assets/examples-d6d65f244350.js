import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          activationEnergyKilojoulesPerMole: 50,
          enthalpyChangeKilojoulesPerMole: -60,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          activationEnergyKilojoulesPerMole: 150,
          enthalpyChangeKilojoulesPerMole: 40,
        },
      },
      {
        name: `Thermoneutral reaction`,
        initialValues: { enthalpyChangeKilojoulesPerMole: 0 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-d6d65f244350.js.map
