import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `LUNG_GAS_GRADIENT`),
      (n = `lung-gas-gradient-v1`),
      (r = {
        alveolarOxygenPartialPressureMmHg: {
          kind: `number`,
          defaultValue: 100,
          min: 0,
          max: 300,
        },
        bloodOxygenPartialPressureMmHg: {
          kind: `number`,
          defaultValue: 40,
          min: 0,
          max: 300,
        },
        alveolarCarbonDioxidePartialPressureMmHg: {
          kind: `number`,
          defaultValue: 40,
          min: 0,
          max: 150,
        },
        bloodCarbonDioxidePartialPressureMmHg: {
          kind: `number`,
          defaultValue: 45,
          min: 0,
          max: 150,
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-8a9437331f93.js.map
