import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-dfa112eb3084.js";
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
            `phylogenetic-relatedness-comparison-v1-216228cf1e6d.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.phylogeneticRelatednessComparison.ariaLabel`,
            defaultMessage: `Compare common ancestors on one rooted tree: lizard and bird share a more recent sauropsid ancestor, while frog and bird share an older tetrapod ancestor, so lizard and bird are more closely related.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.phylogeneticRelatednessComparison.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.phylogeneticRelatednessComparison.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.phylogeneticRelatednessComparison.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.phylogeneticRelatednessComparison.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.phylogeneticRelatednessComparison.bird`,
              defaultMessage: `Bird`,
            }),
            recentLabel: t.formatMessage({
              id: `learningBlock.phylogeneticRelatednessComparison.recentLabel`,
              defaultMessage: `Recent ancestor`,
            }),
            olderLabel: t.formatMessage({
              id: `learningBlock.phylogeneticRelatednessComparison.olderLabel`,
              defaultMessage: `Older ancestor`,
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
//# sourceMappingURL=visualization-3a3c3dc9d849.js.map
