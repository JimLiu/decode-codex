import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      {
        name: `Minimum supported values`,
        initialValues: { start: -4, stop: -4, step: -4 },
      },
      {
        name: `Maximum supported values`,
        initialValues: { start: 10, stop: 10, step: 4 },
      },
      {
        name: `Descending range`,
        initialValues: { start: 9, stop: -3, step: -3 },
      },
      {
        name: `Direction-mismatched empty range`,
        initialValues: { start: 2, stop: 8, step: -1 },
      },
      {
        name: `Invalid zero step`,
        initialValues: { start: 2, stop: 8, step: 0 },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-ef7240ce3a3f.js.map
