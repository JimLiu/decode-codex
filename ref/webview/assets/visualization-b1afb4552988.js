import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-878dfade23e3.js";
import { n as l, t as u } from "./type-6bc6cf95ae61.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `decomposer-nutrient-recycling-v1-c0b2e0ec1c38.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.decomposerNutrientRecycling.ariaLabel`,
            defaultMessage: `Plant and rabbit organic matter enters a fungal decomposer, and the same matter pathway returns mineral nutrients to the plant; respiration releases heat separately, showing that matter cycles while usable energy does not.`,
          }),
          i = {
            detritus: t.formatMessage({
              id: `learningBlock.decomposerNutrientRecycling.detritus`,
              defaultMessage: `Organic matter`,
            }),
            decomposer: t.formatMessage({
              id: `learningBlock.decomposerNutrientRecycling.decomposer`,
              defaultMessage: `Decomposer`,
            }),
            nutrients: t.formatMessage({
              id: `learningBlock.decomposerNutrientRecycling.nutrients`,
              defaultMessage: `Nutrients return`,
            }),
            heat: t.formatMessage({
              id: `learningBlock.decomposerNutrientRecycling.heat`,
              defaultMessage: `Heat exits`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-b1afb4552988.js.map
