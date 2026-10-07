import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-19d786cf3a01.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-nitrogen-nitrification-and-denitrification-v1-628d803a73ed.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            air: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenNitrificationAndDenitrification.air`,
              defaultMessage: `N₂`,
            }),
            ammonium: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenNitrificationAndDenitrification.ammonium`,
              defaultMessage: `NH₄⁺`,
            }),
            nitrite: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenNitrificationAndDenitrification.nitrite`,
              defaultMessage: `NO₂⁻`,
            }),
            nitrate: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenNitrificationAndDenitrification.nitrate`,
              defaultMessage: `NO₃⁻`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalNitrogenNitrificationAndDenitrification.ariaLabel`,
            defaultMessage: `How do ammonium, nitrite, and nitrate connect before nitrogen returns to the atmosphere? Distinguish nitrification's ordered ammonium-to-nitrite-to-nitrate sequence from denitrification's nitrate-to-nitrogen-gas return.`,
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
//# sourceMappingURL=visualization-ea5dc8097a55.js.map
