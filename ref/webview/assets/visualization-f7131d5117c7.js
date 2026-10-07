import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-2fd5e3c1e6bc.js";
import { n as u, t as d } from "./type-f30ca30c2a6d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `hibernation-seasonal-energy-conservation-v1-b6f1c137e770.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.hibernationSeasonalEnergyConservation.aria`,
          defaultMessage: `As seasonal food becomes scarce, the same mammal enters a sheltered hibernating state and its metabolic activity decreases.`,
        },
        foodScarce: {
          id: `learningBlock.hibernationSeasonalEnergyConservation.foodScarce`,
          defaultMessage: `Food scarce`,
        },
        hibernation: {
          id: `learningBlock.hibernationSeasonalEnergyConservation.hibernation`,
          defaultMessage: `Hibernation`,
        },
        lowMetabolism: {
          id: `learningBlock.hibernationSeasonalEnergyConservation.lowMetabolism`,
          defaultMessage: `Low metabolism`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            foodScarce: t.formatMessage(h.foodScarce),
            hibernation: t.formatMessage(h.hibernation),
            lowMetabolism: t.formatMessage(h.lowMetabolism),
          },
        });
      }));
  }))();
}
_();
export { g as HibernationSeasonalEnergyConservationVisualization };
//# sourceMappingURL=visualization-f7131d5117c7.js.map
