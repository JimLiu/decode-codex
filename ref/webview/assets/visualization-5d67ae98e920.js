import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-dd16ce5a35d7.js";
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
            `phylogenetic-tip-order-misconception-v1-a4825e1e38eb.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.phylogeneticTipOrderMisconception.ariaLabel`,
            defaultMessage: `Adjacent fish and frog tips share only the older root, while nonadjacent frog and bird share the more recent tetrapod ancestor; tip order does not determine evolutionary relatedness.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.phylogeneticTipOrderMisconception.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.phylogeneticTipOrderMisconception.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.phylogeneticTipOrderMisconception.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.phylogeneticTipOrderMisconception.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.phylogeneticTipOrderMisconception.bird`,
              defaultMessage: `Bird`,
            }),
            adjacentLabel: t.formatMessage({
              id: `learningBlock.phylogeneticTipOrderMisconception.adjacentLabel`,
              defaultMessage: `Adjacent tips`,
            }),
            newerLabel: t.formatMessage({
              id: `learningBlock.phylogeneticTipOrderMisconception.newerLabel`,
              defaultMessage: `Newer ancestor`,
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
//# sourceMappingURL=visualization-5d67ae98e920.js.map
