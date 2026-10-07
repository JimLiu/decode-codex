import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MAXWELL_BOLTZMANN_DISTRIBUTION`),
      (n = `maxwell-boltzmann-distribution-v1`),
      (r = {
        temperature_kelvin: {
          kind: `number`,
          defaultValue: 300,
          min: 200,
          max: 800,
        },
        molar_mass_g_per_mol: {
          kind: `number`,
          defaultValue: 28,
          min: 4,
          max: 80,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-f22c71cb1245.js.map
