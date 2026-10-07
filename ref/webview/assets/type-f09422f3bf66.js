import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `MAGNETIC_FIELD_DIRECTION_ON_CHARGE`),
      (n = `magnetic-field-direction-on-charge-v3`),
      (r = `\\vec F_B=q\\vec v\\times\\vec B`),
      (i = {
        velocityAngleDegrees: {
          kind: `number`,
          defaultValue: 0,
          min: 0,
          max: 360,
        },
        fieldDirection: {
          kind: `enum`,
          defaultValue: `into-page`,
          allowedValues: [`into-page`, `out-of-page`],
        },
        chargeSign: {
          kind: `enum`,
          defaultValue: `positive`,
          allowedValues: [`positive`, `negative`],
        },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-f09422f3bf66.js.map
