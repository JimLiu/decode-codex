import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-47fb4096cea6.js";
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
            `immune-phagocytosis-phagolysosome-digestion-v1-9c0d25038174.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.immunePhagocytosisPhagolysosomeDigestion.ariaLabel`,
            defaultMessage: `How does a phagocyte engulf and digest a captured bacterium? Explain how receptor-mediated engulfment encloses a pathogen in a phagosome and lysosome fusion creates a degradative phagolysosome.`,
          }),
          mode: `animated`,
          textReplacements: {
            phagocyte: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immunePhagocytosisPhagolysosomeDigestion.label.phagocyte`,
              defaultMessage: `Phagocyte`,
            }),
            phagosome: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immunePhagocytosisPhagolysosomeDigestion.label.phagosome`,
              defaultMessage: `Phagosome`,
            }),
            lysosome: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immunePhagocytosisPhagolysosomeDigestion.label.lysosome`,
              defaultMessage: `Lysosome`,
            }),
            digested: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.immunePhagocytosisPhagolysosomeDigestion.label.digested`,
              defaultMessage: `Digested`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as ImmunePhagocytosisPhagolysosomeDigestionVisualization };
//# sourceMappingURL=visualization-d17dc682eae3.js.map
