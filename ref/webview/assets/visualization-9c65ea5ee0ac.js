import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-55b70b78423f.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-water-phase-change-and-return-v1-e4c0b2cd6d94.json`,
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
            evaporation: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterPhaseChangeAndReturn.evaporation`,
              defaultMessage: `Evaporation`,
            }),
            rain: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterPhaseChangeAndReturn.rain`,
              defaultMessage: `Precipitation`,
            }),
            return: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterPhaseChangeAndReturn.return`,
              defaultMessage: `Runoff`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalWaterPhaseChangeAndReturn.ariaLabel`,
            defaultMessage: `How can one water molecule evaporate, condense, precipitate, and return to surface water? Trace the same water through evaporation, condensation, precipitation, and surface runoff while distinguishing movement between reservoirs from changes of state.`,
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
//# sourceMappingURL=visualization-9c65ea5ee0ac.js.map
