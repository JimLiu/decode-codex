import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-e74633664c21.js";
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
            `dendritic-cell-antigen-presentation-helper-t-cell-v1-861f317ac9e5.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.dendriticCellAntigenPresentationHelperTCell.ariaLabel`,
            defaultMessage: `How does a dendritic cell activate a helper T cell? Explain how an antigen-presenting dendritic cell links innate pathogen capture to adaptive helper-T-cell activation through a specific peptide-MHC II complex.`,
          }),
          mode: `animated`,
          textReplacements: {
            dendritic: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.dendriticCellAntigenPresentationHelperTCell.label.dendritic`,
              defaultMessage: `Dendritic`,
            }),
            mhcTwo: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.dendriticCellAntigenPresentationHelperTCell.label.mhcTwo`,
              defaultMessage: `MHC II`,
            }),
            helper: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.dendriticCellAntigenPresentationHelperTCell.label.helper`,
              defaultMessage: `CD4 T`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as DendriticCellAntigenPresentationHelperTCellVisualization };
//# sourceMappingURL=visualization-4d4e320c82de.js.map
