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
import { n as s, r as c, t as l } from "./asset-urls-b706ca73507e.js";
import { n as u, t as d } from "./type-ee3b981a0c54.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `multicellular-cell-differentiation-v1-7701addc9685.json`,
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
        precursor: {
          id: `learningBlock.multicellularCellDifferentiation.precursor`,
          defaultMessage: `Precursor`,
        },
        nerve: {
          id: `learningBlock.multicellularCellDifferentiation.nerve`,
          defaultMessage: `Nerve`,
        },
        muscle: {
          id: `learningBlock.multicellularCellDifferentiation.muscle`,
          defaultMessage: `Muscle`,
        },
        ariaLabel: {
          id: `learningBlock.multicellularCellDifferentiation.ariaLabel`,
          defaultMessage: `Related precursor cells differentiate along two connected paths into a signal-conducting nerve cell and a contractile muscle cell, retaining their shared origin in one multicellular organism.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            precursor: t.formatMessage(h.precursor),
            nerve: t.formatMessage(h.nerve),
            muscle: t.formatMessage(h.muscle),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-260b2a1724dc.js.map
