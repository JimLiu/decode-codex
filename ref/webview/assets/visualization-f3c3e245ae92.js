import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-4b9d5cc2789d.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-phosphorus-rock-to-food-web-v1-c303c29446b9.json`,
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
            rock: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusRockToFoodWeb.rock`,
              defaultMessage: `Rock phosphate`,
            }),
            food: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusRockToFoodWeb.food`,
              defaultMessage: `Food web`,
            }),
            return: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusRockToFoodWeb.return`,
              defaultMessage: `Return to soil`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalPhosphorusRockToFoodWeb.ariaLabel`,
            defaultMessage: `How does phosphate leave rock, enter living organisms, and return to the soil? Explain how weathering releases phosphate into soil, producers assimilate it, consumers obtain it through feeding, and decomposition returns phosphate for reuse.`,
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
//# sourceMappingURL=visualization-f3c3e245ae92.js.map
