import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-ffd542c2ce07.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `population-ecology-exponential-growth-v1-fe74ddb79030.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologyExponentialGrowth.ariaLabel`,
            defaultMessage: `A rabbit population doubles from two to four to eight while food remains abundant, and its population-versus-time curve accelerates upward into a J shape without a carrying-capacity plateau.`,
          }),
          i = {
            abundance: t.formatMessage({
              id: `learningBlock.populationEcologyExponentialGrowth.abundance`,
              defaultMessage: `N`,
            }),
            time: t.formatMessage({
              id: `learningBlock.populationEcologyExponentialGrowth.time`,
              defaultMessage: `t`,
            }),
            resources: t.formatMessage({
              id: `learningBlock.populationEcologyExponentialGrowth.resources`,
              defaultMessage: `Ample food`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-a96c41cb9a17.js.map
