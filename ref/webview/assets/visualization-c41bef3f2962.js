import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-cb82ca8447e5.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `food-digestion-to-building-materials-v1-629bacc2cd9a.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            food: t.formatMessage({
              id: `learningBlock.foodDigestionToBuildingMaterials.food`,
              defaultMessage: `Food`,
            }),
            nutrients: t.formatMessage({
              id: `learningBlock.foodDigestionToBuildingMaterials.nutrients`,
              defaultMessage: `Nutrients`,
            }),
            growth: t.formatMessage({
              id: `learningBlock.foodDigestionToBuildingMaterials.growth`,
              defaultMessage: `Growth`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.foodDigestionToBuildingMaterials.aria`,
            defaultMessage: `Food enters the intestine, separates into smaller nutrients, and the same food-derived matter becomes growing body tissue.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-c41bef3f2962.js.map
