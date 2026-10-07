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
import { n as s, t as c } from "./type-68d8f07ee799.js";
import { n as l, r as u, t as d } from "./asset-urls-b74085468ad7.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-five-prime-to-three-prime-synthesis-v1-ca213dd5e17b.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: d,
    imageAssetUrls: u,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      template: t.formatMessage(g.template),
      synthesis: t.formatMessage(g.synthesis),
      daughter: t.formatMessage(g.daughter),
      templateThree: `3′`,
      templateFive: `5′`,
      daughterFive: `5′`,
      growingThree: `3′`,
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      c(),
      l(),
      p(),
      (h = i()),
      (g = t({
        template: {
          id: `learningBlock.dnaReplicationFivePrimeToThreePrimeSynthesis.template`,
          defaultMessage: `Template`,
        },
        synthesis: {
          id: `learningBlock.dnaReplicationFivePrimeToThreePrimeSynthesis.synthesis`,
          defaultMessage: `5′ → 3′ synthesis`,
        },
        daughter: {
          id: `learningBlock.dnaReplicationFivePrimeToThreePrimeSynthesis.daughter`,
          defaultMessage: `New DNA`,
        },
        aria: {
          id: `learningBlock.dnaReplicationFivePrimeToThreePrimeSynthesis.aria`,
          defaultMessage: `DNA polymerase reads an old DNA template three-prime to five-prime and extends a complementary daughter only at its free three-prime end, so the fixed five-prime end remains stationary and all new DNA is synthesized five-prime to three-prime.`,
        },
      })));
  }))();
}
_();
export { m as DnaReplicationFivePrimeToThreePrimeSynthesisVisualization };
//# sourceMappingURL=visualization-e7d38ea1eab6.js.map
