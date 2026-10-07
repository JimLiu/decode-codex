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
import { n as u, t as d } from "./type-5205086ad8f2.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `gene-expression-regulation-v1-a559b718d492.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      bacterial: t.formatMessage(g.bacterial),
      eukaryotic: t.formatMessage(g.eukaryotic),
      dna: t.formatMessage(g.dna),
      rna: t.formatMessage(g.rna),
      protein: t.formatMessage(g.protein),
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
          id: `learningBlock.geneExpressionRegulation.aria`,
          defaultMessage: `Bacterial operons and eukaryotic chromatin, transcription, and RNA processing regulate the unchanged pathway from DNA to RNA to protein.`,
        },
        bacterial: {
          id: `learningBlock.geneExpressionRegulation.bacterial`,
          defaultMessage: `Bacterial`,
        },
        eukaryotic: {
          id: `learningBlock.geneExpressionRegulation.eukaryotic`,
          defaultMessage: `Eukaryotic`,
        },
        dna: {
          id: `learningBlock.geneExpressionRegulation.dna`,
          defaultMessage: `DNA`,
        },
        rna: {
          id: `learningBlock.geneExpressionRegulation.rna`,
          defaultMessage: `RNA`,
        },
        protein: {
          id: `learningBlock.geneExpressionRegulation.protein`,
          defaultMessage: `Protein`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-b52a00eefe69.js.map
