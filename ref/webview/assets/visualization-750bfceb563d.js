import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3eaf331755be.js";
import { n as l, t as u } from "./type-9c814862b668.js";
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
            `population-genetics-population-size-and-drift-v1-9a91120b0d95.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationGeneticsPopulationSizeAndDrift.ariaLabel`,
            defaultMessage: `Small and large diploid populations start with the same A allele frequency; several chance trajectories diverge much more widely in the small population, while the large population still experiences weaker genetic drift.`,
          }),
          i = {
            smallPopulation: t.formatMessage({
              id: `learningBlock.populationGeneticsPopulationSizeAndDrift.smallPopulation`,
              defaultMessage: `Small N`,
            }),
            largePopulation: t.formatMessage({
              id: `learningBlock.populationGeneticsPopulationSizeAndDrift.largePopulation`,
              defaultMessage: `Large N`,
            }),
            moreDrift: t.formatMessage({
              id: `learningBlock.populationGeneticsPopulationSizeAndDrift.moreDrift`,
              defaultMessage: `More drift`,
            }),
            lessDrift: t.formatMessage({
              id: `learningBlock.populationGeneticsPopulationSizeAndDrift.lessDrift`,
              defaultMessage: `Less drift`,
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
//# sourceMappingURL=visualization-750bfceb563d.js.map
