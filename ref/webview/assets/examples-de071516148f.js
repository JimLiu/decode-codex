import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          dose_mg: 80,
          elimination_half_life_hours: 2,
          minimum_effective_concentration: 0.8,
          minimum_toxic_concentration: 4,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          dose_mg: 400,
          elimination_half_life_hours: 10,
          minimum_effective_concentration: 2.5,
          minimum_toxic_concentration: 8,
        },
      },
      {
        name: `Insufficient exposure`,
        initialValues: {
          dose_mg: 80,
          elimination_half_life_hours: 2,
          minimum_effective_concentration: 2.5,
          minimum_toxic_concentration: 5.5,
        },
      },
      {
        name: `Peak reaches toxic guide`,
        initialValues: {
          dose_mg: 400,
          elimination_half_life_hours: 10,
          minimum_effective_concentration: 1.5,
          minimum_toxic_concentration: 4,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-de071516148f.js.map
