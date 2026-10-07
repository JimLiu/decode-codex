import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-416a5b513130.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-flowering-life-cycle-v1-8ab0509d5eaa.json`,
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
            seed: t.formatMessage({
              id: `learningBlock.plantFloweringLifeCycle.seed`,
              defaultMessage: `Seed`,
            }),
            seedling: t.formatMessage({
              id: `learningBlock.plantFloweringLifeCycle.seedling`,
              defaultMessage: `Seedling`,
            }),
            flower: t.formatMessage({
              id: `learningBlock.plantFloweringLifeCycle.flower`,
              defaultMessage: `Flower`,
            }),
            pollen: t.formatMessage({
              id: `learningBlock.plantFloweringLifeCycle.pollen`,
              defaultMessage: `Pollen`,
            }),
            newSeeds: t.formatMessage({
              id: `learningBlock.plantFloweringLifeCycle.newSeeds`,
              defaultMessage: `Fruit / new seeds`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantFloweringLifeCycle.ariaLabel`,
            defaultMessage: `Closed flowering-plant life cycle showing a living seed, rooted seedling, mature flowering plant, bee-assisted pollination, new seeds in fruit, and dispersal back to another generation`,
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
//# sourceMappingURL=visualization-64242e95cdf7.js.map
