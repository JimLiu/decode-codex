import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-aa25796c05cc.js";
import { n as l, t as u } from "./type-6cf922fb666d.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `cell-surface-movement-and-cytoskeleton-v1-f66bbbe763fc.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n();
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellSurfaceMovementAndCytoskeleton.ariaLabel`,
            defaultMessage: `Explain how actin filaments, microtubules, and intermediate filaments organize a cell and support intracellular transport and cell-surface movement.`,
          }),
          mode: `static`,
          textReplacements: {
            actin: t.formatMessage({
              id: `learningBlock.cellSurfaceMovementAndCytoskeleton.actin`,
              defaultMessage: `Actin`,
            }),
            microtubules: t.formatMessage({
              id: `learningBlock.cellSurfaceMovementAndCytoskeleton.microtubules`,
              defaultMessage: `Microtubules`,
            }),
            intermediate: t.formatMessage({
              id: `learningBlock.cellSurfaceMovementAndCytoskeleton.intermediate`,
              defaultMessage: `Intermediate filaments`,
            }),
            cilia: t.formatMessage({
              id: `learningBlock.cellSurfaceMovementAndCytoskeleton.cilia`,
              defaultMessage: `Cilia`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-be6004f77b21.js.map
