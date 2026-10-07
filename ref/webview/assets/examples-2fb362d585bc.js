import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          firstNumerator: 1,
          firstDenominator: 2,
          secondNumerator: 1,
          secondDenominator: 2,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          firstNumerator: 4,
          firstDenominator: 6,
          secondNumerator: 4,
          secondDenominator: 6,
        },
      },
      {
        name: `Like denominators with simplification`,
        initialValues: {
          firstNumerator: 1,
          firstDenominator: 4,
          secondNumerator: 1,
          secondDenominator: 4,
        },
      },
      {
        name: `Improper result`,
        initialValues: {
          firstNumerator: 3,
          firstDenominator: 4,
          secondNumerator: 2,
          secondDenominator: 3,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-2fb362d585bc.js.map
