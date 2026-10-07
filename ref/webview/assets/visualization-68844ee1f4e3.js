import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-b5cb286d2ce2.js";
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
            `rooted-phylogenetic-tree-anatomy-v1-87cfcabf43f7.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.rootedPhylogeneticTreeAnatomy.ariaLabel`,
            defaultMessage: `Anatomy of a rooted cladogram: the left root is ancestral to every taxon, branches are lineages, internal nodes mark divergence, and fish, frog, mouse, lizard, and bird occupy the present-day terminal tips.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.bird`,
              defaultMessage: `Bird`,
            }),
            rootLabel: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.rootLabel`,
              defaultMessage: `Root`,
            }),
            branchLabel: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.branchLabel`,
              defaultMessage: `Branch`,
            }),
            nodeLabel: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.nodeLabel`,
              defaultMessage: `Node`,
            }),
            tipsLabel: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.tipsLabel`,
              defaultMessage: `Tips`,
            }),
            directionLabel: t.formatMessage({
              id: `learningBlock.rootedPhylogeneticTreeAnatomy.directionLabel`,
              defaultMessage: `Ancestors to present`,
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
//# sourceMappingURL=visualization-68844ee1f4e3.js.map
