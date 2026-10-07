import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BOMB_CALORIMETRY`),
      (n = `bomb-calorimetry-v3`),
      (r = {
        sample_mass_g: { kind: `number`, defaultValue: 1, min: 0.25, max: 2 },
        combustion_energy_kj_per_g: {
          kind: `number`,
          defaultValue: 24,
          min: 15,
          max: 35,
        },
        calorimeter_heat_capacity_kj_per_k: {
          kind: `number`,
          defaultValue: 12,
          min: 8,
          max: 25,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-cb7946b61519.js.map
