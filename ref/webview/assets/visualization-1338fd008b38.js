import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-ca8bf97e182d.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-water-plant-uptake-and-transpiration-v1-423e45e693bd.json`,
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
            roots: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterPlantUptakeAndTranspiration.roots`,
              defaultMessage: `Root uptake`,
            }),
            transpiration: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterPlantUptakeAndTranspiration.transpiration`,
              defaultMessage: `Transpiration`,
            }),
            atmosphere: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterPlantUptakeAndTranspiration.atmosphere`,
              defaultMessage: `Atmosphere`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalWaterPlantUptakeAndTranspiration.ariaLabel`,
            defaultMessage: `How does soil water move through plants back into the atmosphere? Trace one conserved water marker from soil pore water through plant roots and leaves into the atmospheric reservoir by transpiration.`,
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
//# sourceMappingURL=visualization-1338fd008b38.js.map
