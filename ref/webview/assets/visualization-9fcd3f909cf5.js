import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-ec96b26e46c4.js";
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
            `phylogenetic-sister-taxa-v1-7df5a4db468f.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.phylogeneticSisterTaxa.ariaLabel`,
            defaultMessage: `Lizard and bird are sister taxa because their two terminal lineages meet at one exclusive sauropsid common ancestor; mouse branches earlier from the more inclusive amniote ancestor.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.phylogeneticSisterTaxa.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.phylogeneticSisterTaxa.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.phylogeneticSisterTaxa.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.phylogeneticSisterTaxa.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.phylogeneticSisterTaxa.bird`,
              defaultMessage: `Bird`,
            }),
            sisterLabel: t.formatMessage({
              id: `learningBlock.phylogeneticSisterTaxa.sisterLabel`,
              defaultMessage: `Sister taxa`,
            }),
            exclusiveLabel: t.formatMessage({
              id: `learningBlock.phylogeneticSisterTaxa.exclusiveLabel`,
              defaultMessage: `Exclusive ancestor`,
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
//# sourceMappingURL=visualization-9fcd3f909cf5.js.map
