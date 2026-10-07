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
import { n as s, t as c } from "./type-3cf3e2230e6f.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `cell-size-membrane-folding-v1-911ce06e6e29.json`,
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
          id: `learningBlock.cellSizeMembraneFolding.ariaLabel`,
          defaultMessage: `A smooth cell membrane and a folded membrane have the same projected width, but the continuous folded membrane follows five projections and exposes twice the traceable boundary length.`,
        },
        smoothMembrane: {
          id: `learningBlock.cellSizeMembraneFolding.smoothMembrane`,
          defaultMessage: `Smooth membrane · 1×`,
        },
        foldedMembrane: {
          id: `learningBlock.cellSizeMembraneFolding.foldedMembrane`,
          defaultMessage: `Folded membrane · 2×`,
        },
        sameWidth: {
          id: `learningBlock.cellSizeMembraneFolding.sameWidth`,
          defaultMessage: `Same cell width`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            smoothMembrane: t.formatMessage(f.smoothMembrane),
            foldedMembrane: t.formatMessage(f.foldedMembrane),
            sameWidth: t.formatMessage(f.sameWidth),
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
export { p as CellSizeMembraneFoldingVisualization };
//# sourceMappingURL=visualization-31f6f8b789ac.js.map
