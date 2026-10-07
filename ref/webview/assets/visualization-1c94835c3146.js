import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-33388a0d2369.js";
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
          new URL(`population-ecology-v1-976bdb622eef.json`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcology.ariaLabel`,
            defaultMessage: `A bounded rabbit population gains individuals through births and immigration, loses individuals through deaths and emigration, and depends on finite food resources in its habitat.`,
          }),
          i = {
            population: t.formatMessage({
              id: `learningBlock.populationEcology.population`,
              defaultMessage: `Population`,
            }),
            births: t.formatMessage({
              id: `learningBlock.populationEcology.births`,
              defaultMessage: `Births`,
            }),
            deaths: t.formatMessage({
              id: `learningBlock.populationEcology.deaths`,
              defaultMessage: `Deaths`,
            }),
            movement: t.formatMessage({
              id: `learningBlock.populationEcology.movement`,
              defaultMessage: `Movement`,
            }),
            resources: t.formatMessage({
              id: `learningBlock.populationEcology.resources`,
              defaultMessage: `Resources`,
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
//# sourceMappingURL=visualization-1c94835c3146.js.map
