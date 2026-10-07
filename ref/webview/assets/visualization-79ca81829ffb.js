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
import { n as s, r as c, t as l } from "./asset-urls-29c805596712.js";
import { n as u, t as d } from "./type-5eebf8396a1b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `agricultural-nutrient-management-runoff-tradeoffs-v1-d681df8631af.json`,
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
          id: `learningBlock.agriculturalNutrientManagementRunoffTradeoffs.aria`,
          defaultMessage: `How can a farm reduce nutrient runoff while still producing crops?`,
        },
        highInput: {
          id: `learningBlock.agriculturalNutrientManagementRunoffTradeoffs.highInput`,
          defaultMessage: `High input`,
        },
        managed: {
          id: `learningBlock.agriculturalNutrientManagementRunoffTradeoffs.managed`,
          defaultMessage: `Managed`,
        },
        buffer: {
          id: `learningBlock.agriculturalNutrientManagementRunoffTradeoffs.buffer`,
          defaultMessage: `Buffer`,
        },
        yield: {
          id: `learningBlock.agriculturalNutrientManagementRunoffTradeoffs.yield`,
          defaultMessage: `Crop yield`,
        },
        runoff: {
          id: `learningBlock.agriculturalNutrientManagementRunoffTradeoffs.runoff`,
          defaultMessage: `Runoff`,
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
            highInput: t.formatMessage(h.highInput),
            managed: t.formatMessage(h.managed),
            buffer: t.formatMessage(h.buffer),
            yield: t.formatMessage(h.yield),
            runoff: t.formatMessage(h.runoff),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AgriculturalNutrientManagementRunoffTradeoffsVisualization };
//# sourceMappingURL=visualization-79ca81829ffb.js.map
