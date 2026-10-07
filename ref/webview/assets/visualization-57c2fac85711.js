import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-48b0c7f31f30.js";
import { n as c, t as l } from "./type-66f5a1e9f035.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `synaptic-cell-signaling-v1-9d772ba896ef.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.synapticCellSignaling.ariaLabel`,
            defaultMessage: `A neuron releases one neurotransmitter across a narrow synaptic cleft to the matching receptor of a postsynaptic target cell.`,
          }),
          mode: `animated`,
          textReplacements: {
            neuron: t.formatMessage({
              id: `learningBlock.synapticCellSignaling.label.neuron`,
              defaultMessage: `Neuron`,
            }),
            cleft: t.formatMessage({
              id: `learningBlock.synapticCellSignaling.label.cleft`,
              defaultMessage: `Synaptic cleft`,
            }),
            target: t.formatMessage({
              id: `learningBlock.synapticCellSignaling.label.target`,
              defaultMessage: `Target`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as SynapticCellSignalingVisualization };
//# sourceMappingURL=visualization-57c2fac85711.js.map
