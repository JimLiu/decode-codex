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
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-ee04370f5b4d.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `nucleus-and-ribosome-functions-v1-79040d4ac6ae.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      nucleus: t.formatMessage(g.nucleus),
      dna: t.formatMessage(g.dna),
      erBound: t.formatMessage(g.erBound),
      free: t.formatMessage(g.free),
      downstream: t.formatMessage(g.downstream),
      protein: t.formatMessage(g.protein),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: s,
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
      c(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.nucleusAndRibosomeFunctions.aria`,
          defaultMessage: `How do the nucleus and ribosomes perform different but coordinated jobs: Nucleus, DNA, Ribosomes, Protein.`,
        },
        nucleus: {
          id: `learningBlock.nucleusAndRibosomeFunctions.nucleus`,
          defaultMessage: `Nucleus`,
        },
        dna: {
          id: `learningBlock.nucleusAndRibosomeFunctions.dna`,
          defaultMessage: `DNA`,
        },
        erBound: {
          id: `learningBlock.nucleusAndRibosomeFunctions.erBound`,
          defaultMessage: `ER-bound`,
        },
        free: {
          id: `learningBlock.nucleusAndRibosomeFunctions.free`,
          defaultMessage: `Free`,
        },
        downstream: {
          id: `learningBlock.nucleusAndRibosomeFunctions.downstream`,
          defaultMessage: `Golgi later`,
        },
        protein: {
          id: `learningBlock.nucleusAndRibosomeFunctions.protein`,
          defaultMessage: `Protein`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-1db62d3a6f27.js.map
