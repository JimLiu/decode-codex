import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          sphereDiopters: -10,
          cylinderDiopters: -6,
          axisDegrees: 0,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          sphereDiopters: 10,
          cylinderDiopters: 6,
          axisDegrees: 180,
        },
      },
      {
        name: `Zero cylinder`,
        initialValues: {
          sphereDiopters: 2.5,
          cylinderDiopters: 0,
          axisDegrees: 90,
        },
      },
      {
        name: `Plano`,
        initialValues: {
          sphereDiopters: 0,
          cylinderDiopters: 0,
          axisDegrees: 0,
        },
      },
      {
        name: `Myopia`,
        initialValues: {
          sphereDiopters: -4,
          cylinderDiopters: 0,
          axisDegrees: 90,
        },
      },
      {
        name: `Hyperopia`,
        initialValues: {
          sphereDiopters: 4,
          cylinderDiopters: 0,
          axisDegrees: 90,
        },
      },
      {
        name: `Positive cylinder at 45 degrees`,
        initialValues: {
          sphereDiopters: 0,
          cylinderDiopters: 2,
          axisDegrees: 45,
        },
      },
      {
        name: `Negative cylinder at 90 degrees`,
        initialValues: {
          sphereDiopters: 0,
          cylinderDiopters: -2,
          axisDegrees: 90,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-e5e5008551ea.js.map
