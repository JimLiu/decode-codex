import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-525fa85740da.js";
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
            `immune-memory-secondary-response-v1-5927c5971b84.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.immuneMemorySecondaryResponse.ariaLabel`,
            defaultMessage: `Why is a second response to the same antigen faster and larger? Interpret the standard antibody-versus-time curves to explain why antigen-specific immune memory yields a faster and greater response upon re-exposure to the same antigen.`,
          }),
          mode: `static`,
          textReplacements: {
            antibodies: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immuneMemorySecondaryResponse.label.antibodies`,
              defaultMessage: `Antibodies`,
            }),
            time: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immuneMemorySecondaryResponse.label.time`,
              defaultMessage: `Time`,
            }),
            first: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immuneMemorySecondaryResponse.label.first`,
              defaultMessage: `First`,
            }),
            second: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immuneMemorySecondaryResponse.label.second`,
              defaultMessage: `Second`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as ImmuneMemorySecondaryResponseVisualization };
//# sourceMappingURL=visualization-4ce08dd4f33f.js.map
