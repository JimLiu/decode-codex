import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-dcf56e501255.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-flower-to-fruit-seed-development-v1-f1c6d288ed53.json`,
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
            flower: t.formatMessage({
              id: `learningBlock.plantFlowerToFruitSeedDevelopment.flower`,
              defaultMessage: `Flower`,
            }),
            ovaryToFruit: t.formatMessage({
              id: `learningBlock.plantFlowerToFruitSeedDevelopment.ovaryToFruit`,
              defaultMessage: `Ovary → fruit`,
            }),
            ovulesToSeeds: t.formatMessage({
              id: `learningBlock.plantFlowerToFruitSeedDevelopment.ovulesToSeeds`,
              defaultMessage: `Ovules → seeds`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantFlowerToFruitSeedDevelopment.ariaLabel`,
            defaultMessage: `A flower's ovary developing into a fruit while the same enclosed fertilized ovules become seeds inside it`,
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
//# sourceMappingURL=visualization-5765eba8cce3.js.map
