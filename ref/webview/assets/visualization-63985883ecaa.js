import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-5b89cbee5ff6.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `phylogenetic-branch-length-misconception-v1-eff8d3f1a243.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.phylogeneticBranchLengthMisconception.ariaLabel`,
            defaultMessage: `An unscaled cladogram may have unequal schematic branch lengths, but lizard and bird remain closest because they share the same exclusive ancestor; no elapsed time or evolutionary distance can be inferred without a scale.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.phylogeneticBranchLengthMisconception.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.phylogeneticBranchLengthMisconception.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.phylogeneticBranchLengthMisconception.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.phylogeneticBranchLengthMisconception.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.phylogeneticBranchLengthMisconception.bird`,
              defaultMessage: `Bird`,
            }),
            schematicLabel: t.formatMessage({
              id: `learningBlock.phylogeneticBranchLengthMisconception.schematicLabel`,
              defaultMessage: `Schematic lengths`,
            }),
            noScaleLabel: t.formatMessage({
              id: `learningBlock.phylogeneticBranchLengthMisconception.noScaleLabel`,
              defaultMessage: `No time scale`,
            }),
            ancestorLabel: t.formatMessage({
              id: `learningBlock.phylogeneticBranchLengthMisconception.ancestorLabel`,
              defaultMessage: `Compare ancestors`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-63985883ecaa.js.map
