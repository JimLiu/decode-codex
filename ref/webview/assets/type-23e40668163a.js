import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `STOPPING_DISTANCE_SAFE_FOLLOWING`),
      (n = `stopping-distance-safe-following-v2`),
      (r = `d_{\\mathrm{stop}}=d_{\\mathrm{reaction}}+d_{\\mathrm{braking}}`),
      (i = {
        speedKmh: { kind: `number`, defaultValue: 60, min: 30, max: 100 },
        reactionTimeSeconds: {
          kind: `number`,
          defaultValue: 1,
          min: 0.5,
          max: 2,
        },
        roadCondition: {
          kind: `enum`,
          defaultValue: `dry`,
          allowedValues: [`dry`, `wet`, `snow_ice`],
        },
      }),
      (a = {
        type: t,
        version: 5,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-23e40668163a.js.map
