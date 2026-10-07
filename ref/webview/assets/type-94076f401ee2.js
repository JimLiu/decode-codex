import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `COMPOSITE_PERIMETER_AREA`),
      (n = `composite-perimeter-area-v2`),
      (r = {
        lowerWidth: { kind: `integer`, defaultValue: 6, min: 4, max: 7 },
        lowerHeight: { kind: `integer`, defaultValue: 3, min: 2, max: 4 },
        upperWidth: { kind: `integer`, defaultValue: 3, min: 2, max: 3 },
        upperHeight: { kind: `integer`, defaultValue: 2, min: 1, max: 3 },
        triangleRun: { kind: `integer`, defaultValue: 4, min: 1, max: 4 },
        mode: {
          kind: `enum`,
          defaultValue: `area`,
          allowedValues: [`area`, `perimeter`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-94076f401ee2.js.map
