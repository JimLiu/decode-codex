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
import { n as u, t as d } from "./type-79be525c7666.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `enzyme-competitive-inhibition-binding-v1-93423088363c.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      activeSite: t.formatMessage(g.activeSite),
      inhibitor: t.formatMessage(g.inhibitor),
      substrateBlocked: t.formatMessage(g.substrateBlocked),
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
          id: `learningBlock.enzymeCompetitiveInhibitionBinding.aria`,
          defaultMessage: `How does a competitive inhibitor prevent substrate binding? Identify competitive inhibition as direct occupancy of the enzyme's substrate-binding active site by an inhibitor that temporarily prevents the normal substrate from entering.`,
        },
        activeSite: {
          id: `learningBlock.enzymeCompetitiveInhibitionBinding.activeSite`,
          defaultMessage: `Active site`,
        },
        inhibitor: {
          id: `learningBlock.enzymeCompetitiveInhibitionBinding.inhibitor`,
          defaultMessage: `Inhibitor`,
        },
        substrateBlocked: {
          id: `learningBlock.enzymeCompetitiveInhibitionBinding.substrateBlocked`,
          defaultMessage: `Substrate blocked`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9da0411d82de.js.map
