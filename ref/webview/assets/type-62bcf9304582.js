import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `DIFFERENCE_IN_DIFFERENCES`),
      (n = `difference-in-differences-v1`),
      (r = `\\widehat{\\tau}_{DiD} = \\Delta Y_T - \\Delta Y_C`),
      (i = {
        treated_pre_outcome: {
          kind: `number`,
          defaultValue: 60,
          min: 20,
          max: 80,
        },
        control_pre_outcome: {
          kind: `number`,
          defaultValue: 40,
          min: 20,
          max: 80,
        },
        common_change: { kind: `number`, defaultValue: 8, min: -15, max: 15 },
        treatment_effect: {
          kind: `number`,
          defaultValue: 14,
          min: -20,
          max: 20,
        },
      }),
      (a = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-62bcf9304582.js.map
