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
import { n as s, r as c, t as l } from "./asset-urls-b74085468ad7.js";
import { n as u, t as d } from "./type-805e59ce7ab3.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-polymerase-proofreading-v1-f3941fcce24d.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      template: t.formatMessage(g.template),
      mismatch: t.formatMessage(g.mismatch),
      proofread: t.formatMessage(g.proofread),
      correct: t.formatMessage(g.correct),
      oneTemplate: `A`,
      oneDaughter: `T`,
      twoTemplate: `G`,
      twoDaughter: `C`,
      threeTemplate: `T`,
      wrongBase: `C`,
      correctBase: `A`,
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      s(),
      p(),
      (h = i()),
      (g = t({
        template: {
          id: `learningBlock.dnaReplicationPolymeraseProofreading.template`,
          defaultMessage: `Template`,
        },
        mismatch: {
          id: `learningBlock.dnaReplicationPolymeraseProofreading.mismatch`,
          defaultMessage: `Mismatch`,
        },
        proofread: {
          id: `learningBlock.dnaReplicationPolymeraseProofreading.proofread`,
          defaultMessage: `Proofread`,
        },
        correct: {
          id: `learningBlock.dnaReplicationPolymeraseProofreading.correct`,
          defaultMessage: `Correct pair`,
        },
        aria: {
          id: `learningBlock.dnaReplicationPolymeraseProofreading.aria`,
          defaultMessage: `DNA polymerase proofreading: a parental template containing A, G, and T initially has correct A-T and G-C daughter pairs, then an incorrect C opposite template T is recognized and removed before the same position is filled by the correct complementary A.`,
        },
      })));
  }))();
}
_();
export { m as DnaReplicationPolymeraseProofreadingVisualization };
//# sourceMappingURL=visualization-a06cd84848eb.js.map
