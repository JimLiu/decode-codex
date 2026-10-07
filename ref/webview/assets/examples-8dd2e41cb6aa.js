import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: {
          reference_ld50_mg_per_kg: 3,
          comparison_ld50_mg_per_kg: 3,
        },
      },
      {
        name: `Maximum supported values`,
        initialValues: {
          reference_ld50_mg_per_kg: 300,
          comparison_ld50_mg_per_kg: 300,
        },
      },
      {
        name: `Reference is more acutely toxic`,
        initialValues: {
          reference_ld50_mg_per_kg: 20,
          comparison_ld50_mg_per_kg: 180,
        },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-8dd2e41cb6aa.js.map
