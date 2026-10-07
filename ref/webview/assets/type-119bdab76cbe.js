import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `EVAPORATION_RATE_FACTORS`),
      (n = `evaporation-rate-factors-v3`),
      (r = {
        temperatureCelsius: {
          kind: `number`,
          defaultValue: 25,
          min: 10,
          max: 60,
        },
        surfaceAreaPercent: {
          kind: `number`,
          defaultValue: 60,
          min: 25,
          max: 100,
        },
        airflowMetersPerSecond: {
          kind: `number`,
          defaultValue: 1,
          min: 0,
          max: 3,
        },
        humidityPercent: { kind: `number`, defaultValue: 40, min: 0, max: 100 },
        attraction: {
          kind: `enum`,
          defaultValue: `medium`,
          allowedValues: [`weak`, `medium`, `strong`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-119bdab76cbe.js.map
