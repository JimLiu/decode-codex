import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `EYE_PRESCRIPTION`),
      (n = `eye-prescription-v1`),
      (r = {
        sphereDiopters: {
          kind: `number`,
          defaultValue: 2.5,
          min: -10,
          max: 10,
        },
        cylinderDiopters: {
          kind: `number`,
          defaultValue: -0.5,
          min: -6,
          max: 6,
        },
        axisDegrees: { kind: `number`, defaultValue: 135, min: 0, max: 180 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-ba89e7f5dcc4.js.map
