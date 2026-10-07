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
import { n as d, t as f } from "./type-10ad0f646a17.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(`translation-termination-v1-e390a84fad51.json`, import.meta.url)
        .href;
  }))();
}
function h({ presentationMode: e }) {
  let t = r(),
    n = {
      fivePrime: t.formatMessage(_.fivePrime),
      threePrime: t.formatMessage(_.threePrime),
      previousCodon: t.formatMessage(_.previousCodon),
      stopCodon: t.formatMessage(_.stopCodon),
      siteP: t.formatMessage(_.siteP),
      siteA: t.formatMessage(_.siteA),
      stopRecognition: t.formatMessage(_.stopRecognition),
      releaseFactor: t.formatMessage(_.releaseFactor),
      releasedProtein: t.formatMessage(_.releasedProtein),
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
          id: `learningBlock.translationTermination.ariaLabel`,
          defaultMessage: `Translation termination: a UAA stop codon in the ribosomal A site binds a protein release factor instead of a transfer RNA, releasing the completed polypeptide without adding an amino acid.`,
        },
        fivePrime: {
          id: `learningBlock.translationTermination.fivePrime`,
          defaultMessage: `5′`,
        },
        threePrime: {
          id: `learningBlock.translationTermination.threePrime`,
          defaultMessage: `3′`,
        },
        previousCodon: {
          id: `learningBlock.translationTermination.previousCodon`,
          defaultMessage: `ACC`,
        },
        stopCodon: {
          id: `learningBlock.translationTermination.stopCodon`,
          defaultMessage: `UAA`,
        },
        siteP: {
          id: `learningBlock.translationTermination.siteP`,
          defaultMessage: `P`,
        },
        siteA: {
          id: `learningBlock.translationTermination.siteA`,
          defaultMessage: `A`,
        },
        stopRecognition: {
          id: `learningBlock.translationTermination.stopRecognition`,
          defaultMessage: `Stop codon`,
        },
        releaseFactor: {
          id: `learningBlock.translationTermination.releaseFactor`,
          defaultMessage: `Release factor`,
        },
        releasedProtein: {
          id: `learningBlock.translationTermination.releasedProtein`,
          defaultMessage: `Protein released`,
        },
      })),
      (v = s.slice(0, s.lastIndexOf(`/`) + 1)));
  }))();
}
y();
export { h as TranslationTerminationVisualization };
//# sourceMappingURL=visualization-8a2bec458eb6.js.map
