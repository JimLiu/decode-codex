import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-3287a0c0c401.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-carbon-reservoirs-and-fluxes-v1-ff67a072efb2.json`,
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
            atmosphere: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonReservoirsAndFluxes.atmosphere`,
              defaultMessage: `CO₂ in air`,
            }),
            biomass: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonReservoirsAndFluxes.biomass`,
              defaultMessage: `Living carbon`,
            }),
            ocean: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonReservoirsAndFluxes.ocean`,
              defaultMessage: `Ocean`,
            }),
            soil: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonReservoirsAndFluxes.soil`,
              defaultMessage: `Soil carbon`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalCarbonReservoirsAndFluxes.ariaLabel`,
            defaultMessage: `Where is carbon stored, and which pathways move it among air, organisms, soil, and water? Distinguish major carbon reservoirs from the biological and physical fluxes that transfer the same carbon among them.`,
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
//# sourceMappingURL=visualization-8adeaffdf015.js.map
