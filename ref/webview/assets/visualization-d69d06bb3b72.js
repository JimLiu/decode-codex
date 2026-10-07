import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-74770209df91.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `peptide-bond-formation-v1-d7a0b2786c5a.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        "use forget";
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.peptideBondFormation.ariaLabel`,
            defaultMessage: `Two amino acids approach, the first carboxyl group's hydroxyl and the second amino group's hydrogen form one water molecule, and a carbon-to-nitrogen peptide bond joins the conserved side chains.`,
          }),
          i = {
            aminoAcids: t.formatMessage({
              id: `learningBlock.peptideBondFormation.label.aminoAcids`,
              defaultMessage: `Amino acids`,
            }),
            peptideBond: t.formatMessage({
              id: `learningBlock.peptideBondFormation.label.peptideBond`,
              defaultMessage: `Peptide bond`,
            }),
            water: t.formatMessage({
              id: `learningBlock.peptideBondFormation.label.water`,
              defaultMessage: `H₂O`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as PeptideBondFormationVisualization };
//# sourceMappingURL=visualization-d69d06bb3b72.js.map
