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
import { n as s, r as c, t as l } from "./asset-urls-bde5f648156d.js";
import { n as u, t as d } from "./type-83c27ef11d12.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `life-three-domains-and-common-ancestor-v1-9f395b7e2ac5.json`,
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
          id: `learningBlock.lifeThreeDomainsAndCommonAncestor.aria`,
          defaultMessage: `Identify Bacteria, Archaea, and Eukarya as distinct branches of cellular life connected through shared ancestry.`,
        },
        ancestor: {
          id: `learningBlock.lifeThreeDomainsAndCommonAncestor.ancestor`,
          defaultMessage: `Shared ancestry`,
        },
        bacteria: {
          id: `learningBlock.lifeThreeDomainsAndCommonAncestor.bacteria`,
          defaultMessage: `Bacteria`,
        },
        archaea: {
          id: `learningBlock.lifeThreeDomainsAndCommonAncestor.archaea`,
          defaultMessage: `Archaea`,
        },
        eukarya: {
          id: `learningBlock.lifeThreeDomainsAndCommonAncestor.eukarya`,
          defaultMessage: `Eukarya`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            ancestor: t.formatMessage(h.ancestor),
            bacteria: t.formatMessage(h.bacteria),
            archaea: t.formatMessage(h.archaea),
            eukarya: t.formatMessage(h.eukarya),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-14ea864642e3.js.map
