import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-b55fe341963b.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-phosphorus-sedimentation-and-uplift-v1-84984399d697.json`,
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
            runoff: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusSedimentationAndUplift.runoff`,
              defaultMessage: `Runoff`,
            }),
            sediment: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusSedimentationAndUplift.sediment`,
              defaultMessage: `Sediment`,
            }),
            slow: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusSedimentationAndUplift.slow`,
              defaultMessage: `Slow uplift`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalPhosphorusSedimentationAndUplift.ariaLabel`,
            defaultMessage: `How does phosphorus return from aquatic sediment to land over geological time? Explain why sediment burial, rock formation, and geological uplift close the phosphorus cycle much more slowly than biological recycling.`,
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
//# sourceMappingURL=visualization-287b94b19997.js.map
