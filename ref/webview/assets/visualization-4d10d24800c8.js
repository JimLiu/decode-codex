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
import { n as d, t as f } from "./type-b956405a451b.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(`translation-initiation-v1-166f263bbb2f.json`, import.meta.url)
        .href;
  }))();
}
function h({ presentationMode: e }) {
  let t = r(),
    n = {
      fivePrime: t.formatMessage(_.fivePrime),
      threePrime: t.formatMessage(_.threePrime),
      startCodon: t.formatMessage(_.startCodon),
      nextCodon: t.formatMessage(_.nextCodon),
      anticodon: t.formatMessage(_.anticodon),
      methionine: t.formatMessage(_.methionine),
      siteP: t.formatMessage(_.siteP),
      startRecognition: t.formatMessage(_.startRecognition),
      initiatorArrival: t.formatMessage(_.initiatorArrival),
      assembledComplex: t.formatMessage(_.assembledComplex),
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
          id: `learningBlock.translationInitiation.ariaLabel`,
          defaultMessage: `Translation initiation: the AUG start codon pairs with the UAC anticodon of a methionine-bearing initiator transfer RNA in the ribosomal P site, then the initiation complex assembles.`,
        },
        fivePrime: {
          id: `learningBlock.translationInitiation.fivePrime`,
          defaultMessage: `5′`,
        },
        threePrime: {
          id: `learningBlock.translationInitiation.threePrime`,
          defaultMessage: `3′`,
        },
        startCodon: {
          id: `learningBlock.translationInitiation.startCodon`,
          defaultMessage: `AUG`,
        },
        nextCodon: {
          id: `learningBlock.translationInitiation.nextCodon`,
          defaultMessage: `GCU`,
        },
        anticodon: {
          id: `learningBlock.translationInitiation.anticodon`,
          defaultMessage: `UAC`,
        },
        methionine: {
          id: `learningBlock.translationInitiation.methionine`,
          defaultMessage: `Met`,
        },
        siteP: {
          id: `learningBlock.translationInitiation.siteP`,
          defaultMessage: `P`,
        },
        startRecognition: {
          id: `learningBlock.translationInitiation.startRecognition`,
          defaultMessage: `Start codon`,
        },
        initiatorArrival: {
          id: `learningBlock.translationInitiation.initiatorArrival`,
          defaultMessage: `Initiator tRNA`,
        },
        assembledComplex: {
          id: `learningBlock.translationInitiation.assembledComplex`,
          defaultMessage: `P-site complex`,
        },
      })),
      (v = s.slice(0, s.lastIndexOf(`/`) + 1)));
  }))();
}
y();
export { h as TranslationInitiationVisualization };
//# sourceMappingURL=visualization-4d10d24800c8.js.map
