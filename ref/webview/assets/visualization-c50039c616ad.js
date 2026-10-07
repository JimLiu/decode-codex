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
import { i as s, n as c, r as l, t as u } from "./asset-urls-3d4ada4acbd1.js";
import { n as d, t as f } from "./type-336e52c18ea4.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(`translation-elongation-v1-149eab2d0810.json`, import.meta.url)
        .href;
  }))();
}
function h({ presentationMode: e }) {
  let t = r(),
    n = {
      fivePrime: t.formatMessage(_.fivePrime),
      threePrime: t.formatMessage(_.threePrime),
      codon1: t.formatMessage(_.codon1),
      codon2: t.formatMessage(_.codon2),
      codon3: t.formatMessage(_.codon3),
      codon4: t.formatMessage(_.codon4),
      siteE: t.formatMessage(_.siteE),
      siteP: t.formatMessage(_.siteP),
      siteA: t.formatMessage(_.siteA),
      aminoacylArrival: t.formatMessage(_.aminoacylArrival),
      peptideTransfer: t.formatMessage(_.peptideTransfer),
      translocation: t.formatMessage(_.translocation),
    };
  return (0, g.jsx)(o, {
    animationUrl: p,
    assetsPath: v,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(_.ariaLabel),
    mode: `animated`,
    textReplacements: n,
    thumbnailAssetKey: d.thumbnailAssetKey,
    presentationMode: e,
  });
}
var g, _, v;
function y() {
  return (y = e(() => {
    (u(),
      n(),
      a(),
      f(),
      l(),
      m(),
      (g = i()),
      (_ = t({
        ariaLabel: {
          id: `learningBlock.translationElongation.ariaLabel`,
          defaultMessage: `Translation elongation: an aminoacyl transfer RNA enters the A site, the growing peptide transfers from P to A, and the same transfer RNAs move A to P and P to E while the ribosome advances one codon.`,
        },
        fivePrime: {
          id: `learningBlock.translationElongation.fivePrime`,
          defaultMessage: `5′`,
        },
        threePrime: {
          id: `learningBlock.translationElongation.threePrime`,
          defaultMessage: `3′`,
        },
        codon1: {
          id: `learningBlock.translationElongation.codon1`,
          defaultMessage: `AUG`,
        },
        codon2: {
          id: `learningBlock.translationElongation.codon2`,
          defaultMessage: `GCU`,
        },
        codon3: {
          id: `learningBlock.translationElongation.codon3`,
          defaultMessage: `ACC`,
        },
        codon4: {
          id: `learningBlock.translationElongation.codon4`,
          defaultMessage: `UAA`,
        },
        siteE: {
          id: `learningBlock.translationElongation.siteE`,
          defaultMessage: `E`,
        },
        siteP: {
          id: `learningBlock.translationElongation.siteP`,
          defaultMessage: `P`,
        },
        siteA: {
          id: `learningBlock.translationElongation.siteA`,
          defaultMessage: `A`,
        },
        aminoacylArrival: {
          id: `learningBlock.translationElongation.aminoacylArrival`,
          defaultMessage: `tRNA enters A`,
        },
        peptideTransfer: {
          id: `learningBlock.translationElongation.peptideTransfer`,
          defaultMessage: `Peptide bond`,
        },
        translocation: {
          id: `learningBlock.translationElongation.translocation`,
          defaultMessage: `Advance 1 codon`,
        },
      })),
      (v = s.slice(0, s.lastIndexOf(`/`) + 1)));
  }))();
}
y();
export { h as TranslationElongationVisualization };
//# sourceMappingURL=visualization-c50039c616ad.js.map
