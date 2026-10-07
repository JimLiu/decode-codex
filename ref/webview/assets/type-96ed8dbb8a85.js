import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `POINT_TO_PLANE_DISTANCE`),
      (n = `point-to-plane-distance-v1`),
      (r = `d = PH`),
      (i = {
        pointX: { kind: `number`, defaultValue: 1.5, min: -3, max: 3 },
        pointY: { kind: `number`, defaultValue: 4, min: 2, max: 5.5 },
        planeAngleDegrees: {
          kind: `number`,
          defaultValue: -10,
          min: -25,
          max: 25,
        },
      }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-96ed8dbb8a85.js.map
