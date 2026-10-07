import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ATMOSPHERIC_POLLUTION_PLUME`),
      (n = `atmospheric-pollution-plume-v2`),
      (r = {
        initial_plume_regime: {
          kind: `enum`,
          defaultValue: `looping`,
          allowedValues: [
            `looping`,
            `coning`,
            `fanning`,
            `lofting`,
            `fumigation`,
            `trapping`,
          ],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-b367cfc0fc69.js.map
