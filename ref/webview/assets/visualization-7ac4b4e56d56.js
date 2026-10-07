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
import { n as u, t as d } from "./type-4482ddc667d8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-leading-strand-synthesis-v1-4635256b5abf.json`,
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
      leading: t.formatMessage(g.leading),
      fork: t.formatMessage(g.fork),
      direction: `5′ → 3′`,
      templateThree: `3′`,
      daughterFive: `5′`,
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
        leading: {
          id: `learningBlock.dnaReplicationLeadingStrandSynthesis.leading`,
          defaultMessage: `Leading strand`,
        },
        fork: {
          id: `learningBlock.dnaReplicationLeadingStrandSynthesis.fork`,
          defaultMessage: `Fork →`,
        },
        aria: {
          id: `learningBlock.dnaReplicationLeadingStrandSynthesis.aria`,
          defaultMessage: `Continuous leading-strand DNA synthesis: a replication fork moves right, and the same DNA polymerase continuously extends one daughter five-prime to three-prime toward that fork along an antiparallel three-prime-to-five-prime parental template.`,
        },
      })));
  }))();
}
_();
export { m as DnaReplicationLeadingStrandSynthesisVisualization };
//# sourceMappingURL=visualization-7ac4b4e56d56.js.map
