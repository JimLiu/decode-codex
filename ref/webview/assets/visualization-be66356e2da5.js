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
import { n as d, t as f } from "./type-a615e14ccc37.js";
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
          id: `learningBlock.heritableTraitVariationPopulation.aria`,
          defaultMessage: `Two finch parent-offspring lineages show existing heritable variation: a small-beaked parent has a small-beaked offspring, and a large-beaked parent has a large-beaked offspring.`,
        },
        parents: {
          id: `learningBlock.heritableTraitVariationPopulation.parents`,
          defaultMessage: `Parents`,
        },
        offspring: {
          id: `learningBlock.heritableTraitVariationPopulation.offspring`,
          defaultMessage: `Offspring`,
        },
        smallBeak: {
          id: `learningBlock.heritableTraitVariationPopulation.smallBeak`,
          defaultMessage: `Small beak`,
        },
        largeBeak: {
          id: `learningBlock.heritableTraitVariationPopulation.largeBeak`,
          defaultMessage: `Large beak`,
        },
      })),
      (h = new URL(
        `` +
          new URL(
            `heritable-trait-variation-population-v1-33e6d63db0d0.json`,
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
          mode: `static`,
          textReplacements: {
            parents: t.formatMessage(m.parents),
            offspring: t.formatMessage(m.offspring),
            smallBeak: t.formatMessage(m.smallBeak),
            largeBeak: t.formatMessage(m.largeBeak),
          },
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as HeritableTraitVariationPopulationVisualization };
//# sourceMappingURL=visualization-be66356e2da5.js.map
