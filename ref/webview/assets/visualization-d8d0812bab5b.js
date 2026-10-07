import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-46300507968d.js";
import { n as l, t as u } from "./type-fd6b1f69df6b.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-nutrient-runoff-and-eutrophication-v1-af05f9b1f429.json`,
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
            nutrients: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNutrientRunoffAndEutrophication.nutrients`,
              defaultMessage: `N + P runoff`,
            }),
            bloom: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNutrientRunoffAndEutrophication.bloom`,
              defaultMessage: `Algal bloom`,
            }),
            oxygen: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNutrientRunoffAndEutrophication.oxygen`,
              defaultMessage: `Less O₂`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalNutrientRunoffAndEutrophication.ariaLabel`,
            defaultMessage: `Why can excess nitrogen or phosphorus runoff eventually reduce dissolved oxygen in a lake? Explain the causal sequence from excess nitrogen or phosphorus runoff to algal bloom, decomposer respiration, and lower dissolved oxygen.`,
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
//# sourceMappingURL=visualization-d8d0812bab5b.js.map
