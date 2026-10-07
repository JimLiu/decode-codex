import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-919f80337893.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plants-and-animals-both-respire-v1-9e52d3b3d0a7.json`,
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
              id: `learningBlock.plantsAndAnimalsBothRespire.foodAndOxygen`,
              defaultMessage: `Food + O₂`,
            }),
            plant: t.formatMessage({
              id: `learningBlock.plantsAndAnimalsBothRespire.plant`,
              defaultMessage: `Plant`,
            }),
            animal: t.formatMessage({
              id: `learningBlock.plantsAndAnimalsBothRespire.animal`,
              defaultMessage: `Animal`,
            }),
            energy: t.formatMessage({
              id: `learningBlock.plantsAndAnimalsBothRespire.energy`,
              defaultMessage: `Energy`,
            }),
            carbonDioxideAndWater: `CO₂ + H₂O`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantsAndAnimalsBothRespire.aria`,
            defaultMessage: `A whole plant and a whole animal both use food and oxygen for respiration, releasing energy, carbon dioxide, and water.`,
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
//# sourceMappingURL=visualization-1620ba7dd666.js.map
