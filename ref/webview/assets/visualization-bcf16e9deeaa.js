import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-f20bb932bb7c.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `neurons-synapses-and-neural-circuits-v1-d601ea336ce4.json`,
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
            neuron: t.formatMessage({
              id: `learningBlock.neuronsSynapsesAndNeuralCircuits.label.neuron`,
              defaultMessage: `Neuron`,
            }),
            synapse: t.formatMessage({
              id: `learningBlock.neuronsSynapsesAndNeuralCircuits.label.synapse`,
              defaultMessage: `Synapse`,
            }),
            circuit: t.formatMessage({
              id: `learningBlock.neuronsSynapsesAndNeuralCircuits.label.circuit`,
              defaultMessage: `Circuit`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.neuronsSynapsesAndNeuralCircuits.ariaLabel`,
            defaultMessage: `A neuron sends a directional electrical signal to a chemical synapse, and connected neurons form a central sensory-to-motor neural circuit.`,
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
export { m as NeuronsSynapsesAndNeuralCircuitsVisualization };
//# sourceMappingURL=visualization-bcf16e9deeaa.js.map
