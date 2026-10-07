import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-ba20d22de16e.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `all-or-none-action-potential-threshold-v1-93ea30e09333.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            threshold: t.formatMessage({
              id: `learningBlock.allOrNoneActionPotentialThreshold.label.threshold`,
              defaultMessage: `Threshold`,
            }),
            subthreshold: t.formatMessage({
              id: `learningBlock.allOrNoneActionPotentialThreshold.label.subthreshold`,
              defaultMessage: `No spike`,
            }),
            equal: t.formatMessage({
              id: `learningBlock.allOrNoneActionPotentialThreshold.label.equal`,
              defaultMessage: `Equal spikes`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.allOrNoneActionPotentialThreshold.ariaLabel`,
            defaultMessage: `A subthreshold stimulus produces no action potential; both threshold-level and stronger stimuli produce action-potential spikes of the same amplitude.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AllOrNoneActionPotentialThresholdVisualization };
//# sourceMappingURL=visualization-c99ef1e325c3.js.map
