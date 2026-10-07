import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-74fcb7e43d98.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `excitatory-versus-inhibitory-synapses-v1-6314595b8574.json`,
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
            excitatory: t.formatMessage({
              id: `learningBlock.excitatoryVersusInhibitorySynapses.label.excitatory`,
              defaultMessage: `Excitatory`,
            }),
            inhibitory: t.formatMessage({
              id: `learningBlock.excitatoryVersusInhibitorySynapses.label.inhibitory`,
              defaultMessage: `Inhibitory`,
            }),
            sodium: t.formatMessage({
              id: `learningBlock.excitatoryVersusInhibitorySynapses.label.sodium`,
              defaultMessage: `Na⁺ in`,
            }),
            chloride: t.formatMessage({
              id: `learningBlock.excitatoryVersusInhibitorySynapses.label.chloride`,
              defaultMessage: `Cl⁻ in`,
            }),
            epsp: t.formatMessage({
              id: `learningBlock.excitatoryVersusInhibitorySynapses.label.epsp`,
              defaultMessage: `EPSP +`,
            }),
            ipsp: t.formatMessage({
              id: `learningBlock.excitatoryVersusInhibitorySynapses.label.ipsp`,
              defaultMessage: `IPSP −`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.excitatoryVersusInhibitorySynapses.ariaLabel`,
            defaultMessage: `An excitatory synapse allows sodium entry and produces a positive graded EPSP toward threshold. An inhibitory synapse allows chloride entry and produces an inhibitory IPSP that opposes firing.`,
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
export { d as ExcitatoryVersusInhibitorySynapsesVisualization };
//# sourceMappingURL=visualization-bf5814b393a5.js.map
