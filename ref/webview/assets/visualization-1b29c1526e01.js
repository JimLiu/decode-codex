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
import { n as u, t as d } from "./type-555488305e41.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `directed-taxis-stimulus-gradient-v1-664d3612f140.json`,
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
          id: `learningBlock.directedTaxisStimulusGradient.aria`,
          defaultMessage: `An isopod orients and moves directly from a dry region toward a favorable moist region, demonstrating positive taxis.`,
        },
        dry: {
          id: `learningBlock.directedTaxisStimulusGradient.dry`,
          defaultMessage: `Dry`,
        },
        moist: {
          id: `learningBlock.directedTaxisStimulusGradient.moist`,
          defaultMessage: `Moist`,
        },
        taxis: {
          id: `learningBlock.directedTaxisStimulusGradient.taxis`,
          defaultMessage: `Taxis`,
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
            dry: t.formatMessage(h.dry),
            moist: t.formatMessage(h.moist),
            taxis: t.formatMessage(h.taxis),
          },
        });
      }));
  }))();
}
_();
export { g as DirectedTaxisStimulusGradientVisualization };
//# sourceMappingURL=visualization-1b29c1526e01.js.map
