import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-ec07fcfd2e5c.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `postsynaptic-potential-summation-v1-7545faabc639.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            excitation: t.formatMessage({
              id: `learningBlock.postsynapticPotentialSummation.label.excitation`,
              defaultMessage: `Excitation +`,
            }),
            inhibition: t.formatMessage({
              id: `learningBlock.postsynapticPotentialSummation.label.inhibition`,
              defaultMessage: `Inhibition −`,
            }),
            threshold: t.formatMessage({
              id: `learningBlock.postsynapticPotentialSummation.label.threshold`,
              defaultMessage: `Threshold`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.postsynapticPotentialSummation.ariaLabel`,
            defaultMessage: `Excitatory and inhibitory inputs converge on one neuron. Inhibition first keeps the net voltage below threshold; additional excitation reaches threshold and triggers an axonal action potential.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as PostsynapticPotentialSummationVisualization };
//# sourceMappingURL=visualization-4c6d804ac986.js.map
