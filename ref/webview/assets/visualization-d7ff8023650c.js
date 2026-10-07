import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-12666ffdf8fa.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `neuron-anatomy-and-signal-direction-v1-951f4dc7026d.json`,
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
            dendrites: t.formatMessage({
              id: `learningBlock.neuronAnatomyAndSignalDirection.label.dendrites`,
              defaultMessage: `Dendrites`,
            }),
            soma: t.formatMessage({
              id: `learningBlock.neuronAnatomyAndSignalDirection.label.soma`,
              defaultMessage: `Soma`,
            }),
            axon: t.formatMessage({
              id: `learningBlock.neuronAnatomyAndSignalDirection.label.axon`,
              defaultMessage: `Axon`,
            }),
            terminals: t.formatMessage({
              id: `learningBlock.neuronAnatomyAndSignalDirection.label.terminals`,
              defaultMessage: `Terminals`,
            }),
            myelin: t.formatMessage({
              id: `learningBlock.neuronAnatomyAndSignalDirection.label.myelin`,
              defaultMessage: `Myelin`,
            }),
            direction: t.formatMessage({
              id: `learningBlock.neuronAnatomyAndSignalDirection.label.direction`,
              defaultMessage: `Signal direction`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.neuronAnatomyAndSignalDirection.ariaLabel`,
            defaultMessage: `A multipolar neuron has dendrites and a soma on the left, a continuous myelinated axon, and axon terminals on the right; a signal travels from dendrites toward terminals.`,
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
export { m as NeuronAnatomyAndSignalDirectionVisualization };
//# sourceMappingURL=visualization-d7ff8023650c.js.map
