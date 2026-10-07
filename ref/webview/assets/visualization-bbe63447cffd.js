import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-ca7d004370ba.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `neuronal-resting-potential-ion-gradients-v1-1b9d8fb98a41.json`,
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
            outside: t.formatMessage({
              id: `learningBlock.neuronalRestingPotentialIonGradients.label.outside`,
              defaultMessage: `Outside: Na⁺`,
            }),
            inside: t.formatMessage({
              id: `learningBlock.neuronalRestingPotentialIonGradients.label.inside`,
              defaultMessage: `Inside: K⁺`,
            }),
            leak: t.formatMessage({
              id: `learningBlock.neuronalRestingPotentialIonGradients.label.leak`,
              defaultMessage: `K⁺ leak`,
            }),
            voltage: t.formatMessage({
              id: `learningBlock.neuronalRestingPotentialIonGradients.label.voltage`,
              defaultMessage: `−70 mV`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.neuronalRestingPotentialIonGradients.ariaLabel`,
            defaultMessage: `A resting neuronal membrane has more sodium outside and potassium inside. An outward potassium leak contributes to a negative interior near minus 70 millivolts.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as NeuronalRestingPotentialIonGradientsVisualization };
//# sourceMappingURL=visualization-bbe63447cffd.js.map
