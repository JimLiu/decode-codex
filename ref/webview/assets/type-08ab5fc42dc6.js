import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FUNCTION_COMPOSITION`),
      (n = `function-composition-v1`),
      (r = {
        input_value: { kind: `number`, defaultValue: 2, min: -10, max: 10 },
        g_operation: {
          kind: `enum`,
          defaultValue: `add 2`,
          allowedValues: [`add 2`, `multiply by 3`, `square`, `negate`],
        },
        f_operation: {
          kind: `enum`,
          defaultValue: `multiply by 3`,
          allowedValues: [`add 2`, `multiply by 3`, `square`, `negate`],
        },
        composition_order: {
          kind: `enum`,
          defaultValue: `g_then_f`,
          allowedValues: [`g_then_f`, `f_then_g`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-08ab5fc42dc6.js.map
