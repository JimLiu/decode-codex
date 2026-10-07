import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-6e741851241a.js";
import { n as u, t as d } from "./type-811713f4a622.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `enveloped-virus-budding-and-envelope-acquisition-v1-a7a44a3e735b.json`,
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
      (h = {
        capsid: t({
          id: `learningBlock.envelopedVirusBuddingAndEnvelopeAcquisition.label.capsid`,
          defaultMessage: `Capsid`,
        }),
        budding: t({
          id: `learningBlock.envelopedVirusBuddingAndEnvelopeAcquisition.label.budding`,
          defaultMessage: `Budding`,
        }),
        envelope: t({
          id: `learningBlock.envelopedVirusBuddingAndEnvelopeAcquisition.label.envelope`,
          defaultMessage: `New envelope`,
        }),
        aria: t({
          id: `learningBlock.envelopedVirusBuddingAndEnvelopeAcquisition.aria`,
          defaultMessage: `A newly assembled capsid approaches a host membrane containing viral surface proteins; the membrane wraps outward and a complete enveloped progeny virion separates outside the cell.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            capsid: t.formatMessage(h.capsid),
            budding: t.formatMessage(h.budding),
            envelope: t.formatMessage(h.envelope),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export {
  g as EnvelopedVirusBuddingAndEnvelopeAcquisitionVisualization,
  g as default,
};
//# sourceMappingURL=visualization-5521e8c788a5.js.map
