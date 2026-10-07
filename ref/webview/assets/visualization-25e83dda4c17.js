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
import { n as s, t as c } from "./type-2eab92721c8d.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `dna-replication-origin-bidirectional-forks-v1-d55ba630b914.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r();
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.aria),
    mode: `animated`,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      origin: t.formatMessage(p.origin),
      forks: t.formatMessage(p.forks),
      new: t.formatMessage(p.new),
    },
  });
}
var f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (f = i()),
      (p = t({
        origin: {
          id: `learningBlock.dnaReplicationOriginBidirectionalForks.origin`,
          defaultMessage: `Origin`,
        },
        forks: {
          id: `learningBlock.dnaReplicationOriginBidirectionalForks.forks`,
          defaultMessage: `Forks`,
        },
        new: {
          id: `learningBlock.dnaReplicationOriginBidirectionalForks.new`,
          defaultMessage: `New DNA`,
        },
        aria: {
          id: `learningBlock.dnaReplicationOriginBidirectionalForks.aria`,
          defaultMessage: `Bidirectional DNA replication: a single origin opens in a parental duplex, then two replication forks move left and right away from the origin while complementary daughter DNA accumulates inside the expanding bubble.`,
        },
      })));
  }))();
}
m();
export { d as DnaReplicationOriginBidirectionalForksVisualization };
//# sourceMappingURL=visualization-25e83dda4c17.js.map
