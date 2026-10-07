import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-9346786336cc.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `matter-and-energy-in-whole-organisms-v1-e194bc580218.json`,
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
              id: `learningBlock.matterAndEnergyInWholeOrganisms.sunlight`,
              defaultMessage: `Sunlight`,
            }),
            foodAndOxygen: t.formatMessage({
              id: `learningBlock.matterAndEnergyInWholeOrganisms.foodAndOxygen`,
              defaultMessage: `Food + O₂`,
            }),
            carbonDioxide: `CO₂`,
            water: t.formatMessage({
              id: `learningBlock.matterAndEnergyInWholeOrganisms.water`,
              defaultMessage: `Water`,
            }),
            heat: t.formatMessage({
              id: `learningBlock.matterAndEnergyInWholeOrganisms.heat`,
              defaultMessage: `Heat`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.matterAndEnergyInWholeOrganisms.aria`,
            defaultMessage: `A whole plant and animal exchange food, oxygen, carbon dioxide, and water while sunlight enters and heat leaves.`,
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
//# sourceMappingURL=visualization-71bfe999ede9.js.map
