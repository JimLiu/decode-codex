import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, t as c } from "./type-831f7c46dd63.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `cell-size-surface-area-to-volume-v1-c345390131be.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        ariaLabel: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.ariaLabel`,
          defaultMessage: `A one-by-one-by-one cell model has surface area 6, volume 1, and surface-area-to-volume ratio 6 to 1; a three-by-three-by-three model has surface area 54, volume 27, and ratio 2 to 1.`,
        },
        smallDimensions: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.smallDimensions`,
          defaultMessage: `1 × 1 × 1`,
        },
        largeDimensions: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.largeDimensions`,
          defaultMessage: `3 × 3 × 3`,
        },
        smallSurfaceArea: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.smallSurfaceArea`,
          defaultMessage: `SA = 6`,
        },
        largeSurfaceArea: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.largeSurfaceArea`,
          defaultMessage: `SA = 54`,
        },
        smallVolume: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.smallVolume`,
          defaultMessage: `V = 1`,
        },
        largeVolume: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.largeVolume`,
          defaultMessage: `V = 27`,
        },
        smallRatio: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.smallRatio`,
          defaultMessage: `SA:V 6:1`,
        },
        largeRatio: {
          id: `learningBlock.cellSizeSurfaceAreaToVolume.largeRatio`,
          defaultMessage: `SA:V 2:1`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            smallDimensions: t.formatMessage(f.smallDimensions),
            largeDimensions: t.formatMessage(f.largeDimensions),
            smallSurfaceArea: t.formatMessage(f.smallSurfaceArea),
            largeSurfaceArea: t.formatMessage(f.largeSurfaceArea),
            smallVolume: t.formatMessage(f.smallVolume),
            largeVolume: t.formatMessage(f.largeVolume),
            smallRatio: t.formatMessage(f.smallRatio),
            largeRatio: t.formatMessage(f.largeRatio),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `static`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as CellSizeSurfaceAreaToVolumeVisualization };
//# sourceMappingURL=visualization-de3c489296cd.js.map
