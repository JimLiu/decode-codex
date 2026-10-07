import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-ef6869971804.js";
import { n as u, t as d } from "./type-6b48b6e720d9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-excitation-contraction-coupling-v1-bed1ba5df9a5.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        signal: {
          id: `learningBlock.musculoskeletalExcitationContractionCoupling.signal`,
          defaultMessage: `Nerve signal`,
        },
        calcium: {
          id: `learningBlock.musculoskeletalExcitationContractionCoupling.calcium`,
          defaultMessage: `Calcium`,
        },
        contraction: {
          id: `learningBlock.musculoskeletalExcitationContractionCoupling.contraction`,
          defaultMessage: `Contraction`,
        },
        aria: {
          id: `learningBlock.musculoskeletalExcitationContractionCoupling.aria`,
          defaultMessage: `A motor-neuron signal activates the neuromuscular junction and initiates excitation of the muscle-fiber membrane. The signal travels into the fiber through T tubules, triggering calcium release from the sarcoplasmic reticulum; calcium permits actin-myosin cross-bridge interaction and contraction.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            signal: t.formatMessage(h.signal),
            calcium: t.formatMessage(h.calcium),
            contraction: t.formatMessage(h.contraction),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as MusculoskeletalExcitationContractionCouplingVisualization };
//# sourceMappingURL=visualization-9d67048b7280.js.map
