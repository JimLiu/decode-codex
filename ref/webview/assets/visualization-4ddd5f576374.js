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
import { n as u, t as d } from "./type-681a2655f19a.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-methylation-transcriptional-silencing-v1-dce435f9cc42.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      methyl: t.formatMessage(g.methyl),
      on: t.formatMessage(g.on),
      off: t.formatMessage(g.off),
      same: t.formatMessage(g.same),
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
          id: `learningBlock.dnaMethylationTranscriptionalSilencing.aria`,
          defaultMessage: `Promoter-associated DNA methylation accumulates on an unchanged DNA sequence, reduces transcriptional access, and silences mRNA production.`,
        },
        methyl: {
          id: `learningBlock.dnaMethylationTranscriptionalSilencing.methyl`,
          defaultMessage: `DNA methylation`,
        },
        on: {
          id: `learningBlock.dnaMethylationTranscriptionalSilencing.on`,
          defaultMessage: `ON`,
        },
        off: {
          id: `learningBlock.dnaMethylationTranscriptionalSilencing.off`,
          defaultMessage: `OFF`,
        },
        same: {
          id: `learningBlock.dnaMethylationTranscriptionalSilencing.same`,
          defaultMessage: `Same DNA`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-4ddd5f576374.js.map
