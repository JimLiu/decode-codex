import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PIANO_CHORD_CHART`),
      (n = `piano-chord-chart-v2`),
      (r = {
        root_note: {
          kind: `enum`,
          defaultValue: `C`,
          allowedValues: [
            `C`,
            `Db`,
            `D`,
            `Eb`,
            `E`,
            `F`,
            `F#`,
            `G`,
            `Ab`,
            `A`,
            `Bb`,
            `B`,
          ],
        },
        quality: {
          kind: `enum`,
          defaultValue: `major`,
          allowedValues: [`major`, `minor`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
export { i as n, a as t };
//# sourceMappingURL=type-f409ad2953b1.js.map
