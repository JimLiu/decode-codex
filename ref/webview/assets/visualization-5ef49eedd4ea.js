import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-da06ed90723c.js";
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
            `population-ecology-logistic-growth-v1-3944e3b00bfc.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologyLogisticGrowth.ariaLabel`,
            defaultMessage: `Countable rabbits progressively occupy a finite supply of food while an S-shaped logistic population curve grows rapidly and then slows toward a fixed carrying capacity K without overshooting it.`,
          }),
          i = {
            abundance: t.formatMessage({
              id: `learningBlock.populationEcologyLogisticGrowth.abundance`,
              defaultMessage: `N`,
            }),
            time: t.formatMessage({
              id: `learningBlock.populationEcologyLogisticGrowth.time`,
              defaultMessage: `t`,
            }),
            capacity: t.formatMessage({
              id: `learningBlock.populationEcologyLogisticGrowth.capacity`,
              defaultMessage: `K`,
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
//# sourceMappingURL=visualization-5ef49eedd4ea.js.map
