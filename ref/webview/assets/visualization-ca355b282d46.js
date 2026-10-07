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
import { n as u, t as d } from "./type-9bb3ea7504d6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `alternative-rna-splicing-protein-isoforms-v1-428c1b7a7451.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      precursor: t.formatMessage(g.precursor),
      mrna: t.formatMessage(g.mrna),
      protein: t.formatMessage(g.protein),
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
          id: `learningBlock.alternativeRnaSplicingProteinIsoforms.aria`,
          defaultMessage: `One pre-mRNA containing three identifiable exons is alternatively spliced into two mature RNA exon combinations that encode different protein isoforms.`,
        },
        precursor: {
          id: `learningBlock.alternativeRnaSplicingProteinIsoforms.precursor`,
          defaultMessage: `pre-mRNA`,
        },
        mrna: {
          id: `learningBlock.alternativeRnaSplicingProteinIsoforms.mrna`,
          defaultMessage: `mRNA`,
        },
        protein: {
          id: `learningBlock.alternativeRnaSplicingProteinIsoforms.protein`,
          defaultMessage: `Proteins`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-ca355b282d46.js.map
