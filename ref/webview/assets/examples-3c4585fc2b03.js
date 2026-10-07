import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          inflowRateLitersPerMinute: 0,
          outflowRateLitersPerMinute: 0,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          inflowRateLitersPerMinute: 8,
          outflowRateLitersPerMinute: 8,
        },
      },
      {
        name: `Maximum net inflow`,
        initialValues: {
          inflowRateLitersPerMinute: 8,
          outflowRateLitersPerMinute: 0,
        },
      },
      {
        name: `Maximum net outflow`,
        initialValues: {
          inflowRateLitersPerMinute: 0,
          outflowRateLitersPerMinute: 8,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-3c4585fc2b03.js.map
