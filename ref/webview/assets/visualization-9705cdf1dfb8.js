import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-31d40876948d.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `photosynthesis-inputs-sugar-oxygen-overview-v1-b233370773a9.json`,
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
              id: `learningBlock.photosynthesisInputsSugarOxygenOverview.sunlight`,
              defaultMessage: `Sunlight`,
            }),
            carbonDioxide: `CO₂`,
            water: `H₂O`,
            sugar: t.formatMessage({
              id: `learningBlock.photosynthesisInputsSugarOxygenOverview.sugar`,
              defaultMessage: `Sugar`,
            }),
            oxygen: `O₂`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.photosynthesisInputsSugarOxygenOverview.aria`,
            defaultMessage: `A whole plant uses sunlight, carbon dioxide, and water to make sugar and release oxygen.`,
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
//# sourceMappingURL=visualization-9705cdf1dfb8.js.map
