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
import { n as u, t as d } from "./type-742314b793ee.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `retroviral-reverse-transcription-and-integration-v1-9e6d679c1502.json`,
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
        rna: t({
          id: `learningBlock.retroviralReverseTranscriptionAndIntegration.label.rna`,
          defaultMessage: `Viral RNA`,
        }),
        dna: t({
          id: `learningBlock.retroviralReverseTranscriptionAndIntegration.label.dna`,
          defaultMessage: `Viral DNA`,
        }),
        integrated: t({
          id: `learningBlock.retroviralReverseTranscriptionAndIntegration.label.integrated`,
          defaultMessage: `Integrated DNA`,
        }),
        aria: t({
          id: `learningBlock.retroviralReverseTranscriptionAndIntegration.aria`,
          defaultMessage: `One recognizable retroviral particle delivers a continuous RNA genome; that same genetic information becomes DNA, enters the nucleus, and inserts into an existing host chromosome.`,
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
            rna: t.formatMessage(h.rna),
            dna: t.formatMessage(h.dna),
            integrated: t.formatMessage(h.integrated),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export {
  g as RetroviralReverseTranscriptionAndIntegrationVisualization,
  g as default,
};
//# sourceMappingURL=visualization-4746b8fcaf13.js.map
