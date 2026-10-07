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
import { r as s, t as c } from "./asset-urls-51f9c62405d9.js";
import { t as l } from "./asset-urls-dd18001507b7.js";
import { n as u, t as d } from "./type-89d21841567a.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `branching-timeline-of-major-biological-transitions-v1-aeae7e9b62a6.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      microbes: t.formatMessage(g.microbes),
      complex: t.formatMessage(g.complex),
      multicellular: t.formatMessage(g.multicellular),
      land: t.formatMessage(g.land),
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.evolutionaryTime.branchingTimelineOfMajorBiologicalTransitions.aria`,
          defaultMessage: `Why is the history of microbes, complex cells, multicellularity, and land life a branching history rather than a ladder?`,
        },
        microbes: {
          id: `learningBlock.evolutionaryTime.branchingTimelineOfMajorBiologicalTransitions.microbes`,
          defaultMessage: `Microbes`,
        },
        complex: {
          id: `learningBlock.evolutionaryTime.branchingTimelineOfMajorBiologicalTransitions.complex`,
          defaultMessage: `Complex cells`,
        },
        multicellular: {
          id: `learningBlock.evolutionaryTime.branchingTimelineOfMajorBiologicalTransitions.multicellular`,
          defaultMessage: `Many cells`,
        },
        land: {
          id: `learningBlock.evolutionaryTime.branchingTimelineOfMajorBiologicalTransitions.land`,
          defaultMessage: `Land`,
        },
      })));
  }))();
}
_();
export { m as BranchingTimelineOfMajorBiologicalTransitionsVisualization };
//# sourceMappingURL=visualization-cb2cdc5755af.js.map
