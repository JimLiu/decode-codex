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
import { n as u, t as d } from "./type-84e53f4d916e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `density-dependent-contact-inhibition-v1-4b8838dc1a1e.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      normal: t.formatMessage(g.normal),
      lost: t.formatMessage(g.lost),
      room: t.formatMessage(g.room),
      contact: t.formatMessage(g.contact),
      crowding: t.formatMessage(g.crowding),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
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
          id: `learningBlock.densityDependentContactInhibition.aria`,
          defaultMessage: `Normal animal cells proliferate until neighboring cells make contact and then stop as one organized layer, while cells that lose contact inhibition continue dividing and pile into a disorganized cluster.`,
        },
        normal: {
          id: `learningBlock.densityDependentContactInhibition.normal`,
          defaultMessage: `Normal cells`,
        },
        lost: {
          id: `learningBlock.densityDependentContactInhibition.lost`,
          defaultMessage: `Ignores contact`,
        },
        room: {
          id: `learningBlock.densityDependentContactInhibition.room`,
          defaultMessage: `Room to grow`,
        },
        contact: {
          id: `learningBlock.densityDependentContactInhibition.contact`,
          defaultMessage: `Touch: stop`,
        },
        crowding: {
          id: `learningBlock.densityDependentContactInhibition.crowding`,
          defaultMessage: `Still dividing`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-73f4e988e493.js.map
