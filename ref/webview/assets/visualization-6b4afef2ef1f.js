import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-6d9e9c0bd954.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `chemical-synapse-neurotransmitter-release-v1-e97edd0dcf96.json`,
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
            calcium: t.formatMessage({
              id: `learningBlock.chemicalSynapseNeurotransmitterRelease.label.calcium`,
              defaultMessage: `Ca²⁺ enters`,
            }),
            release: t.formatMessage({
              id: `learningBlock.chemicalSynapseNeurotransmitterRelease.label.release`,
              defaultMessage: `Vesicle release`,
            }),
            response: t.formatMessage({
              id: `learningBlock.chemicalSynapseNeurotransmitterRelease.label.response`,
              defaultMessage: `Postsynaptic response`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.chemicalSynapseNeurotransmitterRelease.ariaLabel`,
            defaultMessage: `A presynaptic action potential opens a calcium channel. Calcium enters, a neurotransmitter-filled vesicle fuses with the presynaptic membrane, transmitter crosses the synaptic cleft, and a postsynaptic receptor produces a local response.`,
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
export { m as ChemicalSynapseNeurotransmitterReleaseVisualization };
//# sourceMappingURL=visualization-6b4afef2ef1f.js.map
