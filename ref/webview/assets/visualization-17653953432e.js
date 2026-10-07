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
import { n as u, t as d } from "./type-4a167c68f228.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `enzyme-noncompetitive-inhibition-allosteric-v1-be973d9b206f.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      activeSite: t.formatMessage(g.activeSite),
      allostericSite: t.formatMessage(g.allostericSite),
      inhibitor: t.formatMessage(g.inhibitor),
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
          id: `learningBlock.enzymeNoncompetitiveInhibitionAllosteric.aria`,
          defaultMessage: `How does an inhibitor at a separate site reduce catalytic function? Distinguish an inhibitor bound at a separate allosteric site from active-site competition and explain that pure noncompetitive inhibition reduces catalytic capacity even when substrate is plentiful.`,
        },
        activeSite: {
          id: `learningBlock.enzymeNoncompetitiveInhibitionAllosteric.activeSite`,
          defaultMessage: `Active site`,
        },
        allostericSite: {
          id: `learningBlock.enzymeNoncompetitiveInhibitionAllosteric.allostericSite`,
          defaultMessage: `Allosteric site`,
        },
        inhibitor: {
          id: `learningBlock.enzymeNoncompetitiveInhibitionAllosteric.inhibitor`,
          defaultMessage: `Inhibitor`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-17653953432e.js.map
