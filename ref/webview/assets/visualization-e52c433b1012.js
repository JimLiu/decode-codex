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
import { n as u, t as d } from "./type-5dea8a6cd756.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `climate-disruption-species-range-shift-v1-3e3a9122a1b9.json`,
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
          id: `learningBlock.climateDisruptionSpeciesRangeShift.aria`,
          defaultMessage: `Why can warming move a species toward cooler habitat?`,
        },
        warming: {
          id: `learningBlock.climateDisruptionSpeciesRangeShift.warming`,
          defaultMessage: `Warming`,
        },
        unsuitable: {
          id: `learningBlock.climateDisruptionSpeciesRangeShift.unsuitable`,
          defaultMessage: `Too warm`,
        },
        cooler: {
          id: `learningBlock.climateDisruptionSpeciesRangeShift.cooler`,
          defaultMessage: `Cooler`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            warming: t.formatMessage(h.warming),
            unsuitable: t.formatMessage(h.unsuitable),
            cooler: t.formatMessage(h.cooler),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as ClimateDisruptionSpeciesRangeShiftVisualization };
//# sourceMappingURL=visualization-e52c433b1012.js.map
