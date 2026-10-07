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
import { n as u, t as d } from "./type-815448353c97.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `enveloped-versus-non-enveloped-animal-viruses-v1-164891104650.json`,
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
        enveloped: t({
          id: `learningBlock.envelopedVersusNonEnvelopedAnimalViruses.label.enveloped`,
          defaultMessage: `Enveloped`,
        }),
        nonEnveloped: t({
          id: `learningBlock.envelopedVersusNonEnvelopedAnimalViruses.label.nonEnveloped`,
          defaultMessage: `Non-enveloped`,
        }),
        capsid: t({
          id: `learningBlock.envelopedVersusNonEnvelopedAnimalViruses.label.capsid`,
          defaultMessage: `Capsid`,
        }),
        genome: t({
          id: `learningBlock.envelopedVersusNonEnvelopedAnimalViruses.label.genome`,
          defaultMessage: `Genome`,
        }),
        aria: t({
          id: `learningBlock.envelopedVersusNonEnvelopedAnimalViruses.aria`,
          defaultMessage: `Two comparable animal virions expose their shared genome and protein capsid; only the enveloped virion has an additional outer lipid membrane with attachment spikes.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            enveloped: t.formatMessage(h.enveloped),
            nonEnveloped: t.formatMessage(h.nonEnveloped),
            capsid: t.formatMessage(h.capsid),
            genome: t.formatMessage(h.genome),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export {
  g as EnvelopedVersusNonEnvelopedAnimalVirusesVisualization,
  g as default,
};
//# sourceMappingURL=visualization-edc75ff068fb.js.map
