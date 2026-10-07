import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-884bf18a6de5.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `reflex-arc-neural-circuit-wiring-v1-e85fd38c06d3.json`,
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
            sensory: t.formatMessage({
              id: `learningBlock.reflexArcNeuralCircuitWiring.label.sensory`,
              defaultMessage: `Sensory`,
            }),
            interneuron: t.formatMessage({
              id: `learningBlock.reflexArcNeuralCircuitWiring.label.interneuron`,
              defaultMessage: `Interneuron`,
            }),
            motor: t.formatMessage({
              id: `learningBlock.reflexArcNeuralCircuitWiring.label.motor`,
              defaultMessage: `Motor`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.reflexArcNeuralCircuitWiring.label.muscle`,
              defaultMessage: `Muscle`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.reflexArcNeuralCircuitWiring.ariaLabel`,
            defaultMessage: `A hand supplies afferent sensory input to the spinal cord, a central interneuron relays the signal, and an efferent motor neuron activates a skeletal-muscle effector.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as ReflexArcNeuralCircuitWiringVisualization };
//# sourceMappingURL=visualization-be85bc05383e.js.map
