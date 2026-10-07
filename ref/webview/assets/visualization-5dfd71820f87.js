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
import { n as d, t as f } from "./type-b69500996b7c.js";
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
          id: `learningBlock.naturalSelectionDifferentialSurvival.aria`,
          defaultMessage: `A mixed population of small- and large-beaked finches encounters drought; more large-beaked individuals survive because the remaining seeds are large, and no individual changes its beak.`,
        },
        variation: {
          id: `learningBlock.naturalSelectionDifferentialSurvival.variation`,
          defaultMessage: `Variation`,
        },
        drought: {
          id: `learningBlock.naturalSelectionDifferentialSurvival.drought`,
          defaultMessage: `Drought`,
        },
        survivors: {
          id: `learningBlock.naturalSelectionDifferentialSurvival.survivors`,
          defaultMessage: `Survivors`,
        },
        largeSeeds: {
          id: `learningBlock.naturalSelectionDifferentialSurvival.largeSeeds`,
          defaultMessage: `Seeds`,
        },
      })),
      (h = new URL(
        `` +
          new URL(
            `natural-selection-differential-survival-v1-2eefdb901664.json`,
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
            variation: t.formatMessage(m.variation),
            drought: t.formatMessage(m.drought),
            survivors: t.formatMessage(m.survivors),
            largeSeeds: t.formatMessage(m.largeSeeds),
          },
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as NaturalSelectionDifferentialSurvivalVisualization };
//# sourceMappingURL=visualization-5dfd71820f87.js.map
