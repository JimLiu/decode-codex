import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-806e954231f8.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `respiration-food-oxygen-energy-waste-overview-v1-e92bffe296b5.json`,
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
            oxygen: `O₂`,
            food: t.formatMessage({
              id: `learningBlock.respirationFoodOxygenEnergyWasteOverview.food`,
              defaultMessage: `Food`,
            }),
            energy: t.formatMessage({
              id: `learningBlock.respirationFoodOxygenEnergyWasteOverview.energy`,
              defaultMessage: `Energy`,
            }),
            carbonDioxide: `CO₂`,
            water: `H₂O`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.respirationFoodOxygenEnergyWasteOverview.aria`,
            defaultMessage: `An animal uses food and oxygen to release usable energy while carbon dioxide and water leave as material waste.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-424567d4ace1.js.map
