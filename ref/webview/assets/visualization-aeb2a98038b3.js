import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-f5bd8d82824c.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-batch-culture-growth-phases-v1-85ad4cba2e4a.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        viableCells: t({
          id: `learningBlock.bacterialBatchCultureGrowthPhases.label.viableCells`,
          defaultMessage: `Log viable cells`,
        }),
        lag: t({
          id: `learningBlock.bacterialBatchCultureGrowthPhases.label.lag`,
          defaultMessage: `Lag`,
        }),
        exponential: t({
          id: `learningBlock.bacterialBatchCultureGrowthPhases.label.exponential`,
          defaultMessage: `Log`,
        }),
        stationary: t({
          id: `learningBlock.bacterialBatchCultureGrowthPhases.label.stationary`,
          defaultMessage: `Stationary`,
        }),
        death: t({
          id: `learningBlock.bacterialBatchCultureGrowthPhases.label.death`,
          defaultMessage: `Death`,
        }),
        time: t({
          id: `learningBlock.bacterialBatchCultureGrowthPhases.label.time`,
          defaultMessage: `Time`,
        }),
        aria: t({
          id: `learningBlock.bacterialBatchCultureGrowthPhases.aria`,
          defaultMessage: `A logarithmic viable-bacterial-count curve moves through a low lag plateau, rising exponential growth, a high stationary plateau, and declining viability during the death phase.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            viableCells: t.formatMessage(h.viableCells),
            lag: t.formatMessage(h.lag),
            exponential: t.formatMessage(h.exponential),
            stationary: t.formatMessage(h.stationary),
            death: t.formatMessage(h.death),
            time: t.formatMessage(h.time),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialBatchCultureGrowthPhasesVisualization };
//# sourceMappingURL=visualization-aeb2a98038b3.js.map
