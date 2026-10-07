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
import { n as s, r as c, t as l } from "./asset-urls-a7dfdc097335.js";
import { n as u, t as d } from "./type-4287ce92608f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `benign-versus-invasive-tumor-boundary-v1-2c3a689c95e1.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      confined: t.formatMessage(g.confined),
      invasive: t.formatMessage(g.invasive),
      intact: t.formatMessage(g.intact),
      crosses: t.formatMessage(g.crosses),
      boundary: t.formatMessage(g.boundary),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.benignVersusInvasiveTumorBoundary.aria`,
          defaultMessage: `A confined, noninvasive tumor-cell cluster remains above an intact basement membrane, whereas an invasive malignant cluster disrupts the same local tissue boundary and sends cells into the underlying tissue.`,
        },
        confined: {
          id: `learningBlock.benignVersusInvasiveTumorBoundary.confined`,
          defaultMessage: `Confined`,
        },
        invasive: {
          id: `learningBlock.benignVersusInvasiveTumorBoundary.invasive`,
          defaultMessage: `Invasive`,
        },
        intact: {
          id: `learningBlock.benignVersusInvasiveTumorBoundary.intact`,
          defaultMessage: `Stays above`,
        },
        crosses: {
          id: `learningBlock.benignVersusInvasiveTumorBoundary.crosses`,
          defaultMessage: `Crosses`,
        },
        boundary: {
          id: `learningBlock.benignVersusInvasiveTumorBoundary.boundary`,
          defaultMessage: `Basement membrane`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-2956998be3f4.js.map
