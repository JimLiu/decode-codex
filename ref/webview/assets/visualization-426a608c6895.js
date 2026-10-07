import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-878dfade23e3.js";
import { n as l, t as u } from "./type-99ac228d759b.js";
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
            `ecosystem-food-web-energy-pathways-v1-836bce69bb00.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.ecosystemFoodWebEnergyPathways.ariaLabel`,
            defaultMessage: `One plant producer supplies both a rabbit and a grasshopper; the grasshopper feeds a frog, and the rabbit and frog both feed one hawk, forming two overlapping food chains whose arrows point from food to eater.`,
          }),
          i = {
            producer: t.formatMessage({
              id: `learningBlock.ecosystemFoodWebEnergyPathways.producer`,
              defaultMessage: `Producer`,
            }),
            consumers: t.formatMessage({
              id: `learningBlock.ecosystemFoodWebEnergyPathways.consumers`,
              defaultMessage: `Consumers`,
            }),
            hawk: t.formatMessage({
              id: `learningBlock.ecosystemFoodWebEnergyPathways.hawk`,
              defaultMessage: `Hawk`,
            }),
            energy: t.formatMessage({
              id: `learningBlock.ecosystemFoodWebEnergyPathways.energy`,
              defaultMessage: `Food → eater`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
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
//# sourceMappingURL=visualization-426a608c6895.js.map
