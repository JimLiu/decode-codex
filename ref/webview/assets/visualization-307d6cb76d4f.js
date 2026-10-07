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
import { n as u, t as d } from "./type-9699a92ce5d3.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `plant-photoperiod-seasonal-flowering-v1-cdf1c51a71ce.json`,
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
          id: `learningBlock.plantPhotoperiodSeasonalFlowering.aria`,
          defaultMessage: `The same short-day plant flowers after a sufficiently long uninterrupted night but not after a shorter uninterrupted night.`,
        },
        shortNight: {
          id: `learningBlock.plantPhotoperiodSeasonalFlowering.shortNight`,
          defaultMessage: `Short night`,
        },
        longNight: {
          id: `learningBlock.plantPhotoperiodSeasonalFlowering.longNight`,
          defaultMessage: `Long night`,
        },
        flowers: {
          id: `learningBlock.plantPhotoperiodSeasonalFlowering.flowers`,
          defaultMessage: `Flowers`,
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
            shortNight: t.formatMessage(h.shortNight),
            longNight: t.formatMessage(h.longNight),
            flowers: t.formatMessage(h.flowers),
          },
        });
      }));
  }))();
}
_();
export { g as PlantPhotoperiodSeasonalFloweringVisualization };
//# sourceMappingURL=visualization-307d6cb76d4f.js.map
