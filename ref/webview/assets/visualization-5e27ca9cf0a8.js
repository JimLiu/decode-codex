import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-d8a307b03004.js";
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
            `dna-rna-nucleotide-comparison-v1-2200694c7550.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            dna: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.dna`,
              defaultMessage: `DNA`,
            }),
            rna: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.rna`,
              defaultMessage: `RNA`,
            }),
            deoxyribose: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.deoxyribose`,
              defaultMessage: `Deoxyribose`,
            }),
            ribose: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.ribose`,
              defaultMessage: `Ribose`,
            }),
            sugarHeading: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.sugarHeading`,
              defaultMessage: `Sugar`,
            }),
            baseHeading: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.baseHeading`,
              defaultMessage: `Base`,
            }),
            strandsHeading: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.strandsHeading`,
              defaultMessage: `Strands`,
            }),
            dnaBase: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.dnaBase`,
              defaultMessage: `T`,
            }),
            rnaBase: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.rnaBase`,
              defaultMessage: `U`,
            }),
            double: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.double`,
              defaultMessage: `Double`,
            }),
            single: t.formatMessage({
              id: `learningBlock.dnaRnaNucleotideComparison.single`,
              defaultMessage: `Single`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.dnaRnaNucleotideComparison.aria`,
            defaultMessage: `DNA contains deoxyribose and thymine and usually has two strands, while RNA contains ribose and uracil and usually has one strand.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-5e27ca9cf0a8.js.map
