import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-9c49bb26ad34.js";
import { n as l, t as u } from "./type-138f34a0c4e3.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `cell-theory-unicellular-and-multicellular-v1-3baf871b83a8.json`,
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
            oneCell: t.formatMessage({
              id: `learningBlock.cellTheoryUnicellularAndMulticellular.oneCell`,
              defaultMessage: `One cell`,
            }),
            manyCells: t.formatMessage({
              id: `learningBlock.cellTheoryUnicellularAndMulticellular.manyCells`,
              defaultMessage: `Many cells`,
            }),
            organism: t.formatMessage({
              id: `learningBlock.cellTheoryUnicellularAndMulticellular.organism`,
              defaultMessage: `Organism`,
            }),
            tissue: t.formatMessage({
              id: `learningBlock.cellTheoryUnicellularAndMulticellular.tissue`,
              defaultMessage: `Tissue`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTheoryUnicellularAndMulticellular.aria`,
            defaultMessage: `One bacterial cell functions as a complete unicellular organism, while four distinct animal cells cooperate as a tissue in a multicellular organism.`,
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
//# sourceMappingURL=visualization-7d43e80f1a15.js.map
