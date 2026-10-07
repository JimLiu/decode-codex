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
import { n as s, r as c, t as l } from "./asset-urls-2fd5e3c1e6bc.js";
import { n as u, t as d } from "./type-d71d53aba559.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `physiological-thermoregulation-negative-feedback-v1-6426eab57377.json`,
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
      (h = t({
        aria: {
          id: `learningBlock.physiologicalThermoregulationNegativeFeedback.aria`,
          defaultMessage: `Environmental heat raises a mammal's body temperature, activates evaporative and surface heat-loss responses, and returns the temperature toward its set point.`,
        },
        tooHot: {
          id: `learningBlock.physiologicalThermoregulationNegativeFeedback.tooHot`,
          defaultMessage: `Too hot`,
        },
        cooling: {
          id: `learningBlock.physiologicalThermoregulationNegativeFeedback.cooling`,
          defaultMessage: `Cooling`,
        },
        setPoint: {
          id: `learningBlock.physiologicalThermoregulationNegativeFeedback.setPoint`,
          defaultMessage: `Set point`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            tooHot: t.formatMessage(h.tooHot),
            cooling: t.formatMessage(h.cooling),
            setPoint: t.formatMessage(h.setPoint),
          },
        });
      }));
  }))();
}
_();
export { g as PhysiologicalThermoregulationNegativeFeedbackVisualization };
//# sourceMappingURL=visualization-734722d5ca6d.js.map
