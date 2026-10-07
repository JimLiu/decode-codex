import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-1dcba4f5b8e9.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-water-reservoirs-and-pathways-v1-d96d4338afe3.json`,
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
            transpiration: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterReservoirsAndPathways.transpiration`,
              defaultMessage: `Transpiration`,
            }),
            evaporation: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterReservoirsAndPathways.evaporation`,
              defaultMessage: `Evaporation`,
            }),
            runoff: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterReservoirsAndPathways.runoff`,
              defaultMessage: `Runoff`,
            }),
            surface: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterReservoirsAndPathways.surface`,
              defaultMessage: `Surface water`,
            }),
            groundwater: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterReservoirsAndPathways.groundwater`,
              defaultMessage: `Groundwater`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalWaterReservoirsAndPathways.ariaLabel`,
            defaultMessage: `How do atmospheric, plant, surface, and groundwater pathways form one branching water cycle? Compare evaporation, plant transpiration, precipitation, surface runoff, infiltration, and connected groundwater discharge in one complete water-cycle landscape.`,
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
//# sourceMappingURL=visualization-77e4193b1d27.js.map
