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
import { n as d, t as f } from "./type-8978b1113585.js";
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
          id: `learningBlock.adaptationEnvironmentalFitness.aria`,
          defaultMessage: `A small-beaked finch is favored where small seeds are available, while a large-beaked finch is favored where large seeds are available; adaptive fitness depends on environment.`,
        },
        smallSeeds: {
          id: `learningBlock.adaptationEnvironmentalFitness.smallSeeds`,
          defaultMessage: `Small seeds`,
        },
        largeSeeds: {
          id: `learningBlock.adaptationEnvironmentalFitness.largeSeeds`,
          defaultMessage: `Large seeds`,
        },
        favoredLeft: {
          id: `learningBlock.adaptationEnvironmentalFitness.favoredLeft`,
          defaultMessage: `Favored`,
        },
        favoredRight: {
          id: `learningBlock.adaptationEnvironmentalFitness.favoredRight`,
          defaultMessage: `Favored`,
        },
      })),
      (h = new URL(
        `` +
          new URL(
            `adaptation-environmental-fitness-v1-1dfb97fd3577.json`,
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
            smallSeeds: t.formatMessage(m.smallSeeds),
            largeSeeds: t.formatMessage(m.largeSeeds),
            favoredLeft: t.formatMessage(m.favoredLeft),
            favoredRight: t.formatMessage(m.favoredRight),
          },
          thumbnailAssetKey: d.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as AdaptationEnvironmentalFitnessVisualization };
//# sourceMappingURL=visualization-6139bd23b44c.js.map
