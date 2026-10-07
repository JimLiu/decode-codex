import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-d12b6f865d56.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-nitrogen-ammonification-and-decomposition-v1-f354eb0eb07d.json`,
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
            organic: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenAmmonificationAndDecomposition.organic`,
              defaultMessage: `Organic N`,
            }),
            decomposers: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenAmmonificationAndDecomposition.decomposers`,
              defaultMessage: `Decomposers`,
            }),
            ammonium: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalNitrogenAmmonificationAndDecomposition.ammonium`,
              defaultMessage: `NH₄⁺`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalNitrogenAmmonificationAndDecomposition.ariaLabel`,
            defaultMessage: `How do decomposers return nitrogen from organic matter to soil as ammonium? Explain that decomposers convert nitrogen in organic wastes and remains into soil ammonium through ammonification.`,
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
//# sourceMappingURL=visualization-101a4cead52a.js.map
