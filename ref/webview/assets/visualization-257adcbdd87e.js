import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-46300507968d.js";
import { n as l, t as u } from "./type-54c26514e9b7.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-nitrogen-fixation-and-assimilation-v1-b3f7496b90ca.json`,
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
              id: `biogeochemicalCycles.biogeochemicalNitrogenFixationAndAssimilation.air`,
              defaultMessage: `N₂`,
            }),
            fixation: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenFixationAndAssimilation.fixation`,
              defaultMessage: `Fixation`,
            }),
            soilNitrogen: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenFixationAndAssimilation.soilNitrogen`,
              defaultMessage: `NH₄⁺`,
            }),
            uptake: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenFixationAndAssimilation.uptake`,
              defaultMessage: `Root uptake`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalNitrogenFixationAndAssimilation.ariaLabel`,
            defaultMessage: `How does atmospheric nitrogen become available to plants and then enter animals? Explain that nitrogen-fixing microbes convert atmospheric nitrogen gas into biologically available soil nitrogen before producers assimilate it and consumers acquire it by feeding.`,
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
//# sourceMappingURL=visualization-257adcbdd87e.js.map
