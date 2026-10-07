import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-3efd03d472bc.js";
import { n as l, t as u } from "./type-c60f2e059d80.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-photosynthesis-and-respiration-day-night-v1-2e4d9daea96a.json`,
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
            day: t.formatMessage({
              id: `learningBlock.plantPhotosynthesisAndRespirationDayNight.day`,
              defaultMessage: `Day`,
            }),
            night: t.formatMessage({
              id: `learningBlock.plantPhotosynthesisAndRespirationDayNight.night`,
              defaultMessage: `Night`,
            }),
            respiration: t.formatMessage({
              id: `learningBlock.plantPhotosynthesisAndRespirationDayNight.respiration`,
              defaultMessage: `Respiration`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantPhotosynthesisAndRespirationDayNight.aria`,
            defaultMessage: `A plant takes in carbon dioxide and releases oxygen in daylight, then takes in oxygen and releases carbon dioxide at night while respiration continues throughout.`,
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
//# sourceMappingURL=visualization-4c3a0c9c5a81.js.map
