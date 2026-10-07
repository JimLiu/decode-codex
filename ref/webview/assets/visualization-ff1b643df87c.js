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
import { n as u, t as d } from "./type-f682a67626fb.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-neuromuscular-junction-transmission-v1-11731846298b.json`,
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
        nerve: {
          id: `learningBlock.musculoskeletalNeuromuscularJunctionTransmission.nerve`,
          defaultMessage: `Nerve`,
        },
        acetylcholine: {
          id: `learningBlock.musculoskeletalNeuromuscularJunctionTransmission.acetylcholine`,
          defaultMessage: `ACh`,
        },
        muscle: {
          id: `learningBlock.musculoskeletalNeuromuscularJunctionTransmission.muscle`,
          defaultMessage: `Muscle fiber`,
        },
        aria: {
          id: `learningBlock.musculoskeletalNeuromuscularJunctionTransmission.aria`,
          defaultMessage: `An arriving motor-neuron action potential triggers acetylcholine release from the nerve terminal. Acetylcholine diffuses across the synaptic cleft and binds receptors on the motor end plate, initiating muscle-membrane depolarization and excitation.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            nerve: t.formatMessage(h.nerve),
            acetylcholine: t.formatMessage(h.acetylcholine),
            muscle: t.formatMessage(h.muscle),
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
export { g as MusculoskeletalNeuromuscularJunctionTransmissionVisualization };
//# sourceMappingURL=visualization-ff1b643df87c.js.map
