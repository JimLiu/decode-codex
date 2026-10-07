import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t;
function n() {
  return (n = e(() => {
    t = [
      { name: `Minimum supported values`, initialValues: { input_value: -10 } },
      { name: `Maximum supported values`, initialValues: { input_value: 10 } },
      {
        name: `g_operation: multiply by 3`,
        initialValues: { g_operation: `multiply by 3` },
      },
      { name: `g_operation: square`, initialValues: { g_operation: `square` } },
      { name: `g_operation: negate`, initialValues: { g_operation: `negate` } },
      { name: `f_operation: add 2`, initialValues: { f_operation: `add 2` } },
      { name: `f_operation: square`, initialValues: { f_operation: `square` } },
      { name: `f_operation: negate`, initialValues: { f_operation: `negate` } },
      {
        name: `composition_order: f_then_g`,
        initialValues: { composition_order: `f_then_g` },
      },
    ];
  }))();
}
n();
export { t as default };
//# sourceMappingURL=examples-4b65cfde6b3e.js.map
