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
import { n as s, r as c, t as l } from "./asset-urls-13aa9673626a.js";
import { n as u, t as d } from "./type-ba78afa4c3b9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`mycorrhizal-mutualism-v1-3d5c901baacf.json`, import.meta.url)
        .href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      roots: t.formatMessage(g.roots),
      minerals: t.formatMessage(g.minerals),
      sugars: t.formatMessage(g.sugars),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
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
          id: `learningBlock.mycorrhizalMutualism.aria`,
          defaultMessage: `Follow reciprocal mycorrhizal exchange as fungal hyphae deliver water and minerals to plant roots while the plant returns photosynthetic sugars to the fungus.`,
        },
        roots: {
          id: `learningBlock.mycorrhizalMutualism.roots`,
          defaultMessage: `Roots`,
        },
        minerals: {
          id: `learningBlock.mycorrhizalMutualism.minerals`,
          defaultMessage: `Minerals`,
        },
        sugars: {
          id: `learningBlock.mycorrhizalMutualism.sugars`,
          defaultMessage: `Sugars`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-cc6dc3245e40.js.map
