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
import { n as s, r as c, t as l } from "./asset-urls-46300507968d.js";
import { n as u, t as d } from "./type-319095e210a6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `carbon-budget-emission-reduction-and-sink-restoration-v1-a1a659bdd2ad.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.carbonBudgetEmissionReductionAndSinkRestoration.aria`,
          defaultMessage: `How do cutting emissions and restoring forests change opposite sides of the same carbon budget?`,
        },
        atmosphere: {
          id: `learningBlock.carbonBudgetEmissionReductionAndSinkRestoration.atmosphere`,
          defaultMessage: `Atmosphere`,
        },
        cutEmissions: {
          id: `learningBlock.carbonBudgetEmissionReductionAndSinkRestoration.cutEmissions`,
          defaultMessage: `Cut CO₂`,
        },
        restoreSinks: {
          id: `learningBlock.carbonBudgetEmissionReductionAndSinkRestoration.restoreSinks`,
          defaultMessage: `Restore sinks`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            atmosphere: t.formatMessage(h.atmosphere),
            cutEmissions: t.formatMessage(h.cutEmissions),
            restoreSinks: t.formatMessage(h.restoreSinks),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as CarbonBudgetEmissionReductionAndSinkRestorationVisualization };
//# sourceMappingURL=visualization-1a52e63a31e4.js.map
