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
import { i as s, n as c, r as l, t as u } from "./asset-urls-a8a6829a1934.js";
import { n as d, t as f } from "./type-9f3be931acd6.js";
var p, m, h, g, _;
function v() {
  return (v = e(() => {
    (u(),
      n(),
      a(),
      f(),
      s(),
      (p = i()),
      (m = t({
        aria: {
          id: `learningBlock.naturalSelectionDifferentialReproduction.aria`,
          defaultMessage: `A small-beaked finch lineage produces one small-beaked offspring, while a large-beaked lineage produces three large-beaked offspring; the parents keep their original inherited traits.`,
        },
        parents: {
          id: `learningBlock.naturalSelectionDifferentialReproduction.parents`,
          defaultMessage: `Parents`,
        },
        offspring: {
          id: `learningBlock.naturalSelectionDifferentialReproduction.offspring`,
          defaultMessage: `Offspring`,
        },
        moreOffspring: {
          id: `learningBlock.naturalSelectionDifferentialReproduction.moreOffspring`,
          defaultMessage: `More offspring`,
        },
      })),
      (h = new URL(
        `` +
          new URL(
            `natural-selection-differential-reproduction-v1-3814fa2da43b.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (g = new URL(`.`, new URL(l, import.meta.url)).href),
      (_ = ({ presentationMode: e }) => {
        let t = r();
        return (0, p.jsx)(o, {
          animationUrl: h,
          assetsPath: g,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(m.aria),
          mode: `animated`,
          textReplacements: {
            parents: t.formatMessage(m.parents),
            offspring: t.formatMessage(m.offspring),
            moreOffspring: t.formatMessage(m.moreOffspring),
          },
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as NaturalSelectionDifferentialReproductionVisualization };
//# sourceMappingURL=visualization-a2c2d2965c92.js.map
