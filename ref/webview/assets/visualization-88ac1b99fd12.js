import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-9a8bbb060c43.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `population-ecology-exponential-versus-logistic-growth-v1-3bbe435c9529.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologyExponentialVersusLogisticGrowth.ariaLabel`,
            defaultMessage: `On shared population-versus-time axes, exponential and logistic curves begin at the same abundance; the exponential J curve continues upward while the logistic S curve levels near a dashed carrying-capacity line labeled K.`,
          }),
          i = {
            abundance: t.formatMessage({
              id: `learningBlock.populationEcologyExponentialVersusLogisticGrowth.abundance`,
              defaultMessage: `N`,
            }),
            time: t.formatMessage({
              id: `learningBlock.populationEcologyExponentialVersusLogisticGrowth.time`,
              defaultMessage: `t`,
            }),
            exponential: t.formatMessage({
              id: `learningBlock.populationEcologyExponentialVersusLogisticGrowth.exponential`,
              defaultMessage: `Exponential`,
            }),
            logistic: t.formatMessage({
              id: `learningBlock.populationEcologyExponentialVersusLogisticGrowth.logistic`,
              defaultMessage: `Logistic`,
            }),
            capacity: t.formatMessage({
              id: `learningBlock.populationEcologyExponentialVersusLogisticGrowth.capacity`,
              defaultMessage: `K`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-88ac1b99fd12.js.map
