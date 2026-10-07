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
import { n as s, r as c, t as l } from "./asset-urls-a7dfdc097335.js";
import { n as u, t as d } from "./type-558a29617ab5.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `g2-replication-completion-checkpoint-v1-37ffc4cf2d4b.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      incomplete: t.formatMessage(g.incomplete),
      wait: t.formatMessage(g.wait),
      mitosis: t.formatMessage(g.mitosis),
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
          id: `learningBlock.g2ReplicationCompletionCheckpoint.aria`,
          defaultMessage: `G2/M replication checkpoint: an incompletely copied chromosome keeps the mitotic-entry gate closed; once replication finishes and both sister chromatids are complete, the checkpoint allows mitosis.`,
        },
        incomplete: {
          id: `learningBlock.g2ReplicationCompletionCheckpoint.incomplete`,
          defaultMessage: `Incomplete DNA`,
        },
        wait: {
          id: `learningBlock.g2ReplicationCompletionCheckpoint.wait`,
          defaultMessage: `Wait + finish`,
        },
        mitosis: {
          id: `learningBlock.g2ReplicationCompletionCheckpoint.mitosis`,
          defaultMessage: `Enter mitosis`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-4816c8e47167.js.map
