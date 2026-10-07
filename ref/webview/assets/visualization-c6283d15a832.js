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
import { n as u, t as d } from "./type-a47564d8ff56.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-leading-lagging-strand-comparison-v1-b496e82826bd.json`,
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
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      leading: t.formatMessage(g.leading),
      lagging: t.formatMessage(g.lagging),
      fork: t.formatMessage(g.fork),
      upperThree: `3′`,
      upperFive: `5′`,
      lowerFive: `5′`,
      lowerThree: `3′`,
      leadingFive: `5′`,
      leadingThree: `3′`,
      firstFragmentThree: `3′`,
      firstFragmentFive: `5′`,
      thirdFragmentThree: `3′`,
      thirdFragmentFive: `5′`,
    },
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
        leading: {
          id: `learningBlock.dnaReplicationLeadingLaggingStrandComparison.leading`,
          defaultMessage: `Leading`,
        },
        lagging: {
          id: `learningBlock.dnaReplicationLeadingLaggingStrandComparison.lagging`,
          defaultMessage: `Lagging`,
        },
        fork: {
          id: `learningBlock.dnaReplicationLeadingLaggingStrandComparison.fork`,
          defaultMessage: `Fork →`,
        },
        aria: {
          id: `learningBlock.dnaReplicationLeadingLaggingStrandComparison.aria`,
          defaultMessage: `Leading-versus-lagging DNA synthesis at one right-moving fork: the upper old template runs three-prime to five-prime, so its continuous daughter grows five-prime to three-prime toward the fork. The opposite lower template runs five-prime to three-prime, so multiple RNA-primer-started Okazaki fragments each grow five-prime to three-prime away from the fork.`,
        },
      })));
  }))();
}
_();
export { m as DnaReplicationLeadingLaggingStrandComparisonVisualization };
//# sourceMappingURL=visualization-c6283d15a832.js.map
