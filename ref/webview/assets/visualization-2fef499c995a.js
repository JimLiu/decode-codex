import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-9c49bb26ad34.js";
import { n as l, t as u } from "./type-2984118d783e.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `cell-theory-prokaryotic-and-eukaryotic-cells-v1-ad742bb0c486.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            bacterium: t.formatMessage({
              id: `learningBlock.cellTheoryProkaryoticAndEukaryoticCells.bacterium`,
              defaultMessage: `Bacterium`,
            }),
            animalCell: t.formatMessage({
              id: `learningBlock.cellTheoryProkaryoticAndEukaryoticCells.animalCell`,
              defaultMessage: `Animal cell`,
            }),
            bacterialDna: t.formatMessage({
              id: `learningBlock.cellTheoryProkaryoticAndEukaryoticCells.bacterialDna`,
              defaultMessage: `DNA: no nucleus`,
            }),
            animalDna: t.formatMessage({
              id: `learningBlock.cellTheoryProkaryoticAndEukaryoticCells.animalDna`,
              defaultMessage: `DNA: in nucleus`,
            }),
            sharedBoundary: t.formatMessage({
              id: `learningBlock.cellTheoryProkaryoticAndEukaryoticCells.sharedBoundary`,
              defaultMessage: `Both: membrane + cytoplasm`,
            }),
            sharedGenetics: t.formatMessage({
              id: `learningBlock.cellTheoryProkaryoticAndEukaryoticCells.sharedGenetics`,
              defaultMessage: `Both: DNA + ribosomes`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTheoryProkaryoticAndEukaryoticCells.aria`,
            defaultMessage: `Bacterial and animal cells both have a membrane, cytoplasm, DNA, and ribosomes. Bacterial DNA is not enclosed in a nucleus, while animal-cell DNA is enclosed within a nucleus.`,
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
//# sourceMappingURL=visualization-2fef499c995a.js.map
