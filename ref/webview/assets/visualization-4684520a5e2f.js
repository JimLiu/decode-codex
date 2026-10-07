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
import { n as s, t as c } from "./type-8f0079451279.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mass-extinction-survival-and-adaptive-radiation-v1-88eb9433bd92.json`,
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
      diverse: t.formatMessage(p.diverse),
      extinction: t.formatMessage(p.extinction),
      survivors: t.formatMessage(p.survivors),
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
        aria: {
          id: `learningBlock.evolutionaryTime.massExtinctionSurvivalAndAdaptiveRadiation.aria`,
          defaultMessage: `How can surviving lineages diversify after a mass extinction eliminates many relatives?`,
        },
        diverse: {
          id: `learningBlock.evolutionaryTime.massExtinctionSurvivalAndAdaptiveRadiation.diverse`,
          defaultMessage: `Many lineages`,
        },
        extinction: {
          id: `learningBlock.evolutionaryTime.massExtinctionSurvivalAndAdaptiveRadiation.extinction`,
          defaultMessage: `Extinction`,
        },
        survivors: {
          id: `learningBlock.evolutionaryTime.massExtinctionSurvivalAndAdaptiveRadiation.survivors`,
          defaultMessage: `Survivors branch`,
        },
      })));
  }))();
}
m();
export { d as MassExtinctionSurvivalAndAdaptiveRadiationVisualization };
//# sourceMappingURL=visualization-4684520a5e2f.js.map
