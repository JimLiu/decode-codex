import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-d15ab1bb70cb.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-nitrogen-reservoirs-and-transformations-v1-bebb71cda468.json`,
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
              id: `biogeochemicalCycles.biogeochemicalNitrogenReservoirsAndTransformations.air`,
              defaultMessage: `N₂`,
            }),
            organic: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenReservoirsAndTransformations.organic`,
              defaultMessage: `Organic N`,
            }),
            ammonium: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenReservoirsAndTransformations.ammonium`,
              defaultMessage: `NH₄⁺`,
            }),
            nitrite: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenReservoirsAndTransformations.nitrite`,
              defaultMessage: `NO₂⁻`,
            }),
            nitrate: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenReservoirsAndTransformations.nitrate`,
              defaultMessage: `NO₃⁻`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalNitrogenReservoirsAndTransformations.ariaLabel`,
            defaultMessage: `Which nitrogen forms connect the atmosphere, organisms, and soil? Distinguish atmospheric nitrogen gas, organic nitrogen, ammonium, nitrite, and nitrate and place them in their connected cycle.`,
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
//# sourceMappingURL=visualization-86b1702b92d1.js.map
