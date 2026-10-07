import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-601faaaa2b3f.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-carbon-photosynthesis-respiration-exchange-v1-67328de777ea.json`,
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
              id: `biogeochemicalCycles.biogeochemicalCarbonPhotosynthesisRespirationExchange.air`,
              defaultMessage: `CO₂`,
            }),
            plant: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonPhotosynthesisRespirationExchange.plant`,
              defaultMessage: `Plant`,
            }),
            respiration: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonPhotosynthesisRespirationExchange.respiration`,
              defaultMessage: `Respiration`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalCarbonPhotosynthesisRespirationExchange.ariaLabel`,
            defaultMessage: `How does one carbon atom move from atmospheric carbon dioxide into a food web and back into the air? Trace the same carbon from atmospheric carbon dioxide into producer and consumer biomass and back to the atmosphere through respiration.`,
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
//# sourceMappingURL=visualization-4769dc67af07.js.map
