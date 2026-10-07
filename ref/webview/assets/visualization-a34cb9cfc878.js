import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-8f7ed7ae3194.js";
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
            `mendelian-autosomal-dominant-versus-recessive-pedigree-patterns-v1-dcd274727c2f.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.mendelianAutosomalDominantVersusRecessivePedigreePatterns.ariaLabel`,
            defaultMessage: `Autosomal pedigree comparison: fully penetrant dominant Aa relatives are affected along an inherited three-generation route, while a recessive aa grandfather passes his allele through an unaffected Aa carrier daughter, whose Aa partner can have an affected aa grandson. Not every child in either pedigree is affected.`,
          }),
          i = {
            dominant: t.formatMessage({
              id: `learningBlock.mendelianAutosomalDominantVersusRecessivePedigreePatterns.dominant`,
              defaultMessage: `Dominant`,
            }),
            recessive: t.formatMessage({
              id: `learningBlock.mendelianAutosomalDominantVersusRecessivePedigreePatterns.recessive`,
              defaultMessage: `Recessive`,
            }),
            dominantFounder: `Aa`,
            dominantFounderPartner: `aa`,
            dominantParent: `Aa`,
            dominantParentPartner: `aa`,
            dominantAffectedChild: `Aa`,
            dominantUnaffectedChild: `aa`,
            recessiveFounder: `aa`,
            recessiveFounderPartner: `AA`,
            recessiveCarrierParent: `Aa`,
            recessiveCarrierPartner: `Aa`,
            recessiveAffectedChild: `aa`,
            dominantPattern: t.formatMessage({
              id: `learningBlock.mendelianAutosomalDominantVersusRecessivePedigreePatterns.dominantPattern`,
              defaultMessage: `No skip`,
            }),
            recessivePattern: t.formatMessage({
              id: `learningBlock.mendelianAutosomalDominantVersusRecessivePedigreePatterns.recessivePattern`,
              defaultMessage: `Can skip`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-a34cb9cfc878.js.map
