import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          slope: -1,
          referenceIntercept: -4,
          comparisonIntercept: -4,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          slope: 1,
          referenceIntercept: 4,
          comparisonIntercept: 4,
        },
      },
      { name: `Coincident lines`, initialValues: { comparisonIntercept: 0 } },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-541981c22d14.js.map
