import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-97e3fb15672b.js";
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
            `antigen-presentation-pathways-v1-dcbb360df353.json`,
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
            id: `learningBlock.pathogensAndImmuneDefense.antigenPresentationPathways.ariaLabel`,
            defaultMessage: `Why do MHC I and MHC II activate different T cells? Distinguish endogenous peptide presentation by MHC class I to CD8 cytotoxic T cells from exogenous peptide presentation by MHC class II to CD4 helper T cells.`,
          }),
          mode: `static`,
          textReplacements: {
            mhcOne: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antigenPresentationPathways.label.mhcOne`,
              defaultMessage: `MHC I`,
            }),
            cdEight: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antigenPresentationPathways.label.cdEight`,
              defaultMessage: `CD8 T`,
            }),
            mhcTwo: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antigenPresentationPathways.label.mhcTwo`,
              defaultMessage: `MHC II`,
            }),
            cdFour: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antigenPresentationPathways.label.cdFour`,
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
export { f as AntigenPresentationPathwaysVisualization };
//# sourceMappingURL=visualization-134add3dbff9.js.map
