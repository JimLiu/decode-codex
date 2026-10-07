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
import { n as s, t as c } from "./type-38c7b029795b.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `cell-cycle-checkpoint-decision-map-v1-29f478ef5958.json`,
        import.meta.url,
      ).href;
  }))();
}
function d({ presentationMode: e }) {
  let t = r(),
    n = {
      g1s: `G1/S`,
      g2m: `G2/M`,
      spindle: t.formatMessage(p.spindle),
      dna: `DNA`,
      complete: t.formatMessage(p.complete),
      attach: t.formatMessage(p.attach),
    };
  return (0, f.jsx)(o, {
    animationUrl: l,
    ariaLabel: t.formatMessage(p.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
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
        aria: {
          id: `learningBlock.cellCycleCheckpointDecisionMap.aria`,
          defaultMessage: `Three cell-cycle checkpoint decisions: G1/S verifies readiness and intact DNA before replication, G2/M verifies completed intact DNA before mitosis, and the spindle checkpoint verifies attachment to opposite poles before sister chromatids separate.`,
        },
        spindle: {
          id: `learningBlock.cellCycleCheckpointDecisionMap.spindle`,
          defaultMessage: `Spindle`,
        },
        complete: {
          id: `learningBlock.cellCycleCheckpointDecisionMap.complete`,
          defaultMessage: `Complete`,
        },
        attach: {
          id: `learningBlock.cellCycleCheckpointDecisionMap.attach`,
          defaultMessage: `Attach`,
        },
      })));
  }))();
}
m();
export { d as Visualization };
//# sourceMappingURL=visualization-8fd171f45505.js.map
