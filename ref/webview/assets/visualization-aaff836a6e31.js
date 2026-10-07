import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-bca3f4b3ba3b.js";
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
            `population-ecology-carrying-capacity-environmental-change-v1-571f3da3fade.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologyCarryingCapacityEnvironmentalChange.ariaLabel`,
            defaultMessage: `A previously sustainable rabbit population loses half its food resources, the environmental carrying-capacity guide drops from the initial K to a lower new K, and population abundance subsequently declines toward that new resource limit.`,
          }),
          i = {
            initialCapacity: t.formatMessage({
              id: `learningBlock.populationEcologyCarryingCapacityEnvironmentalChange.initialCapacity`,
              defaultMessage: `Initial K`,
            }),
            newCapacity: t.formatMessage({
              id: `learningBlock.populationEcologyCarryingCapacityEnvironmentalChange.newCapacity`,
              defaultMessage: `New K`,
            }),
            resourceLoss: t.formatMessage({
              id: `learningBlock.populationEcologyCarryingCapacityEnvironmentalChange.resourceLoss`,
              defaultMessage: `Resource loss`,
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
//# sourceMappingURL=visualization-aaff836a6e31.js.map
