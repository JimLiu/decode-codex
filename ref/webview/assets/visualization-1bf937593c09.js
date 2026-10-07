import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-ea3f8f53184e.js";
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
            `antibody-specificity-and-antigen-neutralization-v1-82dcf74f338d.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.antibodySpecificityAndAntigenNeutralization.ariaLabel`,
            defaultMessage: `Why does only a matching antibody block viral attachment? Explain how antigen-binding specificity allows a matching antibody to neutralize an extracellular virion by occupying a required host-attachment site.`,
          }),
          mode: `animated`,
          textReplacements: {
            virus: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodySpecificityAndAntigenNeutralization.label.virus`,
              defaultMessage: `Virus`,
            }),
            host: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodySpecificityAndAntigenNeutralization.label.host`,
              defaultMessage: `Host cell`,
            }),
            matching: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodySpecificityAndAntigenNeutralization.label.matching`,
              defaultMessage: `Matching`,
            }),
            antibody: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodySpecificityAndAntigenNeutralization.label.antibody`,
              defaultMessage: `Antibody`,
            }),
            blocked: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodySpecificityAndAntigenNeutralization.label.blocked`,
              defaultMessage: `Blocked`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as AntibodySpecificityAndAntigenNeutralizationVisualization };
//# sourceMappingURL=visualization-1bf937593c09.js.map
