import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-9c49bb26ad34.js";
import { n as l, t as u } from "./type-e98c48550afd.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `cell-theory-cells-from-existing-cells-v1-205e3954d380.json`,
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
            parentCell: t.formatMessage({
              id: `learningBlock.cellTheoryCellsFromExistingCells.parentCell`,
              defaultMessage: `Parent cell`,
            }),
            daughterCells: t.formatMessage({
              id: `learningBlock.cellTheoryCellsFromExistingCells.daughterCells`,
              defaultMessage: `Daughter cells`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTheoryCellsFromExistingCells.aria`,
            defaultMessage: `One pre-existing animal cell constricts and divides into exactly two daughter cells, showing that new cells arise from existing cells.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-5ea52a89f407.js.map
