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
import { n as u, t as d } from "./type-9e7df1ab4453.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `dna-replication-lagging-okazaki-fragments-v1-3cd82020fd32.json`,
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
      lagging: t.formatMessage(g.lagging),
      primers: t.formatMessage(g.primers),
      fork: t.formatMessage(g.fork),
      direction: `5′ → 3′`,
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
        lagging: {
          id: `learningBlock.dnaReplicationLaggingOkazakiFragments.lagging`,
          defaultMessage: `Lagging strand`,
        },
        primers: {
          id: `learningBlock.dnaReplicationLaggingOkazakiFragments.primers`,
          defaultMessage: `RNA primers`,
        },
        fork: {
          id: `learningBlock.dnaReplicationLaggingOkazakiFragments.fork`,
          defaultMessage: `Fork →`,
        },
        aria: {
          id: `learningBlock.dnaReplicationLaggingOkazakiFragments.aria`,
          defaultMessage: `Discontinuous lagging-strand replication: as the fork advances right, fresh RNA primers repeatedly appear nearer the fork, and three distinct Okazaki fragments each extend five-prime to three-prime leftward away from it.`,
        },
      })));
  }))();
}
_();
export { m as DnaReplicationLaggingOkazakiFragmentsVisualization };
//# sourceMappingURL=visualization-1835461f248b.js.map
