import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-9c49bb26ad34.js";
import { n as l, t as u } from "./type-5489280ca726.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `cell-theory-evidence-and-scale-v1-fda285b4e6c2.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      i(),
      u(),
      o(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            livingThings: t.formatMessage({
              id: `learningBlock.cellTheoryEvidenceAndScale.livingThings`,
              defaultMessage: `All living things`,
            }),
            animal: t.formatMessage({
              id: `learningBlock.cellTheoryEvidenceAndScale.animal`,
              defaultMessage: `Animal`,
            }),
            plant: t.formatMessage({
              id: `learningBlock.cellTheoryEvidenceAndScale.plant`,
              defaultMessage: `Plant`,
            }),
            bacterium: t.formatMessage({
              id: `learningBlock.cellTheoryEvidenceAndScale.bacterium`,
              defaultMessage: `Bacterium`,
            }),
            basicUnit: t.formatMessage({
              id: `learningBlock.cellTheoryEvidenceAndScale.basicUnit`,
              defaultMessage: `Basic unit of life`,
            }),
            existingCells: t.formatMessage({
              id: `learningBlock.cellTheoryEvidenceAndScale.existingCells`,
              defaultMessage: `Cells come from cells`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTheoryEvidenceAndScale.aria`,
            defaultMessage: `Animal, plant, and bacterial cells show that all living things consist of cells and that a cell is the basic unit of life; one existing parent cell leads to two daughter cells.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-b5ca48009cb8.js.map
