import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-1bb10f568067.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-sugar-storage-and-growth-v1-d2d69a7abf13.json`,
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
            sugar: t.formatMessage({
              id: `learningBlock.plantSugarStorageAndGrowth.sugar`,
              defaultMessage: `Sugar`,
            }),
            storage: t.formatMessage({
              id: `learningBlock.plantSugarStorageAndGrowth.storage`,
              defaultMessage: `Storage`,
            }),
            growth: t.formatMessage({
              id: `learningBlock.plantSugarStorageAndGrowth.growth`,
              defaultMessage: `Growth`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantSugarStorageAndGrowth.aria`,
            defaultMessage: `Sugar made in a plant leaf moves down the stem into root storage and helps the plant grow new tissue.`,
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
//# sourceMappingURL=visualization-1f9280d31a22.js.map
