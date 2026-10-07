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
import { n as s, r as c, t as l } from "./asset-urls-d9b0019c52e2.js";
import { n as u, t as d } from "./type-2b7c325e1fe8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `enzyme-active-site-specificity-v1-7e5a7a6f5f8d.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      activeSite: t.formatMessage(g.activeSite),
      fits: t.formatMessage(g.fits),
      noFit: t.formatMessage(g.noFit),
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
          id: `learningBlock.enzymeActiveSiteSpecificity.aria`,
          defaultMessage: `Why does one substrate fit the active site while another does not? Explain substrate specificity by comparing a complementary substrate with an incompatible molecule at the same folded enzyme's active site.`,
        },
        activeSite: {
          id: `learningBlock.enzymeActiveSiteSpecificity.activeSite`,
          defaultMessage: `Active site`,
        },
        fits: {
          id: `learningBlock.enzymeActiveSiteSpecificity.fits`,
          defaultMessage: `Fits`,
        },
        noFit: {
          id: `learningBlock.enzymeActiveSiteSpecificity.noFit`,
          defaultMessage: `No fit`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-39173711722a.js.map
