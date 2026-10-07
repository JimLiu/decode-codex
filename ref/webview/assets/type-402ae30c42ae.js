import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ENERGY_PYRAMID`),
      (n = `energy-pyramid-v2`),
      (r = {
        producer_energy: {
          kind: `number`,
          defaultValue: 1e4,
          min: 1e3,
          max: 1e5,
        },
        transfer_efficiency_percent: {
          kind: `number`,
          defaultValue: 10,
          min: 5,
          max: 20,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-402ae30c42ae.js.map
