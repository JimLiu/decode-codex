import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `SOLOW_STEADY_STATE`),
      (n = `solow-steady-state-v1`),
      (r = `s f(k^*) = (\\delta + n + g)k^*`),
      (i = {
        savingRatePercent: {
          kind: `number`,
          defaultValue: 40,
          min: 20,
          max: 50,
        },
        depreciationRatePercent: {
          kind: `number`,
          defaultValue: 5,
          min: 4.5,
          max: 10,
        },
        populationGrowthRatePercent: {
          kind: `number`,
          defaultValue: 1.5,
          min: 1,
          max: 4,
        },
        technologyGrowthRatePercent: {
          kind: `number`,
          defaultValue: 2,
          min: 1.5,
          max: 4,
        },
      }),
      (a = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-3ecced4722ba.js.map
