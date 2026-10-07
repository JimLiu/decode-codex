import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { a as s, n as c, o as l, t as u } from "./asset-urls-a8a6829a1934.js";
import { n as d, t as f } from "./type-942f711e0087.js";
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    (u(),
      n(),
      a(),
      f(),
      l(),
      (p = i()),
      (m = t({
        aria: {
          id: `learningBlock.artificialSelectionSelectiveBreeding.aria`,
          defaultMessage: `Crop plants initially differ in inherited fruit size; a breeder selects the existing large-fruited parent, and a distinct offspring generation contains a higher proportion of large-fruited plants.`,
        },
        variation: {
          id: `learningBlock.artificialSelectionSelectiveBreeding.variation`,
          defaultMessage: `Variation`,
        },
        humanChoice: {
          id: `learningBlock.artificialSelectionSelectiveBreeding.humanChoice`,
          defaultMessage: `Human choice`,
        },
        offspring: {
          id: `learningBlock.artificialSelectionSelectiveBreeding.offspring`,
          defaultMessage: `Offspring`,
        },
      })),
      (h = new URL(
        `` +
          new URL(
            `artificial-selection-selective-breeding-v1-268c0b3252fa.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (g = new URL(`.`, new URL(s, import.meta.url)).href),
      (_ = ({ presentationMode: e }) => {
        let t = r();
        return (0, p.jsx)(o, {
          animationUrl: h,
          assetsPath: g,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(m.aria),
          mode: `animated`,
          textReplacements: {
            variation: t.formatMessage(m.variation),
            humanChoice: t.formatMessage(m.humanChoice),
            offspring: t.formatMessage(m.offspring),
          },
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as ArtificialSelectionSelectiveBreedingVisualization };
//# sourceMappingURL=visualization-4f9adff04662.js.map
