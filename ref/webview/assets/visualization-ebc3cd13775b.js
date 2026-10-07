import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-287064aeb533.js";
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
            `population-ecology-density-dependent-limiting-factors-v1-98b4ab7d0ab2.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologyDensityDependentLimitingFactors.ariaLabel`,
            defaultMessage: `Equal-area habitats each provide four food units: a sparse rabbit population experiences little competition, while a crowded population shares the same resources and shows additional contact links, illustrating a stronger density-dependent per-capita limit.`,
          }),
          i = {
            lowDensity: t.formatMessage({
              id: `learningBlock.populationEcologyDensityDependentLimitingFactors.lowDensity`,
              defaultMessage: `Low density`,
            }),
            highDensity: t.formatMessage({
              id: `learningBlock.populationEcologyDensityDependentLimitingFactors.highDensity`,
              defaultMessage: `High density`,
            }),
            competition: t.formatMessage({
              id: `learningBlock.populationEcologyDensityDependentLimitingFactors.competition`,
              defaultMessage: `Competition`,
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
//# sourceMappingURL=visualization-ebc3cd13775b.js.map
