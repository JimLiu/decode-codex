import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-bd392aa3db83.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `action-potential-depolarization-and-repolarization-v1-ac0b2018c0eb.json`,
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
              id: `learningBlock.actionPotentialDepolarizationAndRepolarization.label.threshold`,
              defaultMessage: `Threshold`,
            }),
            sodium: t.formatMessage({
              id: `learningBlock.actionPotentialDepolarizationAndRepolarization.label.sodium`,
              defaultMessage: `Na⁺ enters`,
            }),
            potassium: t.formatMessage({
              id: `learningBlock.actionPotentialDepolarizationAndRepolarization.label.potassium`,
              defaultMessage: `K⁺ leaves`,
            }),
            resting: t.formatMessage({
              id: `learningBlock.actionPotentialDepolarizationAndRepolarization.label.resting`,
              defaultMessage: `−70 mV`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.actionPotentialDepolarizationAndRepolarization.ariaLabel`,
            defaultMessage: `One neuronal voltage trace reaches threshold. Sodium enters through voltage-gated channels to cause depolarization; potassium leaves to cause repolarization, a brief hyperpolarizing undershoot, and return to the resting potential.`,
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
export { d as ActionPotentialDepolarizationAndRepolarizationVisualization };
//# sourceMappingURL=visualization-26acaeb8bdb8.js.map
