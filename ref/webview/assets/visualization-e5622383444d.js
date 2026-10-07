import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-ee194e125de6.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-growth-carbon-from-air-v1-c05eb9107909.json`,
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
            carbonDioxide: `CO₂`,
            sugar: t.formatMessage({
              id: `learningBlock.plantGrowthCarbonFromAir.sugar`,
              defaultMessage: `Sugar`,
            }),
            growth: t.formatMessage({
              id: `learningBlock.plantGrowthCarbonFromAir.growth`,
              defaultMessage: `Growth`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantGrowthCarbonFromAir.aria`,
            defaultMessage: `Carbon dioxide enters a plant leaf, and the same carbon becomes part of sugar and newly growing leaf tissue.`,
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
//# sourceMappingURL=visualization-e5622383444d.js.map
