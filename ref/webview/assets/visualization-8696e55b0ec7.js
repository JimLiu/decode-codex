import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-46300507968d.js";
import { n as l, t as u } from "./type-96d9ff82458b.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-carbon-fossil-fuel-imbalance-v1-5a5600225ae6.json`,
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
              id: `biogeochemicalCycles.biogeochemicalCarbonFossilFuelImbalance.air`,
              defaultMessage: `More CO₂`,
            }),
            uptake: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonFossilFuelImbalance.uptake`,
              defaultMessage: `Plant uptake`,
            }),
            stored: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalCarbonFossilFuelImbalance.stored`,
              defaultMessage: `Stored carbon`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalCarbonFossilFuelImbalance.ariaLabel`,
            defaultMessage: `Why does releasing long-stored fossil carbon increase atmospheric carbon dioxide? Predict that rapid transfer of carbon from long-term geological storage to the atmosphere increases atmospheric carbon dioxide when removal does not keep pace.`,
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
//# sourceMappingURL=visualization-8696e55b0ec7.js.map
