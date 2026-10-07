import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DECIBEL_SAFETY`),
      (n = `decibel-safety-v1`),
      (r = {
        sound_level_dba: {
          kind: `number`,
          defaultValue: 85,
          min: 82,
          max: 100,
        },
        exposure_duration_minutes: {
          kind: `integer`,
          defaultValue: 480,
          min: 0,
          max: 960,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-b72953d55796.js.map
