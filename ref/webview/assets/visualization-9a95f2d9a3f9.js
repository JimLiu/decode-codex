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
import { n as s, t as c } from "./type-c9658a4fa072.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `cell-size-diffusion-penetration-v1-a74db76030ca.json`,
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
          id: `learningBlock.cellSizeDiffusionPenetration.ariaLabel`,
          defaultMessage: `During the same elapsed time, nutrient particles move the same inward distance from both membranes; they reach the small cell's center while the larger cell retains an unreached central core.`,
        },
        sameTime: {
          id: `learningBlock.cellSizeDiffusionPenetration.sameTime`,
          defaultMessage: `Same time`,
        },
        smallCell: {
          id: `learningBlock.cellSizeDiffusionPenetration.smallCell`,
          defaultMessage: `Small cell`,
        },
        largeCell: {
          id: `learningBlock.cellSizeDiffusionPenetration.largeCell`,
          defaultMessage: `Large cell`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            sameTime: t.formatMessage(f.sameTime),
            smallCell: t.formatMessage(f.smallCell),
            largeCell: t.formatMessage(f.largeCell),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as CellSizeDiffusionPenetrationVisualization };
//# sourceMappingURL=visualization-9a95f2d9a3f9.js.map
