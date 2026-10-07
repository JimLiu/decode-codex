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
import { n as u, t as d } from "./type-c3fe6c2472a2.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `endotherm-ectotherm-heat-source-comparison-v1-7a6087f73fbd.json`,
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
          id: `learningBlock.endothermEctothermHeatSourceComparison.aria`,
          defaultMessage: `A mammal receives dominant body heat from internal metabolism, while a lizard receives dominant body heat from external sunlight and its surroundings.`,
        },
        endotherm: {
          id: `learningBlock.endothermEctothermHeatSourceComparison.endotherm`,
          defaultMessage: `Endotherm`,
        },
        ectotherm: {
          id: `learningBlock.endothermEctothermHeatSourceComparison.ectotherm`,
          defaultMessage: `Ectotherm`,
        },
        heatSource: {
          id: `learningBlock.endothermEctothermHeatSourceComparison.heatSource`,
          defaultMessage: `Heat source`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            endotherm: t.formatMessage(h.endotherm),
            ectotherm: t.formatMessage(h.ectotherm),
            heatSource: t.formatMessage(h.heatSource),
          },
        });
      }));
  }))();
}
_();
export { g as EndothermEctothermHeatSourceComparisonVisualization };
//# sourceMappingURL=visualization-aec6796f74fa.js.map
