import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-d646e6416600.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `matter-is-rearranged-energy-is-released-v1-11f5c19781ef.json`,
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
            foodAndOxygen: t.formatMessage({
              id: `learningBlock.matterIsRearrangedEnergyIsReleased.foodAndOxygen`,
              defaultMessage: `Food + O₂`,
            }),
            energy: t.formatMessage({
              id: `learningBlock.matterIsRearrangedEnergyIsReleased.energy`,
              defaultMessage: `Energy`,
            }),
            carbonDioxideAndWater: `CO₂ + H₂O`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.matterIsRearrangedEnergyIsReleased.aria`,
            defaultMessage: `The same carbon, hydrogen, and oxygen atoms in food and oxygen regroup as carbon dioxide and water while energy is released separately.`,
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
//# sourceMappingURL=visualization-926216e87bb2.js.map
