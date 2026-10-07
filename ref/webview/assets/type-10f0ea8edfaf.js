import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `SEGMENT_RATIO`),
      (n = `segment-ratio-v1`),
      (r = `AP:PB=m:n`),
      (i = {
        pointAX: { kind: `number`, defaultValue: -6, min: -1e4, max: 1e4 },
        pointAY: { kind: `number`, defaultValue: -2, min: -1e4, max: 1e4 },
        segmentLength: {
          kind: `number`,
          defaultValue: 14.142135623730951,
          min: 1,
          max: 1e4,
        },
        segmentAngleDeg: {
          kind: `number`,
          defaultValue: 45,
          min: -180,
          max: 180,
        },
        m: { kind: `integer`, defaultValue: 2, min: 1, max: 12 },
        n: { kind: `integer`, defaultValue: 3, min: 1, max: 12 },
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
//# sourceMappingURL=type-10f0ea8edfaf.js.map
