import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-5aeed8fabbff.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-carbon-ocean-atmosphere-exchange-v1-774012594f13.json`,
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
              id: `biogeochemicalCycles.biogeochemicalCarbonOceanAtmosphereExchange.air`,
              defaultMessage: `CO₂ in air`,
            }),
            water: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonOceanAtmosphereExchange.water`,
              defaultMessage: `Surface ocean`,
            }),
            exchange: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonOceanAtmosphereExchange.exchange`,
              defaultMessage: `Two-way exchange`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalCarbonOceanAtmosphereExchange.ariaLabel`,
            defaultMessage: `Can carbon dioxide move both into the ocean and back into the atmosphere? Explain that atmospheric and surface-ocean carbon exchange is bidirectional rather than a one-way permanent removal.`,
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
//# sourceMappingURL=visualization-599170e2ae64.js.map
