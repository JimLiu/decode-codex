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
import { n as s, r as c, t as l } from "./asset-urls-1698edce641a.js";
import { n as u, t as d } from "./type-9d5acd2c2812.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `eukaryotic-enhancer-promoter-looping-v1-609cccff47c1.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      enhancer: t.formatMessage(g.enhancer),
      promoter: t.formatMessage(g.promoter),
      mrna: t.formatMessage(g.mrna),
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
          id: `learningBlock.eukaryoticEnhancerPromoterLooping.aria`,
          defaultMessage: `An enhancer-bound transcriptional activator loops one continuous DNA molecule toward a promoter, recruits RNA polymerase, and increases mRNA output.`,
        },
        enhancer: {
          id: `learningBlock.eukaryoticEnhancerPromoterLooping.enhancer`,
          defaultMessage: `Enhancer`,
        },
        promoter: {
          id: `learningBlock.eukaryoticEnhancerPromoterLooping.promoter`,
          defaultMessage: `Promoter`,
        },
        mrna: {
          id: `learningBlock.eukaryoticEnhancerPromoterLooping.mrna`,
          defaultMessage: `mRNA`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-637a4c650129.js.map
