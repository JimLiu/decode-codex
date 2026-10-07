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
import { n as u, t as d } from "./type-9ff98c337bc8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `viral-mutation-and-antigenic-recognition-v1-6c25fb68b485.json`,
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
        copy: t({
          id: `learningBlock.viralMutationAndAntigenicRecognition.label.copy`,
          defaultMessage: `Copying change`,
        }),
        original: t({
          id: `learningBlock.viralMutationAndAntigenicRecognition.label.original`,
          defaultMessage: `Original`,
        }),
        variant: t({
          id: `learningBlock.viralMutationAndAntigenicRecognition.label.variant`,
          defaultMessage: `Variant`,
        }),
        aria: t({
          id: `learningBlock.viralMutationAndAntigenicRecognition.aria`,
          defaultMessage: `A copied viral genome acquires an incidental mutation, the resulting progeny displays one altered vector epitope, and an antibody fits the original epitope but not the pre-existing variant.`,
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
            copy: t.formatMessage(h.copy),
            original: t.formatMessage(h.original),
            variant: t.formatMessage(h.variant),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as ViralMutationAndAntigenicRecognitionVisualization, g as default };
//# sourceMappingURL=visualization-d94a7694998f.js.map
