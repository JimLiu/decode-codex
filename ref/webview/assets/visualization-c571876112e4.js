import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-eac0a546ddd0.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sunlight-food-energy-and-heat-v1-1cb1aace40c3.json`,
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
            sunlight: t.formatMessage({
              id: `learningBlock.sunlightFoodEnergyAndHeat.sunlight`,
              defaultMessage: `Sunlight`,
            }),
            food: t.formatMessage({
              id: `learningBlock.sunlightFoodEnergyAndHeat.food`,
              defaultMessage: `Food`,
            }),
            energyAndHeat: t.formatMessage({
              id: `learningBlock.sunlightFoodEnergyAndHeat.energyAndHeat`,
              defaultMessage: `Energy + heat`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.sunlightFoodEnergyAndHeat.aria`,
            defaultMessage: `Sunlight energy enters a plant, travels in plant-made food to an animal, and emerges as usable energy and heat while food matter remains distinct.`,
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
//# sourceMappingURL=visualization-c571876112e4.js.map
