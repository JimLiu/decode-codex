import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-d860ae5a868e.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `cell-theory-surface-area-to-volume-ratio-v1-a53c0818653c.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            smallEdge: t.formatMessage({
              id: `learningBlock.cellTheorySurfaceAreaToVolumeRatio.smallEdgeLabel`,
              defaultMessage: `1 unit`,
            }),
            largeEdge: t.formatMessage({
              id: `learningBlock.cellTheorySurfaceAreaToVolumeRatio.largeEdgeLabel`,
              defaultMessage: `2 units`,
            }),
            smallMeasures: t.formatMessage({
              id: `learningBlock.cellTheorySurfaceAreaToVolumeRatio.smallMeasuresLabel`,
              defaultMessage: `SA 6 · V 1`,
            }),
            largeMeasures: t.formatMessage({
              id: `learningBlock.cellTheorySurfaceAreaToVolumeRatio.largeMeasuresLabel`,
              defaultMessage: `SA 24 · V 8`,
            }),
            smallRatio: t.formatMessage({
              id: `learningBlock.cellTheorySurfaceAreaToVolumeRatio.smallRatioLabel`,
              defaultMessage: `6 : 1`,
            }),
            largeRatio: t.formatMessage({
              id: `learningBlock.cellTheorySurfaceAreaToVolumeRatio.largeRatioLabel`,
              defaultMessage: `3 : 1`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTheorySurfaceAreaToVolumeRatio.comparisonDescription`,
            defaultMessage: `A one-unit model cell has surface area 6, volume 1, and a 6-to-1 ratio. A two-unit model cell has surface area 24, volume 8, and a 3-to-1 ratio. Increasing cell size lowers the surface-area-to-volume ratio and leaves less membrane exchange area per unit volume.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-c143ad23121f.js.map
